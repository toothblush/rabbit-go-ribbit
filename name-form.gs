// Set SPREADSHEET_ID in Project Settings > Script properties.
function doPost(e) {
  var name = String(e.parameter.name || '').trim();
  var word = String(e.parameter.word || '').trim();
  var image = String(e.parameter.image || '').trim();
  if (!name || name.length > 100 || !word || word.length > 100) {
    return jsonResponse({ ok: false });
  }
  if (image && (image.length > 20000 || !/^data:image\/png;base64,[A-Za-z0-9+/]+={0,2}$/.test(image))) {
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
      sheet.appendRow(['Timestamp', 'Name', 'Word suggestion', 'Pixel image PNG']);
    } else {
      var headers = ['Timestamp', 'Name', 'Word suggestion', 'Pixel image PNG'];
      headers.forEach(function(header, index) {
        var cell = sheet.getRange(1, index + 1);
        if (!cell.getValue()) cell.setValue(header);
      });
    }
    sheet.appendRow([new Date(), "'" + name, "'" + word, image ? "'" + image : '']);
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