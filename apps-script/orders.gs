/**
 * دعوتي — استقبال الطلبات في شيت جوجل
 * ------------------------------------------------------------
 * إزاي تركّبه (مرة واحدة، من حساب جوجل بتاعك):
 * 1) افتح https://sheets.new واعمل شيت جديد، وسمّيه: طلبات دعوتي
 *    (لو مسمّيتهوش، السكربت بيعمله لوحده أول طلب).
 * 2) من الشيت: Extensions ← Apps Script، امسح اللي فيه، والصق الكود ده كله.
 * 3) غيّر السطر TOKEN تحت لأي كلمة سر من عندك (بتحمي قراءة الطلبات).
 * 4) Deploy ← New deployment ← Web app
 *      Execute as: Me
 *      Who has access: Anyone
 *    وبعدين Deploy ووافق على الصلاحيات، وخد اللينك اللي آخره /exec.
 * 5) ابعت اللينك ده لـ Instinct، وهو بيحطه في صفحة الطلب.
 *
 * الطلبات بتتكتب في الشيت: كل طلب سطر، والحالة بتبدأ "جديد".
 * لما تخلص طلب، غيّر الحالة لـ "تم" أو "اتعمل" — وبس.
 */

var SHEET_NAME = 'طلبات دعوتي';
var TOKEN = 'CHANGE_ME_1234';        /* ← غيّرها */
var TAB = 'الطلبات';

var HEADERS = [
  'وقت الطلب', 'كود الطلب', 'التصميم', 'اسم العريس', 'اسم العروسة',
  'تاريخ الفرح', 'الساعة', 'المكان', 'المنطقة', 'تليفون العميل',
  'الحالة', 'لينك صفحة العميل', 'ملاحظات', 'الأغنية', 'لينك الخريطة'
];

/* ---------- استقبال طلب جديد من الموقع ---------- */
function doPost(e) {
  try {
    var raw = (e && e.postData && e.postData.contents) || '{}';
    var body = JSON.parse(raw);
    var code = String(body.code || '').trim();
    if (!code) return out({ ok: false, error: 'no_code' });

    var sh = sheet();
    var rows = sh.getDataRange().getValues();
    for (var i = 1; i < rows.length; i++) {
      if (String(rows[i][1]).trim() === code) {
        return out({ ok: true, duplicate: true, code: code });
      }
    }

    sh.appendRow([
      new Date(),
      code,
      String(body.design || ''),
      String(body.groom || ''),
      String(body.bride || ''),
      String(body.date || ''),
      String(body.time || ''),
      String(body.venue || ''),
      String(body.area || ''),
      String(body.phone || ''),
      'جديد',
      '',
      '',
      String(body.soundName || body.sound || ''),
      String(body.maps || '')
    ]);

    return out({ ok: true, code: code, row: sh.getLastRow() });
  } catch (err) {
    return out({ ok: false, error: String(err) });
  }
}

/* ---------- قراءة الطلبات (للمتابعة) ----------
 * مثال:  <لينك الـ/exec>?token=كلمة_السر
 *         <لينك الـ/exec>?token=كلمة_السر&status=جديد
 */
function doGet(e) {
  var p = (e && e.parameter) || {};
  if (String(p.token || '') !== TOKEN) {
    return out({ ok: false, error: 'bad_token' });
  }
  var sh = sheet();
  var rows = sh.getDataRange().getValues();
  var want = String(p.status || '').trim();
  var orders = [];
  for (var i = 1; i < rows.length; i++) {
    var r = rows[i];
    if (!String(r[1] || '').trim()) continue;
    var status = String(r[10] || '').trim();
    if (want && status !== want) continue;
    orders.push({
      row: i + 1,
      code: String(r[1] || ''),
      design: String(r[2] || ''),
      groom: String(r[3] || ''),
      bride: String(r[4] || ''),
      date: String(r[5] || ''),
      time: String(r[6] || ''),
      venue: String(r[7] || ''),
      area: String(r[8] || ''),
      phone: String(r[9] || ''),
      status: status,
      pageLink: String(r[11] || ''),
      notes: String(r[12] || ''),
      sound: String(r[13] || ''),
      maps: String(r[14] || ''),
      at: r[0] ? new Date(r[0]).toISOString() : ''
    });
  }
  return out({ ok: true, count: orders.length, orders: orders });
}

/* ---------- أدوات ---------- */
function out(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

function sheet() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  if (!ss) {
    /* لو السكربت مستقل مش مربوط بشيت: بندوّر على الشيت بالاسم أو بنعمله */
    var it = DriveApp.getFilesByName(SHEET_NAME);
    ss = it.hasNext() ? SpreadsheetApp.open(it.next()) : SpreadsheetApp.create(SHEET_NAME);
  }
  var sh = ss.getSheetByName(TAB) || ss.insertSheet(TAB);
  if (sh.getLastRow() === 0) {
    sh.appendRow(HEADERS);
    sh.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold');
    sh.setFrozenRows(1);
    sh.setColumnWidth(1, 150);
    sh.setColumnWidth(11, 90);
    sh.setColumnWidth(12, 220);
  }
  return sh;
}
