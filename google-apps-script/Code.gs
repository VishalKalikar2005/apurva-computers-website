/**
 * Apurva Computers & Laptops (ACL)
 * Standalone Google Apps Script for Appointment Storage (Google Sheets)
 * and Transactional Email Automation (Gmail MailApp).
 *
 * Script Properties to configure in Project Settings -> Script Properties:
 *   - SHARED_SECRET               : Strong random secret matching GOOGLE_APPS_SCRIPT_SECRET in Next.js
 *   - BUSINESS_NOTIFICATION_EMAIL : Recipient inbox (e.g. vishal.shreya.vs@gmail.com)
 *   - SPREADSHEET_ID              : (Optional if script is bound to the sheet) Google Sheet ID
 */

var SHEET_NAME = "ACL Appointments";
var IDEMPOTENCY_SHEET_NAME = "ACL Idempotency";
var IDEMPOTENCY_HEADERS = [
  "Submission ID",
  "Appointment ID",
  "Submission Timestamp",
  "Business Email Status",
  "Customer Email Status",
];
var HEADERS = [
  "Appointment ID",
  "Submission Timestamp",
  "Customer Name",
  "Mobile Number",
  "Email Address",
  "Device Type",
  "Brand",
  "Service Required",
  "Problem Description",
  "Preferred Date",
  "Preferred Time",
  "Additional Notes",
  "Appointment Status",
  "Business Email Status",
  "Customer Email Status",
];

var VALID_DEVICE_TYPES = ["Laptop", "Desktop", "All-in-One PC", "Other"];
var VALID_SERVICES = [
  "Laptop Repairing",
  "Desktop & All-in-One PC Repairing",
  "Chip-Level / IC-Level Solutions",
  "Laptop Body Fabrication",
  "All Laptop Accessories",
];
var VALID_PREFERRED_TIMES = [
  "Morning (10:00 AM – 1:00 PM)",
  "Afternoon (1:00 PM – 4:00 PM)",
  "Evening (4:00 PM – 7:30 PM)",
];
var VALID_APPOINTMENT_STATUSES = [
  "PENDING",
  "CONTACTED",
  "CONFIRMED",
  "COMPLETED",
  "CANCELLED",
];

/**
 * Optional helper: Run once inside Apps Script Editor to initialize sheet headers
 * and trigger Google Sheets + Gmail authorization prompts.
 */
function setupSheet() {
  var sheet = getOrCreateAppointmentsSheet_();
  ensureHeaders_(sheet);
  ensureIdempotencySheet_(sheet);
  Logger.log("ACL Appointments sheet is ready: " + sheet.getName());
  Logger.log("Remaining daily MailApp quota: " + MailApp.getRemainingDailyQuota());
}

function doGet() {
  return jsonResponse_({
    ok: true,
    service: "ACL Appointments Apps Script",
  });
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(15000);
  } catch (lockErr) {
    return jsonResponse_({
      success: false,
      code: "LOCK_TIMEOUT",
      error: "Service is busy processing another request. Please try again.",
    });
  }

  try {
    if (!e || !e.postData || !e.postData.contents) {
      return jsonResponse_({
        success: false,
        code: "EMPTY_REQUEST",
        error: "Request body is missing.",
      });
    }

    var payload;
    try {
      payload = JSON.parse(e.postData.contents);
    } catch (parseErr) {
      return jsonResponse_({
        success: false,
        code: "INVALID_JSON",
        error: "Invalid JSON payload.",
      });
    }

    var props = PropertiesService.getScriptProperties();
    var expectedSecret = (props.getProperty("SHARED_SECRET") || "").trim();
    if (!expectedSecret) {
      return jsonResponse_({
        success: false,
        code: "SCRIPT_NOT_CONFIGURED",
        error: "SHARED_SECRET is not configured in Apps Script Properties.",
      });
    }

    if (!payload.secret || String(payload.secret).trim() !== expectedSecret) {
      return jsonResponse_({
        success: false,
        code: "UNAUTHORIZED",
        error: "Invalid shared secret.",
      });
    }

    // Server-side input validation (do not trust client IDs or status values)
    var validation = validatePayload_(payload);
    if (!validation.valid) {
      return jsonResponse_({
        success: false,
        code: "VALIDATION_ERROR",
        error: validation.error,
        fieldErrors: validation.fieldErrors,
      });
    }

    var clean = validation.data;
    var sheet = getOrCreateAppointmentsSheet_();
    ensureHeaders_(sheet);
    ensureIdempotencySheet_(sheet);

    // Duplicate submission prevention via submissionId idempotency key
    // The separate hidden tab preserves the existing 15 appointment columns.
    if (clean.submissionId) {
      var existing = findPersistentSubmission_(clean.submissionId, sheet);
      if (!existing) {
        existing = findCachedSubmission_(clean.submissionId, props);
      }
      if (existing) {
        return jsonResponse_({
          success: true,
          duplicatePrevented: true,
          appointmentId: existing.appointmentId,
          submissionTimestamp: existing.submissionTimestamp,
          appointmentStatus: "PENDING",
          businessEmailStatus: existing.businessEmailStatus || "PENDING",
          customerEmailStatus: existing.customerEmailStatus || "PENDING",
        });
      }
    }

    var now = new Date();
    var timestampIst = Utilities.formatDate(
      now,
      "Asia/Kolkata",
      "yyyy-MM-dd HH:mm:ss 'IST'"
    );
    var dateKey = Utilities.formatDate(now, "Asia/Kolkata", "yyyyMMdd");
    var appointmentId = generateNextAppointmentId_(sheet, dateKey);

    // Every new appointment must start as PENDING
    var appointmentStatus = "PENDING";
    var businessEmailStatus = "PENDING";
    var customerEmailStatus = "PENDING";

    // Append persistent record to Google Sheets after protecting formula-like values.
    sheet.appendRow([
      sanitizeForSpreadsheet_(appointmentId),
      sanitizeForSpreadsheet_(timestampIst),
      sanitizeForSpreadsheet_(clean.fullName),
      sanitizeForSpreadsheet_(clean.mobileNumber),
      sanitizeForSpreadsheet_(clean.email),
      sanitizeForSpreadsheet_(clean.deviceType),
      sanitizeForSpreadsheet_(clean.brand || "Not specified"),
      sanitizeForSpreadsheet_(clean.serviceRequired),
      sanitizeForSpreadsheet_(clean.problemDescription),
      sanitizeForSpreadsheet_(clean.preferredDate),
      sanitizeForSpreadsheet_(clean.preferredTime),
      sanitizeForSpreadsheet_(clean.additionalNotes || "None"),
      sanitizeForSpreadsheet_(appointmentStatus),
      sanitizeForSpreadsheet_(businessEmailStatus),
      sanitizeForSpreadsheet_(customerEmailStatus),
    ]);

    var savedRow = sheet.getLastRow();
    SpreadsheetApp.flush();

    if (clean.submissionId) {
      savePersistentSubmission_(clean.submissionId, {
        appointmentId: appointmentId,
        submissionTimestamp: timestampIst,
        businessEmailStatus: "PENDING",
        customerEmailStatus: "PENDING",
      }, sheet);
      saveCachedSubmission_(clean.submissionId, {
        appointmentId: appointmentId,
        submissionTimestamp: timestampIst,
        businessEmailStatus: "PENDING",
        customerEmailStatus: "PENDING",
      }, props);
    }

    var record = {
      appointmentId: appointmentId,
      submissionTimestamp: timestampIst,
      fullName: clean.fullName,
      mobileNumber: clean.mobileNumber,
      email: clean.email,
      deviceType: clean.deviceType,
      brand: clean.brand || "Not specified",
      serviceRequired: clean.serviceRequired,
      problemDescription: clean.problemDescription,
      preferredDate: clean.preferredDate,
      preferredTime: clean.preferredTime,
      additionalNotes: clean.additionalNotes || "None",
    };

    // STEP 4: Send Business Notification Email first
    var configuredBusinessEmail = (
      clean.businessEmail ||
      props.getProperty("BUSINESS_NOTIFICATION_EMAIL") ||
      ""
    ).trim();

    if (!configuredBusinessEmail || !isValidEmail_(configuredBusinessEmail)) {
      businessEmailStatus = "FAILED: Business notification email not configured";
      customerEmailStatus = "SKIPPED_BUSINESS_EMAIL_FAILED";
    } else {
      try {
        sendBusinessNotificationEmail_(configuredBusinessEmail, record);
        businessEmailStatus = "SENT";
      } catch (bizMailErr) {
        businessEmailStatus = "FAILED: " + sanitizeError_(bizMailErr);
        customerEmailStatus = "SKIPPED_BUSINESS_EMAIL_FAILED";
      }
    }

    // Update Business Email Status in column 14
    sheet.getRange(savedRow, 14).setValue(businessEmailStatus);

    // STEP 5: Send Customer Confirmation ONLY AFTER business email succeeded
    if (businessEmailStatus === "SENT") {
      try {
        sendCustomerConfirmationEmail_(record, configuredBusinessEmail);
        customerEmailStatus = "SENT";
      } catch (custMailErr) {
        customerEmailStatus = "FAILED: " + sanitizeError_(custMailErr);
      }
    }

    // Update Customer Email Status in column 15
    sheet.getRange(savedRow, 15).setValue(customerEmailStatus);
    SpreadsheetApp.flush();

    if (clean.submissionId) {
      savePersistentSubmission_(clean.submissionId, {
        appointmentId: appointmentId,
        submissionTimestamp: timestampIst,
        businessEmailStatus: businessEmailStatus,
        customerEmailStatus: customerEmailStatus,
      }, sheet);
      saveCachedSubmission_(clean.submissionId, {
        appointmentId: appointmentId,
        submissionTimestamp: timestampIst,
        businessEmailStatus: businessEmailStatus,
        customerEmailStatus: customerEmailStatus,
      }, props);
    }

    return jsonResponse_({
      success: true,
      duplicatePrevented: false,
      appointmentId: appointmentId,
      submissionTimestamp: timestampIst,
      appointmentStatus: appointmentStatus,
      businessEmailStatus: businessEmailStatus,
      customerEmailStatus: customerEmailStatus,
    });
  } catch (err) {
    return jsonResponse_({
      success: false,
      code: "APPS_SCRIPT_ERROR",
      error: "Unable to process appointment request: " + sanitizeError_(err),
    });
  } finally {
    lock.releaseLock();
  }
}

function getOrCreateAppointmentsSheet_() {
  var props = PropertiesService.getScriptProperties();
  var spreadsheetId = (props.getProperty("SPREADSHEET_ID") || "").trim();
  var ss = spreadsheetId
    ? SpreadsheetApp.openById(spreadsheetId)
    : SpreadsheetApp.getActiveSpreadsheet();

  if (!ss) {
    throw new Error(
      "Could not access Google Spreadsheet. Bind this script to 'ACL Appointments' or set SPREADSHEET_ID in Script Properties."
    );
  }

  var sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    var active = ss.getActiveSheet();
    if (active && active.getLastRow() === 0) {
      active.setName(SHEET_NAME);
      sheet = active;
    } else {
      sheet = ss.insertSheet(SHEET_NAME);
    }
  }
  return sheet;
}

function ensureHeaders_(sheet) {
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    var headerRange = sheet.getRange(1, 1, 1, HEADERS.length);
    headerRange.setFontWeight("bold");
    headerRange.setBackground("#0B1324");
    headerRange.setFontColor("#FFFFFF");
    sheet.setFrozenRows(1);
    return;
  }

  var firstRow = sheet.getRange(1, 1, 1, HEADERS.length).getValues()[0];
  var isEmptyHeader = firstRow.every(function (cell) {
    return String(cell).trim() === "";
  });
  if (isEmptyHeader) {
    sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]);
  }
}

function generateNextAppointmentId_(sheet, dateKey) {
  var prefix = "ACL-" + dateKey + "-";
  var lastRow = sheet.getLastRow();
  var maxSeq = 0;

  if (lastRow > 1) {
    var existingIds = sheet.getRange(2, 1, lastRow - 1, 1).getValues();
    for (var i = 0; i < existingIds.length; i++) {
      var val = String(existingIds[i][0] || "").trim();
      if (val.indexOf(prefix) === 0) {
        var seqStr = val.substring(prefix.length);
        var parsed = parseInt(seqStr, 10);
        if (!isNaN(parsed) && parsed > maxSeq) {
          maxSeq = parsed;
        }
      }
    }
  }

  var nextSeq = maxSeq + 1;
  var padded = ("000" + nextSeq).slice(-3);
  return prefix + padded;
}

function validatePayload_(payload) {
  var fieldErrors = {};

  var fullName = String(payload.fullName || "").trim();
  var mobileRaw = String(payload.mobileNumber || "").trim();
  var email = String(payload.email || "").trim();
  var deviceType = String(payload.deviceType || "").trim();
  var brand = String(payload.brand || "").trim();
  var serviceRequired = String(payload.serviceRequired || "").trim();
  var problemDescription = String(payload.problemDescription || "").trim();
  var preferredDate = String(payload.preferredDate || "").trim();
  var preferredTime = String(payload.preferredTime || "").trim();
  var additionalNotes = String(payload.additionalNotes || "").trim();
  var submissionId = String(payload.submissionId || "").trim();
  var businessEmail = String(payload.businessEmail || "").trim();

  if (fullName.length < 2 || fullName.length > 100) {
    fieldErrors.fullName = "Please enter your full name (2 to 100 characters).";
  }

  var normalizedMobile = normalizeIndianMobile_(mobileRaw);
  if (!normalizedMobile) {
    fieldErrors.mobileNumber =
      "Please enter a valid 10-digit Indian mobile number.";
  }

  if (!isValidEmail_(email) || email.length > 150) {
    fieldErrors.email = "Please enter a valid email address.";
  }

  if (VALID_DEVICE_TYPES.indexOf(deviceType) === -1) {
    fieldErrors.deviceType = "Please select a valid device type.";
  }

  if (VALID_SERVICES.indexOf(serviceRequired) === -1) {
    fieldErrors.serviceRequired = "Please select a valid service.";
  }

  if (problemDescription.length < 10 || problemDescription.length > 1500) {
    fieldErrors.problemDescription =
      "Please describe the issue in 10 to 1500 characters.";
  }

  var todayIst = Utilities.formatDate(new Date(), "Asia/Kolkata", "yyyy-MM-dd");
  if (!/^\d{4}-\d{2}-\d{2}$/.test(preferredDate)) {
    fieldErrors.preferredDate = "Please select a valid preferred date.";
  } else if (preferredDate < todayIst) {
    fieldErrors.preferredDate = "Preferred appointment date cannot be in the past.";
  }

  if (VALID_PREFERRED_TIMES.indexOf(preferredTime) === -1) {
    fieldErrors.preferredTime = "Please select a valid preferred appointment time.";
  }

  if (Object.keys(fieldErrors).length > 0) {
    return {
      valid: false,
      error: "Validation failed.",
      fieldErrors: fieldErrors,
    };
  }

  return {
    valid: true,
    data: {
      fullName: fullName,
      mobileNumber: normalizedMobile,
      email: email,
      deviceType: deviceType,
      brand: brand.substring(0, 60),
      serviceRequired: serviceRequired,
      problemDescription: problemDescription,
      preferredDate: preferredDate,
      preferredTime: preferredTime,
      additionalNotes: additionalNotes.substring(0, 800),
      submissionId: submissionId.substring(0, 100),
      businessEmail: businessEmail,
    },
  };
}

function normalizeIndianMobile_(raw) {
  var cleaned = raw.replace(/[\s\-().]/g, "");
  var match = cleaned.match(/^(?:\+?91|0)?([6-9]\d{9})$/);
  if (!match) return null;
  return "+91 " + match[1];
}

function isValidEmail_(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function findCachedSubmission_(submissionId, props) {
  var cacheKey = "acl_sub_" + submissionId;
  var cache = CacheService.getScriptCache();
  var cached = cache.get(cacheKey);
  if (cached) {
    try {
      return JSON.parse(cached);
    } catch (e) {}
  }

  var rawMap = props.getProperty("RECENT_SUBMISSIONS_MAP");
  if (rawMap) {
    try {
      var parsed = JSON.parse(rawMap);
      if (parsed && parsed[submissionId]) {
        return parsed[submissionId];
      }
    } catch (e) {}
  }
  return null;
}

function saveCachedSubmission_(submissionId, summary, props) {
  var cacheKey = "acl_sub_" + submissionId;
  try {
    CacheService.getScriptCache().put(cacheKey, JSON.stringify(summary), 21600);
  } catch (e) {}

  try {
    var rawMap = props.getProperty("RECENT_SUBMISSIONS_MAP");
    var map = rawMap ? JSON.parse(rawMap) : {};
    var keys = Object.keys(map);
    if (keys.length >= 60) {
      delete map[keys[0]];
    }
    map[submissionId] = summary;
    props.setProperty("RECENT_SUBMISSIONS_MAP", JSON.stringify(map));
  } catch (e) {}
}

function sendBusinessNotificationEmail_(recipientEmail, record) {
  var subject = "New Appointment Request \u2013 ACL \u2013 " + record.fullName;
  var telHref = "tel:" + record.mobileNumber.replace(/\s+/g, "");
  var mailHref = "mailto:" + encodeURIComponent(record.email);

  var rows = [
    ["Appointment ID", escapeHtml_(record.appointmentId)],
    ["Customer Name", escapeHtml_(record.fullName)],
    [
      "Customer Mobile Number",
      '<a href="' +
        escapeHtml_(telHref) +
        '" style="color:#0284c7;font-weight:600;text-decoration:none;">' +
        escapeHtml_(record.mobileNumber) +
        "</a>",
    ],
    [
      "Customer Email",
      '<a href="' +
        escapeHtml_(mailHref) +
        '" style="color:#0284c7;font-weight:600;text-decoration:none;">' +
        escapeHtml_(record.email) +
        "</a>",
    ],
    ["Device Type", escapeHtml_(record.deviceType)],
    ["Brand", escapeHtml_(record.brand)],
    ["Service Required", escapeHtml_(record.serviceRequired)],
    ["Problem Description", escapeHtml_(record.problemDescription)],
    ["Preferred Date", escapeHtml_(record.preferredDate)],
    ["Preferred Time", escapeHtml_(record.preferredTime)],
    ["Additional Notes", escapeHtml_(record.additionalNotes)],
    ["Submission Timestamp", escapeHtml_(record.submissionTimestamp)],
    ["Appointment Status", "<strong>PENDING</strong>"],
  ];

  var htmlRows = rows
    .map(function (r) {
      return (
        '<tr><td style="padding:10px 12px;border-bottom:1px solid #e2e8f0;width:185px;font-weight:600;color:#334155;font-size:13px;vertical-align:top;">' +
        r[0] +
        '</td><td style="padding:10px 12px;border-bottom:1px solid #e2e8f0;color:#0f172a;font-size:14px;vertical-align:top;">' +
        r[1] +
        "</td></tr>"
      );
    })
    .join("");

  var htmlBody =
    '<div style="font-family:Inter,Arial,sans-serif;background-color:#f8fafc;padding:24px;color:#0f172a;">' +
    '<div style="max-width:640px;margin:0 auto;background-color:#ffffff;border:1px solid #e2e8f0;border-radius:12px;overflow:hidden;">' +
    '<div style="background-color:#0b1324;padding:20px 24px;color:#ffffff;">' +
    '<p style="margin:0;font-size:12px;letter-spacing:0.08em;text-transform:uppercase;color:#38bdf8;font-weight:600;">Apurva Computers &amp; Laptops (ACL)</p>' +
    '<h1 style="margin:6px 0 0;font-size:20px;font-weight:700;">New Appointment Request</h1>' +
    "</div>" +
    '<div style="padding:24px;">' +
    '<p style="margin:0 0 16px;font-size:14px;line-height:1.6;color:#334155;">A new repair appointment request has been logged in Google Sheets with status <strong>PENDING</strong>. Please contact the customer to confirm the slot.</p>' +
    '<table style="width:100%;border-collapse:collapse;border:1px solid #e2e8f0;background-color:#ffffff;"><tbody>' +
    htmlRows +
    "</tbody></table>" +
    "</div></div></div>";

  var plainBody =
    "New Appointment Request - ACL - " +
    record.fullName +
    "\n\n" +
    "Appointment ID: " +
    record.appointmentId +
    "\n" +
    "Customer Name: " +
    record.fullName +
    "\n" +
    "Customer Mobile Number: " +
    record.mobileNumber +
    "\n" +
    "Customer Email: " +
    record.email +
    "\n" +
    "Device Type: " +
    record.deviceType +
    "\n" +
    "Brand: " +
    record.brand +
    "\n" +
    "Service Required: " +
    record.serviceRequired +
    "\n" +
    "Problem Description: " +
    record.problemDescription +
    "\n" +
    "Preferred Date: " +
    record.preferredDate +
    "\n" +
    "Preferred Time: " +
    record.preferredTime +
    "\n" +
    "Additional Notes: " +
    record.additionalNotes +
    "\n" +
    "Submission Timestamp: " +
    record.submissionTimestamp +
    "\n" +
    "Appointment Status: PENDING";

  MailApp.sendEmail({
    to: recipientEmail,
    replyTo: record.email,
    subject: subject,
    body: plainBody,
    htmlBody: htmlBody,
    name: "Apurva Computers & Laptops (ACL)",
  });
}

function sendCustomerConfirmationEmail_(record, replyToBusinessEmail) {
  var subject =
    "Appointment Request Received \u2013 Apurva Computers & Laptops";

  var htmlRows = [
    ["Appointment ID", record.appointmentId],
    ["Device", record.deviceType],
    ["Brand", record.brand],
    ["Service", record.serviceRequired],
    ["Preferred Date", record.preferredDate],
    ["Preferred Time", record.preferredTime],
  ]
    .map(function (r) {
      return (
        '<tr><td style="padding:9px 12px;border-bottom:1px solid #e2e8f0;width:160px;font-weight:600;color:#334155;font-size:13px;">' +
        escapeHtml_(r[0]) +
        '</td><td style="padding:9px 12px;border-bottom:1px solid #e2e8f0;color:#0f172a;font-size:14px;">' +
        escapeHtml_(r[1]) +
        "</td></tr>"
      );
    })
    .join("");

  var htmlBody =
    '<div style="font-family:Inter,Arial,sans-serif;background-color:#f8fafc;padding:24px;color:#0f172a;">' +
    '<div style="max-width:620px;margin:0 auto;background-color:#ffffff;border:1px solid #e2e8f0;border-radius:12px;overflow:hidden;">' +
    '<div style="background-color:#0b1324;padding:20px 24px;color:#ffffff;">' +
    '<p style="margin:0;font-size:12px;letter-spacing:0.08em;text-transform:uppercase;color:#38bdf8;font-weight:600;">Apurva Computers &amp; Laptops (ACL)</p>' +
    '<h1 style="margin:6px 0 0;font-size:20px;font-weight:700;">Appointment Request Received</h1>' +
    "</div>" +
    '<div style="padding:24px;font-size:14px;line-height:1.65;color:#334155;">' +
    "<p style=\"margin:0 0 12px;\">Hello " +
    escapeHtml_(record.fullName) +
    ",</p>" +
    '<p style="margin:0 0 12px;">Thank you for choosing Apurva Computers &amp; Laptops!</p>' +
    '<p style="margin:0 0 12px;">We have successfully received your appointment request.<br />Our team will review your requirements and contact you shortly to confirm your preferred appointment slot.</p>' +
    '<p style="margin:18px 0 8px;font-size:12px;font-weight:700;letter-spacing:0.06em;text-transform:uppercase;color:#0b1324;">YOUR REQUEST DETAILS:</p>' +
    '<table style="width:100%;border-collapse:collapse;border:1px solid #e2e8f0;background-color:#ffffff;margin-bottom:18px;"><tbody>' +
    htmlRows +
    "</tbody></table>" +
    '<p style="margin:0 0 12px;">For immediate assistance, please contact us at <a href="tel:+919822921164" style="color:#0284c7;font-weight:600;text-decoration:none;">+91 9822921164</a>.</p>' +
    '<p style="margin:0 0 16px;">Thank you for trusting Apurva Computers &amp; Laptops!</p>' +
    '<p style="margin:0;color:#0b1324;font-weight:600;">Regards,<br />Apurva Computers &amp; Laptops<br /><span style="font-weight:400;color:#64748b;">Katraj, Pune.</span></p>' +
    "</div></div></div>";

  var plainBody = [
    "Hello " + record.fullName + ",",
    "",
    "Thank you for choosing Apurva Computers & Laptops!",
    "",
    "We have successfully received your appointment request.",
    "Our team will review your requirements and contact you shortly to confirm your preferred appointment slot.",
    "",
    "YOUR REQUEST DETAILS:",
    "Appointment ID: " + record.appointmentId,
    "Device: " + record.deviceType,
    "Brand: " + record.brand,
    "Service: " + record.serviceRequired,
    "Preferred Date: " + record.preferredDate,
    "Preferred Time: " + record.preferredTime,
    "",
    "For immediate assistance, please contact us at +91 9822921164.",
    "",
    "Thank you for trusting Apurva Computers & Laptops!",
    "",
    "Regards,",
    "Apurva Computers & Laptops",
    "Katraj, Pune.",
  ].join("\n");

  MailApp.sendEmail({
    to: record.email,
    replyTo: replyToBusinessEmail,
    subject: subject,
    body: plainBody,
    htmlBody: htmlBody,
    name: "Apurva Computers & Laptops (ACL)",
  });
}

function escapeHtml_(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function sanitizeError_(err) {
  var msg = err && err.message ? String(err.message) : String(err || "Unknown error");
  return msg.substring(0, 180);
}

function jsonResponse_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(
    ContentService.MimeType.JSON
  );
}

/**
 * Persistent Submission Lookup
 * - Stores minimal submission data for deduplication in a hidden sheet.
 * - Respects existing CacheService and Script Properties mappings.
 */
function findPersistentSubmission_(submissionId, sheet) {
  var ss = sheet.getParent();
  var idempotencySheet = ss.getSheetByName(IDEMPOTENCY_SHEET_NAME);
  if (!idempotencySheet || idempotencySheet.getLastRow() < 2) return null;

  var values = idempotencySheet
    .getRange(2, 1, idempotencySheet.getLastRow() - 1, IDEMPOTENCY_HEADERS.length)
    .getValues();

  for (var i = 0; i < values.length; i++) {
    if (String(values[i][0] || "").trim() === submissionId) {
      return {
        appointmentId: String(values[i][1] || ""),
        submissionTimestamp: String(values[i][2] || ""),
        businessEmailStatus: String(values[i][3] || "PENDING"),
        customerEmailStatus: String(values[i][4] || "PENDING"),
      };
    }
  }
  return null;
}

function ensureIdempotencySheet_(sheet) {
  var ss = sheet.getParent();
  var idempotencySheet = ss.getSheetByName(IDEMPOTENCY_SHEET_NAME);
  if (!idempotencySheet) {
    idempotencySheet = ss.insertSheet(IDEMPOTENCY_SHEET_NAME);
  }
  if (idempotencySheet.getLastRow() === 0) {
    idempotencySheet.appendRow(IDEMPOTENCY_HEADERS);
    var headerRange = idempotencySheet.getRange(1, 1, 1, IDEMPOTENCY_HEADERS.length);
    headerRange.setFontWeight("bold");
    headerRange.setBackground("#0B1324");
    headerRange.setFontColor("#FFFFFF");
  }
  idempotencySheet.hideSheet();
  return idempotencySheet;
}

function savePersistentSubmission_(submissionId, summary, sheet) {
  var idempotencySheet = ensureIdempotencySheet_(sheet);
  if (idempotencySheet.getLastRow() >= 2) {
    var values = idempotencySheet
      .getRange(2, 1, idempotencySheet.getLastRow() - 1, 1)
      .getValues();
    for (var i = 0; i < values.length; i++) {
      if (String(values[i][0] || "").trim() === submissionId) {
        idempotencySheet
          .getRange(i + 2, 1, 1, IDEMPOTENCY_HEADERS.length)
          .setValues([[
            sanitizeForSpreadsheet_(submissionId),
            sanitizeForSpreadsheet_(summary.appointmentId),
            sanitizeForSpreadsheet_(summary.submissionTimestamp),
            sanitizeForSpreadsheet_(summary.businessEmailStatus),
            sanitizeForSpreadsheet_(summary.customerEmailStatus),
          ]]);
        SpreadsheetApp.flush();
        return;
      }
    }
  }

  idempotencySheet.appendRow([
    sanitizeForSpreadsheet_(submissionId),
    sanitizeForSpreadsheet_(summary.appointmentId),
    sanitizeForSpreadsheet_(summary.submissionTimestamp),
    sanitizeForSpreadsheet_(summary.businessEmailStatus),
    sanitizeForSpreadsheet_(summary.customerEmailStatus),
  ]);
  SpreadsheetApp.flush();
}

function sanitizeForSpreadsheet_(value) {
  var text = String(value == null ? "" : value);
  if (/^[=+\-@]/.test(text)) {
    return "'" + text;
  }
  return text;
}
