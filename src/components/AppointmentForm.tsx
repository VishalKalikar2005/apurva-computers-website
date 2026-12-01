"use client";

import {
  useState,
  useRef,
  useImperativeHandle,
  type FormEvent,
  type Ref,
} from "react";
import {
  CalendarCheck,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Phone,
  ShieldCheck,
  Clock,
  Mail,
  ChevronDown,
} from "lucide-react";
import {
  BUSINESS_CONFIG,
  DEVICE_TYPES,
  PREFERRED_TIME_SLOTS,
  SERVICES,
} from "@/config/business";
import {
  appointmentSchema,
  getTodayIstDateString,
} from "@/lib/validation";
import type {
  AppointmentApiError,
  AppointmentApiSuccess,
  DeviceType,
} from "@/types/appointment";
import { Reveal } from "@/components/MotionProvider";

export interface AppointmentFormHandle {
  selectService: (serviceTitle: string) => void;
}

interface AppointmentFormProps {
  ref?: Ref<AppointmentFormHandle>;
}

interface FormState {
  fullName: string;
  mobileNumber: string;
  email: string;
  deviceType: DeviceType | "";
  brand: string;
  serviceRequired: string;
  problemDescription: string;
  preferredDate: string;
  preferredTime: string;
  additionalNotes: string;
  website: string; // honeypot
}

function createInitialFormState(): FormState {
  return {
    fullName: "",
    mobileNumber: "",
    email: "",
    deviceType: "",
    brand: "",
    serviceRequired: "",
    problemDescription: "",
    preferredDate: "",
    preferredTime: "",
    additionalNotes: "",
    website: "",
  };
}

function createSubmissionToken(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `acl-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

export function AppointmentForm({ ref }: AppointmentFormProps) {
  const [minDate] = useState<string>(() => getTodayIstDateString());
  const [form, setForm] = useState<FormState>(() => createInitialFormState());
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedResult, setSubmittedResult] =
    useState<AppointmentApiSuccess | null>(null);

  const submissionTokenRef = useRef<string>(createSubmissionToken());

  useImperativeHandle(ref, () => ({
    selectService(serviceTitle: string) {
      setSubmittedResult(null);
      setSubmitError(null);
      setForm((prev) => ({
        ...prev,
        serviceRequired: serviceTitle,
      }));
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next.serviceRequired;
        return next;
      });
    },
  }));

  const updateField = <K extends keyof FormState>(
    key: K,
    value: FormState[K]
  ) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (fieldErrors[key]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
    if (submitError) {
      setSubmitError(null);
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting) return;

    setSubmitError(null);

    const parsed = appointmentSchema.safeParse({
      ...form,
      submissionId: submissionTokenRef.current,
    });

    if (!parsed.success) {
      const nextErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] ?? "form");
        if (!nextErrors[key]) {
          nextErrors[key] = issue.message;
        }
      }
      setFieldErrors(nextErrors);
      setSubmitError(
        "Please review the highlighted fields before submitting your appointment request."
      );
      return;
    }

    setFieldErrors({});
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/appointments", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(parsed.data),
      });

      const data = (await response.json()) as
        | AppointmentApiSuccess
        | AppointmentApiError;

      if (!response.ok || !data.success) {
        const errData = data as AppointmentApiError;
        if (errData.fieldErrors) {
          setFieldErrors(errData.fieldErrors);
        }
        // Keep customer form values intact when submission fails
        setSubmitError(
          errData.error ||
            "Sorry, we could not process your request right now. Please try again or contact us directly at +91 9822921164."
        );
        return;
      }

      // Clear the form only after successful processing
      setSubmittedResult(data);
      submissionTokenRef.current = createSubmissionToken();
      setForm(createInitialFormState());
    } catch {
      setSubmitError(
        "Sorry, we could not process your request right now. Please try again or contact us directly at +91 9822921164."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleResetSuccess = () => {
    setSubmittedResult(null);
    setSubmitError(null);
    setFieldErrors({});
    submissionTokenRef.current = createSubmissionToken();
  };

  const baseInputClass =
    "block w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-[#0B1324] placeholder:text-slate-400 transition-colors focus:outline-none focus:ring-2";
  const validBorderClass =
    "border-slate-300 focus:border-sky-500 focus:ring-sky-100";
  const errorBorderClass =
    "border-rose-400 focus:border-rose-500 focus:ring-rose-200";

  return (
    <section
      id="appointment"
      className="border-b border-slate-200/80 bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Context & Reassurance Column */}
          <Reveal className="min-w-0 lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-widest text-sky-700">
              Appointment Request
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-jakarta)] text-3xl font-bold tracking-tight text-[#0B1324] sm:text-4xl">
              Book a Repair Appointment
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Share your device details and preferred visit slot. Submitting
              this form creates an appointment request—our team will contact you
              shortly to confirm your appointment.
            </p>

            <div className="mt-8 space-y-4">
              <div className="flex items-start gap-3.5 rounded-xl border border-slate-200 bg-[#F8FAFC] p-4">
                <Clock
                  className="mt-0.5 h-5 w-5 shrink-0 text-sky-600"
                  aria-hidden="true"
                />
                <div className="min-w-0">
                  <h3 className="text-sm font-semibold text-[#0B1324]">
                    Confirmation by Call or Email
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">
                    Every request begins in PENDING status and is reviewed by
                    our service desk before confirming your slot.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 rounded-xl border border-slate-200 bg-[#F8FAFC] p-4">
                <ShieldCheck
                  className="mt-0.5 h-5 w-5 shrink-0 text-sky-600"
                  aria-hidden="true"
                />
                <div className="min-w-0">
                  <h3 className="text-sm font-semibold text-[#0B1324]">
                    Transparent Diagnosis First
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">
                    We inspect your device at our Katraj electronics laboratory
                    and discuss the repair details with you first.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 rounded-xl border border-sky-200 bg-sky-50/60 p-4">
                <Phone
                  className="mt-0.5 h-5 w-5 shrink-0 text-sky-700"
                  aria-hidden="true"
                />
                <div className="min-w-0">
                  <h3 className="text-sm font-semibold text-[#0B1324]">
                    Prefer Speaking Directly?
                  </h3>
                  <p className="mt-1 text-xs text-slate-600">
                    Call{" "}
                    <a
                      href={BUSINESS_CONFIG.phoneHref}
                      className="font-semibold text-sky-700 underline underline-offset-2 hover:text-sky-900"
                    >
                      {BUSINESS_CONFIG.phoneDisplay}
                    </a>{" "}
                    for immediate assistance.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right Form Card */}
          <Reveal delay={0.08} className="min-w-0 lg:col-span-7">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_12px_40px_rgba(11,19,36,0.06)] sm:p-8">
              {submittedResult ? (
                <div role="status" aria-live="polite" className="space-y-6">
                  <div className="flex items-start gap-3.5 rounded-xl border border-emerald-200 bg-emerald-50/70 p-5">
                    <CheckCircle2
                      className="mt-0.5 h-6 w-6 shrink-0 text-emerald-700"
                      aria-hidden="true"
                    />
                    <div className="min-w-0">
                      <p className="text-xs font-semibold uppercase tracking-wider text-emerald-800">
                        Reference ID:{" "}
                        {submittedResult.appointment.appointmentId}
                      </p>
                      <h3 className="mt-1 font-[family-name:var(--font-jakarta)] text-lg font-bold text-[#0B1324]">
                        Appointment Request Submitted
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-700">
                        Your appointment request has been successfully
                        submitted! Our team will contact you shortly to confirm
                        your appointment.
                      </p>
                    </div>
                  </div>

                  {/* Separate & Honest Email Delivery Status Feedback */}
                  <div
                    className={`flex items-start gap-3 rounded-lg border px-4 py-3 text-xs leading-relaxed ${
                      submittedResult.emailStatus.businessEmailSent &&
                      submittedResult.emailStatus.customerEmailSent
                        ? "border-sky-200 bg-sky-50 text-sky-950"
                        : "border-amber-200 bg-amber-50 text-amber-950"
                    }`}
                  >
                    <Mail
                      className="mt-0.5 h-4 w-4 shrink-0"
                      aria-hidden="true"
                    />
                    <div className="space-y-1">
                      {submittedResult.emailStatus.businessEmailSent &&
                      submittedResult.emailStatus.customerEmailSent ? (
                        <p>
                          Our team has been notified and a confirmation summary
                          has been sent to{" "}
                          <span className="font-semibold break-all">
                            {submittedResult.appointment.email}
                          </span>
                          .
                        </p>
                      ) : submittedResult.emailStatus.businessEmailSent ? (
                        <p>
                          Your request was saved and our team has been notified,
                          though we could not deliver an automated confirmation
                          email to{" "}
                          <span className="font-semibold break-all">
                            {submittedResult.appointment.email}
                          </span>{" "}
                          right now. Please note your Appointment ID:{" "}
                          <span className="font-semibold">
                            {submittedResult.appointment.appointmentId}
                          </span>
                          .
                        </p>
                      ) : (
                        <p>
                          Your appointment request was saved in our records,
                          though automated email notifications could not be
                          delivered right now. Please save your Appointment ID{" "}
                          <span className="font-semibold">
                            {submittedResult.appointment.appointmentId}
                          </span>{" "}
                          or call {BUSINESS_CONFIG.phoneDisplay}.
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Required Summary Details */}
                  <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-5">
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Appointment Request Summary
                    </h4>
                    <dl className="mt-4 grid grid-cols-1 gap-x-6 gap-y-3.5 text-sm sm:grid-cols-2">
                      <div>
                        <dt className="text-xs text-slate-500">
                          Appointment Reference ID
                        </dt>
                        <dd className="font-semibold text-[#0B1324]">
                          {submittedResult.appointment.appointmentId}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs text-slate-500">
                          Appointment Status
                        </dt>
                        <dd className="mt-0.5 inline-flex items-center rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-semibold text-amber-900">
                          {submittedResult.appointment.appointmentStatus}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs text-slate-500">
                          Selected Service
                        </dt>
                        <dd className="font-medium text-[#0B1324]">
                          {submittedResult.appointment.serviceRequired}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs text-slate-500">Device</dt>
                        <dd className="font-medium text-[#0B1324]">
                          {submittedResult.appointment.deviceType}
                          {submittedResult.appointment.brand
                            ? ` (${submittedResult.appointment.brand})`
                            : ""}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs text-slate-500">
                          Preferred Appointment Date
                        </dt>
                        <dd className="font-medium text-[#0B1324]">
                          {submittedResult.appointment.preferredDate}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs text-slate-500">
                          Preferred Appointment Time
                        </dt>
                        <dd className="font-medium text-[#0B1324]">
                          {submittedResult.appointment.preferredTime}
                        </dd>
                      </div>
                    </dl>
                  </div>

                  <button
                    type="button"
                    onClick={handleResetSuccess}
                    className="inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-[#0B1324] transition-colors hover:bg-slate-50 cursor-pointer"
                  >
                    Submit Another Request
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="space-y-5"
                  aria-label="Appointment Booking Form"
                >
                  {/* Honeypot field for spam bots */}
                  <div className="sr-only" aria-hidden="true">
                    <label htmlFor="website">Leave this field blank</label>
                    <input
                      id="website"
                      name="website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={form.website}
                      onChange={(e) => updateField("website", e.target.value)}
                    />
                  </div>

                  {submitError && (
                    <div
                      role="alert"
                      className="flex items-start gap-3 rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-900"
                    >
                      <AlertCircle
                        className="mt-0.5 h-5 w-5 shrink-0 text-rose-600"
                        aria-hidden="true"
                      />
                      <div className="min-w-0">
                        <p className="font-medium">{submitError}</p>
                        <p className="mt-1 text-xs text-rose-800">
                          Direct helpline:{" "}
                          <a
                            href={BUSINESS_CONFIG.phoneHref}
                            className="font-semibold underline"
                          >
                            {BUSINESS_CONFIG.phoneDisplay}
                          </a>
                        </p>
                      </div>
                    </div>
                  )}

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div className="min-w-0">
                      <label
                        htmlFor="fullName"
                        className="block text-sm font-medium text-[#0B1324]"
                      >
                        Full Name <span className="text-rose-600">*</span>
                      </label>
                      <input
                        id="fullName"
                        name="fullName"
                        type="text"
                        required
                        autoComplete="name"
                        placeholder="Enter your full name"
                        value={form.fullName}
                        onChange={(e) =>
                          updateField("fullName", e.target.value)
                        }
                        aria-invalid={Boolean(fieldErrors.fullName)}
                        aria-describedby={
                          fieldErrors.fullName ? "fullName-error" : undefined
                        }
                        className={`mt-1.5 ${baseInputClass} ${
                          fieldErrors.fullName
                            ? errorBorderClass
                            : validBorderClass
                        }`}
                      />
                      {fieldErrors.fullName && (
                        <p
                          id="fullName-error"
                          className="mt-1.5 text-xs text-rose-600"
                        >
                          {fieldErrors.fullName}
                        </p>
                      )}
                    </div>

                    <div className="min-w-0">
                      <label
                        htmlFor="mobileNumber"
                        className="block text-sm font-medium text-[#0B1324]"
                      >
                        Mobile Number <span className="text-rose-600">*</span>
                      </label>
                      <input
                        id="mobileNumber"
                        name="mobileNumber"
                        type="tel"
                        required
                        autoComplete="tel"
                        inputMode="tel"
                        placeholder="10-digit Indian mobile number"
                        value={form.mobileNumber}
                        onChange={(e) =>
                          updateField("mobileNumber", e.target.value)
                        }
                        aria-invalid={Boolean(fieldErrors.mobileNumber)}
                        aria-describedby={
                          fieldErrors.mobileNumber
                            ? "mobileNumber-error"
                            : undefined
                        }
                        className={`mt-1.5 ${baseInputClass} ${
                          fieldErrors.mobileNumber
                            ? errorBorderClass
                            : validBorderClass
                        }`}
                      />
                      {fieldErrors.mobileNumber && (
                        <p
                          id="mobileNumber-error"
                          className="mt-1.5 text-xs text-rose-600"
                        >
                          {fieldErrors.mobileNumber}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="min-w-0">
                    <label
                      htmlFor="email"
                      className="block text-sm font-medium text-[#0B1324]"
                    >
                      Email Address <span className="text-rose-600">*</span>
                      <span className="ml-1.5 text-xs font-normal text-slate-500">
                        (for automated request summary)
                      </span>
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      placeholder="Enter your email address"
                      value={form.email}
                      onChange={(e) => updateField("email", e.target.value)}
                      aria-invalid={Boolean(fieldErrors.email)}
                      aria-describedby={
                        fieldErrors.email ? "email-error" : undefined
                      }
                      className={`mt-1.5 ${baseInputClass} ${
                        fieldErrors.email ? errorBorderClass : validBorderClass
                      }`}
                    />
                    {fieldErrors.email && (
                      <p
                        id="email-error"
                        className="mt-1.5 text-xs text-rose-600"
                      >
                        {fieldErrors.email}
                      </p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div className="min-w-0">
                      <label
                        htmlFor="deviceType"
                        className="block text-sm font-medium text-[#0B1324]"
                      >
                        Device Type <span className="text-rose-600">*</span>
                      </label>
                      <div className="relative mt-1.5">
                        <select
                          id="deviceType"
                          name="deviceType"
                          required
                          value={form.deviceType}
                          onChange={(e) =>
                            updateField(
                              "deviceType",
                              e.target.value as DeviceType | ""
                            )
                          }
                          aria-invalid={Boolean(fieldErrors.deviceType)}
                          aria-describedby={
                            fieldErrors.deviceType
                              ? "deviceType-error"
                              : undefined
                          }
                          className={`acl-select block h-[42px] w-full appearance-none rounded-lg border bg-white py-2 pl-3.5 pr-10 text-sm focus:outline-none focus:ring-2 ${
                            form.deviceType === ""
                              ? "text-slate-400"
                              : "text-[#0B1324]"
                          } ${
                            fieldErrors.deviceType
                              ? errorBorderClass
                              : validBorderClass
                          }`}
                        >
                          <option value="">Select device type</option>
                          {DEVICE_TYPES.map((type) => (
                            <option
                              key={type}
                              value={type}
                              className="text-[#0B1324]"
                            >
                              {type}
                            </option>
                          ))}
                        </select>
                        <ChevronDown
                          className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500"
                          aria-hidden="true"
                        />
                      </div>
                      {fieldErrors.deviceType && (
                        <p
                          id="deviceType-error"
                          className="mt-1.5 text-xs text-rose-600"
                        >
                          {fieldErrors.deviceType}
                        </p>
                      )}
                    </div>

                    <div className="min-w-0">
                      <label
                        htmlFor="brand"
                        className="block text-sm font-medium text-[#0B1324]"
                      >
                        Brand{" "}
                        <span className="text-xs font-normal text-slate-500">
                          (optional)
                        </span>
                      </label>
                      <input
                        id="brand"
                        name="brand"
                        type="text"
                        placeholder="Device brand (if known)"
                        value={form.brand}
                        onChange={(e) => updateField("brand", e.target.value)}
                        className={`mt-1.5 ${baseInputClass} ${validBorderClass}`}
                      />
                    </div>
                  </div>

                  <div className="min-w-0">
                    <label
                      htmlFor="serviceRequired"
                      className="block text-sm font-medium text-[#0B1324]"
                    >
                      Service Required <span className="text-rose-600">*</span>
                    </label>
                    <div className="relative mt-1.5">
                      <select
                        id="serviceRequired"
                        name="serviceRequired"
                        required
                        value={form.serviceRequired}
                        onChange={(e) =>
                          updateField("serviceRequired", e.target.value)
                        }
                        aria-invalid={Boolean(fieldErrors.serviceRequired)}
                        aria-describedby={
                          fieldErrors.serviceRequired
                            ? "serviceRequired-error"
                            : undefined
                        }
                        className={`acl-select block h-[42px] w-full appearance-none rounded-lg border bg-white py-2 pl-3.5 pr-10 text-sm focus:outline-none focus:ring-2 ${
                          form.serviceRequired === ""
                            ? "text-slate-400"
                            : "text-[#0B1324]"
                        } ${
                          fieldErrors.serviceRequired
                            ? errorBorderClass
                            : validBorderClass
                        }`}
                      >
                        <option value="">Select a repair service</option>
                        {SERVICES.map((service) => (
                          <option
                            key={service.id}
                            value={service.title}
                            className="text-[#0B1324]"
                          >
                            {service.title}
                          </option>
                        ))}
                      </select>
                      <ChevronDown
                        className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500"
                        aria-hidden="true"
                      />
                    </div>
                    {fieldErrors.serviceRequired && (
                      <p
                        id="serviceRequired-error"
                        className="mt-1.5 text-xs text-rose-600"
                      >
                        {fieldErrors.serviceRequired}
                      </p>
                    )}
                  </div>

                  <div className="min-w-0">
                    <label
                      htmlFor="problemDescription"
                      className="block text-sm font-medium text-[#0B1324]"
                    >
                      Problem Description{" "}
                      <span className="text-rose-600">*</span>
                    </label>
                    <textarea
                      id="problemDescription"
                      name="problemDescription"
                      rows={3}
                      required
                      placeholder="Describe the issue you are experiencing with your device"
                      value={form.problemDescription}
                      onChange={(e) =>
                        updateField("problemDescription", e.target.value)
                      }
                      aria-invalid={Boolean(fieldErrors.problemDescription)}
                      aria-describedby={
                        fieldErrors.problemDescription
                          ? "problemDescription-error"
                          : undefined
                      }
                      className={`mt-1.5 ${baseInputClass} ${
                        fieldErrors.problemDescription
                          ? errorBorderClass
                          : validBorderClass
                      }`}
                    />
                    {fieldErrors.problemDescription && (
                      <p
                        id="problemDescription-error"
                        className="mt-1.5 text-xs text-rose-600"
                      >
                        {fieldErrors.problemDescription}
                      </p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div className="min-w-0">
                      <label
                        htmlFor="preferredDate"
                        className="block text-sm font-medium text-[#0B1324]"
                      >
                        Preferred Appointment Date{" "}
                        <span className="text-rose-600">*</span>
                      </label>
                      <input
                        id="preferredDate"
                        name="preferredDate"
                        type="date"
                        required
                        min={minDate}
                        value={form.preferredDate}
                        onChange={(e) =>
                          updateField("preferredDate", e.target.value)
                        }
                        aria-invalid={Boolean(fieldErrors.preferredDate)}
                        aria-describedby={
                          fieldErrors.preferredDate
                            ? "preferredDate-error"
                            : undefined
                        }
                        className={`mt-1.5 block h-[42px] w-full rounded-lg border bg-white px-3.5 py-2 text-sm text-[#0B1324] focus:outline-none focus:ring-2 ${
                          fieldErrors.preferredDate
                            ? errorBorderClass
                            : validBorderClass
                        }`}
                      />
                      {fieldErrors.preferredDate && (
                        <p
                          id="preferredDate-error"
                          className="mt-1.5 text-xs text-rose-600"
                        >
                          {fieldErrors.preferredDate}
                        </p>
                      )}
                    </div>

                    <div className="min-w-0">
                      <label
                        htmlFor="preferredTime"
                        className="block text-sm font-medium text-[#0B1324]"
                      >
                        Preferred Appointment Time{" "}
                        <span className="text-rose-600">*</span>
                      </label>
                      <div className="relative mt-1.5">
                        <select
                          id="preferredTime"
                          name="preferredTime"
                          required
                          value={form.preferredTime}
                          onChange={(e) =>
                            updateField("preferredTime", e.target.value)
                          }
                          aria-invalid={Boolean(fieldErrors.preferredTime)}
                          aria-describedby={
                            fieldErrors.preferredTime
                              ? "preferredTime-error"
                              : undefined
                          }
                          className={`acl-select block h-[42px] w-full appearance-none rounded-lg border bg-white py-2 pl-3.5 pr-10 text-sm focus:outline-none focus:ring-2 ${
                            form.preferredTime === ""
                              ? "text-slate-400"
                              : "text-[#0B1324]"
                          } ${
                            fieldErrors.preferredTime
                              ? errorBorderClass
                              : validBorderClass
                          }`}
                        >
                          <option value="">Select preferred time slot</option>
                          {PREFERRED_TIME_SLOTS.map((slot) => (
                            <option
                              key={slot}
                              value={slot}
                              className="text-[#0B1324]"
                            >
                              {slot}
                            </option>
                          ))}
                        </select>
                        <ChevronDown
                          className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500"
                          aria-hidden="true"
                        />
                      </div>
                      {fieldErrors.preferredTime && (
                        <p
                          id="preferredTime-error"
                          className="mt-1.5 text-xs text-rose-600"
                        >
                          {fieldErrors.preferredTime}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="min-w-0">
                    <label
                      htmlFor="additionalNotes"
                      className="block text-sm font-medium text-[#0B1324]"
                    >
                      Additional Notes{" "}
                      <span className="text-xs font-normal text-slate-500">
                        (optional)
                      </span>
                    </label>
                    <textarea
                      id="additionalNotes"
                      name="additionalNotes"
                      rows={2}
                      placeholder="Any additional information you would like to share"
                      value={form.additionalNotes}
                      onChange={(e) =>
                        updateField("additionalNotes", e.target.value)
                      }
                      className={`mt-1.5 ${baseInputClass} ${validBorderClass}`}
                    />
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="inline-flex min-h-[46px] w-full items-center justify-center gap-2.5 rounded-lg bg-[#0284c7] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_6px_20px_rgba(2,132,199,0.22)] transition-all hover:bg-[#0369a1] disabled:cursor-not-allowed disabled:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500 cursor-pointer"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2
                            className="h-4 w-4 animate-spin"
                            aria-hidden="true"
                          />
                          <span>Submitting Request...</span>
                        </>
                      ) : (
                        <>
                          <CalendarCheck
                            className="h-4 w-4"
                            aria-hidden="true"
                          />
                          <span>Submit Appointment Request</span>
                        </>
                      )}
                    </button>
                    <p className="mt-2.5 text-center text-xs text-slate-500">
                      By submitting, you agree to our{" "}
                      <a
                        href="/privacy-policy"
                        className="font-medium text-slate-700 underline underline-offset-2 hover:text-[#0B1324]"
                      >
                        Privacy Policy
                      </a>{" "}
                      regarding appointment enquiry handling.
                    </p>
                  </div>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
