/* سلطع برجر — preview build */
(function () {
  'use strict';

  var ITEMS = [
    { id:'spongebob', name:'سبونج بوب الطباخ', tag:null,
      desc:'بيج تيستي + خس + خيار مخلل + صوص شيدر',
      img:'img/spongebob-w.webp', lg:'img/spongebob-lg-w.webp',
      sizes:[{n:'سنجل',p:105},{n:'دبل',p:145},{n:'تريبل',p:185},{n:'كواترو',p:225}] },
    { id:'shafiq', name:'شفيق الكاشير', tag:null,
      desc:'بيج تيستي + خس + خيار مخلل + صوص شيدر + صوص باربيكيو',
      img:'img/shafiq-w.webp', lg:'img/shafiq-lg-w.webp',
      sizes:[{n:'سنجل',p:110},{n:'دبل',p:150},{n:'تريبل',p:190},{n:'كواترو',p:230}] },
    { id:'mr-salta', name:'مستر سلطع', tag:{t:'الأكثر طلباً',k:'best'},
      desc:'بيج تيستي + خس + خيار مخلل + بصل مكرمـل + صوص شيدر + صوص مستر سلطع',
      img:'img/mr-salta-w.webp', lg:'img/mr-salta-lg-w.webp',
      sizes:[{n:'سنجل',p:115},{n:'دبل',p:155},{n:'تريبل',p:195},{n:'كواترو',p:235}] },
    { id:'shamshon', name:'شمشون الجبار', tag:{t:'حار',k:'hot'},
      desc:'بيج تيستي + خس + خيار مخلل + بصل مكرمـل + هالبينو + صوص شيدر + صوص شمشون الحار',
      img:'img/shamshon-w.webp', lg:'img/shamshon-lg-w.webp',
      sizes:[{n:'سنجل',p:115},{n:'دبل',p:155},{n:'تريبل',p:195},{n:'كواترو',p:235}] },
    { id:'saree3', name:'سريع الحلزونة', tag:null,
      desc:'بيج تيستي + خس + خيار مخلل + بصل مكرمـل + صوص باربيكيو + صوص شيدر + موزاريلا',
      img:'img/saree3-w.webp', lg:'img/saree3-lg-w.webp',
      sizes:[{n:'سنجل',p:120},{n:'دبل',p:160},{n:'تريبل',p:200},{n:'كواترو',p:240}] },
    { id:'madam', name:'مدام نفيخة', tag:null,
      desc:'بيج تيستي + خس + خيار مخلل + بصل مكرمـل + موزاريلا + صوص شيدر + صوص رانش مع اصابع موزاريلا',
      img:'img/madam-w.webp', lg:'img/madam-lg-w.webp',
      sizes:[{n:'دبل',p:175},{n:'تريبل',p:215},{n:'كواترو',p:255}] }
  ];

  var OFFERS = [
    { id:'hamour',  name:'قاع الهامور',  price:270, desc:'1 سبونج بوب دابل + 1 شفيق الكاشير دابل' },
    { id:'saltaweya', name:'السلطعاوية', price:450, desc:'3 مستر سلطع دابل أو 3 شمشون دابل مع لتر كولا' },
    { id:'captain', name:'هاي هاي كابتن', price:170, desc:'1 برجر سنجل من اختيارك مع 1 بطاطس شيدر' },
    { id:'kids',    name:'وجبة الأطفال', price:125, desc:'1 سبونج بوب سنجل مع عصير + لعبة' }
  ];

  var FRIES = [
    { name:'بسيط النجم', price:90,  desc:'فرايز كاتشب ومايونيز + خيار مخلل + قطعة سماش + صوص شيدر' },
    { name:'بسيط النجم XL', price:110, desc:'فرايز كاتشب ومايونيز + هالبينو + بصل مكرمـل + صوص مستر سلطع + قطعة سماش + صوص شيدر' },
    { name:'بسيط النجم XXL', price:170, desc:'فرايز كاتشب ومايونيز + خيار مخلل + هالبينو + صوصين من اختيارك + قطعتين سماش بالبصل + صوص شيدر' }
  ];

  var EXTRAS = [
    { name:'كاتشب', price:10 },
    { name:'مايونيز', price:10 },
    { name:'مستردة', price:10 },
    { name:'بصل مكرمـل', price:10 },
    { name:'هالبينو', price:10 },
    { name:'بيج كولا', price:10 },
    { name:'صوص الباربيكيو', price:15 },
    { name:'حلقتين بصل', price:15 },
    { name:'موزاريلا ستيكنس', price:15 },
    { name:'صوص الشيدر', price:20 },
    { name:'كولا كانز', price:20 },
    { name:'صوص الرانش', price:25 },
    { name:'مستر سلطع', price:25 },
    { name:'شمشون', price:25 },
    { name:'باكيت بطاطس', price:30 },
    { name:'قطعة سماش', price:40 },
    { name:'لتر كولا', price:40 },
    { name:'طبق بطاطس', price:45 },
    { name:'كومبو ( فرايز + كولا )', price:45 },
    { name:'طبق بطاطس شيدر', price:65 },
    { name:'قطعة سماش مع عيش', price:65 }
  ];

  var AREAS = [
    { fee:15, names:['الجمالية','المصرب','مستشفى الجمالية'] },
    { fee:20, names:['ميت شريف','عزبة عبده','عزبة عمر'] },
    { fee:25, names:['ميت مرجا','البصراط','المحلاويات','الفشالك'] },
    { fee:30, names:['الموسي'] },
    { fee:35, names:['الكفر الجديد','القرمه','طريق المنزلة (القاعات)','ميت خضير','السحاره','العلوايه'] },
    { fee:45, names:['المنزلة','ميت سلسيل','اللسا','العامره','الجوابر'] },
    { fee:50, names:['اسكندريه','مصر الجديده','المأموريه'] },
    { fee:55, names:['جديده المنزله','الفروسات','السلام'] },
    { fee:65, names:['الكردي','قريه الاتحاد'] }
  ];

  var WA = '201145841110';
  /* ---------- بيانات لوحة سلطع ----------
     الموقع بيقرا المنيو المنشور من اللوحة (/api/menu) وبيعرضه زي ما هو.
     لو الشبكة وقعت أو اللوحة مش رادة: آخر نسخة محفوظة في المتصفح،
     ولو مفيش، البيانات المكتوبة تحت زي ما هي. مفيش خانة بتفضل فاضية. */
  var API_BASE = 'https://salta-api.silum775.workers.dev';
  var MENU_URL = API_BASE + '/api/menu';
  var MENU_KEY = 'salta.menu.v1';
  var REST = { name: 'سلطع برجر', wa: WA, hours: 'من 2 العصر إلى 2 بعد منتصف الليل' };
  var BANNERS = [];
  var DEF_ITEMS = ITEMS.slice();   // النسخة المكتوبة، بتستخدم كصورة احتياطية

  function escHtml(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function defItem(id) {
    for (var i = 0; i < DEF_ITEMS.length; i++) if (DEF_ITEMS[i].id === id) return DEF_ITEMS[i];
    return null;
  }

  /* الأرقام العربية زي ما الموقع بيكتبها: 1 برجر · 2 برجرين · 4 برجر · 21 برجر */
  function nText(n, one, two, few, many) {
    if (n === 1) return one;
    if (n === 2) return two;
    return n + ' ' + (n >= 3 && n <= 10 ? few : many);
  }

  /* كل حاجة في اللوحة بتتحوّل هنا لنفس شكل البيانات اللي الصفحة بتعرضه. */
  function applyMenu(m) {
    if (!m || typeof m !== 'object') return false;
    var r = (m.restaurant && typeof m.restaurant === 'object') ? m.restaurant : null;
    if (r) {
      if (typeof r.name === 'string' && r.name.trim()) REST.name = r.name.trim();
      var wa = String(r.wa || '').replace(/\D/g, '');
      if (wa.length >= 10) REST.wa = wa;
      if (typeof r.hours === 'string' && r.hours.trim()) REST.hours = r.hours.trim();
    }

    if (Array.isArray(m.items)) {
      var items = [];
      m.items.forEach(function (x) {
        if (!x || !x.name || x.hidden) return;
        if (!Array.isArray(x.sizes) || !x.sizes.length) return;
        var d = defItem(x.id) || {};
        var sizes = [];
        x.sizes.forEach(function (s) {
          if (s && s.n && isFinite(+s.p)) sizes.push({ n: String(s.n), p: +s.p });
        });
        if (!sizes.length) return;
        var img = (typeof x.img === 'string' && x.img.trim()) ? x.img.trim() : (d.img || 'img/logo.png');
        var lg = (typeof x.lg === 'string' && x.lg.trim()) ? x.lg.trim() : (d.lg || img);
        items.push({
          id: String(x.id || ('item-' + items.length)),
          name: String(x.name),
          tag: (x.tag && x.tag.t) ? { t: String(x.tag.t), k: x.tag.k === 'hot' ? 'hot' : 'best' } : null,
          desc: String(x.desc || ''),
          img: img,
          lg: lg,
          sizes: sizes
        });
      });
      if (items.length) ITEMS = items;   // اللوحة بتمنع منيو فاضي، فمفيش حالة صفر
    }

    if (Array.isArray(m.offers)) {
      var offers = [];
      m.offers.forEach(function (o) {
        if (!o || !o.name || o.hidden) return;
        if (winState(o) !== 'live') return;   // العرض بيظهر في ميعاده بس
        offers.push({ name: String(o.name), price: +o.price || 0, desc: String(o.desc || '') });
      });
      OFFERS = offers;
    }

    if (Array.isArray(m.fries)) {
      FRIES = m.fries.filter(function (f) { return f && f.name && !f.hidden; })
        .map(function (f) { return { name: String(f.name), price: +f.price || 0, desc: String(f.desc || '') }; });
    }

    if (Array.isArray(m.extras)) {
      EXTRAS = m.extras.filter(function (x) { return x && x.name && !x.hidden; })
        .map(function (x) { return { name: String(x.name), price: +x.price || 0 }; });
    }

    if (Array.isArray(m.areas)) {
      var areas = [];
      m.areas.forEach(function (a) {
        if (!a || !Array.isArray(a.names) || !a.names.length) return;
        areas.push({ fee: +a.fee || 0, names: a.names.map(String) });
      });
      if (areas.length) AREAS = areas;
    }

    if (Array.isArray(m.banners)) {
      BANNERS = m.banners.filter(function (b) {
        return b && b.name && b.active !== false;
      }).map(function (b) {
        return {
          id: String(b.id || ('banner-' + b.name)),
          name: String(b.name),
          sub: String(b.sub || ''),
          note: String(b.note || ''),
          base: +b.base || 0,
          prices: (b.prices && typeof b.prices === 'object') ? b.prices : {},
          picks: +b.picks || 1,
          exclude: Array.isArray(b.exclude) ? b.exclude : [],
          img: typeof b.img === 'string' ? b.img : '',
          active: b.active !== false,
          start: b.start || '',
          end: b.end || ''
        };
      });
    }
    return true;
  }

  /* المنيو من اللوحة، وبعد ٢.٢ ثانية بنكمل باللي عندنا بدل ما نعلّق الصفحة. */
  function fetchMenu() {
    if (!window.fetch) return Promise.resolve(null);
    return new Promise(function (resolve) {
      var done = false;
      var timer = setTimeout(function () { if (!done) { done = true; resolve(null); } }, 2200);
      fetch(MENU_URL, { cache: 'no-store', mode: 'cors' })
        .then(function (r) { return r && r.ok ? r.json() : null; })
        .then(function (m) { if (!done) { done = true; clearTimeout(timer); resolve(m); } })
        .catch(function () { if (!done) { done = true; clearTimeout(timer); resolve(null); } });
    });
  }

  function loadMenu() {
    var cached = null;
    try { cached = JSON.parse(localStorage.getItem(MENU_KEY) || 'null'); } catch (e) { cached = null; }
    if (cached) { try { applyMenu(cached); } catch (e) {} }
    return fetchMenu().then(function (m) {
      if (!m) return false;
      /* بيانات غريبة من الشبكة ماينفعش توقّع الصفحة: لو حصل خطأ بنكمل
         باللي عندنا من غير ما نلمس حاجة. */
      try { applyMenu(m); } catch (e) { return false; }
      try { localStorage.setItem(MENU_KEY, JSON.stringify(m)); } catch (e) {}
      return true;
    });
  }

  /* الاسم والمواعيد ورقم الواتساب من اللوحة، في كل مكان مكتوبين فيه. */
  function applyRestaurant() {
    WA = REST.wa || WA;
    if (REST.hours) {
      var qh = $('#quickHours'); if (qh) qh.textContent = REST.hours;
      var fh = $('#footHours'); if (fh) fh.textContent = REST.hours;
    }
    if (REST.name) { var brand = $('.brand b'); if (brand) brand.textContent = REST.name; }
    $$('a[href^="https://wa.me/"]').forEach(function (a) { a.setAttribute('href', 'https://wa.me/' + WA); });
  }

  /* أعداد الأقسام في العناوين: بتتغير مع اللوحة. */
  function applyCounts() {
    var set = function (id, txt) { var el = document.getElementById(id); if (el) el.textContent = txt; };
    set('cntItems', nText(ITEMS.length, 'برجر واحد', 'برجرين', 'برجر', 'برجر'));
    set('cntOffers', nText(OFFERS.length, 'عرض واحد', 'عرضين', 'عروض', 'عرض'));
    set('cntFries', nText(FRIES.length, 'طبق واحد', 'طبقين', 'أطباق', 'طبق'));
    set('cntExtras', nText(EXTRAS.length, 'إضافة واحدة', 'إضافتين', 'إضافات', 'إضافة'));
    var names = AREAS.reduce(function (a, band) { return a + band.names.length; }, 0);
    var fees = AREAS.map(function (b) { return b.fee; });
    var lo = Math.min.apply(null, fees), hi = Math.max.apply(null, fees);
    set('cntAreas', names
      ? nText(names, 'منطقة واحدة', 'منطقتين', 'مناطق', 'منطقة') + (fees.length > 1 && lo !== hi ? ' · من ' + lo + ' لـ ' + hi + ' ج.م' : '')
      : '');

    // قسم فاضي بيتشال هو ولينكه، مش بيسيب فراغ
    var hide = function (secId, chipId, empty) {
      var sec = document.getElementById(secId); if (sec) sec.hidden = empty;
      var chip = chipId ? document.querySelector('.chip-btn[data-jump="' + chipId + '"]') : null;
      if (chip) chip.hidden = empty;
    };
    hide('offers', 'offers', !OFFERS.length);
    hide('fries', 'fries', !FRIES.length);
    hide('extras', 'extras', !EXTRAS.length);
    hide('areas', 'areas', !names);
  }

  /* الهيرو = الصنف اللي عليه شارة «الأكثر طلباً» في اللوحة. */
  function initHero() {
    var best = null;
    ITEMS.forEach(function (it) { if (!best && it.tag && it.tag.k === 'best') best = it; });
    if (!best) best = byId('mr-salta') || ITEMS[0];
    if (!best) return;
    heroItem = best;
    var title = document.getElementById('heroTitle');
    if (title) {
      var words = best.name.split(' ');
      title.innerHTML = escHtml(words[0]) + (words.length > 1 ? ' <em>' + escHtml(words.slice(1).join(' ')) + '</em>' : '');
    }
    var desc = document.getElementById('heroDesc');
    if (desc && best.desc) desc.textContent = best.desc;
    var price = document.getElementById('heroPrice');
    if (price && best.sizes[0]) price.textContent = best.sizes[0].p;
    // مستر سلطع ليه صورة هيرو عريضة مخصوص؛ أي صنف تاني بياخد صورته الكبيرة
    if (best.id !== 'mr-salta') {
      var im = $('#heroMedia img');
      if (im && (best.lg || best.img)) im.src = best.lg || best.img;
    }
  }

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var money = function (n) { return n + ' ج.م'; };
  var cart = {};           // key -> {name, size, price, qty, img}
  var order = { subtotal: 0, fee: 0, total: 0 };
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- ticker ---------- */
  function renderTicker() {
    var words = [], names = [];
    AREAS.forEach(function (band) {
      band.names.forEach(function (n) { if (names.length < 5) names.push(n); });
    });
    if (names.length) words.push('توصيل لـ ' + names.join(' · '));
    if (REST.hours) words.push(REST.hours);
    words.push('سماش برجر طازة');
    var count = AREAS.reduce(function (a, band) { return a + band.names.length; }, 0);
    if (count) words.push(count + ' منطقة توصيل');
    var html = words.map(function (w) { return '<span><i></i>' + escHtml(w) + '</span>'; }).join('');
    var el = $('#ticker');
    if (el) el.innerHTML = html + html;
  }

  /* ---------- items ---------- */
  function renderItems() {
    var box = $('#items');
    box.innerHTML = ITEMS.map(function (it, i) {
      var badge = it.tag ? '<span class="badge ' + it.tag.k + '">' + it.tag.t + '</span>' : '';
      var sizes = it.sizes.map(function (s, si) {
        return '<button class="size' + (si === 0 ? ' on' : '') + '" data-item="' + it.id + '" data-si="' + si + '">' +
          s.n + '<b>' + s.p + '</b></button>';
      }).join('');
      return '<article class="item" data-reveal style="transition-delay:' + (i * 60) + 'ms" data-open="' + it.id + '">' +
        '<div class="body">' +
          '<h3>' + it.name + badge + '</h3>' +
          '<p class="desc">' + it.desc + '</p>' +
          '<div class="sizes">' + sizes + '</div>' +
        '</div>' +
        '<div class="thumb"><img src="' + it.img + '" alt="' + it.name + '" loading="lazy">' +
          '<button class="add-fab" data-quick="' + it.id + '" aria-label="أضف ' + it.name + '"><svg width="15" height="15"><use href="#i-plus"/></svg></button>' +
        '</div>' +
      '</article>';
    }).join('');
    observeReveals();
  }

  function byId(id) { return ITEMS.filter(function (i) { return i.id === id; })[0]; }

  /* ---------- offers / fries / extras ---------- */
  function renderOffers() {
    $('#offerList').innerHTML = OFFERS.map(function (o, i) {
      return '<article class="ocard" data-reveal style="transition-delay:' + (i * 70) + 'ms">' +
        '<div class="otop"><h3>' + o.name + '</h3>' +
          '<span class="oprice"><b>' + o.price + '</b><small>ج.م</small></span></div>' +
        '<p>' + o.desc + '</p>' +
        '<button class="oadd" data-add-offer="' + i + '">ضيف العرض <svg width="13" height="13"><use href="#i-plus"/></svg></button>' +
      '</article>';
    }).join('');
  }

  function renderFries() {
    $('#friesList').innerHTML = FRIES.map(function (f, i) {
      return '<article class="frow" data-reveal style="transition-delay:' + (i * 70) + 'ms">' +
        '<span class="idx">0' + (i + 1) + '</span>' +
        '<div class="m"><h3>' + f.name + '</h3><p>' + f.desc + '</p></div>' +
        '<div class="pr"><b>' + f.price + '</b><small>ج.م</small></div>' +
        '<button class="radd" data-add-fry="' + i + '" aria-label="أضف ' + f.name + '"><svg width="14" height="14"><use href="#i-plus"/></svg></button>' +
      '</article>';
    }).join('');
  }

  function renderExtras() {
    $('#extrasList').innerHTML = EXTRAS.map(function (x, i) {
      return '<button class="ex" data-add-extra="' + i + '" data-reveal style="transition-delay:' + (i * 26) + 'ms">' +
        '<span class="n">' + x.name + '</span><span class="p">' + x.price + '</span>' +
        '<svg class="pl" width="11" height="11"><use href="#i-plus"/></svg></button>';
    }).join('');
  }

  /* ---------- areas ---------- */
  function renderAreas() {
    var rows = '', opts = '';
    AREAS.forEach(function (band) {
      rows += '<div class="area-row"><div class="n">' + band.names.join(' · ') + '</div><div class="f">' + band.fee + ' ج.م</div></div>';
      band.names.forEach(function (n) { opts += '<option value="' + n + '" data-fee="' + band.fee + '">' + n + ' — ' + band.fee + ' ج.م</option>'; });
    });
    $('#areaList').innerHTML = rows;
    $('#areaSel').innerHTML = opts;
  }

  /* ---------- reveal ---------- */
  var io;
  function observeReveals() {
    if (!('IntersectionObserver' in window)) { $$('[data-reveal]').forEach(function (e) { e.classList.add('in'); }); return; }
    if (!io) {
      io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
        });
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    }
    $$('[data-reveal]:not(.in)').forEach(function (el) { io.observe(el); });
  }

  /* ---------- header + parallax ---------- */
  var hdr = $('#hdr'), chipsWrap = $('#chipsWrap'), heroMedia = $('#heroMedia'), bar = $('#scrollBar');
  var lastY = 0, ticking = false;
  function onScroll() {
    var y = window.scrollY || 0;
    hdr.classList.toggle('stuck', y > 40);
    if (bar) {
      var max = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.width = (max > 0 ? Math.min(100, (y / max) * 100) : 0) + '%';
    }
    if (chipsWrap) chipsWrap.classList.toggle('stuck', y > 260);
    if (!reduced && heroMedia && y < 900) {
      heroMedia.style.transform = 'translate3d(0,' + (y * 0.32) + 'px,0)';
    }
    lastY = y; ticking = false;
  }
  window.addEventListener('scroll', function () {
    if (!ticking) { ticking = true; window.requestAnimationFrame(onScroll); }
  }, { passive: true });

  /* ---------- number motion ---------- */
  function countTo(el, from, to, ms) {
    if (!el) return;
    if (reduced) { el.textContent = to; return; }
    var t0 = performance.now();
    function step(t) {
      var k = Math.min(1, (t - t0) / ms);
      var e = 1 - Math.pow(1 - k, 3);
      el.textContent = Math.round(from + (to - from) * e);
      if (k < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  /* ---------- cart ---------- */
  function cartList() { return Object.keys(cart).map(function (k) { return cart[k]; }); }
  function cartQty() { return cartList().reduce(function (a, l) { return a + l.qty; }, 0); }
  function cartSum() { return cartList().reduce(function (a, l) { return a + l.qty * l.price; }, 0); }

  function addLine(name, size, price, img, qty) {
    var key = name + '|' + size;
    if (!cart[key]) cart[key] = { name: name, size: size, price: price, img: img, qty: 0 };
    cart[key].qty += qty;
    paintCart(true);
    toast('تمت إضافة ' + name);
    if (navigator.vibrate) { try { navigator.vibrate(12); } catch (e) {} }
  }

  function paintCart(bump) {
    var q = cartQty(), sum = cartSum();
    var cc = $('#cartCount');
    cc.textContent = q;
    cc.classList.toggle('on', q > 0);
    if (bump && q > 0) { cc.classList.remove('pop'); void cc.offsetWidth; cc.classList.add('pop'); }
    $('#fabQty').textContent = q;
    $('#fabTotal').textContent = money(sum);
    $('#fab').classList.toggle('on', q > 0);
    paintCartLines();
    paintTotals();
  }

  function paintCartLines() {
    var list = cartList();
    if (!list.length) {
      $('#cartLines').innerHTML = '<div class="empty">السلة فاضية — اختار من المنيو</div>';
      return;
    }
    $('#cartLines').innerHTML = list.map(function (l) {
      var thumb = l.img ? '<img src="' + l.img + '" alt="">' : '<div class="ph">' + l.name.charAt(0) + '</div>';
      var meta = l.size ? (l.size + ' · ' + money(l.price)) : '';
      return '<div class="cart-line">' + thumb +
        '<div class="m"><b>' + l.name + '</b><span>' + meta + '</span></div>' +
        '<div class="p">' + money(l.price * l.qty) + '</div>' +
        '<div class="stepper"><button data-dec="' + l.name + '|' + l.size + '">−</button><b>' + l.qty + '</b>' +
        '<button data-inc="' + l.name + '|' + l.size + '">+</button></div>' +
      '</div>';
    }).join('');
  }

  function areaFee() {
    var t = $('#orderType').value;
    if (t !== 'توصيل') return 0;
    var o = $('#areaSel').selectedOptions[0];
    return o ? parseInt(o.getAttribute('data-fee'), 10) : 0;
  }

  function paintTotals() {
    var sub = cartSum(), fee = areaFee();
    order.subtotal = sub; order.fee = fee; order.total = sub + fee;
    $('#subTotal').textContent = money(sub);
    $('#feeVal').textContent = money(fee);
    $('#grandTotal').textContent = money(sub + fee);
  }

  /* ---------- sheets ---------- */
  var scrim = $('#scrim');
  function openSheet(el) {
    scrim.classList.add('on'); el.classList.add('on'); el.setAttribute('aria-hidden', 'false');
    document.body.classList.add('lock');
  }
  function closeSheets() {
    scrim.classList.remove('on');
    $$('.sheet').forEach(function (s) { s.classList.remove('on'); s.setAttribute('aria-hidden', 'true'); });
    document.body.classList.remove('lock');
  }
  scrim.addEventListener('click', closeSheets);
  $$('[data-close]').forEach(function (b) { b.addEventListener('click', closeSheets); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeSheets(); });

  /* ---------- item sheet ---------- */
  var isState = { item: null, si: 0, qty: 1 };
  function openItem(id) {
    var it = byId(id); if (!it) return;
    isState = { item: it, si: 0, qty: 1 };
    $('#isImg').src = it.lg;
    $('#isName').textContent = it.name;
    $('#isTitle').textContent = it.tag ? it.tag.t : '';
    $('#isTitle').className = it.tag ? 'tag-' + it.tag.k : '';
    $('#isDesc').textContent = it.desc;
    lastSheetTotal = 0;
    paintItemSheet();
    openSheet($('#itemSheet'));
  }
  var lastSheetTotal = 0;
  function paintItemSheet() {
    var it = isState.item; if (!it) return;
    $('#isSizes').innerHTML = it.sizes.map(function (s, i) {
      return '<button class="size' + (i === isState.si ? ' on' : '') + '" data-issize="' + i + '">' + s.n + '<b>' + s.p + '</b></button>';
    }).join('');
    $('#isQty').textContent = isState.qty;
    var newTotal = it.sizes[isState.si].p * isState.qty;
    countTo($('#isTotal'), lastSheetTotal, newTotal, 420);
    lastSheetTotal = newTotal;
  }
  $('#isSizes').addEventListener('click', function (e) {
    var b = e.target.closest('[data-issize]'); if (!b) return;
    isState.si = parseInt(b.getAttribute('data-issize'), 10); paintItemSheet();
  });
  $('#isPlus').addEventListener('click', function () { isState.qty++; paintItemSheet(); });
  $('#isMinus').addEventListener('click', function () { if (isState.qty > 1) { isState.qty--; paintItemSheet(); } });
  $('#isAdd').addEventListener('click', function () {
    var it = isState.item, s = it.sizes[isState.si];
    addLine(it.name, s.n, s.p, it.img, isState.qty);
    closeSheets();
  });

  /* ---------- events on items ---------- */
  document.addEventListener('click', function (e) {
    var quick = e.target.closest('[data-quick]');
    if (quick) {
      e.stopPropagation();
      var it = byId(quick.getAttribute('data-quick'));
      var card0 = quick.closest('.item');
      var btns = card0 ? $$('.size', card0) : [];
      var idx = btns.findIndex(function (b) { return b.classList.contains('on'); });
      var sz = it.sizes[idx < 0 ? 0 : idx];
      addLine(it.name, sz.n, sz.p, it.img, 1);
      fly(quick);
      return;
    }
    var sizeBtn = e.target.closest('.item .size');
    if (sizeBtn) {
      e.stopPropagation();
      var card = sizeBtn.closest('.item');
      $$('.size', card).forEach(function (s) { s.classList.remove('on'); });
      sizeBtn.classList.add('on');
      return;
    }
    var aOff = e.target.closest('[data-add-offer]');
    if (aOff) {
      var of = OFFERS[+aOff.getAttribute('data-add-offer')];
      addLine(of.name, '', of.price, null, 1); fly(aOff); return;
    }
    var aFry = e.target.closest('[data-add-fry]');
    if (aFry) {
      var fr = FRIES[+aFry.getAttribute('data-add-fry')];
      addLine(fr.name, '', fr.price, null, 1); fly(aFry); return;
    }
    var aEx = e.target.closest('[data-add-extra]');
    if (aEx) {
      var ex = EXTRAS[+aEx.getAttribute('data-add-extra')];
      addLine(ex.name, '', ex.price, null, 1);
      aEx.classList.remove('added'); void aEx.offsetWidth; aEx.classList.add('added');
      fly(aEx); return;
    }

    var open = e.target.closest('[data-open]');
    if (open) { openItem(open.getAttribute('data-open')); return; }

    var inc = e.target.closest('[data-inc]'), dec = e.target.closest('[data-dec]');
    if (inc) { var k = inc.getAttribute('data-inc'); cart[k].qty++; paintCart(true); return; }
    if (dec) {
      var k2 = dec.getAttribute('data-dec');
      cart[k2].qty--; if (cart[k2].qty <= 0) delete cart[k2];
      paintCart(true); return;
    }
  });

  /* hero add */
  var heroItem = null;
  document.querySelector('[data-hero-add]').addEventListener('click', function () {
    var it = heroItem || byId('mr-salta');
    addLine(it.name, it.sizes[0].n, it.sizes[0].p, it.img, 1);
    fly(this);
  });

  /* fly-to-cart */
  function fly(fromEl) {
    if (reduced || !fromEl) return;
    var a = fromEl.getBoundingClientRect(), b = $('#cartBtn').getBoundingClientRect();
    var dot = document.createElement('div');
    dot.className = 'fly';
    dot.style.left = (a.left + a.width / 2 - 7) + 'px';
    dot.style.top = (a.top + a.height / 2 - 7) + 'px';
    document.body.appendChild(dot);
    var dx = (b.left + b.width / 2) - (a.left + a.width / 2);
    var dy = (b.top + b.height / 2) - (a.top + a.height / 2);
    dot.animate([
      { transform: 'translate(0,0) scale(1)', opacity: 1 },
      { transform: 'translate(' + dx * 0.5 + 'px,' + (dy * 0.5 - 70) + 'px) scale(1.25)', opacity: 1, offset: 0.55 },
      { transform: 'translate(' + dx + 'px,' + dy + 'px) scale(.4)', opacity: .2 }
    ], { duration: 620, easing: 'cubic-bezier(.3,.7,.3,1)' }).onfinish = function () { dot.remove(); };
  }

  /* ---------- cart sheet ---------- */
  function openCart() {
    paintCartLines(); paintTotals();
    openSheet($('#cartSheet'));
  }
  $('#cartBtn').addEventListener('click', openCart);
  $('#fabGo').addEventListener('click', openCart);

  $('#orderType').addEventListener('change', function () {
    var takeaway = this.value !== 'توصيل';
    $('#deliveryFields').style.display = takeaway ? 'none' : 'block';
    paintTotals();
  });
  $('#areaSel').addEventListener('change', paintTotals);

  /* ---------- send ---------- */
  /* ---------- تسجيل الأوردر في لوحة سلطع ----------
     الطلب بيفضل رايح واتساب زي ما هو بالظبط، وفي نفس اللحظة بيتسجل على
     السيرفر عشان يظهر في اللوحة بكوده. لو النت قطع، الطلب بيتحفظ على
     الموبايل ويتبعت لوحده أول ما يرجع — مفيش أوردر بيضيع. */
  var PENDING_KEY = 'salta.pending.v1';

  /* لو الزبون دوس «ابعت» مرتين بسرعة على نفس الطلب، بنبعت نفس المرجع،
     والسيرفر بيرجّع الأوردر اللي اتعمل بدل ما يعمل واحد تاني. */
  var LAST_SEND_KEY = 'salta.lastsend.v1';
  var SAME_ORDER_MS = 120000;

  function orderSig(p) {
    return [p.name, p.phone, p.kind, p.area, p.address,
      p.items.map(function (i) { return i.name + '|' + i.size + '|' + i.qty; }).join(',')].join('~');
  }
  function orderRef(p) {
    var sig = orderSig(p);
    var now = Date.now();
    try {
      var last = JSON.parse(localStorage.getItem(LAST_SEND_KEY) || 'null');
      if (last && last.sig === sig && last.ref && now - last.at < SAME_ORDER_MS) {
        last.at = now;
        localStorage.setItem(LAST_SEND_KEY, JSON.stringify(last));
        return last.ref;
      }
    } catch (e) {}
    var ref = newRef();
    try { localStorage.setItem(LAST_SEND_KEY, JSON.stringify({ sig: sig, ref: ref, at: now })); } catch (e) {}
    return ref;
  }

  function newRef() {
    try {
      if (window.crypto && crypto.randomUUID) return crypto.randomUUID().replace(/-/g, '').slice(0, 24);
    } catch (e) {}
    return 'r' + Date.now().toString(36) + Math.random().toString(36).slice(2, 10);
  }

  function readPending() {
    try {
      var v = JSON.parse(localStorage.getItem(PENDING_KEY) || '[]');
      return Array.isArray(v) ? v : [];
    } catch (e) { return []; }
  }
  function writePending(list) {
    try { localStorage.setItem(PENDING_KEY, JSON.stringify(list.slice(-20))); } catch (e) {}
  }

  function postOrder(payload) {
    return fetch(API_BASE + '/api/order', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(payload)
    }).then(function (r) {
      return r.json().catch(function () { return null; }).then(function (b) {
        return { status: r.status, body: b };
      });
    });
  }

  /* بيتبعت تاني بس لو المشكلة من الشبكة أو السيرفر. لو السيرفر رفض الطلب
     نفسه (اسم أو رقم غلط) مفيش فايدة من الإعادة. */
  function flushPending() {
    var list = readPending();
    if (!list.length) return;
    var rest = [], chain = Promise.resolve();
    list.forEach(function (payload) {
      chain = chain.then(function () {
        return postOrder(payload).then(function (res) {
          if (!res || res.status >= 500 || res.status === 429) rest.push(payload);
        }).catch(function () { rest.push(payload); });
      });
    });
    chain.then(function () { writePending(rest); });
  }

  function sendOrderToPanel(payload) {
    postOrder(payload).then(function (res) {
      if (res && res.body && res.body.ok) {
        var id = res.body.id || '';
        toast(id ? 'طلبك اتسجل · ' + id : 'طلبك اتسجل');
      } else if (!res || res.status >= 500 || res.status === 429) {
        queueOrder(payload);
      }
    }).catch(function () { queueOrder(payload); });
  }
  function queueOrder(payload) {
    var list = readPending();
    list.push(payload);
    writePending(list);
  }
  window.addEventListener('online', flushPending);

  $('#send').addEventListener('click', function () {
    if (dropExpiredOffers(true)) return;
    var list = cartList();
    if (!list.length) { toast('السلة فاضية'); return; }
    var name = $('#cname').value.trim();
    var phone = $('#cphone').value.trim();
    var phone2 = $('#cphone2').value.trim();
    if (name.split(/\s+/).length < 3) { toast('اكتب الاسم ثلاثي'); $('#cname').focus(); return; }
    if (!/^01\d{9}$/.test(phone)) { toast('رقم الموبايل مش مظبوط'); $('#cphone').focus(); return; }
    if (phone2 && !/^01\d{9}$/.test(phone2)) { toast('الرقم التاني مش مظبوط'); $('#cphone2').focus(); return; }
    var pay = $('#paySel').value;
    if (!pay) { toast('اختار طريقة الدفع'); $('#paySel').focus(); return; }
    var type = $('#orderType').value;
    var area = type === 'توصيل' ? $('#areaSel').value : '';
    var addr = type === 'توصيل' ? $('#addr').value.trim() : '';
    if (type === 'توصيل' && !addr) { toast('اكتب العنوان'); $('#addr').focus(); return; }

    var sub = cartSum(), fee = areaFee();
    var lines = ['طلب جديد من موقع سلطع برجر', '', 'الأصناف:'];
    list.forEach(function (l) {
      lines.push('- ' + l.qty + ' × ' + l.name + (l.size ? ' (' + l.size + ')' : '') + ' = ' + money(l.qty * l.price));
    });
    lines.push('', 'الأصناف: ' + money(sub));
    if (type === 'توصيل') lines.push('التوصيل: ' + money(fee));
    lines.push('الإجمالي: ' + money(sub + fee), '', 'نوع الطلب: ' + type);
    if (area) lines.push('المنطقة: ' + area);
    if (addr) lines.push('العنوان: ' + addr);
    lines.push('الاسم: ' + name, 'الموبايل: ' + phone);
    if (phone2) lines.push('موبايل تاني: ' + phone2);
    lines.push('طريقة الدفع: ' + pay);
    var notes = $('#cnotes').value.trim();
    if (notes) lines.push('ملاحظات: ' + notes);

    window.open('https://wa.me/' + WA + '?text=' + encodeURIComponent(lines.join('\n')), '_blank');

    /* نفس الطلب بيتسجل في اللوحة بكوده. أي حاجة تفشل هنا مالهاش أي تأثير
       على واتساب: الرسالة اتفتحت خلاص زي كل مرة. */
    var payload = {
      name: name,
      phone: phone,
      phone2: phone2,
      kind: type,
      area: area,
      address: addr,
      notes: notes,
      payment: pay,
      items: list.map(function (l) {
        return { name: l.name, size: l.size || '', qty: l.qty, price: l.price };
      }),
      wa_text: lines.join('\n')
    };
    payload.ref = orderRef(payload);
    sendOrderToPanel(payload);
  });

  /* ---------- chips ---------- */
  $$('.chip-btn').forEach(function (b) {
    b.addEventListener('click', function () {
      $$('.chip-btn').forEach(function (x) { x.classList.remove('on'); });
      b.classList.add('on');
      var t = b.getAttribute('data-jump');
      var el = t === 'items' ? $('#items') : document.getElementById(t);
      if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 118, behavior: 'smooth' });
    });
  });

  /* ---------- toast ---------- */
  var toastT;
  function toast(msg) {
    $('#toastMsg').textContent = msg;
    var t = $('#toast'); t.classList.add('on');
    clearTimeout(toastT);
    toastT = setTimeout(function () { t.classList.remove('on'); }, 1900);
  }


  /* ---------- عروض البانر: بقت بتيجي من لوحة سلطع ----------
     مفيش كارتين مكتوبين في الكود خلاص. الموقع بيقرا البانرات من /api/menu
     (نفس اللي بيتحفظ في اللوحة)، وبيعرض اللي اللوحة شايفاه شغال النهارده.
     LEGACY_OFFER دي صياغة العرضين القدام اللي اتوافق عليها، وبتتطبق بس على
     البانر اللي معرّفه بنفس الـ id؛ أي بانر جديد بياخد صياغة عامة. */
  var LEGACY_OFFER = {
    seas: {
      cta: 'اختار الـ3 سندوتشات', ctaSub: 'من 400 ج.م',
      label: function (parts) { return parts.join(' + '); }
    },
    qursan: {
      cta: 'اختار السندوتش', ctaSub: 'من 180 ج.م', includes: true,
      label: function (parts) { return 'دبل ' + parts[0] + ' + فرايز وكولا'; }
    }
  };

  var OFFER_DEFS = {};
  var OFFER_NAMES = {};

  /* البانرات اللي جاية من اللوحة بتتحوّل لنفس شكل العرض القديم بالظبط،
     عشان شيت العرض والسلة يفضلوا شغالين زي ما هما. */
  function buildOfferDefs() {
    OFFER_DEFS = {};
    OFFER_NAMES = {};
    BANNERS.forEach(function (b) {
      var legacy = LEGACY_OFFER[b.id] || {};
      var picks = parseInt(b.picks, 10) || 1;
      var base = parseInt(b.base, 10) || 0;
      var def = {
        id: b.id,
        banner: b,
        name: String(b.name || ''),
        picks: picks,
        base: base,
        prices: (b.prices && typeof b.prices === 'object') ? b.prices : {},
        excluded: Array.isArray(b.exclude) ? b.exclude : [],
        img: typeof b.img === 'string' ? b.img : '',
        sub: String(b.sub || ''),
        note: String(b.note || ''),
        includes: !!legacy.includes,
        cta: legacy.cta || (picks > 1 ? 'اختار الـ' + picks + ' سندوتشات' : 'اختار السندوتش'),
        ctaSub: legacy.ctaSub || ('من ' + base + ' ج.م'),
        label: legacy.label || function (parts) { return parts.join(' + '); }
      };
      OFFER_DEFS[b.id] = def;
      OFFER_NAMES[def.name] = true;
    });
  }

  function dblSize(it) {
    var s = it.sizes.filter(function (x) { return x.n === 'دبل'; })[0];
    return s || it.sizes[0];
  }
  /* سعر العرض: لو السندوتش المختار ليه سعر خاص في العرض (زي مدام نفيخة في
     القرصان بـ200) بناخد سعره، وإلا سعر العرض الأساسي. */
  function offerPrice(def, picked) {
    picked = picked || [];
    for (var i = 0; i < picked.length; i++) {
      var p = def.prices && def.prices[picked[i]];
      if (typeof p === 'number') return p;
    }
    return def.base;
  }

  var os = { def:null, picked:[], origin:null };

  function openOffer(id, originEl) {
    var def = OFFER_DEFS[id]; if (!def) return;
    os = { def:def, picked:[], origin:originEl || null };
    $('#osTitle').textContent = def.name;
    $('#osSub').textContent = def.sub;
    $('#osNote').textContent = def.note;
    $('#osInc').hidden = !def.includes;
    var excluded = def.excluded || [];
    $('#osList').innerHTML = ITEMS.filter(function (it) { return excluded.indexOf(it.id) < 0; }).map(function (it) {
      var s = dblSize(it);
      var rowPrice = (def.prices && def.prices[it.id]) || s.p;
      return '<div class="osrow" role="button" tabindex="0" data-ospick="' + it.id + '">' +
        '<span class="osimg"><img src="' + it.img + '" alt="" loading="lazy"></span>' +
        '<span class="osm"><b>' + it.name + '</b><small>دبل · ' + rowPrice + ' ج.م</small></span>' +
        '<button class="osminus" type="button" data-osminus="' + it.id + '" aria-label="شيل واحد" hidden>−</button>' +
        '<span class="ostick"></span>' +
      '</div>';
    }).join('');
    paintOffer();
    openSheet($('#offerSheet'));
  }

  function pickCount(id) {
    return os.picked.filter(function (x) { return x === id; }).length;
  }

  function paintOffer() {
    var def = os.def; if (!def) return;
    $$('#osList .osrow').forEach(function (row) {
      var c = pickCount(row.getAttribute('data-ospick'));
      row.classList.toggle('on', c > 0);
      $('.ostick', row).textContent = c > 0 ? String(c) : '';
      $('.osminus', row).hidden = c === 0;
    });
    var segs = [];
    for (var i = 0; i < def.picks; i++) segs.push('<i class="' + (i < os.picked.length ? 'on' : '') + '"></i>');
    $('#osProg').innerHTML = segs.join('');
    $('#osCount').textContent = def.picks === 1
      ? (os.picked.length ? 'تمام' : 'اختار سندوتش واحد')
      : 'اخترت ' + os.picked.length + ' من ' + def.picks;
    var full = os.picked.length === def.picks;
    countTo($('#osTotal'), +$('#osTotal').textContent || 0, offerPrice(def, os.picked), 380);
    var add = $('#osAdd');
    add.disabled = !full;
  }

  document.addEventListener('click', function (e) {
    var banner = e.target.closest('[data-offer]');
    if (banner) {
      if (bannerState(banner.getAttribute('data-offer')) !== 'live') { toast('العرض لسه ما بدأش'); return; }
      openOffer(banner.getAttribute('data-offer'), banner);
      return;
    }
    var minus = e.target.closest('[data-osminus]');
    if (minus) {
      var mid = minus.getAttribute('data-osminus');
      var at = os.picked.lastIndexOf(mid);
      if (at >= 0) os.picked.splice(at, 1);
      paintOffer();
      return;
    }
    var row = e.target.closest('[data-ospick]');
    if (row) {
      var def = os.def; if (!def) return;
      var id = row.getAttribute('data-ospick');
      if (os.picked.length >= def.picks) {
        toast(def.picks === 1 ? 'العرض سندوتش واحد بس' : 'اخترت ' + def.picks + ' خلاص، شيل واحد الأول');
        return;
      }
      os.picked.push(id);
      paintOffer();
    }
  });

  document.addEventListener('keydown', function (e) {
    var el = document.activeElement;
    if (!el || !el.hasAttribute) return;
    if (e.key !== 'Enter' && e.key !== ' ') return;
    if (el.hasAttribute('data-offer')) {
      e.preventDefault();
      if (bannerState(el.getAttribute('data-offer')) !== 'live') { toast('العرض لسه ما بدأش'); return; }
      openOffer(el.getAttribute('data-offer'), el);
    }
    else if (el.hasAttribute('data-ospick')) { e.preventDefault(); el.click(); }
  });

  $('#osAdd').addEventListener('click', function () {
    var def = os.def;
    if (!def || os.picked.length !== def.picks) return;
    if (bannerState(def.id) !== 'live') { closeSheets(); toast('العرض خلص'); return; }
    var counts = {}, order = [];
    os.picked.forEach(function (id) {
      if (!counts[id]) { counts[id] = 0; order.push(id); }
      counts[id]++;
    });
    var parts = order.map(function (id) {
      var n = byId(id).name;
      return counts[id] > 1 ? n + ' ×' + counts[id] : n;
    });
    var price = offerPrice(def, os.picked);
    var origin = os.origin;
    addLine(def.name, def.label(parts), price, def.img, 1);
    closeSheets();
    fly(origin);
  });

  function isOfferLine(l) { return !!(l && OFFER_NAMES[l.name]); }

  /* اللوحة بتحسب حالة العرض بتاريخ القاهرة: النهارده بين «من» و«لحد».
     نفس المنطق هنا بالظبط عشان اللوحة والموقع يقولوا نفس الكلام. */
  /* ?offers= بيشتغل على عنوان المعاينة بس، واللينك الحقيقي بيتجاهله. */
  function overrideMode() {
    var cfg = window.SALTA_OFFERS || {};
    var hosts = cfg.previewHosts || [];
    if (hosts.indexOf(location.hostname) < 0) return '';
    var q = (location.search.match(/[?&]offers=(on|off|1|0)/i) || [])[1];
    if (!q) return '';
    return /^(on|1)$/i.test(q) ? 'on' : 'off';
  }

  /* اللوحة بتحفظ تاريخ بس (من يوم / لحد يوم) من غير ساعة. فالعرض بيمشي زي
     عرض ٢٤ ديسمبر: يفتح ٢ العصر في يوم البداية، ويقفل ٢ بعد نص الليل في
     اليوم اللي بعد آخر يوم. لو التاريخ فاضي، الناحية دي مفتوحة على طول. */
  var OFFER_START_HOUR = 14;   // ٢ العصر
  var OFFER_END_HOUR = 26;     // ٢ بعد نص الليل من اليوم اللي بعده

  function cairoAt(ymd, hour) {
    var p = String(ymd || '').slice(0, 10).split('-');
    if (p.length !== 3) return null;
    var base = Date.UTC(+p[0], +p[1] - 1, +p[2]) + hour * 3600000;
    if (isNaN(base)) return null;
    return base - cairoOffsetHours(new Date(base)) * 3600000;
  }
  function bannerWindow(o) {
    return {
      s: (o && o.start) ? cairoAt(o.start, OFFER_START_HOUR) : null,
      e: (o && o.end) ? cairoAt(o.end, OFFER_END_HOUR) : null
    };
  }

  /* live = شغال · soon = لسه بدري · done = خلص · off = مقفول */
  function winState(o) {
    if (!o || o.active === false || o.hidden) return 'off';
    var mode = overrideMode();
    if (mode === 'on') return 'live';
    if (mode === 'off') return 'done';
    var w = bannerWindow(o);
    var now = Date.now();
    if (w.s && now < w.s) return 'soon';
    if (w.e && now >= w.e) return 'done';
    return 'live';
  }
  function bannerState(id) {
    var def = OFFER_DEFS[id];
    return def ? winState(def.banner) : 'off';
  }
  function offersLive() {
    return BANNERS.some(function (b) { return winState(b) === 'live'; });
  }

  /* أي سطر عرض قعد في السلة بعد ما البانر خلص بيتشال، ومينفعش يتبعت. */
  function dropExpiredOffers(announce) {
    var dropped = 0;
    Object.keys(cart).forEach(function (k) {
      var l = cart[k];
      if (!isOfferLine(l)) return;
      var def = null;
      Object.keys(OFFER_DEFS).forEach(function (id) {
        if (OFFER_DEFS[id].name === l.name) def = OFFER_DEFS[id];
      });
      if (def && winState(def.banner) === 'live') return;
      delete cart[k]; dropped++;
    });
    if (!dropped) return false;
    paintCart();
    if (announce) toast('العرض خلص — شيلناه من السلة');
    return true;
  }

  /* ---------- teaser countdown ---------- */
  var cdTimer = null;
  function pad2(n) { return (n < 10 ? '0' : '') + n; }
  function setCd(id, val, hide) {
    var el = document.getElementById(id);
    if (!el) return;
    el.textContent = pad2(val);
    var cell = el.parentNode;
    if (cell) cell.classList.toggle('off', !!hide);
  }
  /* فرق توقيت القاهرة عن UTC في اللحظة دي، بالساعات (٢ في الشتا و٣ في الصيف). */
  function cairoOffsetHours(d) {
    try {
      var parts = new Intl.DateTimeFormat('en-US', { timeZone: 'Africa/Cairo', timeZoneName: 'shortOffset' }).formatToParts(d);
      for (var i = 0; i < parts.length; i++) {
        if (parts[i].type === 'timeZoneName') {
          var m = /GMT([+-])(\d{1,2})(?::(\d{2}))?/.exec(parts[i].value);
          if (m) return (m[1] === '-' ? -1 : 1) * (parseInt(m[2], 10) + (m[3] ? parseInt(m[3], 10) / 60 : 0));
        }
      }
    } catch (e) {}
    return 2;
  }
  function dayLabel(v) {
    var p = String(v || '').slice(0, 10).split('-');
    if (p.length !== 3) return 'قريب';
    return p[2] + '/' + p[1];
  }
  /* العدّاد بيعرف هو بيعدّ لإيه: مفيش عرض شغال = لبداية أقرب عرض،
     وفيه عرض شغال = لنهاية أقرب عرض بيخلص. */
  function cdGoal() {
    var now = Date.now();
    var live = BANNERS.filter(function (b) { return winState(b) === 'live'; });
    if (live.length) {
      var end = null;
      live.forEach(function (b) {
        var t = bannerWindow(b).e;
        if (t && t > now && (!end || t < end)) end = t;
      });
      return end ? { at: end, label: 'العرض بيخلص بعد' } : null;
    }
    var soon = BANNERS.filter(function (b) { return winState(b) === 'soon'; });
    if (soon.length) {
      var start = null;
      soon.forEach(function (b) {
        var t = bannerWindow(b).s;
        if (t && t > now && (!start || t < start)) start = t;
      });
      return start ? { at: start, label: 'العرض يبدأ 2 العصر' } : null;
    }
    return null;
  }
  function tickCountdown() {
    var goal = cdGoal();
    if (!goal) {
      stopCountdown();
      paintOfferState();
      return;
    }
    var line = $('.ob-t1');
    if (line && line.textContent !== goal.label) line.textContent = goal.label;
    var left = goal.at - Date.now();
    if (left <= 0) {
      /* الميعاد جه وهو فاتح الصفحة: نعيد بناء القسم على طول عشان يفتح أو
         يقفل في ثانيته، من غير ما الزبون يعمل ريفريش. */
      stopCountdown();
      renderBanners();
      return;
    }
    var t = Math.floor(left / 1000);
    var d = Math.floor(t / 86400);
    setCd('cdD', d, d === 0);
    setCd('cdH', Math.floor((t % 86400) / 3600));
    setCd('cdM', Math.floor((t % 3600) / 60));
    setCd('cdS', t % 60);
  }
  function startCountdown() {
    if (cdTimer) return;
    tickCountdown();
    cdTimer = setInterval(tickCountdown, 1000);
  }
  function stopCountdown() {
    if (cdTimer) { clearInterval(cdTimer); cdTimer = null; }
  }

  function paintOfferState() {
    var anyLive = offersLive();
    var anySoon = BANNERS.some(function (b) { return winState(b) === 'soon'; });
    document.body.classList.toggle('offers-live', anyLive);
    document.body.classList.toggle('offers-teaser', !anyLive && anySoon);
    /* التيزر (العدّاد) بيظهر بس لو فيه ميعاد بيتعدّ له فعلاً؛ عرض شغّال
       من غير تاريخ نهاية مفيش قدامه حاجة يتعدّلها. */
    var goal = (anyLive || anySoon) ? cdGoal() : null;
    var teaser = $('#obTeaser');
    if (teaser) teaser.hidden = !goal;
    $$('#heroOffers .obanner').forEach(function (el) {
      var def = OFFER_DEFS[el.getAttribute('data-offer')];
      if (!def) return;
      var live = winState(def.banner) === 'live';
      var t = $('.ob-txt', el);
      if (t) {
        $('b', t).textContent = live ? def.cta : 'يبدأ ' + dayLabel(def.banner.start);
        $('small', t).textContent = live ? def.ctaSub : 'استنى العرض';
      }
      var plus = $('.ob-plus', el);
      if (plus) plus.classList.toggle('locked', !live);
      el.setAttribute('aria-disabled', live ? 'false' : 'true');
    });
    if (goal) startCountdown();
    else { stopCountdown(); setCd('cdD', 0, true); setCd('cdH', 0); setCd('cdM', 0); setCd('cdS', 0); }
  }

  /* الكارتين بيتعملوا من بيانات اللوحة. لو مفيش بانر شغال أو لسه بدري،
     القسم كله بيتشال من الصفحة ومش بيسيب فراغ. */
  function renderBanners() {
    var box = $('#heroOffers');
    if (!box) return;
    buildOfferDefs();
    var shown = BANNERS.filter(function (b) {
      var st = winState(b);
      return st === 'live' || st === 'soon';
    });
    var sig = shown.map(function (b) { return b.id + ':' + winState(b); }).join(',');
    if (sig === renderBanners.sig) { paintOfferState(); return; }
    renderBanners.sig = sig;
    $$('.obanner', box).forEach(function (el) { el.parentNode.removeChild(el); });
    shown.forEach(function (b) {
      var def = OFFER_DEFS[b.id];
      if (!def) return;
      var art = document.createElement('article');
      art.className = 'obanner';
      art.setAttribute('data-offer', b.id);
      art.setAttribute('role', 'button');
      art.setAttribute('tabindex', '0');
      art.setAttribute('aria-label', def.name);
      art.innerHTML =
        '<img class="ob-img" src="' + escHtml(def.img || 'img/logo.png') + '" alt="' + escHtml(def.sub || def.name) + '" decoding="async">' +
        '<span class="ob-shine" aria-hidden="true"></span>' +
        '<span class="ob-bar">' +
          '<span class="ob-plus"><svg width="15" height="15"><use href="#i-plus"/></svg></span>' +
          '<span class="ob-txt"><b>' + escHtml(def.cta) + '</b><small>' + escHtml(def.ctaSub) + '</small></span>' +
        '</span>';
      box.appendChild(art);
    });
    paintOfferState();
  }

  /* ---------- boot ---------- */
  function boot() {
    renderItems(); renderOffers(); renderFries(); renderExtras(); renderAreas();
    renderBanners(); applyRestaurant(); applyCounts(); renderTicker(); initHero();
    paintCart(); observeReveals();
    dropExpiredOffers(false);
    flushPending();
    setInterval(function () { renderBanners(); dropExpiredOffers(false); }, 60000);
  }
  loadMenu().then(boot);
  window.addEventListener('load', function () {
    setTimeout(function () { $('#loader').classList.add('done'); }, 650);
  });
  setTimeout(function () { $('#loader').classList.add('done'); }, 2600); // safety
  onScroll();
})();

/* ---------- PWA: service worker + install ---------- */
(function () {
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('sw.js', { scope: './', updateViaCache: 'none' }).catch(function () {});
    });
  }
  var pill = document.getElementById('installPill');
  var deferred = null;
  var standalone = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
  if (!pill || standalone) return;
  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault();
    deferred = e;
    pill.hidden = false;
  });
  pill.addEventListener('click', function () {
    if (!deferred) { pill.hidden = true; return; }
    deferred.prompt();
    deferred.userChoice.then(function () { deferred = null; pill.hidden = true; });
  });
  window.addEventListener('appinstalled', function () { pill.hidden = true; });
})();
