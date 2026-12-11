// Paste this into your Google Sheet: Extensions > Apps Script.
// Then Deploy > New deployment > Web app, "Who has access: Anyone".
function doPost(e) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(["Timestamp", "Name", "Date of birth", "Place of birth"]);
  }
  sheet.appendRow([
    new Date(),
    e.parameter.name,
    e.parameter.dob,
    e.parameter.pob
  ]);
  return ContentService.createTextOutput("OK");
}
