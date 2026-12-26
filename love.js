/* ============================================================
   حكايتنا — محرّك صفحة الحب
   بيقرا love-data.js ويبني الصفحة كلها من بيانات العميل.
   ============================================================ */
(function () {
  'use strict';

  var DB = window.LOVE_CUSTOMERS || {};
  var SLUG = (new URLSearchParams(location.search).get('c') || 'demo').trim();
  var D = DB[SLUG] || DB.demo;
  var stage = document.getElementById('stage');
  if (!D) { stage.innerHTML = '<p style="text-align:center;padding:80px 20px">الصفحة مش موجودة.</p>'; return; }

  /* ---------- helpers ---------- */
  var NF = new Intl.NumberFormat('ar-EG');
  var AR = '٠١٢٣٤٥٦٧٨٩';
  function num(n) { return NF.format(n); }
  function dig(n) { return String(n).replace(/\d/g, function (d) { return AR[+d]; }); }
  function pad2(n) { return (n < 10 ? '0' : '') + n; }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function parseDate(s) {
    if (!s) return null;
    var d = new Date(String(s).length <= 10 ? s + 'T00:00:00' : s);
    return isNaN(d.getTime()) ? null : d;
  }
  function arDate(s) {
    var d = parseDate(s); if (!d) return esc(s || '');
    return new Intl.DateTimeFormat('ar-EG', { day: 'numeric', month: 'long', year: 'numeric' }).format(d);
  }
  function arDateShort(s) {
    var d = parseDate(s); if (!d) return esc(s || '');
    return new Intl.DateTimeFormat('ar-EG', { day: 'numeric', month: 'long', year: 'numeric' }).format(d);
  }

  /* ---------- ornament builders (SVG, hand-drawn feel) ---------- */
  var LEAF = 'M0 0C6 -9 20 -9 26 0C20 9 6 9 0 0Z';
  function leaf(x, y, rot, s) {
    s = s || 1;
    return '<g transform="translate(' + x + ' ' + y + ') rotate(' + rot + ') scale(' + s + ')">' +
      '<path d="' + LEAF + '" fill="rgba(179,137,63,.10)"/>' +
      '<path d="M1 0H24" stroke-width=".7" opacity=".55"/></g>';
  }
  function flower(x, y, r, petals) {
    petals = petals || 5;
    var out = '<g transform="translate(' + x + ' ' + y + ')">';
    for (var i = 0; i < petals; i++) {
      out += '<ellipse cx="0" cy="' + (-r * 0.62) + '" rx="' + (r * 0.34) + '" ry="' + (r * 0.62) +
        '" transform="rotate(' + (360 / petals * i) + ')" fill="rgba(111,33,55,.14)" stroke-width=".7"/>';
    }
    out += '<circle r="' + (r * 0.24) + '" fill="rgba(179,137,63,.5)" stroke="none"/></g>';
    return out;
  }
  function spiral(x, y, rot, s) {
    s = s || 1;
    return '<g transform="translate(' + x + ' ' + y + ') rotate(' + rot + ') scale(' + s + ')">' +
      '<path d="M0 0C7 -1 11 3 9 8C7 13 -1 13 -3 7C-5 0 3 -7 11 -5C18 -3 21 3 20 9"/></g>';
  }
  function cornerOrn() {
    return '<svg class="orn orn--corner" viewBox="0 0 124 124" aria-hidden="true">' +
      '<path d="M2 122A118 118 0 0 1 122 2"/>' +
      '<path d="M8 108A96 96 0 0 1 108 8" opacity=".65"/>' +
      '<path d="M16 96A78 78 0 0 1 96 16" opacity=".35" stroke-dasharray="2 4"/>' +
      leaf(18, 84, 62, 1.05) + leaf(42, 46, 34, .95) + leaf(84, 18, 6, 1.05) +
      flower(30, 62, 9) + flower(62, 30, 9) +
      spiral(4, 116, 20, .95) + spiral(116, 4, -70, .95) +
      '</svg>';
  }
  function dividerOrn() {
    var half = '<path d="M128 20C108 20 100 8 82 12C64 16 58 26 40 22"/>' +
      leaf(106, 15, -22, .58) + leaf(92, 11, 14, .52) + leaf(64, 21, -8, .58) + leaf(48, 22, 18, .46) +
      '<circle cx="34" cy="22" r="1.6" fill="rgba(179,137,63,.6)" stroke="none"/>';
    return '<svg class="orn" viewBox="0 0 260 40" aria-hidden="true">' +
      '<g>' + half + '</g><g transform="translate(260 0) scale(-1 1)">' + half + '</g>' +
      '<path d="M130 9L136 20L130 31L124 20Z" fill="rgba(179,137,63,.55)" stroke-width=".8"/>' +
      '<circle cx="130" cy="20" r="2" fill="rgba(111,33,55,.5)" stroke="none"/>' +
      '<path d="M96 20H118M142 20H164" opacity=".5" stroke-dasharray="1 3"/>' +
      '</svg>';
  }
  function sprigOrn() {
    return '<svg class="arch__sprig" viewBox="0 0 80 80" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" aria-hidden="true">' +
      '<path d="M6 74C14 56 26 44 44 34C54 28 62 22 68 12"/>' +
      leaf(20, 58, -34, .9) + leaf(34, 44, -40, .85) + leaf(50, 30, -46, .8) +
      leaf(26, 62, 20, .7) + leaf(42, 46, 14, .65) +
      flower(66, 16, 11, 6) +
      '<path d="M52 34C58 26 64 22 72 20" opacity=".5"/>' +
      '</svg>';
  }
  function medallionOrn() {
    var out = '<svg viewBox="0 0 120 120" aria-hidden="true" class="orn">';
    out += '<circle cx="60" cy="60" r="56" stroke-width="1"/>';
    out += '<circle cx="60" cy="60" r="50" stroke-width=".7" opacity=".6" stroke-dasharray="1 4"/>';
    for (var i = 0; i < 16; i++) {
      var a = 360 / 16 * i;
      out += '<ellipse cx="60" cy="30" rx="5" ry="9" transform="rotate(' + a + ' 60 60)" fill="rgba(111,33,55,.10)" stroke-width=".7"/>';
    }
    out += flower(60, 60, 22, 8);
    out += '<circle cx="60" cy="60" r="3.4" fill="rgba(111,33,55,.55)" stroke="none"/>';
    out += leaf(60, 96, 90, .55) + leaf(60, 24, -90, .55) + leaf(24, 60, 0, .55) + leaf(96, 60, 180, .55);
    return out + '</svg>';
  }
  function bandOrn() {
    return '<svg viewBox="0 0 120 24" preserveAspectRatio="none" aria-hidden="true">' +
      '<defs><pattern id="bandP" width="26" height="24" patternUnits="userSpaceOnUse">' +
      '<path d="M0 12H26" stroke="rgba(179,137,63,.28)" stroke-width=".7"/>' +
      '<path d="M13 4.5l5 7.5-5 7.5-5-7.5z" fill="rgba(179,137,63,.14)" stroke="rgba(179,137,63,.45)" stroke-width=".7"/>' +
      '<circle cx="0" cy="12" r="1.1" fill="rgba(111,33,55,.3)" stroke="none"/>' +
      '<circle cx="26" cy="12" r="1.1" fill="rgba(111,33,55,.3)" stroke="none"/>' +
      '</pattern></defs><rect width="120" height="24" fill="url(#bandP)"/></svg>';
  }
  function vineOrn() {
    return '<svg viewBox="0 0 22 120" preserveAspectRatio="none" fill="none" stroke="currentColor" aria-hidden="true">' +
      '<defs><pattern id="vineP" width="22" height="60" patternUnits="userSpaceOnUse">' +
      '<path d="M11 0C5 10 17 20 11 30C5 40 17 50 11 60" stroke-width="1"/>' +
      '<path d="M11 12C4 8 2 2 6 -2" stroke-width=".8" opacity=".8"/>' +
      '<path d="M11 42C18 38 20 32 16 28" stroke-width=".8" opacity=".8"/>' +
      '<ellipse cx="6" cy="6" rx="4" ry="2.6" transform="rotate(-30 6 6)" fill="rgba(179,137,63,.14)"/>' +
      '<ellipse cx="16" cy="36" rx="4" ry="2.6" transform="rotate(30 16 36)" fill="rgba(179,137,63,.14)"/>' +
      '</pattern></defs><rect width="22" height="120" fill="url(#vineP)"/></svg>';
  }
  function rosetteDot() {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width=".9" aria-hidden="true">' +
      '<circle cx="12" cy="12" r="3" fill="rgba(111,33,55,.55)" stroke="none"/>' +
      flower(12, 12, 9, 6) + '</svg>';
  }
  var ICON_PLAY = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13l11-6.5z"/></svg>';
  var ICON_PAUSE = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="7" y="5.5" width="3.4" height="13" rx="1"/><rect x="13.6" y="5.5" width="3.4" height="13" rx="1"/></svg>';
  var ICON_NOTE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><path d="M9 18V6l10-2v12"/><circle cx="6.5" cy="18" r="2.6"/><circle cx="16.5" cy="16" r="2.6"/></svg>';
  var ICON_MUTE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><path d="M4 9v6h3.5L13 20V4L7.5 9H4z"/><path d="M17 9l4 6M21 9l-4 6"/></svg>';
  var ICON_HEART = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-8-4.9-8-10.4A4.6 4.6 0 0 1 12 7.6 4.6 4.6 0 0 1 20 10.6C20 16.1 12 21 12 21z"/></svg>';

  /* ---------- page assembly ---------- */
  var startDate = parseDate(D.startISO) || new Date();
  var tier = D.tier === 2 ? 2 : 1;
  var html = '';

  /* cover */
  html += '<section class="cover" id="cover">' +
    '<div class="orn--tl">' + cornerOrn() + '</div>' +
    '<div class="orn--tr">' + cornerOrn() + '</div>' +
    '<p class="eyebrow">حكايتنا</p>' +
    '<h1 class="names"><span class="names__a">' + esc(D.a) + '</span>' +
    '<span class="names__amp">&amp;</span>' +
    '<span class="names__b">' + esc(D.b) + '</span></h1>' +
    (D.latin ? '<p class="names__latin">' + esc(D.latin) + '</p>' : '') +
    (D.coverPhoto ? '<div class="arch">' +
      '<img src="' + esc(D.coverPhoto) + '" alt="' + esc(D.a + ' و' + D.b) + '" loading="eager">' +
      '<span class="arch__sprig--l">' + sprigOrn() + '</span>' +
      '<span class="arch__sprig--r">' + sprigOrn() + '</span>' +
      '</div>' : '') +
    '<div class="cover__date"><span class="tick"></span><span>' + esc(D.coverLine || 'من') + '</span><span class="tick tick--r"></span></div>' +
    '<p class="cover__datebig">' + arDate(D.startISO) + '</p>' +
    '<div class="cover__cta">' +
      '<button class="btn" id="enterBtn" type="button">افتح حكايتنا</button>' +
      '<span class="cover__hint">شغّل الصوت — فيه أغنيتكم</span>' +
    '</div>' +
    '<div class="orn--bl">' + cornerOrn() + '</div>' +
    '<div class="orn--br">' + cornerOrn() + '</div>' +
    '</section>';

  /* counter */
  html += '<section class="sec" id="counter"><div class="wrap">' +
    '<span class="sec__label">العدّاد</span>' +
    '<h2 class="sec__title">' + esc(D.counterLabel || 'بقالنا مع بعض') + '</h2>' +
    '<div class="divider">' + dividerOrn() + '</div>' +
    '<div class="card counter">' +
      '<p class="counter__label">من ' + arDate(D.startISO) + ' لحد دلوقتي</p>' +
      '<div class="counter__grid">' +
        '<div class="counter__cell"><span class="counter__n" id="cY">٠</span><span class="counter__k">سنة</span></div>' +
        '<div class="counter__cell"><span class="counter__n" id="cM">٠</span><span class="counter__k">شهر</span></div>' +
        '<div class="counter__cell"><span class="counter__n" id="cD">٠</span><span class="counter__k">يوم</span></div>' +
      '</div>' +
      '<div class="counter__tick">' +
        '<span class="lbl">و</span>' +
        '<span class="box"><span id="tH">٠٠</span></span><span class="lbl">ساعة</span>' +
        '<span class="box"><span id="tM">٠٠</span></span><span class="lbl">دقيقة</span>' +
        '<span class="box"><span id="tS">٠٠</span></span><span class="lbl">ثانية</span>' +
      '</div>' +
      '<p class="counter__days">يعني <b id="daysTotal">٠</b> يوم بالظبط — وبيزيدوا كل ثانية</p>' +
    '</div>' +
  '</div></section>';

  /* timeline */
  if (D.timeline && D.timeline.length) {
    var items = D.timeline.slice().sort(function (a, b) {
      var da = parseDate(a.date), db = parseDate(b.date);
      return (da ? da.getTime() : 0) - (db ? db.getTime() : 0);
    });
    html += '<section class="sec" id="timeline"><div class="wrap">' +
      '<span class="sec__label">لحظاتنا</span>' +
      '<h2 class="sec__title">حكايتنا بالتواريخ</h2>' +
      '<div class="divider">' + dividerOrn() + '</div>' +
      '<div class="tl"><div class="tl__vine" aria-hidden="true"></div>';
    items.forEach(function (it, i) {
      html += '<div class="tl__item rv">' +
        '<span class="tl__dot">' + rosetteDot() + '</span>' +
        '<span class="tl__date">' + arDateShort(it.date) + '</span>' +
        '<h3 class="tl__title">' + esc(it.title || '') + '</h3>' +
        (it.note ? '<p class="tl__note">' + esc(it.note) + '</p>' : '') +
        '</div>';
    });
    html += '</div></div></section>';
  }

  /* letter */
  if (D.letter) {
    var L = D.letter;
    html += '<section class="sec" id="letter"><div class="wrap">' +
      '<span class="sec__label">رسالتنا</span>' +
      '<h2 class="sec__title">كلام مكتوب بإيدي</h2>' +
      '<div class="divider">' + dividerOrn() + '</div>' +
      '<div class="letter rv">' +
        '<span class="letter__corner letter__corner--tl">' + cornerOrn() + '</span>' +
        '<span class="letter__corner letter__corner--tr">' + cornerOrn() + '</span>' +
        '<span class="letter__corner letter__corner--bl">' + cornerOrn() + '</span>' +
        '<span class="letter__corner letter__corner--br">' + cornerOrn() + '</span>' +
        '<p class="letter__to">إلى</p>' +
        '<p class="letter__name">' + esc(L.to || '') + '</p>' +
        '<div class="letter__body">' +
          (L.paragraphs || []).map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('') +
        '</div>' +
        '<div class="letter__sign">' +
          '<span>' + esc(L.sign || L.from || '') + '</span>' +
          '<span class="seal">' + esc((L.from || D.a || '♥').trim().charAt(0)) + '</span>' +
        '</div>' +
      '</div>' +
    '</div></section>';
  }

  /* song */
  if (D.song && D.song.src) {
    html += '<section class="sec" id="song"><div class="wrap">' +
      '<span class="sec__label">أغنيتنا</span>' +
      '<h2 class="sec__title">الأغنية اللي بتفكّرنا</h2>' +
      '<div class="divider">' + dividerOrn() + '</div>' +
      '<div class="song rv" id="songCard">' +
        '<span class="card__orn card__orn--tl">' + cornerOrn() + '</span>' +
        '<button class="play" id="playBtn" type="button" aria-label="شغّل الأغنية">' + ICON_PLAY + '</button>' +
        '<div class="song__txt">' +
          '<p class="song__t">' + esc(D.song.title || 'أغنيتنا') + '</p>' +
          (D.song.note ? '<p class="song__n">' + esc(D.song.note) + '</p>' : '') +
        '</div>' +

      '</div>' +
    '</div></section>';
  }

  /* photos */
  if (D.photos && D.photos.length) {
    html += '<section class="sec" id="photos"><div class="wrap">' +
      '<span class="sec__label">صورنا</span>' +
      '<h2 class="sec__title">لحظات محفوظة</h2>' +
      '<div class="divider">' + dividerOrn() + '</div>' +
      '<div class="gal">' +
      D.photos.map(function (p) {
        return '<figure class="ph rv" data-src="' + esc(p.src) + '" data-cap="' + esc(p.caption || '') + '">' +
          '<span class="ph__pin"></span>' +
          '<img src="' + esc(p.src) + '" alt="' + esc(p.caption || '') + '" loading="lazy">' +
          (p.caption ? '<figcaption class="ph__cap">' + esc(p.caption) + '</figcaption>' : '') +
          '</figure>';
      }).join('') +
      '</div></div></section>';
  }

  /* star map (tier 2) */
  if (tier === 2) {
    html += '<section class="sec" id="starmap"><div class="wrap">' +
      '<span class="sec__label">سما ليلتنا</span>' +
      '<h2 class="sec__title">خريطة النجوم</h2>' +
      '<div class="divider">' + dividerOrn() + '</div>' +
      '<div class="starmap rv">' +
        '<div class="starmap__frame" id="starFrame">' +
          '<span class="compass compass--n">ش</span><span class="compass compass--s">ج</span>' +
          '<span class="compass compass--e">ق</span><span class="compass compass--w">غ</span>' +
        '</div>' +
        '<p class="starmap__cap">' + esc((D.star && D.star.caption) || 'سما الليلة اللي بدأت فيها حكايتنا') + '</p>' +
        '<p class="starmap__meta">' + arDate(D.startISO) + (D.star && D.star.place ? ' · ' + esc(D.star.place) : '') + '</p>' +
      '</div>' +
    '</div></section>';
  }

  /* lantern (tier 2) */
  if (tier === 2) {
    var LA = D.lantern || {};
    html += '<section class="sec" id="lantern"><div class="wrap">' +
      '<span class="sec__label">أمنية</span>' +
      '<h2 class="sec__title">' + esc(LA.title || 'فانوس أمنية') + '</h2>' +
      '<div class="divider">' + dividerOrn() + '</div>' +
      '<div class="lantern" id="lanternBox">' +
        '<div class="lantern__sky"><div class="lantern__stars" id="lanternStars"></div></div>' +
        '<div class="lantern__body">' +
          '<p class="lantern__hint">' + esc(LA.hint || 'اكتب أمنيتك وسيب الفانوس يطلع') + '</p>' +
          '<div class="lantern__form">' +
            '<input id="wishInput" type="text" maxlength="60" placeholder="أمنيتك…" aria-label="أمنيتك">' +
            '<button id="wishBtn" type="button">طلّق الفانوس</button>' +
          '</div>' +
        '</div>' +
      '</div>' +
    '</div></section>';
  }

  /* closing */
  html += '<section class="closing" id="closing">' +
    '<div class="medallion">' + medallionOrn() + '</div>' +
    '<h2 class="closing__title">' + esc((D.closing && D.closing.title) || 'والباقي جاي') + '</h2>' +
    '<p class="closing__line">' + esc((D.closing && D.closing.line) || '') + '</p>' +
    '<p class="closing__names">' + esc(D.a) + '<i>و</i>' + esc(D.b) + '</p>' +
    '<div class="heart">' + ICON_HEART + '</div>' +
    '<div class="divider">' + dividerOrn() + '</div>' +
    '</section>';

  html += '<p class="foot">صفحة من <a href="index.html">دعوتي</a> — صفحة حب على لينك خاص</p>';

  stage.innerHTML =
    '<div class="band">' + bandOrn() + '</div>' + html +
    '<div class="band">' + bandOrn() + '</div>';

  document.title = D.a + ' و' + D.b + ' — حكايتنا';

  /* ---------- counter ---------- */
  var cY = document.getElementById('cY'), cM = document.getElementById('cM'), cD = document.getElementById('cD');
  var tH = document.getElementById('tH'), tM = document.getElementById('tM'), tS = document.getElementById('tS');
  var daysTotal = document.getElementById('daysTotal');

  function diffYMD(from, to) {
    var y = to.getFullYear() - from.getFullYear();
    var m = to.getMonth() - from.getMonth();
    var d = to.getDate() - from.getDate();
    if (d < 0) {
      m -= 1;
      var dim = new Date(to.getFullYear(), to.getMonth(), 0).getDate();
      d += dim;
    }
    if (m < 0) { m += 12; y -= 1; }
    if (y < 0) { y = 0; m = 0; d = 0; }
    return { y: y, m: m, d: d };
  }
  function tickCounter() {
    var now = new Date();
    var diff = diffYMD(startDate, now);
    cY.textContent = num(diff.y);
    cM.textContent = num(diff.m);
    cD.textContent = num(diff.d);
    var ms = Math.max(0, now - startDate);
    var totalDays = Math.floor(ms / 86400000);
    daysTotal.textContent = num(totalDays);
    var secs = Math.floor(ms / 1000);
    tH.innerHTML = dig(pad2(Math.floor(secs / 3600) % 24)).split('').map(function (c) { return '<span class="dg">' + c + '</span>'; }).join('');
    tM.innerHTML = dig(pad2(Math.floor(secs / 60) % 60)).split('').map(function (c) { return '<span class="dg">' + c + '</span>'; }).join('');
    tS.innerHTML = dig(pad2(secs % 60)).split('').map(function (c) { return '<span class="dg">' + c + '</span>'; }).join('');
  }
  tickCounter();
  setInterval(tickCounter, 1000);

  /* ---------- audio ---------- */
  var audio = document.getElementById('song');
  var playBtn = document.getElementById('playBtn');
  var soundBtn = document.getElementById('soundBtn');
  if (D.song && D.song.src) {
    audio.setAttribute('src', D.song.src);
    audio.loop = true;
    audio.preload = 'auto';
  }
  function setPlaying(on) {
    document.body.classList.toggle('playing', !!on);
    if (playBtn) playBtn.innerHTML = on ? ICON_PAUSE : ICON_PLAY;
    if (soundBtn) soundBtn.innerHTML = on ? ICON_NOTE : ICON_MUTE;
    if (playBtn) playBtn.setAttribute('aria-label', on ? 'وقّف الأغنية' : 'شغّل الأغنية');
  }
  function playAudio() {
    if (!audio.src) return;
    audio.play().then(function () { setPlaying(true); }).catch(function () { setPlaying(false); });
  }
  function toggleAudio() {
    if (!audio.src) return;
    if (audio.paused) playAudio();
    else { audio.pause(); setPlaying(false); }
  }
  if (playBtn) playBtn.addEventListener('click', toggleAudio);
  if (soundBtn) soundBtn.addEventListener('click', toggleAudio);

  /* ---------- entry ---------- */
  var enterBtn = document.getElementById('enterBtn');
  if (enterBtn) {
    enterBtn.addEventListener('click', function () {
      document.body.classList.add('opened');
      playAudio();
      var target = document.getElementById('counter');
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }

  /* ---------- reveal on scroll ---------- */
  var rvs = document.querySelectorAll('.rv');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    rvs.forEach(function (el) { io.observe(el); });
  } else {
    rvs.forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------- photo lightbox ---------- */
  var lb = document.getElementById('lightbox');
  document.querySelectorAll('.ph').forEach(function (ph) {
    ph.addEventListener('click', function () {
      if (!lb) return;
      lb.querySelector('img').src = ph.getAttribute('data-src');
      lb.querySelector('p').textContent = ph.getAttribute('data-cap') || '';
      lb.classList.add('on');
    });
  });
  if (lb) lb.addEventListener('click', function () { lb.classList.remove('on'); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && lb) lb.classList.remove('on'); });

  /* ---------- star map ---------- */
  function mulberry32(a) {
    return function () {
      a |= 0; a = a + 0x6D2B79F5 | 0;
      var t = Math.imul(a ^ a >>> 15, 1 | a);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }
  function starMapSVG(seedStr) {
    var seed = 0, i;
    for (i = 0; i < seedStr.length; i++) seed = (seed * 31 + seedStr.charCodeAt(i)) | 0;
    var rnd = mulberry32(seed || 7);
    var W = 320, cx = 160, cy = 160, R = 146;
    var s = '<svg viewBox="0 0 ' + W + ' ' + W + '" aria-hidden="true">';
    s += '<defs>' +
      '<radialGradient id="skyG" cx="50%" cy="42%" r="70%">' +
        '<stop offset="0" stop-color="#3b1d47"/><stop offset="60%" stop-color="#22102a"/><stop offset="100%" stop-color="#100713"/>' +
      '</radialGradient>' +
      '<radialGradient id="neb" cx="50%" cy="50%" r="50%">' +
        '<stop offset="0" stop-color="#a34d7a" stop-opacity=".28"/><stop offset="100%" stop-color="#a34d7a" stop-opacity="0"/>' +
      '</radialGradient>' +
      '<clipPath id="skyC"><circle cx="160" cy="160" r="150"/></clipPath>' +
      '</defs>';
    s += '<g clip-path="url(#skyC)"><rect width="320" height="320" fill="url(#skyG)"/>';
    s += '<circle cx="' + (70 + rnd() * 60) + '" cy="' + (90 + rnd() * 70) + '" r="86" fill="url(#neb)"/>';
    s += '<circle cx="' + (210 + rnd() * 60) + '" cy="' + (200 + rnd() * 60) + '" r="72" fill="url(#neb)" opacity=".7"/>';
    for (i = 0; i < 240; i++) {
      var a = rnd() * Math.PI * 2, rr = Math.sqrt(rnd()) * R;
      var x = (cx + Math.cos(a) * rr).toFixed(1), y = (cy + Math.sin(a) * rr).toFixed(1);
      var r = (0.4 + rnd() * 1.5).toFixed(2), o = (0.2 + rnd() * 0.75).toFixed(2);
      s += '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#f8ecd4" opacity="' + o + '"/>';
    }
    /* a hand-placed constellation that wanders */
    var ang = rnd() * Math.PI * 2, pts = [];
    for (i = 0; i < 8; i++) {
      ang += 0.55 + rnd() * 0.5;
      var rad = 42 + rnd() * 92;
      pts.push([+(cx + Math.cos(ang) * rad).toFixed(1), +(cy + Math.sin(ang) * rad).toFixed(1)]);
    }
    var d = 'M' + pts.map(function (p) { return p[0] + ' ' + p[1]; }).join('L');
    s += '<path d="' + d + '" fill="none" stroke="rgba(240,214,160,.5)" stroke-width=".8" stroke-dasharray="2 3"/>';
    pts.forEach(function (p) {
      s += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="2.1" fill="#ffe9bd"/>' +
        '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="4.6" fill="#ffd89a" opacity=".18"/>';
    });
    /* a few bright gold stars */
    for (i = 0; i < 6; i++) {
      var a2 = rnd() * Math.PI * 2, r2 = 30 + rnd() * 110;
      var gx = (cx + Math.cos(a2) * r2).toFixed(1), gy = (cy + Math.sin(a2) * r2).toFixed(1);
      s += '<circle cx="' + gx + '" cy="' + gy + '" r="1.9" fill="#f4d79a"/>' +
        '<circle cx="' + gx + '" cy="' + gy + '" r="5" fill="#f4d79a" opacity=".14"/>';
    }
    s += '</g>';
    s += '<circle cx="160" cy="160" r="150" fill="none" stroke="rgba(215,177,113,.55)" stroke-width="1"/>';
    s += '<circle cx="160" cy="160" r="143" fill="none" stroke="rgba(215,177,113,.18)" stroke-width=".8" stroke-dasharray="1 5"/>';
    return s + '</svg>';
  }
  var starFrame = document.getElementById('starFrame');
  if (starFrame) starFrame.insertAdjacentHTML('afterbegin', starMapSVG(String(D.startISO) + String(D.a) + String(D.b)));

  /* ---------- lantern ---------- */
  var lbBox = document.getElementById('lanternBox');
  if (lbBox) {
    var starsEl = document.getElementById('lanternStars');
    var srnd = mulberry32(99);
    var sh = '';
    for (var si = 0; si < 46; si++) {
      sh += '<span style="position:absolute;left:' + (srnd() * 100).toFixed(2) + '%;top:' + (srnd() * 100).toFixed(2) +
        '%;width:' + (1 + srnd() * 2).toFixed(1) + 'px;height:' + (1 + srnd() * 2).toFixed(1) +
        'px;border-radius:50%;background:#f8ecd4;opacity:' + (0.15 + srnd() * 0.6).toFixed(2) + '"></span>';
    }
    starsEl.innerHTML = sh;

    var wishInput = document.getElementById('wishInput');
    var wishBtn = document.getElementById('wishBtn');
    function releaseWish(txt) {
      var box = document.createElement('div');
      box.className = 'fly';
      box.style.left = (8 + Math.random() * 72) + '%';
      box.style.animationDuration = (13 + Math.random() * 7).toFixed(1) + 's';
      box.innerHTML = '<div class="fly__lan"></div>' +
        (txt ? '<div class="fly__wish">' + esc(txt) + '</div>' : '');
      lbBox.appendChild(box);
      box.addEventListener('animationend', function () { box.remove(); });
    }
    wishBtn.addEventListener('click', function () {
      var v = (wishInput.value || '').trim();
      releaseWish(v || 'أمنية');
      wishInput.value = '';
      wishInput.blur();
    });
    wishInput.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') { e.preventDefault(); wishBtn.click(); }
    });
    /* a couple of ambient lanterns so the sky is never empty */
    setTimeout(function () { releaseWish(''); }, 900);
    setTimeout(function () { releaseWish(''); }, 4200);
  }
})();
