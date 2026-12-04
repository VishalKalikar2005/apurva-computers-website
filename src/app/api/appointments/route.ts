import { NextResponse } from "next/server";
import { appointmentSchema, normalizeIndianMobile } from "@/lib/validation";
import {
  isAppsScriptConfigured,
  submitAppointmentToAppsScript,
} from "@/lib/appsScript";
import type {
  AppointmentApiError,
  AppointmentApiSuccess,
} from "@/types/appointment";

const GENERIC_ERROR_MESSAGE =
  "Sorry, we could not process your request right now. Please try again or contact us directly at +91 9822921164.";

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 20;
const requestCounts = new Map<string, { count: number; resetAt: number }>();

function getRequestKey(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  return forwarded || request.headers.get("x-real-ip")?.trim() || "unknown";
}

function isRateLimited(request: Request): boolean {
  const key = getRequestKey(request);
  const now = Date.now();
  const current = requestCounts.get(key);

  if (!current || current.resetAt <= now) {
    requestCounts.set(key, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }

  if (current.count >= RATE_LIMIT_MAX_REQUESTS) {
    return true;
  }

  current.count += 1;
  return false;
}

export async function POST(request: Request) {
  if (isRateLimited(request)) {
    return NextResponse.json<AppointmentApiError>(
      {
        success: false,
        code: "RATE_LIMITED",
        error:
          "Too many appointment requests were submitted from this connection. Please wait and try again, or call +91 9822921164.",
      },
      {
        status: 429,
        headers: { "Retry-After": String(RATE_LIMIT_WINDOW_MS / 1000) },
      }
    );
  }

  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json<AppointmentApiError>(
      {
        success: false,
        code: "INVALID_JSON",
        error: "Invalid request payload. Please try submitting the form again.",
      },
      { status: 400 }
    );
  }

  // Honeypot spam protection
  if (
    rawBody &&
    typeof rawBody === "object" &&
    "website" in rawBody &&
    typeof (rawBody as { website?: unknown }).website === "string" &&
    (rawBody as { website: string }).website.trim().length > 0
  ) {
    return NextResponse.json<AppointmentApiError>(
      {
        success: false,
        code: "SPAM_DETECTED",
        error: "Unable to process this submission.",
      },
      { status: 400 }
    );
  }

  const parsed = appointmentSchema.safeParse(rawBody);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "form");
      if (!fieldErrors[key]) {
        fieldErrors[key] = issue.message;
      }
    }

    return NextResponse.json<AppointmentApiError>(
      {
        success: false,
        code: "VALIDATION_ERROR",
        error: "Please correct the highlighted fields and try again.",
        fieldErrors,
      },
      { status: 400 }
    );
  }

  const normalizedPhone = normalizeIndianMobile(parsed.data.mobileNumber);
  if (!normalizedPhone) {
    return NextResponse.json<AppointmentApiError>(
      {
        success: false,
        code: "VALIDATION_ERROR",
        error: "Please enter a valid 10-digit Indian mobile number.",
        fieldErrors: {
          mobileNumber:
            "Please enter a valid 10-digit Indian mobile number (e.g., 9822921164).",
        },
      },
      { status: 400 }
    );
  }

  // Never fake storage or silently succeed if Google Apps Script credentials are missing
  if (!isAppsScriptConfigured()) {
    return NextResponse.json<AppointmentApiError>(
      {
        success: false,
        code: "APPS_SCRIPT_NOT_CONFIGURED",
        error:
          "Google Sheets appointment integration is awaiting server configuration (GOOGLE_APPS_SCRIPT_URL and GOOGLE_APPS_SCRIPT_SECRET). Please complete the Apps Script setup or call +91 9822921164.",
      },
      { status: 503 }
    );
  }

  try {
    const submissionId =
      parsed.data.submissionId?.trim() ||
      `acl-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;

    const scriptResult = await submitAppointmentToAppsScript({
      fullName: parsed.data.fullName,
      mobileNumber: normalizedPhone,
      email: parsed.data.email,
      deviceType: parsed.data.deviceType,
      brand: parsed.data.brand?.trim() || "",
      serviceRequired: parsed.data.serviceRequired,
      problemDescription: parsed.data.problemDescription,
      preferredDate: parsed.data.preferredDate,
      preferredTime: parsed.data.preferredTime,
      additionalNotes: parsed.data.additionalNotes?.trim() || "",
      submissionId,
    });

    if (!scriptResult.success) {
      console.error("[ACL Apps Script Error]", scriptResult.code || "UNKNOWN");
      return NextResponse.json<AppointmentApiError>(
        {
          success: false,
          code: scriptResult.code || "APPS_SCRIPT_ERROR",
          error:
            scriptResult.code === "VALIDATION_ERROR" && scriptResult.error
              ? scriptResult.error
              : scriptResult.code === "UNAUTHORIZED"
                ? "Appointment service authorization is temporarily unavailable because the server and Google Apps Script secret do not match. Please call +91 9822921164."
                : scriptResult.code === "APPS_SCRIPT_NETWORK_ERROR" ||
                    scriptResult.code === "APPS_SCRIPT_HTTP_ERROR" ||
                    scriptResult.code === "INVALID_GATEWAY_RESPONSE" ||
                    scriptResult.code === "SCRIPT_NOT_CONFIGURED"
                  ? scriptResult.error
                  : GENERIC_ERROR_MESSAGE,
          fieldErrors: scriptResult.fieldErrors,
        },
        { status: scriptResult.code === "VALIDATION_ERROR" ? 400 : 502 }
      );
    }

    const businessEmailSent = scriptResult.businessEmailStatus === "SENT";
    const customerEmailSent = scriptResult.customerEmailStatus === "SENT";

    return NextResponse.json<AppointmentApiSuccess>(
      {
        success: true,
        message:
          "Your appointment request has been successfully submitted! Our team will contact you shortly to confirm your appointment.",
        duplicatePrevented: Boolean(scriptResult.duplicatePrevented),
        appointment: {
          appointmentId: scriptResult.appointmentId,
          submissionTimestamp: scriptResult.submissionTimestamp,
          fullName: parsed.data.fullName,
          mobileNumber: normalizedPhone,
          email: parsed.data.email,
          deviceType: parsed.data.deviceType,
          brand: parsed.data.brand?.trim() || null,
          serviceRequired: parsed.data.serviceRequired,
          problemDescription: parsed.data.problemDescription,
          preferredDate: parsed.data.preferredDate,
          preferredTime: parsed.data.preferredTime,
          additionalNotes: parsed.data.additionalNotes?.trim() || null,
          appointmentStatus: scriptResult.appointmentStatus,
        },
        emailStatus: {
          businessEmailSent,
          businessEmailStatus: scriptResult.businessEmailStatus,
          customerEmailSent,
          customerEmailStatus: scriptResult.customerEmailStatus,
        },
      },
      { status: scriptResult.duplicatePrevented ? 200 : 201 }
    );
  } catch (error) {
    console.error(
      "[ACL Appointment Submission Error]",
      error instanceof Error ? error.message : "Unexpected error"
    );
    return NextResponse.json<AppointmentApiError>(
      {
        success: false,
        code: "SERVER_ERROR",
        error: GENERIC_ERROR_MESSAGE,
      },
      { status: 500 }
    );
  }
}
