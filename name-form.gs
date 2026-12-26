// Set SPREADSHEET_ID in Project Settings > Script properties.
function doPost(e) {
  var name = String(e.parameter.name || '').trim();
  var word = String(e.parameter.word || '').trim();
  var image = String(e.parameter.image || '').trim();
  var comments = String(e.parameter.comments || '').trim();
  if (!name || name.length > 100 || !word || word.length > 100 || comments.length > 2000 || !isDrawing(image)) {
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
      sheet.appendRow(['Timestamp', 'Name', 'Word suggestion', 'Pixel image PNG', 'Comments questions concerns']);
    } else {
      var headers = ['Timestamp', 'Name', 'Word suggestion', 'Pixel image PNG', 'Comments questions concerns'];
      headers.forEach(function(header, index) {
        var cell = sheet.getRange(1, index + 1);
        if (!cell.getValue()) cell.setValue(header);
      });
    }
    sheet.appendRow([new Date(), "'" + name, "'" + word, "'" + image, comments ? "'" + comments : ""]);
    SpreadsheetApp.flush();
    return jsonResponse({ ok: true });
  } catch (error) {
    return jsonResponse({ ok: false });
  } finally {
    if (lock.hasLock()) lock.releaseLock();
  }
}

function isDrawing(value) {
  if (!value || value.length > 40000 || !/^data:image\/png;base64,[A-Za-z0-9+/]+={0,2}$/.test(value)) return false;
  try {
    var bytes = Utilities.base64Decode(value.split(',')[1]);
    if (bytes.length < 24) return false;
    var signature = [137,80,78,71,13,10,26,10];
    for (var i = 0; i < signature.length; i++) {
      if ((bytes[i] & 255) !== signature[i]) return false;
    }
    function uint32(offset) {
      return ((bytes[offset] & 255) * 16777216) + ((bytes[offset+1] & 255) << 16) +
        ((bytes[offset+2] & 255) << 8) + (bytes[offset+3] & 255);
    }
    return uint32(16) === 80 && uint32(20) === 60;
  } catch (error) {
    return false;
  }
}

function jsonResponse(value) {
  return ContentService.createTextOutput(JSON.stringify(value))
    .setMimeType(ContentService.MimeType.JSON);
}
