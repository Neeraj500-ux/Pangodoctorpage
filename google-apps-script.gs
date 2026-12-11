/**
 * GOOGLE SHEETS REGISTRATION HANDLER
 *
 * Setup:
 * 1. Open your Google Sheet, then Extensions > Apps Script.
 * 2. Replace the default code with this file.
 * 3. Click Deploy > New deployment > Web app.
 * 4. Set "Who has access" to "Anyone", then deploy and copy the Web app URL.
 * 5. Paste that URL into GOOGLE_SCRIPT_URL in
 *    src/components/ui/RegistrationModal.jsx.
 */

const SHEET_NAME = "Registrations";
const HEADERS = [
  "Submitted At",
  "Name",
  "Phone",
  "Email",
  "Group ID",
  "Group Name",
  "Group URL",
  "Page URL",
];

function doPost(event) {
  try {
    const data = JSON.parse(event.postData.contents || "{}");
    const sheet = getRegistrationSheet_();

    sheet.appendRow([
      data.submittedAt || new Date().toISOString(),
      data.name || "",
      data.phone || "",
      data.email || "",
      data.groupId || "",
      data.groupName || "",
      data.groupUrl || "",
      data.pageUrl || "",
    ]);

    return jsonResponse_({ ok: true });
  } catch (error) {
    return jsonResponse_({ ok: false, error: error.message });
  }
}

function doGet() {
  return jsonResponse_({ ok: true, message: "Registration endpoint is active." });
}

function getRegistrationSheet_() {
  const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = spreadsheet.getSheetByName(SHEET_NAME);

  if (!sheet) {
    sheet = spreadsheet.insertSheet(SHEET_NAME);
    sheet.appendRow(HEADERS);
    sheet.setFrozenRows(1);
  }

  return sheet;
}

function jsonResponse_(data) {
  return ContentService.createTextOutput(JSON.stringify(data)).setMimeType(ContentService.MimeType.JSON);
}
