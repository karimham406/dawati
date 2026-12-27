/* ============================================================
   دعوتي — المحرّك المشترك
   كل صفحة تصميم بتحمّل الملف ده، وهو اللي بيحط بيانات العميل
   في مكانها، ويشغّل العدّاد والتهاني ولينك الخريطة والتقويم.
   ============================================================ */
(function () {
  'use strict';

  var TZ = 'Africa/Cairo';
  var CUSTOMERS = window.INVITE_CUSTOMERS || {};
  var params = new URLSearchParams(location.search);
  var slug = params.get('c') || 'sample';
  var data = CUSTOMERS[slug] || CUSTOMERS.sample || {};

  window.INVITE_SLUG = slug;
  window.INVITE = data;

  var AR = new Intl.NumberFormat('ar-EG', { useGrouping: false });

  /* ---------- التاريخ ---------- */
  function fmt(iso) {
    var d = new Date(iso || '');
    if (isNaN(d.getTime())) return { line: '', day: '', time: '' };
    var day = new Intl.DateTimeFormat('ar-EG', {
      weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: TZ
    }).format(d);
    var tp = new Intl.DateTimeFormat('en-GB', {
      hour: '2-digit', minute: '2-digit', hour12: false, timeZone: TZ
    }).formatToParts(d);
    var hh = 0, mm = '00';
    tp.forEach(function (p) {
      if (p.type === 'hour') hh = parseInt(p.value, 10);
      if (p.type === 'minute') mm = p.value;
    });
    var h12 = hh % 12 === 0 ? 12 : hh % 12;
    var time = AR.format(h12)
      + (mm === '00' ? '' : ':' + AR.format(parseInt(mm, 10)))
      + ' ' + (hh >= 12 ? 'مساءً' : 'صباحاً');
    return { line: day + ' · ' + time, day: day, time: time };
  }
  var F = fmt(data.dateISO);
  if (!data.dateLine) data.dateLine = F.line;
  if (!data.dayLine) data.dayLine = F.day;
  if (!data.timeLine) data.timeLine = F.time;

  /* ---------- عنوان الصفحة ---------- */
  document.title = 'دعوة ' + (data.type || '') + ' · ' + (data.groom || '') + ' و' + (data.bride || '');
  var metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) metaDesc.setAttribute('content', data.dateLine + ' — ' + data.venue + '، ' + data.area);

  /* ---------- النصوص ---------- */
  document.querySelectorAll('[data-bind]').forEach(function (el) {
    var v = data[el.getAttribute('data-bind')];
    if (v !== undefined && v !== null) el.textContent = v;
  });

  /* ---------- حكايتنا (سطر لكل عنصر) ---------- */
  document.querySelectorAll('[data-story]').forEach(function (box) {
    var lines = data.story || [];
    box.innerHTML = '';
    lines.forEach(function (line, i) {
      var p = document.createElement('p');
      p.className = 'story-line' + (i === lines.length - 1 ? ' story-line--gold' : '');
      p.textContent = line;
      box.appendChild(p);
    });
  });

  /* ---------- الصورة ---------- */
  document.querySelectorAll('[data-img="photo"]').forEach(function (el) {
    if (data.photo) { el.src = data.photo; }
    else {
      var wrap = el.closest('[data-photo-wrap]') || el.parentNode;
      wrap.classList.add('no-photo');
      el.remove();
    }
  });

  /* ---------- لينكات ---------- */
  function calendarUrl() {
    var d = new Date(data.dateISO || '');
    if (isNaN(d.getTime())) return '';
    var end = new Date(d.getTime() + 3 * 3600 * 1000);
    function z(t) { return t.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, ''); }
    var text = (data.type || 'دعوة') + ' ' + (data.groom || '') + ' و' + (data.bride || '');
    var loc = (data.venue || '') + (data.area ? ' — ' + data.area : '');
    return 'https://calendar.google.com/calendar/render?action=TEMPLATE'
      + '&text=' + encodeURIComponent(text)
      + '&dates=' + z(d) + '/' + z(end)
      + '&location=' + encodeURIComponent(loc)
      + '&details=' + encodeURIComponent('دعوة ' + (data.type || ''));
  }

  /* لينك الخريطة: لو العميل بعت لينك بنستخدمه، وإلا بندوّر على المكان والمنطقة */
  if (!data.maps && (data.venue || data.area)) {
    data.maps = 'https://www.google.com/maps/search/?api=1&query='
      + encodeURIComponent([data.venue, data.area].filter(Boolean).join('، '));
  }

  document.querySelectorAll('[data-href="maps"]').forEach(function (el) {
    if (data.maps) el.href = data.maps; else el.style.display = 'none';
  });
  document.querySelectorAll('[data-href="calendar"]').forEach(function (el) {
    var u = calendarUrl();
    if (u) el.href = u; else el.style.display = 'none';
  });
  document.querySelectorAll('[data-href="photos"]').forEach(function (el) {
    if (data.photosUrl) el.href = data.photosUrl; else el.style.display = 'none';
  });

  /* ---------- العدّاد ---------- */
  var target = new Date(data.dateISO || '').getTime();
  var cd = {
    d: document.querySelector('[data-cd="d"]'),
    h: document.querySelector('[data-cd="h"]'),
    m: document.querySelector('[data-cd="m"]'),
    s: document.querySelector('[data-cd="s"]')
  };
  if (cd.d && !isNaN(target)) {
    var tick = function () {
      var diff = target - Date.now();
      if (diff <= 0) {
        var box = document.querySelector('[data-countdown]');
        if (box) box.innerHTML = '<div class="count-done">النهارده الفرحة</div>';
        clearInterval(timer);
        return;
      }
      var s = Math.floor(diff / 1000);
      var d = Math.floor(s / 86400); s -= d * 86400;
      var h = Math.floor(s / 3600); s -= h * 3600;
      var m = Math.floor(s / 60); s -= m * 60;
      cd.d.textContent = AR.format(d);
      cd.h.textContent = AR.format(h);
      cd.m.textContent = AR.format(m);
      cd.s.textContent = AR.format(s);
    };
    tick();
    var timer = setInterval(tick, 1000);
  }

  /* ---------- التهاني ---------- */
  function post(url, payload) {
    return new Promise(function (resolve) {
      var rid = 'r' + Date.now() + Math.random().toString(36).slice(2, 7);
      var frame = document.createElement('iframe');
      frame.name = 'f' + rid;
      frame.style.display = 'none';
      document.body.appendChild(frame);
      var form = document.createElement('form');
      form.method = 'POST';
      form.action = url;
      form.target = frame.name;
      form.style.display = 'none';
      payload.rid = rid;
      Object.keys(payload).forEach(function (k) {
        var i = document.createElement('input');
        i.type = 'hidden'; i.name = k; i.value = payload[k];
        form.appendChild(i);
      });
      document.body.appendChild(form);
      var settled = false;
      function finish(ok) {
        if (settled) return;
        settled = true;
        window.removeEventListener('message', onMsg);
        setTimeout(function () { frame.remove(); form.remove(); }, 1500);
        resolve(ok);
      }
      function onMsg(e) {
        var d = e.data;
        if (!d) return;
        if (typeof d === 'string' ? d.indexOf(rid) > -1 : (d && d.rid === rid)) finish(true);
      }
      window.addEventListener('message', onMsg);
      form.submit();
      setTimeout(function () { finish(true); }, 7000);
    });
  }

  document.querySelectorAll('[data-wish-form]').forEach(function (form) {
    var status = form.querySelector('[data-wish-status]');
    var nameEl = form.querySelector('[name="name"]');
    var msgEl = form.querySelector('[name="message"]');
    var btn = form.querySelector('[type="submit"]');
    var demo = form.getAttribute('data-wish-form') === 'demo';

    function say(t, kind) {
      if (!status) return;
      status.textContent = t;
      status.className = 'wish-status' + (kind ? ' is-' + kind : '');
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var nm = (nameEl && nameEl.value || '').trim();
      var msg = (msgEl && msgEl.value || '').trim();
      if (!nm || !msg) { say('اكتب اسمك وكلمتك الأول', 'err'); return; }

      if (!data.sheetUrl) {
        say('شكراً يا ' + nm + '! (نسخة تجريبية: الرسالة مش متسجلة)');
        form.reset();
        return;
      }
      if (btn) btn.disabled = true;
      say('بنبعت…');
      post(data.sheetUrl, { type: 'congrats', name: nm, message: msg, invite: slug }).then(function () {
        say('وصلت! شكراً يا ' + nm + ' 🤍');
        form.reset();
        if (btn) btn.disabled = false;
      });
    });
  });

  /* ---------- الموسيقى ---------- */
  document.querySelectorAll('[data-music]').forEach(function (btn) {
    if (!data.music) { btn.style.display = 'none'; return; }
    var audio = new Audio(data.music);
    audio.loop = true;
    btn.addEventListener('click', function () {
      if (audio.paused) { audio.play(); btn.classList.add('is-on'); }
      else { audio.pause(); btn.classList.remove('is-on'); }
    });
    window.INVITE_MUSIC = audio;
  });

  /* ---------- ورق الورد المتساقط ---------- */
  window.INVITE_PETALS = function (host, count) {
    if (!host) return;
    var n = count || 18;
    for (var i = 0; i < n; i++) {
      var p = document.createElement('span');
      p.className = 'petal';
      p.style.left = (Math.random() * 100).toFixed(1) + '%';
      p.style.animationDelay = (-Math.random() * 18).toFixed(1) + 's';
      p.style.animationDuration = (12 + Math.random() * 10).toFixed(1) + 's';
      p.style.setProperty('--s', (0.6 + Math.random() * 0.9).toFixed(2));
      p.style.opacity = (0.35 + Math.random() * 0.5).toFixed(2);
      host.appendChild(p);
    }
  };

  /* ---------- زر الطلب في آخر كل دعوة ---------- */
  if (params.get('thumb') !== '1') {
    var dn = (location.pathname.match(/design-(\d+)\.html/) || [])[1] || '';
    var st = document.createElement('style');
    st.textContent = '.ordercta{padding:26px 18px 100px;text-align:center;font-family:"Almarai",system-ui,sans-serif;direction:rtl;position:relative;z-index:30}'
      + '.ordercta__card{max-width:420px;margin:0 auto;background:linear-gradient(180deg,rgba(44,22,40,.97),rgba(26,12,24,.97));border:1px solid rgba(201,161,92,.55);border-radius:18px;padding:20px 18px 22px;box-shadow:0 24px 44px -34px rgba(0,0,0,.9)}'
      + '.ordercta__card p{margin:0 0 2px;color:#f0e3cc;font-size:13.5px;line-height:1.8}'
      + '.ordercta__card b{display:block;font-family:"Aref Ruqaa",serif;font-weight:400;color:#e6c68a;font-size:20px;line-height:1.6;margin:0 0 14px}'
      + '.ordercta__btn{display:inline-block;background:linear-gradient(180deg,#d6b276,#b0863f);color:#241020;text-decoration:none;border-radius:100px;padding:13px 26px;font-size:15px;font-weight:700}'
      + '.ordercta__note{display:block;margin:10px 0 0;font-size:11.5px;color:#c9b49c}';
    document.head.appendChild(st);
    var oc = document.createElement('div');
    oc.className = 'ordercta';
    oc.innerHTML = '<div class="ordercta__card"><p>عجبتك الدعوة دي؟</p><b>نعملها ليك باسمك وتفاصيلك</b>'
      + '<a class="ordercta__btn" href="order.html' + (dn ? '?d=' + dn : '') + '">اطلب دعوتك · ٢٩٩ جنيه</a>'
      + '<span class="ordercta__note">الدفع إنستاباي أو فودافون كاش</span></div>';
    document.body.appendChild(oc);
  }

  /* ---------- وضع المعاينة (صور التصاميم في صفحة الاختيار) ---------- */
  if (params.get('thumb') === '1') {
    document.documentElement.classList.add('thumb');
  }
})();

/* تاج «ينفع للفرح والخطوبة» على التصاميم اللي بتشتغل للحالتين */
(function () {
  var m = (location.pathname.match(/design-(\d+)\.html/) || [])[1];
  if (!m || ['1', '2', '10'].indexOf(m) === -1) return;
  function add() {
    var k = document.querySelector('.kicker');
    if (!k || document.querySelector('.dual-tag')) return;
    var p = document.createElement('p');
    p.className = 'dual-tag';
    p.textContent = 'ينفع للفرح والخطوبة';
    p.style.cssText = 'margin:6px 0 0;font-size:11px;color:#7a4a12;background:#fdf3e0;border:1px solid #e6cf9f;border-radius:999px;padding:3px 12px;display:inline-block;font-family:Almarai,system-ui,sans-serif;letter-spacing:.02em';
    k.insertAdjacentElement('afterend', p);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', add); else add();
})();
