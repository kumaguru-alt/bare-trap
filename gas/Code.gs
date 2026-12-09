/**
 * Google Apps Script backend for the shuketsu-eiyu web app.
 * Deploy this file as Code.gs, then deploy as a Web app.
 * Set Script Properties: DATA_PROPERTY_KEY = "SHUKETSU_DATA_V1"
 */

var DATA_PROPERTY_KEY = 'SHUKETSU_DATA_V1';

function doGet(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    return jsonResponse({ok: true, data: loadData()});
  } catch (error) {
    return jsonResponse({ok: false, error: String(error)}, 500);
  } finally {
    lock.releaseLock();
  }
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var body = e && e.postData && e.postData.contents ? JSON.parse(e.postData.contents) : {};
    if (body.action === 'save') {
      if (!Array.isArray(body.data)) {
        throw new Error('data must be an array');
      }
      saveData(body.data);
      return jsonResponse({ok: true, data: body.data});
    }
    if (body.action === 'load') {
      return jsonResponse({ok: true, data: loadData()});
    }
    throw new Error('Unknown action');
  } catch (error) {
    return jsonResponse({ok: false, error: String(error)}, 500);
  } finally {
    lock.releaseLock();
  }
}

function loadData() {
  var raw = PropertiesService.getScriptProperties().getProperty(DATA_PROPERTY_KEY);
  if (!raw) return null;
  return JSON.parse(raw);
}

function saveData(data) {
  PropertiesService.getScriptProperties().setProperty(DATA_PROPERTY_KEY, JSON.stringify(data));
}

function jsonResponse(obj, status) {
  var output = ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
  return output;
}
