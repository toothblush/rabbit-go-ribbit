// Set SPREADSHEET_ID in Project Settings > Script properties.
function doPost(e) {
  var name = String(e.parameter.name || '').trim();
  if (!name || name.length > 100) {
    return jsonResponse({ ok: false });
  }
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);
    var spreadsheetId = PropertiesService.getScriptProperties().getProperty('SPREADSHEET_ID');
    var spreadsheet = SpreadsheetApp.openById(spreadsheetId);
    var sheet = spreadsheet.getSheetByName('Names');
    if (!sheet) {
      sheet = spreadsheet.insertSheet('Names');
      sheet.appendRow(['Timestamp', 'Name']);
    }
    // Store names as text, including names beginning with an equals sign.
    sheet.appendRow([new Date(), "'" + name]);
    SpreadsheetApp.flush();
    return jsonResponse({ ok: true });
  } catch (error) {
    return jsonResponse({ ok: false });
  } finally {
    if (lock.hasLock()) lock.releaseLock();
  }
}

function jsonResponse(value) {
  return ContentService.createTextOutput(JSON.stringify(value))
    .setMimeType(ContentService.MimeType.JSON);
}