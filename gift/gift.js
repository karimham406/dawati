/* ============================================================
   دعوتي — هدايا على لينك · المحرّك (نسخة معمّمة)
   بيقرا بيانات العميل من gift-data.js وبيعرضها: العدّاد، الجواب،
   الذكريات، وآخر صفحة. الصور والموسيقى اختيارية.
   ============================================================ */
(function () {
  'use strict';

  var TZ = 'Africa/Cairo';
  var DEFAULT_UNLOCK = '2027-01-01T00:00:00+02:00';
  var params = new URLSearchParams(location.search);
  var slug = params.get('c') || 'demo';
  var ALL = window.GIFT_CUSTOMERS || {};
  var data = ALL[slug] || ALL.demo || {};

  var AR = new Intl.NumberFormat('ar-EG', { useGrouping: false });
  function ar(n) { return AR.format(n); }

  /* ---------- النصوص ---------- */
  document.title = (data.occasion || 'هدية على لينك') + ' · لـ' + (data.recipient || '');
  var kick = document.querySelector('[data-bind-occ]');
  if (kick && data.occasion) kick.textContent = data.occasion;
  document.querySelectorAll('[data-bind]').forEach(function (el) {
    var v = data[el.getAttribute('data-bind')];
    if (v !== undefined && v !== null && String(v).length) el.textContent = v;
    else if (el.id === 'endNote') el.remove();
  });

  /* ---------- الجواب ---------- */
  var letterBox = document.querySelector('[data-letter]');
  (data.letter || []).forEach(function (line) {
    if (!line) return;
    var p = document.createElement('p');
    p.textContent = line;
    letterBox.appendChild(p);
  });

  /* ---------- الذكريات ---------- */
  var box = document.querySelector('[data-memories]');
  var items = (data.memories || []).filter(function (m) {
    return m && (m.photo || m.caption || m.month);
  });
  if (!items.length) {
    var memSec = document.getElementById('memories');
    if (memSec) memSec.style.display = 'none';
  }
  items.forEach(function (m, i) {
    var card = document.createElement('article');
    card.className = 'mem';
    var tilt = (i % 2 ? -0.7 : 0.7).toFixed(2) + 'deg';

    if (m.photo) {
      card.innerHTML =
        '<span class="mem__month"></span>' +
        '<div class="mem__card" style="--tilt:' + tilt + '">' +
          '<div class="mem__photo"><img alt="" loading="lazy"></div>' +
        '</div>';
      card.querySelector('.mem__month').textContent = m.month || '';
      var img = card.querySelector('img');
      img.alt = m.month ? 'ذكرى ' + m.month : 'ذكرى';
      img.src = m.photo;
      /* صورة مش موجودة؟ الكارت بيفضل كلام بس، من غير مربع فاضي */
      img.addEventListener('error', function () {
        var ph = card.querySelector('.mem__photo');
        if (ph) ph.remove();
        card.classList.add('mem--textonly');
      });
    } else {
      card.className += ' mem--textonly';
      card.innerHTML = '<span class="mem__month"></span><div class="mem__card" style="--tilt:0deg"></div>';
      card.querySelector('.mem__month').textContent = m.month || '';
    }

    var capEl = card.querySelector('.mem__card');
    if (m.caption) {
      var cap = document.createElement('p');
      cap.className = 'mem__cap';
      cap.textContent = m.caption;
      capEl.appendChild(cap);
    }
    if (!m.caption && !m.photo) card.remove();
    else box.appendChild(card);
  });

  /* ---------- العدّاد ---------- */
  var unlock = new Date(data.unlockISO || DEFAULT_UNLOCK);
  if (isNaN(unlock.getTime())) unlock = new Date(DEFAULT_UNLOCK);
  var cd = document.querySelector('[data-countdown]');
  var note = document.querySelector('[data-unlock-note]');
  var cells = {
    d: document.querySelector('[data-cd="d"]'),
    h: document.querySelector('[data-cd="h"]'),
    m: document.querySelector('[data-cd="m"]'),
    s: document.querySelector('[data-cd="s"]')
  };

  /* الليلة اللي قبل الافتتاح: ٣١ ديسمبر الساعة ١٢ بالليل */
  var unlockText = new Intl.DateTimeFormat('ar-EG', {
    day: 'numeric', month: 'long', timeZone: TZ
  }).format(new Date(unlock.getTime() - 60000));

  function tick() {
    var left = unlock.getTime() - Date.now();
    if (left <= 0) {
      cd.classList.add('is-done');
      note.textContent = data.openedNote || ('بدأ خلاص · ' + new Intl.DateTimeFormat('ar-EG', { year: 'numeric', timeZone: TZ }).format(unlock));
      note.classList.add('is-now');
      clearInterval(timer);
      /* الساعة ١٢ عدّت: الهدية بتفتح لوحدها (من غير موسيقى، لأن المتصفح محتاج ضغطة) */
      if (!opened) setTimeout(function () { openGift(false); }, 900);
      return;
    }
    var s = Math.floor(left / 1000);
    var d = Math.floor(s / 86400); s -= d * 86400;
    var h = Math.floor(s / 3600); s -= h * 3600;
    var mi = Math.floor(s / 60); s -= mi * 60;
    cells.d.textContent = ar(d);
    cells.h.textContent = ar(h);
    cells.m.textContent = ar(mi);
    cells.s.textContent = ar(s);
  }
  if (note) note.textContent = data.unlockLabel || ('الهدية بتتفتح لوحدها ليلة ' + unlockText + ' الساعة ١٢ بالليل.');
  var timer = setInterval(tick, 1000);
  tick();

  /* ---------- الموسيقى ---------- */
  var audio = null;
  var musicBtn = document.getElementById('musicBtn');
  if (data.music) {
    audio = new Audio(data.music);
    audio.loop = true;
    audio.volume = 0.65;
  } else if (musicBtn) {
    musicBtn.remove();
    musicBtn = null;
  }
  function playMusic() {
    if (!audio) return;
    audio.play().then(function () {
      musicBtn.classList.remove('is-muted');
    }).catch(function () {
      musicBtn.classList.add('is-muted');
    });
  }
  if (musicBtn) {
    musicBtn.addEventListener('click', function () {
      if (!audio) return;
      if (audio.paused) playMusic();
      else { audio.pause(); musicBtn.classList.add('is-muted'); }
    });
  }

  /* ---------- فتح الهدية ---------- */
  var curtain = document.getElementById('curtain');
  var page = document.getElementById('page');
  var openBtn = document.getElementById('openBtn');
  var opened = false;

  var revealEls = [].slice.call(document.querySelectorAll('.reveal'));
  var io = null;
  function watchReveals() {
    if (!('IntersectionObserver' in window)) {
      revealEls.forEach(function (el) { el.classList.add('in'); });
      return;
    }
    io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.06 });
    revealEls.forEach(function (el) { io.observe(el); });
  }

  function openGift(fromTap) {
    if (opened) return;
    opened = true;
    if (fromTap) playMusic();
    openBtn.style.opacity = '0';
    openBtn.style.pointerEvents = 'none';
    setTimeout(function () {
      curtain.classList.add('is-gone');
      page.classList.add('is-in');
      document.body.classList.remove('locked');
      watchReveals();
    }, 500);
    setTimeout(function () { curtain.style.display = 'none'; }, 1600);
  }
  openBtn.addEventListener('click', function () { openGift(true); });

  /* ---------- آخر صفحة ---------- */
  var end = document.getElementById('end');
  var yesBtn = document.getElementById('yesBtn');
  var answer = document.getElementById('answer');
  var endNote = document.getElementById('endNote');
  var burst = document.getElementById('burst');

  function burstNow() {
    for (var i = 0; i < 26; i++) {
      var b = document.createElement('i');
      var a = (Math.PI * 2 * i) / 26 + Math.random() * 0.3;
      var r = 70 + Math.random() * 110;
      b.style.setProperty('--x', Math.cos(a) * r + 'px');
      b.style.setProperty('--y', Math.sin(a) * r * 0.9 + 'px');
      b.style.animationDelay = (Math.random() * 0.16).toFixed(2) + 's';
      burst.appendChild(b);
    }
    setTimeout(function () { burst.innerHTML = ''; }, 1600);
  }

  var endBtns = document.getElementById('endBtns');
  var noBtn = document.getElementById('noBtn');
  var thinkBtn = document.getElementById('thinkBtn');

  /* «مش هكمل» مبيقفلش الهدية — بيطلّع «هفكر»، و«هفكر» بيفضل يرجع يطلع
     كل مرة لحد ما يدوس «هكمل». */
  if (noBtn && thinkBtn) {
    noBtn.addEventListener('click', function () {
      noBtn.hidden = true;
      thinkBtn.hidden = false;
      thinkBtn.classList.remove('pop');
      void thinkBtn.offsetWidth;
      thinkBtn.classList.add('pop');
    });
    thinkBtn.addEventListener('click', function () {
      thinkBtn.classList.remove('pop');
      void thinkBtn.offsetWidth;
      thinkBtn.classList.add('pop');
    });
  }

  yesBtn.addEventListener('click', function () {
    end.classList.add('is-answered');
    setTimeout(function () {
      answer.classList.add('is-on');
      if (endNote) endNote.classList.add('is-on');
      burstNow();
    }, 260);
    setTimeout(function () {
      if (endBtns) endBtns.style.display = 'none';
      else yesBtn.style.display = 'none';
    }, 520);
  });

  /* ---------- زينة ---------- */
  var petals = document.getElementById('petals');
  for (var i = 0; i < 24; i++) {
    var p = document.createElement('span');
    p.className = (i % 4 === 0) ? 'petal petal--flake' : 'petal';
    if (i % 4 === 0) p.textContent = '\u2744';
    p.style.left = (Math.random() * 100).toFixed(1) + '%';
    p.style.animationDelay = (-Math.random() * 18).toFixed(1) + 's';
    p.style.animationDuration = (14 + Math.random() * 12).toFixed(1) + 's';
    p.style.setProperty('--s', (0.55 + Math.random() * 0.9).toFixed(2));
    p.style.opacity = (0.14 + Math.random() * 0.26).toFixed(2);
    petals.appendChild(p);
  }
  var sparks = document.getElementById('sparkles');
  for (var j = 0; j < 30; j++) {
    var sp = document.createElement('span');
    sp.className = 'spark';
    sp.style.left = (Math.random() * 100).toFixed(1) + '%';
    sp.style.top = (Math.random() * 100).toFixed(1) + '%';
    sp.style.animationDelay = (Math.random() * 3.4).toFixed(2) + 's';
    sp.style.animationDuration = (2.6 + Math.random() * 2.4).toFixed(2) + 's';
    sparks.appendChild(sp);
  }

  /* ---------- معاينة (صور / فتح من غير ضغطة) ---------- */
  if (params.get('open') === '1') {
    document.documentElement.classList.add('noanim');
    openGift(false);
    document.body.classList.remove('locked');
    page.classList.add('is-in');
    revealEls.forEach(function (el) { el.classList.add('in'); });
    var only = params.get('only');
    if (only) {
      [].forEach.call(document.querySelectorAll('.page > section'), function (sec) {
        if (sec.id !== only) sec.style.display = 'none';
      });
      var foot = document.querySelector('.foot');
      if (foot) foot.style.display = 'none';
      document.documentElement.style.scrollBehavior = 'auto';
      window.scrollTo(0, 0);
    }
    if (params.get('s')) {
      var target = document.getElementById(params.get('s'));
      document.documentElement.style.scrollBehavior = 'auto';
      if (target) setTimeout(function () { window.scrollTo(0, target.offsetTop); }, 60);
    }
    if (params.get('ans') === '1') {
      setTimeout(function () { yesBtn.click(); }, 120);
    }
  } else {
    openBtn.classList.add('pulse');
  }

  /* للاختبار من الكونسول */
  window.giftPreview = function () {
    return { slug: slug, recipient: data.recipient, sender: data.sender, memories: items.length, unlock: unlock.toISOString() };
  };
})();
