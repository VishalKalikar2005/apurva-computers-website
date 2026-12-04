import type { AppointmentStatus, DeviceType } from "@/types/appointment";

export interface AppsScriptSubmitInput {
  fullName: string;
  mobileNumber: string;
  email: string;
  deviceType: DeviceType;
  brand: string;
  serviceRequired: string;
  problemDescription: string;
  preferredDate: string;
  preferredTime: string;
  additionalNotes: string;
  submissionId: string;
}

export interface AppsScriptSuccessResponse {
  success: true;
  duplicatePrevented: boolean;
  appointmentId: string;
  submissionTimestamp: string;
  appointmentStatus: AppointmentStatus;
  businessEmailStatus: string;
  customerEmailStatus: string;
}

export interface AppsScriptErrorResponse {
  success: false;
  code?: string;
  error: string;
  fieldErrors?: Record<string, string>;
}

export type AppsScriptResponse =
  | AppsScriptSuccessResponse
  | AppsScriptErrorResponse;

export function isAppsScriptConfigured(): boolean {
  return Boolean(
    process.env.GOOGLE_APPS_SCRIPT_URL?.trim() &&
      process.env.GOOGLE_APPS_SCRIPT_SECRET?.trim()
  );
}

export function getBusinessNotificationEmail(): string {
  return (
    process.env.ACL_BUSINESS_EMAIL?.trim() || "vishal.shreya.vs@gmail.com"
  );
}

export async function submitAppointmentToAppsScript(
  input: AppsScriptSubmitInput
): Promise<AppsScriptResponse> {
  const scriptUrl = process.env.GOOGLE_APPS_SCRIPT_URL?.trim();
  const sharedSecret = process.env.GOOGLE_APPS_SCRIPT_SECRET?.trim();

  if (!scriptUrl || !sharedSecret) {
    throw new Error(
      "GOOGLE_APPS_SCRIPT_URL or GOOGLE_APPS_SCRIPT_SECRET is not configured."
    );
  }

  let response: Response;
  try {
    response = await fetch(scriptUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        ...input,
        secret: sharedSecret,
        businessEmail: getBusinessNotificationEmail(),
      }),
      redirect: "follow",
      cache: "no-store",
      signal: AbortSignal.timeout(20_000),
    });
  } catch (error) {
    console.error(
      "[ACL Apps Script Network Error]",
      error instanceof Error ? error.name : "UNKNOWN"
    );
    return {
      success: false,
      code: "APPS_SCRIPT_NETWORK_ERROR",
      error:
        "Could not reach the Google Apps Script web app. Confirm the deployed /exec URL is correct and publicly accessible.",
    };
  }

  if (!response.ok) {
    return {
      success: false,
      code: "APPS_SCRIPT_HTTP_ERROR",
      error: `Google Apps Script returned HTTP ${response.status}. Confirm the Web App deployment is active and publicly accessible.`,
    };
  }

  const rawText = await response.text();
  let parsed: AppsScriptResponse;

  try {
    parsed = JSON.parse(rawText) as AppsScriptResponse;
  } catch {
    console.error(
      "[ACL Apps Script Non-JSON Response]",
      response.status,
      rawText.slice(0, 200)
    );
    return {
      success: false,
      code: "INVALID_GATEWAY_RESPONSE",
      error:
        "Google Apps Script returned an unexpected response. Confirm the Web App is deployed with access set to 'Anyone'.",
    };
  }

  return parsed;
}
