// Groww-It lead manager. Paste into the leads Google Sheet (Extensions > Apps Script) and run `setup` once.
// The website writes columns A to G of the "Requests" tab. This script adds follow-up columns, a dashboard,
// a menu for WhatsApp leads and a morning summary. Keep rows in date order (use filter views, do not sort):
// the website deletes requests older than 12 months from the top.

var SUMMARY_TO = 'info@groww-it.com';
var TAB = 'Requests';
var HEAD = ['Received', 'Name', 'WhatsApp', 'Website', 'Request', 'Source', 'Consent', 'Status', 'Owner', 'Follow up on', 'Value (₹)', 'Notes'];
var STATUS = ['New', 'Contacted', 'Audit sent', 'Quoted', 'Won', 'Lost'];
var OWNERS = ['Ganpati', 'Naresh', 'Sudhanshu'];

function onOpen() {
  SpreadsheetApp.getUi().createMenu('Leads')
    .addItem('Add a WhatsApp or phone lead', 'addLead')
    .addItem('Email me today\'s summary', 'morningSummary')
    .addToUi();
}

function setup() {
  var ss = SpreadsheetApp.getActive();
  ss.setSpreadsheetTimeZone('Asia/Kolkata');
  formatLeads();
  buildDashboard();
  ScriptApp.getProjectTriggers().forEach(function (t) { ScriptApp.deleteTrigger(t); });
  ScriptApp.newTrigger('morningSummary').timeBased().everyDays(1).atHour(9).create();
  onOpen();
}

// Safe to run again and again: it only sets headers, dropdowns and colours.
function formatLeads() {
  var ss = SpreadsheetApp.getActive();
  var sh = ss.getSheetByName(TAB) || ss.insertSheet(TAB);
  var rows = sh.getMaxRows() - 1;
  sh.getRange(1, 1, 1, HEAD.length).setValues([HEAD]).setFontWeight('bold').setBackground('#4a0d2b').setFontColor('#ffffff');
  sh.setFrozenRows(1);
  sh.setFrozenColumns(2);
  [170, 150, 140, 200, 320, 90, 100, 110, 110, 110, 100, 260].forEach(function (w, i) { sh.setColumnWidth(i + 1, w); });
  var list = function (values) { return SpreadsheetApp.newDataValidation().requireValueInList(values, true).build(); };
  sh.getRange(2, 8, rows).setDataValidation(list(STATUS));
  sh.getRange(2, 9, rows).setDataValidation(list(OWNERS));
  sh.getRange(2, 10, rows).setDataValidation(SpreadsheetApp.newDataValidation().requireDate().build()).setNumberFormat('d mmm yyyy');
  sh.getRange(2, 11, rows).setNumberFormat('₹#,##0');
  sh.getRange(2, 5, rows).setWrap(true);

  var all = sh.getRange(2, 1, rows, HEAD.length);
  all.setFontWeight('normal'); // a row appended right under the header copies its bold
  var rule = function (formula, colour) {
    return SpreadsheetApp.newConditionalFormatRule().whenFormulaSatisfied(formula).setBackground(colour).setRanges([all]).build();
  };
  sh.setConditionalFormatRules([
    rule('=AND($J2<>"",$J2<=TODAY(),$H2<>"Won",$H2<>"Lost")', '#ffd9d4'), // follow-up due
    rule('=AND($B2<>"",OR($H2="",$H2="New"))', '#fff1c7'),                 // not contacted yet
    rule('=$H2="Won"', '#d7f0e5'),
    rule('=$H2="Lost"', '#eeeeee'),
  ]);
}

function buildDashboard() {
  var ss = SpreadsheetApp.getActive();
  var d = ss.getSheetByName('Dashboard') || ss.insertSheet('Dashboard', 0);
  d.clear();
  var r = "Requests!"; // whole columns, so inserted or deleted rows never shift the formulas
  var rows = [
    ['Groww-It leads', ''],
    ['All leads', '=MAX(0,COUNTA(' + r + 'B:B)-1)'],
    ['This month', '=COUNTIF(' + r + 'A:A,TEXT(TODAY(),"yyyy-mm")&"*")'],
    ['Waiting for first reply', '=COUNTIFS(' + r + 'B:B,"<>",' + r + 'H:H,"")+COUNTIF(' + r + 'H:H,"New")'],
    ['Follow-ups due', '=COUNTIFS(' + r + 'J:J,"<="&TODAY(),' + r + 'H:H,"<>Won",' + r + 'H:H,"<>Lost")'],
    ['', ''],
    ['By status', ''],
  ];
  STATUS.slice(1).forEach(function (s) { rows.push([s, '=COUNTIF(' + r + 'H:H,"' + s + '")']); });
  rows.push(['', ''], ['By source', '']);
  [['Audit form', 'website'], ['Call booking', 'booking'], ['WhatsApp', 'whatsapp'], ['Phone', 'phone']].forEach(function (s) {
    rows.push([s[0], '=COUNTIF(' + r + 'F:F,"' + s[1] + '")']);
  });
  rows.push(['', ''], ['Won value', '=SUMIF(' + r + 'H:H,"Won",' + r + 'K:K)'], ['Win rate', '=IFERROR(COUNTIF(' + r + 'H:H,"Won")/B2,0)']);
  d.getRange(1, 1, rows.length, 2).setValues(rows);
  d.getRange('A1').setFontSize(18).setFontWeight('bold').setFontColor('#4a0d2b');
  rows.forEach(function (row, i) {
    if (row[0] === 'By status' || row[0] === 'By source') d.getRange(i + 1, 1, 1, 2).setFontWeight('bold').setBackground('#ffb81c');
    if (row[0] === 'Won value') d.getRange(i + 1, 2).setNumberFormat('₹#,##0');
    if (row[0] === 'Win rate') d.getRange(i + 1, 2).setNumberFormat('0%');
  });
  d.setColumnWidth(1, 220);
  d.setColumnWidth(2, 120);
}

// Most people press WhatsApp, which does not pass through the website's forms. Record them here.
function addLead() {
  var ui = SpreadsheetApp.getUi();
  var ask = function (q) {
    var res = ui.prompt(q, ui.ButtonSet.OK_CANCEL);
    return res.getSelectedButton() === ui.Button.OK ? res.getResponseText().trim() : null;
  };
  var name = ask('Name or business name');
  if (!name) return;
  var phone = ask('WhatsApp or phone number');
  if (phone === null) return;
  var need = ask('What do they need?');
  if (need === null) return;
  var source = ask('Where from? Type whatsapp or phone');
  if (source === null) return;
  // A leading apostrophe keeps typed text as text, so it can never run as a formula.
  var text = function (v) { return /^[=+\-@]/.test(v) ? "'" + v : v; };
  SpreadsheetApp.getActive().getSheetByName(TAB).appendRow([
    new Date().toISOString(), text(name), text(phone), '', text(need),
    source.toLowerCase() === 'phone' ? 'phone' : 'whatsapp', 'asked us directly', 'New',
  ]);
}

// Pure: which rows need attention today. Columns are 0-based: B=1 name, H=7 status, J=9 follow-up date.
function pending(values, now) {
  var endOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 23, 59, 59);
  var out = { waiting: [], due: [] };
  values.slice(1).forEach(function (row) {
    var status = row[7] || 'New';
    if (!row[1] || status === 'Won' || status === 'Lost') return;
    if (status === 'New') out.waiting.push(row);
    else if (row[9] && new Date(row[9]) <= endOfToday) out.due.push(row);
  });
  return out;
}

function morningSummary() {
  formatLeads(); // new rows from the website pick up the dropdowns and colours
  var ss = SpreadsheetApp.getActive();
  var p = pending(ss.getSheetByName(TAB).getDataRange().getValues(), new Date());
  if (!p.waiting.length && !p.due.length) return;
  var line = function (row) { return '- ' + row[1] + ' · ' + row[2] + (row[8] ? ' · ' + row[8] : ''); };
  var body = 'Waiting for a first reply: ' + p.waiting.length + '\n' + p.waiting.map(line).join('\n') +
    '\n\nFollow-ups due: ' + p.due.length + '\n' + p.due.map(line).join('\n') +
    '\n\nOpen the sheet: ' + ss.getUrl();
  MailApp.sendEmail(SUMMARY_TO, 'Leads today: ' + p.waiting.length + ' waiting, ' + p.due.length + ' due', body);
}
