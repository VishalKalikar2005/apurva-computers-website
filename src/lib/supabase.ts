import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import type { AppointmentRecord, DeviceType } from "@/types/appointment";

interface AppointmentInsertRow {
  reference_code: string;
  submission_id: string | null;
  full_name: string;
  mobile_number: string;
  email: string;
  device_type: DeviceType;
  brand: string | null;
  service_required: string;
  problem_description: string;
  preferred_date: string;
  preferred_time: string;
  additional_notes: string | null;
  status: "Pending";
}

interface SupabaseAppointmentRow {
  id: string;
  reference_code: string;
  full_name: string;
  mobile_number: string;
  email: string;
  device_type: DeviceType;
  brand: string | null;
  service_required: string;
  problem_description: string;
  preferred_date: string;
  preferred_time: string;
  additional_notes: string | null;
  status: AppointmentRecord["status"];
  created_at: string;
}

export function isSupabaseConfigured(): boolean {
  return Boolean(
    process.env.SUPABASE_URL?.trim() &&
      process.env.SUPABASE_SERVICE_ROLE_KEY?.trim()
  );
}

function getSupabaseAdminClient(): SupabaseClient {
  const url = process.env.SUPABASE_URL?.trim();
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();

  if (!url || !serviceKey) {
    throw new Error(
      "Supabase credentials (SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY) are not configured."
    );
  }

  return createClient(url, serviceKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });
}

function mapRowToRecord(row: SupabaseAppointmentRow): AppointmentRecord {
  return {
    id: row.id,
    referenceCode: row.reference_code,
    fullName: row.full_name,
    mobileNumber: row.mobile_number,
    email: row.email,
    deviceType: row.device_type,
    brand: row.brand,
    serviceRequired: row.service_required,
    problemDescription: row.problem_description,
    preferredDate: row.preferred_date,
    preferredTime: row.preferred_time,
    additionalNotes: row.additional_notes,
    status: row.status,
    createdAt: row.created_at,
  };
}

export async function findAppointmentBySubmissionId(
  submissionId: string
): Promise<AppointmentRecord | null> {
  const supabase = getSupabaseAdminClient();
  const { data, error } = await supabase
    .from("appointments")
    .select(
      "id, reference_code, full_name, mobile_number, email, device_type, brand, service_required, problem_description, preferred_date, preferred_time, additional_notes, status, created_at"
    )
    .eq("submission_id", submissionId)
    .maybeSingle<SupabaseAppointmentRow>();

  if (error) {
    throw new Error(`Database lookup failed: ${error.message}`);
  }

  return data ? mapRowToRecord(data) : null;
}

export async function insertAppointment(
  input: AppointmentInsertRow
): Promise<AppointmentRecord> {
  const supabase = getSupabaseAdminClient();

  const { data, error } = await supabase
    .from("appointments")
    .insert(input)
    .select(
      "id, reference_code, full_name, mobile_number, email, device_type, brand, service_required, problem_description, preferred_date, preferred_time, additional_notes, status, created_at"
    )
    .single<SupabaseAppointmentRow>();

  if (error || !data) {
    throw new Error(
      `Failed to save appointment request: ${error?.message || "Unknown database error"}`
    );
  }

  return mapRowToRecord(data);
}
