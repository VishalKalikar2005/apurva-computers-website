# Apurva Computers & Laptops (ACL)

Professional Next.js website for Apurva Computers & Laptops, a computer and laptop repair service in Dattanagar, Katraj, Pune.

## Overview

The site includes business services, service selection, an appointment request form, customer feedback summaries, FAQ and contact information. Appointment requests are submitted through a Next.js API route to a Google Apps Script endpoint, which stores them in Google Sheets and sends Gmail notifications through `MailApp`.

Appointment requests are not confirmed bookings. The shop must contact the customer manually and update the appointment status to `CONTACTED`, `CONFIRMED`, `COMPLETED`, or `CANCELLED` as appropriate.

The Google spreadsheet uses these appointment statuses: `PENDING`, `CONTACTED`, `CONFIRMED`, `COMPLETED`, `CANCELLED`. A hidden `ACL Idempotency` tab stores submission IDs outside the original 15 appointment columns to prevent persistent duplicate rows.

## Technology

- Next.js 16 App Router
- React 19
- TypeScript
- Tailwind CSS 4
- Framer Motion
- Lucide React
- Zod
- Google Sheets
- Google Apps Script
- Gmail `MailApp`

## Local setup

Requirements: Node.js 20 or newer and npm.

```powershell
npm install
Copy-Item .env.example .env.local
npm run dev
```

Open http://localhost:3000.

## Environment variables

Copy `.env.example` to `.env.local`:

```env
NEXT_PUBLIC_SITE_URL=http://localhost:3000
ACL_BUSINESS_EMAIL=vishal.shreya.vs@gmail.com
GOOGLE_APPS_SCRIPT_URL=https://script.google.com/macros/s/YOUR_DEPLOYMENT_ID/exec
GOOGLE_APPS_SCRIPT_SECRET=YOUR_SHARED_SECRET
NEXT_PUBLIC_GA_MEASUREMENT_ID=
NEXT_PUBLIC_GSC_VERIFICATION=
```

- `NEXT_PUBLIC_SITE_URL`: public canonical website URL.
- `ACL_BUSINESS_EMAIL`: server-side inbox for appointment notifications. It defaults to the temporary inbox until replaced with the official business inbox.
- `GOOGLE_APPS_SCRIPT_URL`: deployed Apps Script web app URL.
- `GOOGLE_APPS_SCRIPT_SECRET`: must exactly match the `SHARED_SECRET` script property.
- `NEXT_PUBLIC_GA_MEASUREMENT_ID`: optional Google Analytics 4 measurement ID.
- `NEXT_PUBLIC_GSC_VERIFICATION`: optional Search Console verification token.

Never expose server secrets in `NEXT_PUBLIC_*` variables or frontend code.

## Google Sheets setup

1. Create a Google Sheet named `ACL Appointments`.
2. Keep or create a tab named `ACL Appointments`.
3. Use these headers in row 1:

```text
Appointment ID | Submission Timestamp | Customer Name | Mobile Number | Email Address | Device Type | Brand | Service Required | Problem Description | Preferred Date | Preferred Time | Additional Notes | Appointment Status | Business Email Status | Customer Email Status
```

The Apps Script initializes these headers automatically when it is run or receives a submission.

## Google Apps Script setup

Follow [`GOOGLE_APPS_SCRIPT_SETUP.md`](./GOOGLE_APPS_SCRIPT_SETUP.md) for the complete beginner-friendly setup, authorization, deployment, and testing procedure.

In short:

1. Open **Extensions → Apps Script** from the bound spreadsheet.
2. Paste the complete contents of `google-apps-script/Code.gs`.
3. Add script properties `SHARED_SECRET`, `BUSINESS_NOTIFICATION_EMAIL`, and optionally `SPREADSHEET_ID`.
4. Run `setupSheet` once and authorize Sheets and Gmail.
5. Deploy as a web app with **Execute as: Me** and **Who has access: Anyone**.
6. Copy the deployed web app URL to `GOOGLE_APPS_SCRIPT_URL`.

## Appointment workflow

1. The form validates customer and device details in the browser.
2. `POST /api/appointments` validates the JSON again on the server.
3. The API uses a submission token to prevent accidental duplicate requests.
4. Apps Script revalidates the payload and acquires a script lock.
5. A unique `ACL-YYYYMMDD-001` ID is created.
6. The Google Sheet row begins with `PENDING` status.
7. A business notification is sent through Gmail `MailApp`.
8. The customer confirmation is sent only after the business notification succeeds.
9. Separate business and customer email states are returned and stored in the sheet.
10. The Next.js UI reports success or partial email delivery accurately.

## Testing commands

```powershell
npm run lint
npx tsc --noEmit
npm run build
npm run start
```

To test missing configuration, submit a valid appointment without the Apps Script environment variables. The API should return HTTP 503 and must not report fake success.

To test real delivery, configure Apps Script and run a real form submission. Verify:

- a new Google Sheet row;
- a `PENDING` appointment status;
- a unique appointment ID;
- business email delivery;
- customer acknowledgement delivery;
- duplicate submissions return the original record instead of creating a second row.

No email delivery is confirmed until the actual Gmail inbox and sheet statuses are checked.

## Deployment

Deploy on Vercel or another Node.js-compatible Next.js host.

1. Set `NEXT_PUBLIC_SITE_URL` to the production HTTPS domain.
2. Configure `ACL_BUSINESS_EMAIL`, `GOOGLE_APPS_SCRIPT_URL`, and `GOOGLE_APPS_SCRIPT_SECRET` in server environment variables.
3. Run `npm run build` locally first.
4. Deploy the repository.
5. Submit a controlled test appointment.

Google Apps Script quotas are subject to Google account limits. Email delivery uses `MailApp` under the account's free quota.

## Troubleshooting

- **503 Apps Script not configured:** set both Next.js environment variables and restart the server.
- **UNAUTHORIZED:** verify the Next.js secret exactly matches `SHARED_SECRET`.
- **INVALID_GATEWAY_RESPONSE:** deploy the script as a Web App, grant Anyone access, and use the `/exec` URL.
- **Authorization required:** run `setupSheet` once and approve Sheets/Gmail access.
- **Google Sheet row missing:** confirm script authorization and `SPREADSHEET_ID`/bound-sheet configuration.
- **Business email failed:** verify `BUSINESS_NOTIFICATION_EMAIL` or `ACL_BUSINESS_EMAIL` and check the Gmail account quota.
- **Customer email skipped:** this means business notification did not succeed; the script intentionally sends the customer acknowledgement only afterwards.
- **Duplicate submission:** the Apps Script cache/property idempotency mechanism should return the original appointment ID.

## Business information

Business details and NAP information are maintained in `src/config/business.ts`. The temporary notification address is `vishal.shreya.vs@gmail.com`; replace it when an official business inbox is available.
