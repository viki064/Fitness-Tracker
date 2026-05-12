const SHEET_NAME = "Daily Log";

const HEADERS = [
  "date",
  "weight",
  "waist",
  "walk",
  "steps",
  "workout",
  "workoutType",
  "water",
  "protein",
  "sleep",
  "meal1",
  "meal2",
  "notes",
  "updatedAt"
];

function doPost(e) {
  try {
    const body = JSON.parse(e.postData.contents || "{}");
    const action = body.action;

    setupSheet_();

    if (action === "list") {
      return json_({ ok: true, entries: listEntries_() });
    }

    if (action === "upsert") {
      const entry = body.entry || {};
      upsertEntry_(entry);
      return json_({ ok: true });
    }

    return json_({ ok: false, error: "Unknown action: " + action });
  } catch (err) {
    return json_({ ok: false, error: String(err && err.message ? err.message : err) });
  }
}

function doGet() {
  setupSheet_();
  return json_({ ok: true, message: "Lean Body Tracker API is running.", entries: listEntries_() });
}

function setupSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);

  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
  }

  const firstRow = sheet.getRange(1, 1, 1, HEADERS.length).getValues()[0];
  const hasHeaders = firstRow.some(Boolean);

  if (!hasHeaders) {
    sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]);
    sheet.setFrozenRows(1);
  }

  sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight("bold");
}

function listEntries_() {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_NAME);
  const values = sheet.getDataRange().getDisplayValues();

  if (values.length <= 1) return [];

  const headers = values[0];
  return values.slice(1)
    .filter(row => row.some(Boolean))
    .map(row => {
      const obj = {};
      headers.forEach((h, i) => obj[h] = row[i] || "");
      return obj;
    });
}

function upsertEntry_(entry) {
  if (!entry.date) throw new Error("Date is required.");

  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_NAME);
  const values = sheet.getDataRange().getDisplayValues();
  const rows = values.slice(1);

  let targetRow = -1;
  for (let i = 0; i < rows.length; i++) {
    if (String(rows[i][0]) === String(entry.date)) {
      targetRow = i + 2;
      break;
    }
  }

  const rowData = HEADERS.map(header => {
    if (header === "updatedAt") return new Date().toISOString();
    return entry[header] || "";
  });

  if (targetRow > -1) {
    sheet.getRange(targetRow, 1, 1, HEADERS.length).setValues([rowData]);
  } else {
    sheet.appendRow(rowData);
  }
}

function json_(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
