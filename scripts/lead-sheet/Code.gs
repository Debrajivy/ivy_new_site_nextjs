/**
 * Saves website form submissions to the "Course-lead-ivy" Google Sheet.
 * Paste this into the sheet: Extensions > Apps Script. Steps are in README.md next to this file.
 * The website calls it from src/app/api/lead-sheet/route.ts.
 */
const SHEET_NAME = 'Sheet1';
const HEADERS = ['Submitted At (IST)', 'Form', 'Course', 'Name', 'Email', 'Phone', 'City', 'Page URL', 'LeadSquared Status'];

/** Run once from the editor. Adds the header row and prints the secret token in the log. */
function setup() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  ss.setSpreadsheetTimeZone('Asia/Kolkata');
  const sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) throw new Error('Tab "' + SHEET_NAME + '" not found.');

  if (sheet.getLastRow() === 0) {
    sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]).setFontWeight('bold');
    sheet.setFrozenRows(1);
    sheet.getRange('A2:A').setNumberFormat('dd-mmm-yyyy hh:mm:ss');
  }

  const props = PropertiesService.getScriptProperties();
  let token = props.getProperty('LEAD_SHEET_TOKEN');
  if (!token) {
    token = (Utilities.getUuid() + Utilities.getUuid()).replace(/-/g, '');
    props.setProperty('LEAD_SHEET_TOKEN', token);
  }
  Logger.log('LEAD_SHEET_TOKEN = ' + token);
}

function doPost(e) {
  let data;
  try {
    data = JSON.parse(e.postData.contents);
  } catch (err) {
    return reply({ ok: false, error: 'Invalid JSON' });
  }

  const token = PropertiesService.getScriptProperties().getProperty('LEAD_SHEET_TOKEN');
  if (!token || data.token !== token) return reply({ ok: false, error: 'Unauthorised' });

  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(15000); // two leads at the same moment must not land on the same row
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_NAME);
    const row = [
      new Date(),
      asText(data.form),
      asText(data.course),
      asText(data.name),
      asText(data.email),
      asText(data.phone),
      asText(data.city),
      asText(data.pageUrl),
      asText(data.crmStatus),
    ];
    sheet.getRange(sheet.getLastRow() + 1, 1, 1, row.length).setValues([row]);
    SpreadsheetApp.flush();
    return reply({ ok: true });
  } catch (err) {
    console.error(err);
    return reply({ ok: false, error: 'Could not save the row' });
  } finally {
    lock.releaseLock();
  }
}

/** The leading apostrophe stores plain text: keeps "+91..." and "0..." phones intact and blocks formulas. */
function asText(value) {
  const text = value === undefined || value === null ? '' : String(value);
  return text ? "'" + text : '';
}

function reply(body) {
  return ContentService.createTextOutput(JSON.stringify(body)).setMimeType(ContentService.MimeType.JSON);
}
