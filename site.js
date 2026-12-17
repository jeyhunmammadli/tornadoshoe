/* ===== SAYT AYARLARI — yalnız bu hissəni dəyişin ===== */
var SITE = {
  // Google Apps Script veb tətbiq linkiniz (sonu /exec ilə bitir):
  APP_URL: 'https://script.google.com/macros/s/AKfycbxuj-LJwnvb5D0doZLPlrLKd5Q1xZTxRjwZKLXlwdClZbpVMyF6TG_kDCBgrXox4W309A/exec',
  WHATSAPP: '994509775777',          // ölkə kodu + nömrə, + və boşluqsuz
  PHONE: '+994 50 222 11 11',
  ADDRESS: '44 Cəfər Cabbarlı küçəsi, Bakı 1065', // boş qalsa göstərilmir
  HOURS: '',                          // məsələn: 'B.e.–Şənbə, 09:00–19:00'
  INSTAGRAM: '',                      // məsələn: 'tornadoshoe' (@ olmadan)
  EMAIL: 'jeyhun@tornadoshoe.com'                           // məsələn: 'jeyhun@tornadoshoe.com'
};
/* ===================================================== */

var LOGO = '<svg viewBox="1129.3 475.0 533.1 130.9" role="img" aria-label="Tornado"><path fill="currentColor" d="M 1295.6 514.7 L 1342.8 514.7 L 1342.8 529.1 L 1327.3 529.1 L 1327.3 565.2 L 1311.1 565.2 L 1311.1 529.1 L 1295.6 529.1 Z M 1295.6 514.7 "/><path fill="currentColor" d="M 1369.8 552.2 C 1376.3 552.2 1381.3 547.1 1381.3 540 C 1381.3 532.8 1376.3 527.7 1369.8 527.7 C 1363.3 527.7 1358.3 532.8 1358.3 540 C 1358.3 547.1 1363.3 552.2 1369.8 552.2 M 1369.8 513.3 C 1386.3 513.3 1398.2 525.2 1398.2 540 C 1398.2 554.7 1386.3 566.6 1369.8 566.6 C 1353.3 566.6 1341.3 554.7 1341.3 540 C 1341.3 525.2 1353.3 513.3 1369.8 513.3 "/><path fill="currentColor" d="M 1424.5 537.8 C 1427.7 537.8 1429.9 535.6 1429.9 533.1 C 1429.9 530.6 1427.7 528.4 1424.5 528.4 L 1415.1 528.4 L 1415.1 537.8 Z M 1398.9 514.7 L 1425.9 514.7 C 1438.5 514.7 1446.5 522.7 1446.5 533.1 C 1446.5 538.6 1444.1 542.3 1441.9 544.6 C 1440.6 545.9 1439.1 547.1 1437.5 547.9 L 1447.2 565.2 L 1430.6 565.2 L 1422.7 551.1 L 1415.1 551.1 L 1415.1 565.2 L 1398.9 565.2 Z M 1398.9 514.7 "/><path fill="currentColor" d="M 1447.9 514.7 L 1466.6 514.7 L 1481.7 541.4 L 1482.5 541.4 L 1481.4 534.6 L 1481.4 514.7 L 1497.6 514.7 L 1497.6 565.2 L 1478.9 565.2 L 1463.7 538.5 L 1463.0 538.5 L 1464.1 545.4 L 1464.1 565.2 L 1447.9 565.2 Z M 1447.9 514.7 "/><path fill="currentColor" d="M 1531.4 543.2 L 1527.8 528.8 L 1523.8 528.8 L 1520.2 543.2 Z M 1512.7 514.7 L 1539.0 514.7 L 1553.0 565.2 L 1537.2 565.2 L 1534.6 555.4 L 1517.0 555.4 L 1514.5 565.2 L 1498.6 565.2 Z M 1512.7 514.7 "/><path fill="currentColor" d="M 1573.5 551.1 C 1580.7 551.1 1585.1 546.9 1585.1 540 C 1585.1 533.0 1580.7 528.8 1573.5 528.8 L 1568.8 528.8 L 1568.8 551.1 Z M 1552.6 514.7 L 1573.9 514.7 C 1590.8 514.7 1602.0 525.9 1602.0 540 C 1602.0 554.0 1590.8 565.2 1573.9 565.2 L 1552.6 565.2 Z M 1552.6 514.7 "/><path fill="currentColor" d="M 1631.8 552.2 C 1638.3 552.2 1643.4 547.1 1643.4 540 C 1643.4 532.8 1638.3 527.7 1631.8 527.7 C 1625.4 527.7 1620.3 532.8 1620.3 540 C 1620.3 547.1 1625.4 552.2 1631.8 552.2 M 1631.8 513.3 C 1648.3 513.3 1660.3 525.2 1660.3 540 C 1660.3 554.7 1648.3 566.6 1631.8 566.6 C 1615.4 566.6 1603.4 554.7 1603.4 540 C 1603.4 525.2 1615.4 513.3 1631.8 513.3 "/><path fill="#ED1C24" d="M 1243.1 477.0 C 1251.9 482.9 1259.0 491.6 1263.7 501.6 C 1273.3 522.2 1271.2 547.1 1260.4 566.8 C 1248.3 589.1 1227.5 602.3 1203.6 602.9 C 1164.1 603.8 1131.2 569.2 1142.2 530.6 C 1150.0 503.4 1175.8 487.9 1201.1 495.6 C 1221.1 501.7 1234.1 520.3 1229.9 540.9 C 1226.2 554.7 1217.1 565.4 1203.3 567.7 C 1189.2 570.0 1175.0 561.9 1171.0 549.1 C 1166.8 535.5 1175.2 520.0 1190.0 518.7 C 1201.3 518.1 1211.2 527.0 1209.6 537.7 C 1208.5 544.7 1202.6 550.3 1195.9 549.4 C 1192.8 549.0 1190.1 547.2 1188.8 544.9 C 1191.1 546.2 1193.7 546.4 1195.8 545.9 C 1199.9 544.8 1202.1 540.8 1201.9 537.1 C 1201.8 532.3 1196.9 527.9 1190.9 528.6 C 1182.8 530.1 1180.0 539.0 1182.5 545.2 C 1184.8 551.1 1192.6 555.7 1200.7 553.8 C 1208.2 552.0 1213.1 545.4 1214.4 537.9 C 1216.2 525.5 1208.0 515.5 1196.2 512.3 C 1179.3 507.8 1164.4 519.0 1159.8 535.5 C 1152.3 562.5 1176.7 585.3 1203.4 585.4 C 1220.5 585.7 1237.1 576.9 1248.0 559.5 C 1258.7 542.6 1260.4 522.7 1255.7 504.5 C 1251.9 489.7 1245.0 480.0 1243.1 477.0 "/></svg>';
var SPIRAL = '<svg viewBox="1130.3 476.0 144.1 128.9" aria-hidden="true"><path fill="#ED1C24" d="M 1243.1 477.0 C 1251.9 482.9 1259.0 491.6 1263.7 501.6 C 1273.3 522.2 1271.2 547.1 1260.4 566.8 C 1248.3 589.1 1227.5 602.3 1203.6 602.9 C 1164.1 603.8 1131.2 569.2 1142.2 530.6 C 1150.0 503.4 1175.8 487.9 1201.1 495.6 C 1221.1 501.7 1234.1 520.3 1229.9 540.9 C 1226.2 554.7 1217.1 565.4 1203.3 567.7 C 1189.2 570.0 1175.0 561.9 1171.0 549.1 C 1166.8 535.5 1175.2 520.0 1190.0 518.7 C 1201.3 518.1 1211.2 527.0 1209.6 537.7 C 1208.5 544.7 1202.6 550.3 1195.9 549.4 C 1192.8 549.0 1190.1 547.2 1188.8 544.9 C 1191.1 546.2 1193.7 546.4 1195.8 545.9 C 1199.9 544.8 1202.1 540.8 1201.9 537.1 C 1201.8 532.3 1196.9 527.9 1190.9 528.6 C 1182.8 530.1 1180.0 539.0 1182.5 545.2 C 1184.8 551.1 1192.6 555.7 1200.7 553.8 C 1208.2 552.0 1213.1 545.4 1214.4 537.9 C 1216.2 525.5 1208.0 515.5 1196.2 512.3 C 1179.3 507.8 1164.4 519.0 1159.8 535.5 C 1152.3 562.5 1176.7 585.3 1203.4 585.4 C 1220.5 585.7 1237.1 576.9 1248.0 559.5 C 1258.7 542.6 1260.4 522.7 1255.7 504.5 C 1251.9 489.7 1245.0 480.0 1243.1 477.0 "/></svg>';

(function () {
  var page = document.body.getAttribute('data-page') || '';
  var nav = [
    ['index.html', 'Ana səhifə', 'home'],
    ['kataloq.html', 'Kataloq', 'catalog'],
    ['topdan.html', 'Topdan sifariş', 'wholesale'],
    ['perakende.html', 'Pərakəndə sifariş', 'retail'],
    ['haqqimizda.html', 'Haqqımızda', 'about'],
    ['elaqe.html', 'Əlaqə', 'contact']
  ];
  function el(tag, attrs, text) {
    var e = document.createElement(tag);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    if (text) e.textContent = text;
    return e;
  }

  // header
  var head = el('header', { 'class': 'top' });
  var row = el('div', { 'class': 'wrap toprow' });
  var logo = el('a', { href: 'index.html', 'class': 'logo', 'aria-label': 'Tornado — ana səhifə' });
  logo.innerHTML = LOGO;
  row.appendChild(logo);
  var navEl = el('nav', { 'class': 'nav', 'aria-label': 'Əsas menyu' });
  nav.forEach(function (n) {
    var a = el('a', { href: n[0] }, n[1]);
    if (n[2] === page) a.setAttribute('aria-current', 'page');
    navEl.appendChild(a);
  });
  row.appendChild(navEl);
  head.appendChild(row);
  document.body.insertBefore(head, document.body.firstChild);

  Array.prototype.forEach.call(document.querySelectorAll('[data-spiral]'), function (b) { b.innerHTML = SPIRAL; });

  // embedded order pages
  var frame = document.getElementById('app');
  if (frame) {
    var p = frame.getAttribute('data-app');
    if (/^https:\/\/script\.google\.com\/.+\/exec$/.test(SITE.APP_URL)) {
      frame.src = SITE.APP_URL + (p ? '?page=' + p : '');
    } else {
      var box = el('div', { 'class': 'wrap setup' });
      box.innerHTML = '<p><b>Bu səhifə hələ qoşulmayıb.</b></p><p>site.js faylında APP_URL sətrinə Google Apps Script linkinizi yazın.</p>';
      frame.parentNode.replaceChild(box, frame);
    }
  }

  // contact blocks: <div data-contact></div>
  function waLink(text) { return 'https://wa.me/' + SITE.WHATSAPP + (text ? '?text=' + encodeURIComponent(text) : ''); }
  Array.prototype.forEach.call(document.querySelectorAll('[data-wa]'), function (a) { a.href = waLink(a.getAttribute('data-wa')); });
  Array.prototype.forEach.call(document.querySelectorAll('[data-contact]'), function (box) {
    var items = [
      ['WhatsApp', '+' + SITE.WHATSAPP.replace(/^(\d{3})(\d{2})(\d{3})(\d{2})(\d{2})$/, '$1 $2 $3 $4 $5'), waLink('')],
      ['Telefon', SITE.PHONE, 'tel:' + SITE.PHONE.replace(/\s/g, '')],
      ['Ünvan', SITE.ADDRESS, SITE.ADDRESS ? 'https://maps.google.com/?q=' + encodeURIComponent(SITE.ADDRESS) : ''],
      ['İş saatları', SITE.HOURS, ''],
      ['Instagram', SITE.INSTAGRAM ? '@' + SITE.INSTAGRAM : '', SITE.INSTAGRAM ? 'https://instagram.com/' + encodeURIComponent(SITE.INSTAGRAM) : ''],
      ['E-poçt', SITE.EMAIL, SITE.EMAIL ? 'mailto:' + SITE.EMAIL : '']
    ];
    items.forEach(function (it) {
      if (!it[1]) return;
      var d = el('div', { 'class': 'crow' });
      d.appendChild(el('span', { 'class': 'clbl' }, it[0]));
      var v = it[2] ? el('a', { href: it[2], target: it[2].indexOf('http') === 0 ? '_blank' : '_self', rel: 'noopener' }, it[1]) : el('span', {}, it[1]);
      v.className = 'cval';
      d.appendChild(v);
      box.appendChild(d);
    });
  });

  // footer (not on full-screen order pages)
  if (!frame) {
    var f = el('footer', { 'class': 'foot' });
    f.innerHTML = '<div class="wrap footrow"><a class="logo" href="index.html">' + LOGO + '</a><span class="fl"></span><span>© ' + new Date().getFullYear() + ' Tornado Trading</span></div>';
    var fl = f.querySelector('.fl');
    [['topdan.html', 'Topdan'], ['perakende.html', 'Pərakəndə'], ['elaqe.html', 'Əlaqə']].forEach(function (n) { fl.appendChild(el('a', { href: n[0] }, n[1])); });
    document.body.appendChild(f);
  }
})();
