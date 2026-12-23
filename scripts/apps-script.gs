/**
 * Founderlings waitlist → Google Sheet, plus an optional welcome email with the first wave report
 *
 * Setup:
 * 1. Create a Google Sheet. Extensions → Apps Script. Paste this file.
 * 2. Project Settings → Script properties → add SECRET = any long random string.
 * 3. Deploy → New deployment → Web app. Execute as: Me. Who has access: Anyone.
 * 4. Copy the web app URL into .env.local:
 *      GSHEET_WEBHOOK_URL=https://script.google.com/macros/s/XXXX/exec
 *      GSHEET_SECRET=the same random string
 * 5. Optional welcome email: add a script property REPORT_URL = the public link to the report PDF,
 *    then Deploy → Manage deployments → Edit → New version (and approve the email permission).
 *    It is sent from the account that deployed the script. Without REPORT_URL no email goes out.
 */

const HEADERS = ["Submitted at", "Parent name", "Email", "Phone", "Learner age", "City", "Heard from", "Consent"];

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    const secret = PropertiesService.getScriptProperties().getProperty("SECRET");
    if (secret && data.secret !== secret) return json({ ok: false, error: "forbidden" });

    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
    if (sheet.getLastRow() === 0) sheet.appendRow(HEADERS);

    sheet.appendRow([
      data.submittedAt || new Date().toISOString(),
      clean(data.parentName),
      clean(data.email),
      clean(data.phone),
      clean(data.childAge),
      clean(data.city),
      clean(data.source),
      data.consent ? "Yes" : "No",
    ]);
    // The sign-up is already saved: an email problem must not turn it into an error.
    try {
      sendWelcome(data.email);
    } catch (mailErr) {
      console.error("Welcome email failed: " + mailErr);
    }
    return json({ ok: true });
  } catch (err) {
    return json({ ok: false, error: String(err) });
  }
}

// Fixed text only (no form values), so the form can't be used to send someone else's message.
function sendWelcome(email) {
  const url = PropertiesService.getScriptProperties().getProperty("REPORT_URL");
  if (!url || !email) return;
  MailApp.sendEmail({
    to: String(email),
    name: "Founderlings by Polygnan",
    subject: "You're on the Founderlings waitlist",
    body: [
      "Hi,",
      "",
      "Thanks for joining the Founderlings waitlist. We'll write to you when the next wave opens.",
      "",
      "Here is what our first young founders did: " + url,
      "",
      "Founderlings by Polygnan",
      "",
      "If you'd like us to remove your details, just reply to this email.",
    ].join("\n"),
  });
}

// Stops spreadsheet formula injection (values starting with = + - @)
function clean(v) {
  const s = String(v == null ? "" : v).slice(0, 200);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}

function json(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
