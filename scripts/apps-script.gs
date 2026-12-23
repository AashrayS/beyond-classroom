/**
 * Founderlings waitlist → Google Sheet
 *
 * Setup:
 * 1. Create a Google Sheet. Extensions → Apps Script. Paste this file.
 * 2. Project Settings → Script properties → add SECRET = any long random string.
 * 3. Deploy → New deployment → Web app. Execute as: Me. Who has access: Anyone.
 * 4. Copy the web app URL into .env.local:
 *      GSHEET_WEBHOOK_URL=https://script.google.com/macros/s/XXXX/exec
 *      GSHEET_SECRET=the same random string
 *
 * The form no longer asks for a city. The column stays, empty, so older rows still line up.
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
    return json({ ok: true });
  } catch (err) {
    return json({ ok: false, error: String(err) });
  }
}

// Stops spreadsheet formula injection (values starting with = + - @)
function clean(v) {
  const s = String(v == null ? "" : v).slice(0, 200);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}

function json(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
