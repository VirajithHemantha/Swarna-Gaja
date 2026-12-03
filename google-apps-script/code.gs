/**
 * Kasun & Nisansala – RSVP + Wishes receiver
 *
 * Sheet: https://docs.google.com/spreadsheets/d/1xQquKKNbcaxpGSlnBNWSTz213FOipcsg4-RPFuGQFKo
 *
 * Creates these tabs automatically, each with a formatted header row:
 *   RSVP     – one row per RSVP reply
 *   Wishes   – one row per wish / blessing
 *   Summary  – live totals (formulas)
 *
 * Setup (once):
 *  1. Open the sheet → Extensions → Apps Script.
 *  2. Replace everything in Code.gs with this file and click Save.
 *  3. Pick "setup" in the function dropdown and click Run (authorise when asked).
 *     This creates the RSVP, Wishes and Summary tabs with headers straight away.
 *  4. Deploy → New deployment → type "Web app".
 *       Execute as:      Me
 *       Who has access:  Anyone
 *  5. Copy the Web app URL (ends in /exec) into the website's VITE_GOOGLE_SCRIPT_URL and redeploy the site.
 *
 * After editing this script later, use Deploy → Manage deployments → Edit → Version: New version,
 * so the same /exec URL keeps working.
 */

const SPREADSHEET_ID = '1xQquKKNbcaxpGSlnBNWSTz213FOipcsg4-RPFuGQFKo';
const SUMMARY_SHEET = 'Summary';

const SHEETS = {
  rsvp: {
    name: 'RSVP',
    headers: [
      'Timestamp',
      'Guest Name (typed)',
      'Invited As',
      'Prefix',
      'Reserved Seats',
      'Response',
      'Attending Count',
      'Submitted At (ISO)',
    ],
    widths: [150, 200, 220, 90, 120, 130, 130, 200],
  },
  wishes: {
    name: 'Wishes',
    headers: [
      'Timestamp',
      'Name',
      'Wish',
      'Invited As',
      'Submitted At (ISO)',
    ],
    widths: [150, 200, 480, 220, 200],
  },
};

// Accept a few spellings from the website.
const SHEET_ALIASES = { rsvp: 'rsvp', wish: 'wishes', wishes: 'wishes', blessing: 'wishes', blessings: 'wishes' };

// ---------------------------------------------------------------------------
// Web app endpoints
// ---------------------------------------------------------------------------

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000); // two guests submitting at once never overwrite each other's row
  try {
    const raw = String((e && e.parameter && e.parameter.sheet) || '').toLowerCase();
    const key = SHEET_ALIASES[raw];
    if (!key) {
      return jsonResponse({ ok: false, error: 'Invalid sheet. Use "rsvp" or "wishes".' });
    }

    const payload = JSON.parse((e && e.parameter && e.parameter.payload) || '{}');
    const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
    const sheet = ensureSheet(ss, key);

    if (key === 'rsvp') {
      sheet.appendRow(rsvpRow(payload));
    } else {
      if (!sanitize(payload.message, 1000)) {
        return jsonResponse({ ok: false, error: 'Empty wish.' });
      }
      sheet.appendRow(wishRow(payload));
    }

    ensureSummarySheet(ss);
    return jsonResponse({ ok: true });
  } catch (error) {
    return jsonResponse({ ok: false, error: String(error && error.message ? error.message : error) });
  } finally {
    lock.releaseLock();
  }
}

function doGet() {
  return jsonResponse({ ok: true, service: 'isuru-amanda-wedding', timestamp: new Date().toISOString() });
}

/** Run once from the editor: creates every tab with headers before any guest replies. */
function setup() {
  const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  Object.keys(SHEETS).forEach(function (key) { ensureSheet(ss, key); });
  ensureSummarySheet(ss);
  removeEmptyDefaultSheet(ss);
}

// ---------------------------------------------------------------------------
// Rows
// ---------------------------------------------------------------------------

function rsvpRow(p) {
  const attending = p.status === 'accept';
  const reserved = toCount(p.reservedSeats);
  let count = attending ? toCount(p.attendingCount) || 1 : 0;
  if (reserved && count > reserved) count = reserved; // never more than the seats reserved

  return [
    new Date(),
    sanitize(p.name),
    sanitize(p.invitedAs),
    sanitize(p.prefix),
    reserved || '',
    attending ? 'Attending' : 'Not attending',
    count,
    sanitize(p.submittedAt),
  ];
}

function wishRow(p) {
  return [
    new Date(),
    sanitize(p.name) || 'Anonymous',
    sanitize(p.message, 1000),
    sanitize(p.invitedAs),
    sanitize(p.submittedAt),
  ];
}

// ---------------------------------------------------------------------------
// Sheet creation
// ---------------------------------------------------------------------------

/** Returns the tab for `key`, creating it and/or its header row if missing. */
function ensureSheet(ss, key) {
  const def = SHEETS[key];
  let sheet = ss.getSheetByName(def.name);
  if (!sheet) {
    sheet = ss.insertSheet(def.name, Object.keys(SHEETS).indexOf(key));
  }

  // Write headers when the tab is empty, or repair them if row 1 was cleared.
  const firstCell = sheet.getLastRow() === 0 ? '' : String(sheet.getRange(1, 1).getValue());
  if (firstCell !== def.headers[0]) {
    if (sheet.getLastRow() > 0) sheet.insertRowBefore(1);
    const header = sheet.getRange(1, 1, 1, def.headers.length);
    header.setValues([def.headers])
      .setFontWeight('bold')
      .setBackground('#F5EDDC')
      .setFontColor('#8C6420')
      .setVerticalAlignment('middle');
    sheet.setFrozenRows(1);
    sheet.setRowHeight(1, 32);
    sheet.getRange('A:A').setNumberFormat('yyyy-mm-dd hh:mm');
    def.widths.forEach(function (w, i) { sheet.setColumnWidth(i + 1, w); });
    if (key === 'wishes') sheet.getRange('C:C').setWrap(true);
  }
  return sheet;
}

/** Totals that update automatically as replies come in. */
function ensureSummarySheet(ss) {
  if (ss.getSheetByName(SUMMARY_SHEET)) return;
  const s = ss.insertSheet(SUMMARY_SHEET);
  const r = "'" + SHEETS.rsvp.name + "'";
  const w = "'" + SHEETS.wishes.name + "'";
  const rows = [
    ['Summary', ''],
    ['Total RSVP responses', '=COUNTA(' + r + '!F2:F)'],
    ['Attending (responses)', '=COUNTIF(' + r + '!F2:F,"Attending")'],
    ['Not attending (responses)', '=COUNTIF(' + r + '!F2:F,"Not attending")'],
    ['Total guests attending', '=SUM(' + r + '!G2:G)'],
    ['Seats reserved (responded guests)', '=SUM(' + r + '!E2:E)'],
    ['Total wishes', '=COUNTA(' + w + '!C2:C)'],
  ];
  s.getRange(1, 1, rows.length, 2).setValues(rows);
  s.getRange('A1:B1').setFontWeight('bold').setBackground('#F5EDDC').setFontColor('#8C6420');
  s.getRange('A2:A' + rows.length).setFontWeight('bold');
  s.setColumnWidth(1, 260);
  s.setColumnWidth(2, 120);
}

/** Deletes the blank "Sheet1" a new spreadsheet starts with, once our tabs exist. */
function removeEmptyDefaultSheet(ss) {
  ['Sheet1', 'Sheet 1'].forEach(function (name) {
    const sh = ss.getSheetByName(name);
    if (sh && sh.getLastRow() === 0 && ss.getSheets().length > 1) ss.deleteSheet(sh);
  });
}

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function toCount(value) {
  const n = parseInt(value, 10);
  return isNaN(n) || n < 0 ? 0 : Math.min(n, 50);
}

function sanitize(value, maxLength) {
  if (value === null || value === undefined) return '';
  // Stop text starting with = + - @ being treated as a spreadsheet formula
  return String(value).trim().replace(/^[=+\-@]/, "'$&").slice(0, maxLength || 200);
}

function jsonResponse(data) {
  return ContentService.createTextOutput(JSON.stringify(data)).setMimeType(ContentService.MimeType.JSON);
}
