import { z } from "zod";
import {
  DEVICE_TYPES,
  PREFERRED_TIME_SLOTS,
  SERVICES,
} from "@/config/business";

const VALID_SERVICE_TITLES = SERVICES.map((s) => s.title);
const VALID_TIME_SLOTS: readonly string[] = PREFERRED_TIME_SLOTS;

/**
 * Returns today's date string in YYYY-MM-DD format for Asia/Kolkata (IST),
 * ensuring consistent date validation regardless of server UTC offset.
 */
export function getTodayIstDateString(): string {
  const formatter = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  });
  return formatter.format(new Date());
}

/**
 * Normalizes an Indian mobile number to "+91 XXXXXXXXXX" for clean storage and display.
 * Accepts 10 digits starting with 6-9, optionally prefixed with +91, 91, or 0.
 */
export function normalizeIndianMobile(raw: string): string | null {
  const cleaned = raw.replace(/[\s\-().]/g, "");
  const match = cleaned.match(/^(?:\+?91|0)?([6-9]\d{9})$/);
  if (!match) return null;
  return `+91 ${match[1]}`;
}

export const appointmentSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters).")
    .max(100, "Full name must be 100 characters or fewer."),
  mobileNumber: z
    .string()
    .trim()
    .refine((val) => normalizeIndianMobile(val) !== null, {
      message:
        "Please enter a valid 10-digit Indian mobile number (e.g., 9822921164 or +91 9822921164).",
    }),
  email: z
    .string()
    .trim()
    .email(
      "Please enter a valid email address so we can send your request summary."
    )
    .max(150, "Email address is too long."),
  deviceType: z.enum(DEVICE_TYPES, {
    message: "Please select your device type.",
  }),
  brand: z
    .string()
    .trim()
    .max(60, "Brand name must be 60 characters or fewer.")
    .optional()
    .or(z.literal("")),
  serviceRequired: z
    .string()
    .trim()
    .refine((val) => VALID_SERVICE_TITLES.includes(val), {
      message: "Please select the required service.",
    }),
  problemDescription: z
    .string()
    .trim()
    .min(10, "Please describe the issue in at least 10 characters.")
    .max(1500, "Problem description must be 1500 characters or fewer."),
  preferredDate: z
    .string()
    .trim()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Please choose a valid preferred date.")
    .refine((val) => val >= getTodayIstDateString(), {
      message: "Preferred appointment date cannot be in the past.",
    }),
  preferredTime: z
    .string()
    .trim()
    .refine((val) => VALID_TIME_SLOTS.includes(val), {
      message: "Please choose a preferred appointment time.",
    }),
  additionalNotes: z
    .string()
    .trim()
    .max(800, "Additional notes must be 800 characters or fewer.")
    .optional()
    .or(z.literal("")),
  website: z.string().max(200).optional().or(z.literal("")),
  submissionId: z.string().max(100).optional(),
});

export type AppointmentValidatedInput = z.infer<typeof appointmentSchema>;
