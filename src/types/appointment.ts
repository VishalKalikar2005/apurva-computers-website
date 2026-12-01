import type { DEVICE_TYPES, PREFERRED_TIME_SLOTS } from "@/config/business";

export type DeviceType = (typeof DEVICE_TYPES)[number];
export type PreferredTimeSlot = (typeof PREFERRED_TIME_SLOTS)[number];

export type AppointmentStatus =
  | "PENDING"
  | "CONTACTED"
  | "CONFIRMED"
  | "COMPLETED"
  | "CANCELLED";

export interface AppointmentRequestPayload {
  fullName: string;
  mobileNumber: string;
  email: string;
  deviceType: DeviceType;
  brand?: string;
  serviceRequired: string;
  problemDescription: string;
  preferredDate: string;
  preferredTime: string;
  additionalNotes?: string;
  /** Honeypot spam-trap field; must remain empty. */
  website?: string;
  /** Client-generated request token to prevent accidental duplicate submissions. */
  submissionId?: string;
}

export interface AppointmentRecord {
  id: string;
  referenceCode: string;
  fullName: string;
  mobileNumber: string;
  email: string;
  deviceType: DeviceType;
  brand: string | null;
  serviceRequired: string;
  problemDescription: string;
  preferredDate: string;
  preferredTime: string;
  additionalNotes: string | null;
  status: AppointmentStatus;
  createdAt: string;
}

export interface EmailDeliveryStatus {
  businessEmailSent?: boolean;
  businessEmailStatus?: string;
  customerEmailSent?: boolean;
  customerEmailStatus?: string;
  /** @deprecated Legacy Resend compatibility fields */
  ownerNotified?: boolean;
  /** @deprecated Legacy Resend compatibility fields */
  customerConfirmationSent?: boolean;
  warning?: string;
}

export interface AppointmentApiSuccess {
  success: true;
  message: string;
  duplicatePrevented: boolean;
  appointment: {
    appointmentId: string;
    submissionTimestamp: string;
    fullName: string;
    mobileNumber: string;
    email: string;
    deviceType: DeviceType;
    brand: string | null;
    serviceRequired: string;
    problemDescription: string;
    preferredDate: string;
    preferredTime: string;
    additionalNotes: string | null;
    appointmentStatus: AppointmentStatus;
  };
  emailStatus: EmailDeliveryStatus;
}

export interface AppointmentApiError {
  success: false;
  error: string;
  code?: string;
  fieldErrors?: Record<string, string>;
}
