import { Resend } from "resend";
import { BUSINESS_CONFIG } from "@/config/business";
import type { AppointmentRecord, EmailDeliveryStatus } from "@/types/appointment";

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function isResendConfigured(): boolean {
  return Boolean(
    process.env.RESEND_API_KEY?.trim() && process.env.EMAIL_FROM?.trim()
  );
}

function buildDetailRows(appointment: AppointmentRecord): Array<[string, string]> {
  return [
    ["Reference ID", appointment.referenceCode],
    ["Customer Name", appointment.fullName],
    ["Phone Number", appointment.mobileNumber],
    ["Email", appointment.email],
    ["Device Type", appointment.deviceType],
    ["Brand", appointment.brand || "Not specified"],
    ["Selected Service", appointment.serviceRequired],
    ["Problem Description", appointment.problemDescription],
    ["Preferred Date", appointment.preferredDate],
    ["Preferred Time", appointment.preferredTime],
    ["Additional Notes", appointment.additionalNotes || "None"],
    ["Request Status", `${appointment.status} (Awaiting confirmation call)`],
  ];
}

function renderDetailTableHtml(rows: Array<[string, string]>): string {
  const rowHtml = rows
    .map(
      ([label, value]) => `
        <tr>
          <td style="padding: 10px 12px; border-bottom: 1px solid #e2e8f0; width: 170px; font-weight: 600; color: #334155; font-size: 13px; vertical-align: top;">
            ${escapeHtml(label)}
          </td>
          <td style="padding: 10px 12px; border-bottom: 1px solid #e2e8f0; color: #0f172a; font-size: 14px; vertical-align: top;">
            ${escapeHtml(value)}
          </td>
        </tr>
      `
    )
    .join("");

  return `
    <table style="width: 100%; border-collapse: collapse; border: 1px solid #e2e8f0; border-radius: 8px; overflow: hidden; background-color: #ffffff;">
      <tbody>
        ${rowHtml}
      </tbody>
    </table>
  `;
}

function renderDetailText(rows: Array<[string, string]>): string {
  return rows.map(([label, value]) => `${label}: ${value}`).join("\n");
}

function buildOwnerEmailContent(appointment: AppointmentRecord) {
  const rows = buildDetailRows(appointment);
  const subject = "New Appointment Request – Apurva Computers & Laptops";

  const html = `
    <div style="font-family: Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background-color: #f8fafc; padding: 24px; color: #0f172a;">
      <div style="max-width: 620px; margin: 0 auto; background-color: #ffffff; border: 1px solid #e2e8f0; border-radius: 12px; overflow: hidden;">
        <div style="background-color: #0b1324; padding: 20px 24px; color: #ffffff;">
          <p style="margin: 0; font-size: 12px; letter-spacing: 0.08em; text-transform: uppercase; color: #38bdf8; font-weight: 600;">
            Apurva Computers &amp; Laptops (ACL)
          </p>
          <h1 style="margin: 6px 0 0; font-size: 20px; font-weight: 700;">
            New Appointment Request
          </h1>
        </div>
        <div style="padding: 24px;">
          <p style="margin: 0 0 16px; font-size: 14px; line-height: 1.6; color: #334155;">
            A new repair appointment request has been submitted on the website. Please review the details below and contact the customer to confirm.
          </p>
          ${renderDetailTableHtml(rows)}
          <p style="margin: 20px 0 0; font-size: 12px; color: #64748b;">
            Submitted at: ${escapeHtml(appointment.createdAt)}
          </p>
        </div>
      </div>
    </div>
  `;

  const text = [
    "New Appointment Request – Apurva Computers & Laptops",
    "",
    renderDetailText(rows),
    "",
    `Submitted at: ${appointment.createdAt}`,
  ].join("\n");

  return { subject, html, text };
}

function buildCustomerEmailContent(appointment: AppointmentRecord) {
  const rows = buildDetailRows(appointment);
  const subject = "We Received Your Appointment Request – ACL";

  const html = `
    <div style="font-family: Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background-color: #f8fafc; padding: 24px; color: #0f172a;">
      <div style="max-width: 620px; margin: 0 auto; background-color: #ffffff; border: 1px solid #e2e8f0; border-radius: 12px; overflow: hidden;">
        <div style="background-color: #0b1324; padding: 20px 24px; color: #ffffff;">
          <p style="margin: 0; font-size: 12px; letter-spacing: 0.08em; text-transform: uppercase; color: #38bdf8; font-weight: 600;">
            Apurva Computers &amp; Laptops (ACL)
          </p>
          <h1 style="margin: 6px 0 0; font-size: 20px; font-weight: 700;">
            Appointment Request Received
          </h1>
        </div>
        <div style="padding: 24px; font-size: 14px; line-height: 1.65; color: #334155;">
          <p style="margin: 0 0 12px;">Hello ${escapeHtml(appointment.fullName)},</p>
          <p style="margin: 0 0 12px;">Thank you for choosing Apurva Computers &amp; Laptops!</p>
          <p style="margin: 0 0 18px;">
            We have successfully received your appointment request. Our team will review your requirements and contact you shortly to confirm the appointment.
          </p>
          <p style="margin: 0 0 10px; font-weight: 600; color: #0b1324;">
            Here are your submitted details:
          </p>
          ${renderDetailTableHtml(rows)}
          <p style="margin: 18px 0 12px;">
            For immediate assistance, contact us at <a href="${BUSINESS_CONFIG.phoneHref}" style="color: #0284c7; font-weight: 600; text-decoration: none;">${BUSINESS_CONFIG.phoneDisplay}</a>.
          </p>
          <p style="margin: 0 0 16px;">Thank you for trusting ACL!</p>
          <p style="margin: 0; color: #0b1324; font-weight: 600;">
            Regards,<br />
            Apurva Computers &amp; Laptops<br />
            <span style="font-weight: 400; color: #64748b;">Katraj, Pune.</span>
          </p>
        </div>
      </div>
    </div>
  `;

  const text = [
    `Hello ${appointment.fullName},`,
    "",
    "Thank you for choosing Apurva Computers & Laptops!",
    "",
    "We have successfully received your appointment request. Our team will review your requirements and contact you shortly to confirm the appointment.",
    "",
    "Here are your submitted details:",
    "",
    renderDetailText(rows),
    "",
    `For immediate assistance, contact us at ${BUSINESS_CONFIG.phoneDisplay}.`,
    "",
    "Thank you for trusting ACL!",
    "",
    "Regards,",
    "Apurva Computers & Laptops",
    "Katraj, Pune.",
  ].join("\n");

  return { subject, html, text };
}

export async function sendAppointmentEmails(
  appointment: AppointmentRecord
): Promise<EmailDeliveryStatus> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const fromAddress = process.env.EMAIL_FROM?.trim();
  const ownerEmail = process.env.OWNER_NOTIFICATION_EMAIL?.trim();

  if (!apiKey || !fromAddress) {
    return {
      ownerNotified: false,
      customerConfirmationSent: false,
      warning:
        "Email service credentials (RESEND_API_KEY / EMAIL_FROM) are not configured.",
    };
  }

  const resend = new Resend(apiKey);
  const customerContent = buildCustomerEmailContent(appointment);

  const ownerPromise = ownerEmail
    ? (() => {
        const ownerContent = buildOwnerEmailContent(appointment);
        return resend.emails.send({
          from: fromAddress,
          to: ownerEmail,
          replyTo: appointment.email,
          subject: ownerContent.subject,
          html: ownerContent.html,
          text: ownerContent.text,
        });
      })()
    : Promise.resolve({
        data: null,
        error: { message: "OWNER_NOTIFICATION_EMAIL not configured" },
      });

  const customerPromise = resend.emails.send({
    from: fromAddress,
    to: appointment.email,
    ...(ownerEmail ? { replyTo: ownerEmail } : {}),
    subject: customerContent.subject,
    html: customerContent.html,
    text: customerContent.text,
  });

  const [ownerResult, customerResult] = await Promise.allSettled([
    ownerPromise,
    customerPromise,
  ]);

  const ownerNotified =
    ownerResult.status === "fulfilled" && !ownerResult.value.error;
  const customerConfirmationSent =
    customerResult.status === "fulfilled" && !customerResult.value.error;

  if (!ownerNotified || !customerConfirmationSent) {
    const ownerErr =
      ownerResult.status === "rejected"
        ? String(ownerResult.reason)
        : ownerResult.value.error?.message;
    const customerErr =
      customerResult.status === "rejected"
        ? String(customerResult.reason)
        : customerResult.value.error?.message;

    console.error("[ACL Email Delivery Warning]", {
      ownerNotified,
      ownerErr,
      customerConfirmationSent,
      customerErr,
    });

    return {
      ownerNotified,
      customerConfirmationSent,
      warning:
        "One or more email notifications could not be delivered right now.",
    };
  }

  return {
    ownerNotified: true,
    customerConfirmationSent: true,
  };
}
