# Beginner-Friendly Setup Guide: Google Sheets + Google Apps Script + Gmail

Follow these steps once to connect the **Apurva Computers & Laptops (ACL)** appointment booking form to your free Google Sheet and Gmail account.

---

## Step 1: Create the Google Sheet (`ACL Appointments`)

1. Sign in to Google Drive using the business Google/Gmail account that will send confirmation emails.
2. Click **New -> Google Sheets -> Blank spreadsheet**.
3. Rename the spreadsheet at the top-left from `Untitled spreadsheet` to:
   **`ACL Appointments`**
4. Rename the bottom sheet tab from `Sheet1` to:
   **`ACL Appointments`**
5. In **Row 1** (columns `A1` to `O1`), add these exact 15 column headers (the Apps Script will also auto-create them if the sheet is empty):
   - `A1`: `Appointment ID`
   - `B1`: `Submission Timestamp`
   - `C1`: `Customer Name`
   - `D1`: `Mobile Number`
   - `E1`: `Email Address`
   - `F1`: `Device Type`
   - `G1`: `Brand`
   - `H1`: `Service Required`
   - `I1`: `Problem Description`
   - `J1`: `Preferred Date`
   - `K1`: `Preferred Time`
   - `L1`: `Additional Notes`
   - `M1`: `Appointment Status`
   - `N1`: `Business Email Status`
   - `O1`: `Customer Email Status`

*(Tip: You can copy the Sheet ID from the browser URL between `/d/` and `/edit`, although binding the script directly from inside the spreadsheet is easiest.)*

---

## Step 2: Open Google Apps Script & Add the Code

1. Inside your **`ACL Appointments`** Google Sheet, click **Extensions -> Apps Script** in the top menu.
2. Delete any default `function myFunction() {}` code inside `Code.gs`.
3. Open [`google-apps-script/Code.gs`](./google-apps-script/Code.gs) from this project, copy its entire contents, and paste it into `Code.gs` in the Apps Script editor.
4. Click the **Save** icon (or press `Ctrl + S`). Name the Apps Script project **`ACL Appointments API`**.

---

## Step 3: Configure Script Properties (Credentials & Notification Email)

1. In the left sidebar of the Apps Script editor, click the **Project Settings** gear icon.
2. Scroll down to **Script Properties** and click **Edit script properties -> Add script property**.
3. Add the following properties:
   - Property: `SHARED_SECRET`
     Value: Any strong random secret string (for example, 32+ random characters). Save this exact value—you will paste it into `.env.local` as `GOOGLE_APPS_SCRIPT_SECRET`.
   - Property: `BUSINESS_NOTIFICATION_EMAIL`
     Value: `vishal.shreya.vs@gmail.com` *(you can change this anytime later to your official business email).*
   - *(Optional)* Property: `SPREADSHEET_ID`
     Value: Your Google Sheet ID (only needed if you created a standalone script rather than opening it via **Extensions -> Apps Script**).
4. Click **Save script properties**.

---

## Step 4: Authorize Google Sheets & Gmail Permissions

1. Switch back to the **Editor** (`< >` icon in the left sidebar).
2. In the top toolbar dropdown next to **Debug**, select **`setupSheet`**.
3. Click **Run**.
4. A popup titled **Authorization required** will appear:
   - Click **Review permissions**.
   - Choose your Google account.
   - If you see *"Google hasn't verified this app"*, click **Advanced -> Go to ACL Appointments API (unsafe)** (this is your own private script).
   - Click **Allow** to grant Google Sheets and Gmail (`MailApp`) permissions.
5. Check **Execution log** at the bottom—it should log `ACL Appointments sheet is ready` and your remaining daily `MailApp` quota.

---

## Step 5: Deploy Apps Script as a Web App

1. At the top-right of the Apps Script editor, click **Deploy -> New deployment**.
2. Next to **Select type**, click the gear icon and choose **Web app**.
3. Fill in the deployment settings carefully:
   - **Description:** `ACL Appointment Endpoint v1`
   - **Execute as:** `Me (your Gmail account)`
   - **Who has access:** **`Anyone`** *(Required so your Next.js server can call the endpoint via HTTPS; requests are still protected by your `SHARED_SECRET`!)*
4. Click **Deploy**.
5. Copy the **Web app URL** (it looks like `https://script.google.com/macros/s/.../exec`).

> Note: Whenever you edit `Code.gs` later, choose **Deploy -> Manage deployments -> Edit (pencil icon) -> New version -> Deploy** so changes go live.

---

## Step 6: Configure Environment Variables in Next.js

1. In your Next.js project root (`d:\ACL`), copy `.env.example` to `.env.local`:

   ```bash
   cp .env.example .env.local
   ```

2. Open `.env.local` and set:

   ```env
   ACL_BUSINESS_EMAIL=vishal.shreya.vs@gmail.com
   GOOGLE_APPS_SCRIPT_URL=https://script.google.com/macros/s/YOUR_DEPLOYMENT_ID/exec
   GOOGLE_APPS_SCRIPT_SECRET=YOUR_EXACT_SHARED_SECRET
   ```

3. Restart the Next.js server (`npm run dev` or rebuild for `npm run start`) so Next.js picks up `.env.local`.
4. For production on **Vercel**, add `ACL_BUSINESS_EMAIL`, `GOOGLE_APPS_SCRIPT_URL`, and `GOOGLE_APPS_SCRIPT_SECRET` under **Vercel -> Project Settings -> Environment Variables**.

---

## Step 7: Test the Complete Workflow

1. Open the website and scroll to **Book a Repair Appointment**.
2. Fill in a real test request using an email inbox you can check, and click **Submit Appointment Request**.
3. Verify:
   - The website shows your generated Appointment ID (e.g., `ACL-20261201-001`) and status `PENDING`.
   - Open your **`ACL Appointments`** Google Sheet: a new row appears with `Appointment Status = PENDING`, `Business Email Status = SENT`, and `Customer Email Status = SENT`.
   - Check `vishal.shreya.vs@gmail.com` for the email titled `New Appointment Request – ACL – [Your Name]`.
   - Check the customer test email inbox for `Appointment Request Received – Apurva Computers & Laptops`.

---

## Updating the Temporary Business Email Later

To switch from `vishal.shreya.vs@gmail.com` to your permanent official email:
1. Update `ACL_BUSINESS_EMAIL` in `.env.local` and Vercel Environment Variables.
2. Update `BUSINESS_NOTIFICATION_EMAIL` in Google Apps Script **Project Settings -> Script Properties**.
No frontend code changes are required.

---

## Appointment Status Configuration

Configure the **Appointment Status** dropdown in column M with exactly these values:

- `PENDING`
- `CONTACTED`
- `CONFIRMED`
- `COMPLETED`
- `CANCELLED`

The script also creates a hidden `ACL Idempotency` tab to store submission IDs persistently outside the 15 appointment columns.

---

> Security note: `.env.local` contains a locally rotated secret. Replace `SHARED_SECRET` in Apps Script Script Properties with that exact value without sharing or printing it. Changing Script Properties alone does not require a new deployment version.

> Code deployment note: Because `Code.gs` was updated, choose **Deploy -> Manage deployments -> Edit (pencil icon) -> New version -> Deploy** so the live web app uses the latest persistent-idempotency and formula-protection code.
