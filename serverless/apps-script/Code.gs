/**
 * N TECH INFRA — Lead handler
 * Deploy: Extensions → Apps Script → Deploy → New deployment → Web app
 *   Execute as: Me
 *   Who has access: Anyone
 *
 * Script Properties to set:
 *   SHEET_ID, NOTIFICATION_EMAIL, FROM_NAME
 *   TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN, TWILIO_FROM, TWILIO_TO (optional)
 */

const SHEET_NAME = "N TECH INFRA - CLIENT LEADS";
const HEADERS = [
  "Lead ID","Date","Time","Full Name","Email","Phone","Company Name",
  "Interested Service","Project Description","Budget","Expected Timeline",
  "Lead Source","Lead Status","Consent","Submitted At","Idempotency Key",
];

function doPost(e) {
  try {
    if (!e || !e.postData || !e.postData.contents) {
      return json({ ok: false, error: "Empty request" });
    }
    const body = JSON.parse(e.postData.contents);
    const props = PropertiesService.getScriptProperties();

    const required = ["fullName", "email", "service", "description"];
    for (const field of required) {
      if (!body[field] || String(body[field]).trim().length < 2) {
        return json({ ok: false, error: `Missing or invalid field: ${field}` });
      }
    }
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(String(body.email))) {
      return json({ ok: false, error: "Invalid email address" });
    }
    if (body.consent !== true) {
      return json({ ok: false, error: "Consent is required" });
    }

    const sheetId = props.getProperty("SHEET_ID");
    if (!sheetId) return json({ ok: false, error: "SHEET_ID not configured" });

    const ss = SpreadsheetApp.openById(sheetId);
    const sheet = getOrCreateSheet(ss);

    const idempotencyKey = String(body.idempotencyKey || "");
    if (idempotencyKey && hasIdempotencyKey(sheet, idempotencyKey)) {
      return json({ ok: true, leadId: "duplicate", duplicate: true });
    }

    const leadId = "NTI-" + Utilities.formatDate(new Date(), "UTC", "yyyyMMdd-HHmmss") + "-" +
      Math.random().toString(36).slice(2, 6).toUpperCase();
    const now = new Date();
    const dateStr = Utilities.formatDate(now, "UTC", "yyyy-MM-dd");
    const timeStr = Utilities.formatDate(now, "UTC", "HH:mm:ss");
    const submittedAt = now.toISOString();

    const row = [
      leadId,
      dateStr,
      timeStr,
      clean(body.fullName),
      clean(body.email).toLowerCase(),
      clean(body.phone),
      clean(body.company),
      clean(body.service),
      clean(body.description),
      clean(body.budget),
      clean(body.timeline),
      clean(body.source || "Contact Form"),
      "New",
      "Yes",
      submittedAt,
      idempotencyKey,
    ];
    sheet.appendRow(row);

    let emailStatus = "skipped";
    try {
      sendEmailNotification(props, body, leadId, submittedAt);
      emailStatus = "sent";
    } catch (err) {
      emailStatus = "failed: " + err.message;
    }

    let smsStatus = "skipped";
    if (props.getProperty("TWILIO_ACCOUNT_SID")) {
      try {
        sendSmsNotification(props, body);
        smsStatus = "sent";
      } catch (err) {
        smsStatus = "failed: " + err.message;
      }
    }

    return json({ ok: true, leadId, emailStatus, smsStatus });
  } catch (err) {
    return json({ ok: false, error: err.message });
  }
}

function doOptions() {
  return ContentService.createTextOutput("").setMimeType(ContentService.MimeType.TEXT);
}

function json(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

function getOrCreateSheet(ss) {
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
    sheet.appendRow(HEADERS);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight("bold");
    sheet.setFrozenRows(1);
  } else if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
  }
  return sheet;
}

function hasIdempotencyKey(sheet, key) {
  const lastRow = sheet.getLastRow();
  if (lastRow < 2) return false;
  const col = HEADERS.indexOf("Idempotency Key") + 1;
  const values = sheet.getRange(2, col, lastRow - 1, 1).getValues().flat();
  return values.includes(key);
}

function clean(v) {
  if (v == null) return "";
  let s = String(v).trim().slice(0, 4000);
  if (/^[=+\-@\t\r]/.test(s)) s = "'" + s;
  return s;
}

function sendEmailNotification(props, body, leadId, submittedAt) {
  const to = props.getProperty("NOTIFICATION_EMAIL");
  if (!to) throw new Error("NOTIFICATION_EMAIL not configured");
  const subject = "New Client Enquiry - N TECH INFRA";
  const html = `
    <div style="font-family:Inter,Arial,sans-serif;color:#0B1220;max-width:600px">
      <h2 style="margin:0 0 8px">New enquiry received</h2>
      <p style="color:#475569;margin:0 0 16px">Reference: <strong>${escapeHtml(leadId)}</strong></p>
      <table style="width:100%;border-collapse:collapse;font-size:14px">
        ${row("Name", body.fullName)}
        ${row("Email", body.email)}
        ${row("Phone", body.phone)}
        ${row("Company", body.company)}
        ${row("Service", body.service)}
        ${row("Project Details", body.description)}
        ${row("Budget", body.budget)}
        ${row("Timeline", body.timeline)}
        ${row("Source", body.source)}
        ${row("Submitted", submittedAt)}
      </table>
    </div>`;
  MailApp.sendEmail({ to, subject, htmlBody: html });
}

function row(label, value) {
  if (!value) return "";
  return `<tr>
    <td style="padding:6px 8px;border-bottom:1px solid #E2E8F0;color:#64748B;width:140px">${escapeHtml(label)}</td>
    <td style="padding:6px 8px;border-bottom:1px solid #E2E8F0">${escapeHtml(String(value))}</td>
  </tr>`;
}

function escapeHtml(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function sendSmsNotification(props, body) {
  const sid = props.getProperty("TWILIO_ACCOUNT_SID");
  const token = props.getProperty("TWILIO_AUTH_TOKEN");
  const from = props.getProperty("TWILIO_FROM");
  const to = props.getProperty("TWILIO_TO");
  if (!sid || !token || !from || !to) throw new Error("Twilio not fully configured");

  const text = `New N TECH INFRA enquiry: ${String(body.fullName).slice(0, 60)}. Service: ${String(body.service).slice(0, 60)}. Check company email or Google Sheet for details.`;

  const url = `https://api.twilio.com/2010-04-01/Accounts/${sid}/Messages.json`;
  const payload = { To: to, From: from, Body: text };
  const options = {
    method: "post",
    headers: {
      Authorization: "Basic " + Utilities.base64Encode(`${sid}:${token}`),
      "Content-Type": "application/x-www-form-urlencoded",
    },
    payload,
  };
  const res = UrlFetchApp.fetch(url, options);
  if (res.getResponseCode() >= 300) throw new Error("Twilio error " + res.getResponseCode());
}