/* سلطع برجر — preview build */
(function () {
  'use strict';

  var ITEMS = [
    { id:'spongebob', name:'سبونج بوب الطباخ', tag:null,
      desc:'بيج تيستي + خس + خيار مخلل + صوص شيدر',
      img:'img/spongebob-w.jpg', lg:'img/spongebob-lg-w.jpg',
      sizes:[{n:'سنجل',p:105},{n:'دبل',p:145},{n:'تريبل',p:185},{n:'كواترو',p:225}] },
    { id:'shafiq', name:'شفيق الكاشير', tag:null,
      desc:'بيج تيستي + خس + خيار مخلل + صوص شيدر + صوص باربيكيو',
      img:'img/shafiq-w.jpg', lg:'img/shafiq-lg-w.jpg',
      sizes:[{n:'سنجل',p:110},{n:'دبل',p:150},{n:'تريبل',p:190},{n:'كواترو',p:230}] },
    { id:'mr-salta', name:'مستر سلطع', tag:{t:'الأكثر طلباً',k:'best'},
      desc:'بيج تيستي + خس + خيار مخلل + بصل مكرمـل + صوص شيدر + صوص مستر سلطع',
      img:'img/mr-salta-w.jpg', lg:'img/mr-salta-lg-w.jpg',
      sizes:[{n:'سنجل',p:115},{n:'دبل',p:155},{n:'تريبل',p:195},{n:'كواترو',p:235}] },
    { id:'shamshon', name:'شمشون الجبار', tag:{t:'حار',k:'hot'},
      desc:'بيج تيستي + خس + خيار مخلل + بصل مكرمـل + هالبينو + صوص شيدر + صوص شمشون الحار',
      img:'img/shamshon-w.jpg', lg:'img/shamshon-lg-w.jpg',
      sizes:[{n:'سنجل',p:115},{n:'دبل',p:155},{n:'تريبل',p:195},{n:'كواترو',p:235}] },
    { id:'saree3', name:'سريع الحلزونة', tag:null,
      desc:'بيج تيستي + خس + خيار مخلل + بصل مكرمـل + صوص باربيكيو + صوص شيدر + موزاريلا',
      img:'img/saree3-w.jpg', lg:'img/saree3-lg-w.jpg',
      sizes:[{n:'سنجل',p:120},{n:'دبل',p:160},{n:'تريبل',p:200},{n:'كواترو',p:240}] },
    { id:'madam', name:'مدام نفيخة', tag:null,
      desc:'بيج تيستي + خس + خيار مخلل + بصل مكرمـل + موزاريلا + صوص شيدر + صوص رانش مع اصابع موزاريلا',
      img:'img/madam-w.jpg', lg:'img/madam-lg-w.jpg',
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
  /* ---------- السيرفر: تسجيل الأوردر + منيو قابل للتعديل من اللوحة ---------- */
  var API = (window.SALTA_API_BASE || 'https://salta-api.silum775.workers.dev');
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var money = function (n) { return n + ' ج.م'; };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var cart = {};           // key -> {name, size, price, qty, img}
  var order = { subtotal: 0, fee: 0, total: 0 };
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- ticker ---------- */
  (function ticker() {
    var words = ['توصيل للجمالية', 'المنزلة', 'ميت سلسيل', 'المصرب', 'ميت مرجا', 'من 2 العصر لـ 2 بعد منتصف الليل', 'سماش برجر طازة', '30 منطقة توصيل'];
    var html = words.map(function (w) { return '<span><i></i>' + w + '</span>'; }).join('');
    $('#ticker').innerHTML = html + html;
  })();

  /* ---------- items ---------- */
  function renderItems() {
    var box = $('#items');
    box.innerHTML = ITEMS.map(function (it, i) {
      var badge = it.tag ? '<span class="badge ' + it.tag.k + '">' + esc(it.tag.t) + '</span>' : '';
      var sizes = it.sizes.map(function (s, si) {
        return '<button class="size' + (si === 0 ? ' on' : '') + '" data-item="' + it.id + '" data-si="' + si + '">' +
          esc(s.n) + '<b>' + s.p + '</b></button>';
      }).join('');
      return '<article class="item" data-reveal style="transition-delay:' + (i * 60) + 'ms" data-open="' + it.id + '">' +
        '<div class="body">' +
          '<h3>' + esc(it.name) + badge + '</h3>' +
          '<p class="desc">' + esc(it.desc) + '</p>' +
          '<div class="sizes">' + sizes + '</div>' +
        '</div>' +
        '<div class="thumb"><img src="' + esc(it.img) + '" alt="' + esc(it.name) + '" loading="lazy">' +
          '<button class="add-fab" data-quick="' + it.id + '" aria-label="أضف ' + esc(it.name) + '"><svg width="15" height="15"><use href="#i-plus"/></svg></button>' +
        '</div>' +
      '</article>';
    }).join('');
    observeReveals();
  }

  function byId(id) { return ITEMS.filter(function (i) { return i.id === id; })[0]; }

  /* ---------- offers / fries / extras ---------- */
  function renderOffers() {
    var sec = $('#offers');
    var liveOffers = OFFERS.map(function (o, i) { return { o: o, i: i }; })
      .filter(function (x) { return offerLive(x.o); });
    var head = sec && $('.sec-head p', sec);
    if (head) head.textContent = liveOffers.length === 1 ? 'عرض واحد' : (liveOffers.length + ' عروض');
    if (sec) sec.style.display = liveOffers.length ? '' : 'none';
    $('#offerList').innerHTML = liveOffers.map(function (x, i) {
      var o = x.o, oi = x.i;
      return '<article class="ocard" data-reveal style="transition-delay:' + (i * 70) + 'ms">' +
        '<div class="otop"><h3>' + esc(o.name) + '</h3>' +
          '<span class="oprice"><b>' + o.price + '</b><small>ج.م</small></span></div>' +
        '<p>' + esc(o.desc) + '</p>' +
        '<button class="oadd" data-add-offer="' + oi + '">ضيف العرض <svg width="13" height="13"><use href="#i-plus"/></svg></button>' +
      '</article>';
    }).join('');
  }

  function renderFries() {
    $('#friesList').innerHTML = FRIES.map(function (f, i) {
      return '<article class="frow" data-reveal style="transition-delay:' + (i * 70) + 'ms">' +
        '<span class="idx">0' + (i + 1) + '</span>' +
        '<div class="m"><h3>' + esc(f.name) + '</h3><p>' + esc(f.desc) + '</p></div>' +
        '<div class="pr"><b>' + f.price + '</b><small>ج.م</small></div>' +
        '<button class="radd" data-add-fry="' + i + '" aria-label="أضف ' + esc(f.name) + '"><svg width="14" height="14"><use href="#i-plus"/></svg></button>' +
      '</article>';
    }).join('');
  }

  function renderExtras() {
    $('#extrasList').innerHTML = EXTRAS.map(function (x, i) {
      return '<button class="ex" data-add-extra="' + i + '" data-reveal style="transition-delay:' + (i * 26) + 'ms">' +
        '<span class="n">' + esc(x.name) + '</span><span class="p">' + x.price + '</span>' +
        '<svg class="pl" width="11" height="11"><use href="#i-plus"/></svg></button>';
    }).join('');
  }

  /* ---------- areas ---------- */
  function renderAreas() {
    var rows = '', opts = '';
    AREAS.forEach(function (band) {
      rows += '<div class="area-row"><div class="n">' + band.names.map(esc).join(' · ') + '</div><div class="f">' + band.fee + ' ج.م</div></div>';
      band.names.forEach(function (n) { opts += '<option value="' + esc(n) + '" data-fee="' + band.fee + '">' + esc(n) + ' — ' + band.fee + ' ج.م</option>'; });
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
      var thumb = l.img ? '<img src="' + esc(l.img) + '" alt="">' : '<div class="ph">' + esc(l.name.charAt(0)) + '</div>';
      var meta = l.size ? (esc(l.size) + ' · ' + money(l.price)) : '';
      return '<div class="cart-line">' + thumb +
        '<div class="m"><b>' + esc(l.name) + '</b><span>' + meta + '</span></div>' +
        '<div class="p">' + money(l.price * l.qty) + '</div>' +
        '<div class="stepper"><button data-dec="' + esc(l.name) + '|' + esc(l.size) + '">−</button><b>' + l.qty + '</b>' +
        '<button data-inc="' + esc(l.name) + '|' + esc(l.size) + '">+</button></div>' +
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
      return '<button class="size' + (i === isState.si ? ' on' : '') + '" data-issize="' + i + '">' + esc(s.n) + '<b>' + s.p + '</b></button>';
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
  document.querySelector('[data-hero-add]').addEventListener('click', function () {
    var it = byId('mr-salta') || ITEMS[0];
    if (!it) return;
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

    var payload = {
      ref: orderRef(),
      name: name, phone: phone, phone2: phone2, kind: type,
      area: area, address: addr, payment: pay, notes: notes,
      items: list.map(function (l) { return { name: l.name, size: l.size || '', qty: l.qty, price: l.price }; }),
      wa_text: lines.join('\n')
    };
    var orderPromise = recordOrder(payload);

    var waUrl = 'https://wa.me/' + WA + '?text=' + encodeURIComponent(lines.join('\n'));
    window.open(waUrl, '_blank');

    orderPromise.then(function (res) {
      if (!res || !res.code) return;
      try { localStorage.setItem(LAST_CODE_KEY, res.code); } catch (e) {}
      var tc = $('#trackCode');
      if (tc) tc.value = res.code;
      trackShow(res.status || 'new');
      toast('طلبك اتسجل · كودك ' + res.code);
      cart = {};
      paintCart();
      closeSheets();
      var box = $('#track');
      if (box) setTimeout(function () { box.scrollIntoView({ behavior: 'smooth', block: 'center' }); }, 400);
    });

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


  /* ---------- offer banners: عروض ٢٤ و٢٥ ديسمبر ---------- */
  /* مدام نفيخة: داخلة عرض القرصان بسعر الكومبو اللي على البوستر (200 ج.م)،
     ومش داخلة عرض أعالي البحار — زي ما بوستر كل عرض بيقول. */
  var OFFER_DEFS = {
    seas: {
      id:'seas', name:'عرض أعالي البحار', picks:3, base:400,
      img:'img/offer-seas.jpg',
      sub:'اختار 3 سندوتشات دبل من المنيو — وينفع تكرر نفس السندوتش.',
      cta:'اختار الـ3 سندوتشات', ctaSub:'من 400 ج.م',
      note:'مدام نفيخة غير متاحة في العرض.',
      excluded:['madam'],
      label:function (parts) { return parts.join(' + '); }
    },
    qursan: {
      id:'qursan', name:'عرض القرصان', picks:1, base:180,
      img:'img/offer-qursan.jpg',
      sub:'اختار سندوتش دبل واحد، ومعاه فرايز وكولا.',
      cta:'اختار السندوتش', ctaSub:'من 180 ج.م',
      note:'مدام نفيخة بالكومبو بـ200 ج.م.',
      includes:true,
      prices:{ madam:200 },
      label:function (parts) { return 'دبل ' + parts[0] + ' + فرايز وكولا'; }
    }
  };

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
    var def = OFFER_DEFS[id]; if (!def || !bannerLive(def)) return;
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
        '<span class="osimg"><img src="' + esc(it.img) + '" alt="" loading="lazy"></span>' +
        '<span class="osm"><b>' + esc(it.name) + '</b><small>دبل · ' + rowPrice + ' ج.م</small></span>' +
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
      if (!bannerLive(OFFER_DEFS[banner.getAttribute('data-offer')])) return;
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
      if (!bannerLive(OFFER_DEFS[el.getAttribute('data-offer')])) return;
      openOffer(el.getAttribute('data-offer'), el);
    }
    else if (el.hasAttribute('data-ospick')) { e.preventDefault(); el.click(); }
  });

  $('#osAdd').addEventListener('click', function () {
    var def = os.def;
    if (!def || os.picked.length !== def.picks) return;
    if (!bannerLive(def)) { closeSheets(); toast('العرض خلص'); return; }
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

  var OFFER_NAMES = {};
  Object.keys(OFFER_DEFS).forEach(function (k) { OFFER_NAMES[OFFER_DEFS[k].name] = true; });
  function isOfferLine(l) { return !!(l && OFFER_NAMES[l.name]); }

  /* ---------- نوافذ العروض ---------- */
  /* كل عرض وكل بانر ليه start و end اختياريين بصيغة YYYY-MM-DD، وبيتحسبوا
     بتوقيت القاهرة مش بتوقيت جهاز الزبون. من غير تاريخ = شغال على طول. */
  function cairoToday() {
    try {
      return new Intl.DateTimeFormat('en-CA', {
        timeZone: 'Africa/Cairo', year: 'numeric', month: '2-digit', day: '2-digit'
      }).format(new Date());
    } catch (e) {
      var d = new Date();
      return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate());
    }
  }
  function cairoOffsetMs(dt) {
    var parts = new Intl.DateTimeFormat('en-US', {
      timeZone: 'Africa/Cairo', hour12: false,
      year: 'numeric', month: '2-digit', day: '2-digit',
      hour: '2-digit', minute: '2-digit', second: '2-digit'
    }).formatToParts(dt);
    var o = {};
    parts.forEach(function (p) { o[p.type] = p.value; });
    var asUTC = Date.UTC(+o.year, +o.month - 1, +o.day, (+o.hour) % 24, +o.minute, +o.second);
    return asUTC - dt.getTime();
  }
  /* أول لحظة في اليوم ده بتوقيت القاهرة */
  function dayStart(dateStr) {
    var p = String(dateStr || '').split('-');
    if (p.length !== 3) return NaN;
    var base = Date.UTC(+p[0], +p[1] - 1, +p[2], 0, 0, 0);
    var guess = base;
    for (var i = 0; i < 2; i++) guess = base - cairoOffsetMs(new Date(guess));
    return guess;
  }
  function inWindow(o) {
    var t = cairoToday();
    var s = o && o.start ? String(o.start).slice(0, 10) : '';
    var e = o && o.end ? String(o.end).slice(0, 10) : '';
    if (s && t < s) return false;
    if (e && t > e) return false;
    return true;
  }
  function bannerLive(def) { return !!def && def.active !== false && inWindow(def); }
  function offerLive(o) { return !!o && !o.hidden && inWindow(o); }
  function offersLive() {
    return Object.keys(OFFER_DEFS).some(function (k) { return bannerLive(OFFER_DEFS[k]); });
  }
  /* أقرب نهاية بين البانرات الشغالة، عشان العدّاد يعرف بيعدّ لإيه */
  function nearestEnd() {
    var best = NaN;
    Object.keys(OFFER_DEFS).forEach(function (k) {
      var d = OFFER_DEFS[k];
      if (!bannerLive(d) || !d.end) return;
      var at = dayStart(d.end);
      if (isNaN(at)) return;
      at += 86400000;
      if (isNaN(best) || at < best) best = at;
    });
    return best;
  }

  /* أي سطر عرض في السلة مش شغال دلوقتي بيتشال. */
  function dropExpiredOffers(announce) {
    var dropped = 0;
    Object.keys(cart).forEach(function (k) {
      var line = cart[k];
      if (!line) return;
      var def = null;
      Object.keys(OFFER_DEFS).forEach(function (b) { if (OFFER_DEFS[b].name === line.name) def = OFFER_DEFS[b]; });
      var off = OFFERS.filter(function (o) { return o.name === line.name; })[0];
      if ((def && !bannerLive(def)) || (off && !offerLive(off))) { delete cart[k]; dropped++; }
    });
    if (!dropped) return false;
    paintCart();
    if (announce) toast('العرض خلص — شيلناه من السلة');
    return true;
  }

  /* نص الليل بتوقيت القاهرة: أول لحظة ممكن يتغيّر فيها أي عرض */
  var boundaryTimer;
  function scheduleBoundary() {
    clearTimeout(boundaryTimer);
    var at = dayStart(cairoToday());
    if (isNaN(at)) return;
    var ms = at + 86400000 - Date.now() + 2000;
    if (ms <= 0 || ms > 2147000000) return;
    boundaryTimer = setTimeout(function () {
      paintOfferState();
      renderOffers();
      dropExpiredOffers(true);
      scheduleBoundary();
    }, ms);
  }

  /* ---------- العدّاد ---------- */
  var cdTimer = null;
  function pad2(n) { return (n < 10 ? '0' : '') + n; }
  function setCd(id, val, hide) {
    var el = document.getElementById(id);
    if (!el) return;
    el.textContent = pad2(val);
    var cell = el.parentNode;
    if (cell) cell.classList.toggle('off', !!hide);
  }
  function cdGoal() {
    var at = nearestEnd();
    if (isNaN(at)) return null;
    return { at: at, label: 'العرض بيخلص بعد' };
  }
  function tickCountdown() {
    var goal = cdGoal();
    if (!goal) { stopCountdown(); return; }
    var line = $('.ob-t1');
    if (line && line.textContent !== goal.label) line.textContent = goal.label;
    var left = goal.at - Date.now();
    if (left <= 0) { stopCountdown(); paintOfferState(); scheduleBoundary(); return; }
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
    var anyLive = false;
    $$('.obanner').forEach(function (b) {
      var def = OFFER_DEFS[b.getAttribute('data-offer')];
      var live = bannerLive(def);
      if (live) anyLive = true;
      b.style.display = live ? '' : 'none';
      b.setAttribute('aria-disabled', live ? 'false' : 'true');
      if (def) {
        var t = $('.ob-txt', b);
        if (t) {
          $('b', t).textContent = def.cta;
          $('small', t).textContent = def.ctaSub;
        }
      }
      var plus = $('.ob-plus', b);
      if (plus) plus.classList.toggle('locked', !live);
    });
    document.body.classList.toggle('offers-live', anyLive);
    document.body.classList.remove('offers-teaser');
    var teaser = $('#obTeaser');
    var goal = anyLive ? cdGoal() : null;
    if (teaser) teaser.hidden = !goal;
    if (goal) startCountdown();
    else stopCountdown();
  }

  function initOffers() {
    paintOfferState();
    dropExpiredOffers(false);
    scheduleBoundary();
  }

  /* ---------- منيو السيرفر (لو اللوحة عدّلت حاجة) ---------- */
  /* أي حاجة غلط جاية من السيرفر بتترمي، والمنيو المكتوب في الكود بيفضل شغال.
     يعني أسوأ حالة إن الزبون يشوف منيو قديم، مش إن السايت يقع. */
  function normalizeMenu(m) {
    if (!m || typeof m !== 'object' || !Array.isArray(m.items)) return null;
    var items = m.items.filter(function (it) {
      return it && it.name && Array.isArray(it.sizes) && it.sizes.length && !it.hidden;
    }).map(function (it) {
      return {
        id: String(it.id || it.name), name: it.name, desc: it.desc || '',
        img: it.img || '', lg: it.lg || it.img || '', tag: it.tag || null,
        sizes: it.sizes.filter(function (z) { return z && z.n && typeof z.p === 'number'; })
      };
    }).filter(function (it) { return it.sizes.length; });
    if (!items.length) return null;

    var list = function (arr, keepDesc) {
      if (!Array.isArray(arr)) return null;
      return arr.filter(function (x) { return x && x.name && typeof x.price === 'number' && !x.hidden; })
        .map(function (x) {
          return keepDesc
            ? { id: x.id || x.name, name: x.name, price: x.price, desc: x.desc || '',
                start: x.start || '', end: x.end || '' }
            : { name: x.name, price: x.price };
        });
    };
    var areas = Array.isArray(m.areas) ? m.areas.filter(function (a) {
      return a && Array.isArray(a.names) && a.names.length && typeof a.fee === 'number';
    }).map(function (a) { return { fee: a.fee, names: a.names.slice() }; }) : [];
    if (!areas.length) return null;

    return {
      items: items,
      banners: Array.isArray(m.banners) ? m.banners.filter(function (b) {
        return b && b.name && typeof b.base === 'number';
      }) : [],
      offers: list(m.offers, true) || [],
      fries: list(m.fries, true) || [],
      extras: list(m.extras, false) || [],
      areas: areas,
      restaurant: (m.restaurant && typeof m.restaurant === 'object') ? m.restaurant : {}
    };
  }

  function setHours(text) {
    var t = String(text || '').trim();
    if (!t) return;
    var q = document.querySelector('.q-hours small');
    if (q) q.textContent = t;
    var f = document.querySelector('.fline b');
    if (f) f.textContent = t;
    var count = AREAS.reduce(function (a, b) { return a + b.names.length; }, 0);
    var words = ['توصيل للجمالية', 'المنزلة', 'ميت سلسيل', 'المصرب', 'ميت مرجا', t, 'سماش برجر طازة', count + ' منطقة توصيل'];
    var html = words.map(function (w) { return '<span><i></i>' + esc(w) + '</span>'; }).join('');
    var tk = $('#ticker');
    if (tk) tk.innerHTML = html + html;
  }

  function applyMenu(n) {
    ITEMS = n.items; OFFERS = n.offers; FRIES = n.fries; EXTRAS = n.extras; AREAS = n.areas;
    (n.banners || []).forEach(function (b) {
      var d = OFFER_DEFS[b.id];
      if (!d) return;
      d.active = b.active !== false;
      if (b.start) d.start = String(b.start).slice(0, 10); else delete d.start;
      if (b.end) d.end = String(b.end).slice(0, 10); else delete d.end;
      if (b.name) d.name = b.name;
      if (typeof b.base === 'number') { d.base = b.base; d.ctaSub = 'من ' + b.base + ' ج.م'; }
      if (b.prices && typeof b.prices === 'object') d.prices = b.prices;
      if (typeof b.picks === 'number') d.picks = b.picks;
      if (Array.isArray(b.exclude)) d.excluded = b.exclude;
    });
    OFFER_NAMES = {};
    Object.keys(OFFER_DEFS).forEach(function (k) { OFFER_NAMES[OFFER_DEFS[k].name] = true; });
    var wa = String(n.restaurant.wa || '').replace(/[^\d]/g, '');
    if (/^20\d{10}$/.test(wa)) WA = wa;
    setHours(n.restaurant.hours);
    var hero = byId('mr-salta') || ITEMS[0];
    var hp = $('#heroPrice');
    if (hero && hp && hero.sizes[0]) hp.textContent = hero.sizes[0].p;
    renderItems(); renderOffers(); renderFries(); renderExtras(); renderAreas();
    paintTotals();
    observeReveals();
    paintOfferState();
    dropExpiredOffers(false);
    scheduleBoundary();
  }

  function loadRemoteMenu() {
    if (!window.fetch || !API) return;
    var ctl = window.AbortController ? new AbortController() : null;
    var timer = setTimeout(function () { if (ctl) ctl.abort(); }, 4500);
    fetch(API + '/api/menu', { cache: 'no-store', signal: ctl ? ctl.signal : undefined })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (m) {
        clearTimeout(timer);
        var n = normalizeMenu(m);
        if (n) applyMenu(n);
      })
      .catch(function () { clearTimeout(timer); });
  }

  /* ---------- تسجيل الأوردر على السيرفر ---------- */
  /* الطلب بيتبعت للسيرفر وواتساب بيفتح في نفس اللحظة. لو الشبكة قطعت، الطلب بيتحفظ
     على الموبايل ويتبعت أول ما ترجع — عشان مفيش أوردر يضيع. */
  var PENDING_KEY = 'salta_pending_orders';
  function orderRef() {
    try {
      if (window.crypto && crypto.randomUUID) return crypto.randomUUID();
      var b = new Uint8Array(12); crypto.getRandomValues(b);
      return Array.prototype.map.call(b, function (x) { return ('0' + x.toString(16)).slice(-2); }).join('');
    } catch (e) { return 'r' + Date.now() + Math.random().toString(16).slice(2); }
  }
  function pendingRead() {
    try { return JSON.parse(localStorage.getItem(PENDING_KEY) || '[]'); } catch (e) { return []; }
  }
  function pendingWrite(list) {
    try { localStorage.setItem(PENDING_KEY, JSON.stringify(list.slice(-20))); } catch (e) {}
  }
  function postOrder(p) {
    return fetch(API + '/api/order', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(p),
      keepalive: true
    }).then(function (r) {
      if (!r.ok) return null;
      return r.json().catch(function () { return null; });
    });
  }
  function recordOrder(p) {
    if (!API) return Promise.resolve(null);
    if (navigator.onLine === false) { var q0 = pendingRead(); q0.push(p); pendingWrite(q0); return Promise.resolve(null); }
    return postOrder(p).then(function (res) {
      if (!res) { var q = pendingRead(); q.push(p); pendingWrite(q); }
      return res;
    }).catch(function () {
      var q = pendingRead(); q.push(p); pendingWrite(q);
      return null;
    });
  }
  function flushPending() {
    var list = pendingRead();
    if (!list.length || !window.fetch) return;
    var keep = [];
    list.reduce(function (chain, p) {
      return chain.then(function () {
        return postOrder(p).then(function (ok) { if (!ok) keep.push(p); }).catch(function () { keep.push(p); });
      });
    }, Promise.resolve()).then(function () { pendingWrite(keep); });
  }
  window.addEventListener('online', flushPending);

  /* ---------- order tracking ---------- */
  var LAST_CODE_KEY = 'salta-last-code';
  var TRACK = {
    new: ['تم استلام طلبك', 'وصلنا طلبك وهنبدأ نجهزه حالًا.', 'عايز تزوّد حاجة؟ اضغط «تعديل الطلب» تحت.'],
    preparing: ['بيتجهز', 'الشيف بيحضّر طلبك دلوقتي.', 'تقدر تزوّد أصناف على نفس الطلب من «تعديل الطلب». الإلغاء أو تغيير اللي اتطلب قبل كده مش متاح.'],
    onway: ['في الطريق إليك', 'طلبك خرج مع الدليفري.', 'الأوردر خرج للتوصيل — لو عايز تزوّد حاجة اطلب أوردر جديد.'],
    done: ['تم التسليم', 'طلبك وصل. بالهنا والشفا.', 'الطلب خلص — لو عايز تطلب تاني، اعمل أوردر جديد.'],
    cancelled: ['ملغي', 'الطلب ده اتلغى. كلّمنا لو محتاج حاجة.', '']
  };
  function trackShow(status, message) {
    var out = $('#trackOut');
    if (!out) return;
    out.className = 'track-out' + (status ? ' s-' + status : ' err');
    if (status) {
      var t = TRACK[status] || ['طلبك موجود', 'بنحدّث حالة الطلب.', ''];
      out.innerHTML = '<b>' + t[0] + '</b>' + t[1] + (t[2] ? '<span class="track-rule">' + t[2] + '</span>' : '');
      TRACK_STATUS = status;
      trackEditButton();
    } else {
      out.innerHTML = '<b>' + (message || 'مش عارفين حالة الطلب') + '</b>';
    }
    out.hidden = false;
  }
  var TRACK_CODE = '', TRACK_STATUS = '';
  var ADD_OPEN = { new: 1, preparing: 1 };
  function trackEditButton() {
    var out = $('#trackOut');
    if (!out || !TRACK_CODE || !ADD_OPEN[TRACK_STATUS]) return;
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'track-edit';
    b.textContent = 'تعديل الطلب — زوّد حاجة';
    b.addEventListener('click', function () { openAdd(); });
    out.appendChild(b);
  }
  var trackBusy = false;
  function trackLookup(raw) {
    var code = String(raw || '').toUpperCase().replace(/[^0-9A-Z]/g, '');
    if (code.length < 4) { trackShow(null, 'اكتب كود الطلب اللي وصلك'); return; }
    if (!API || trackBusy) return;
    trackBusy = true;
    var btn = $('#trackGo');
    if (btn) btn.disabled = true;
    fetch(API + '/api/track?code=' + encodeURIComponent(code))
      .then(function (r) { return r.json().then(function (j) { return { ok: r.ok, j: j }; }); })
      .then(function (res) {
        if (res.ok && res.j && res.j.ok) { TRACK_CODE = code; trackShow(res.j.status); }
        else if (res.j && res.j.error === 'throttled') trackShow(null, 'محاولات كتير — استنى شوية وجرب تاني');
        else trackShow(null, 'مفيش طلب بالكود ده — اتأكد منه أو كلّمنا');
      })
      .catch(function () { trackShow(null, 'مش قادرين نوصل دلوقتي — جرّب تاني'); })
      .then(function () { trackBusy = false; if (btn) btn.disabled = false; });
  }

  /* ---------- add items to an existing order ---------- */
  /* نفس اللي العميل يقدر يطلبه من الموقع بالظبط: الأصناف بمقاساتها، العروض الشغالة،
     البطاطس، الإضافات، وعروض البانر اللي لسه مفتوحة. أي حاجة مقفولة أو مخفية مش بتظهر. */
  var ADD_QTY = {};    /* rid -> qty */
  var ADD_SIZE = {};   /* rid -> size name (items) */
  var ADD_PICKS = {};  /* rid -> [item ids] (banner offers) */
  var ADD_ROWS = [];
  var ADD_EL = {};

  function addDefaultSize(it) {
    var dbl = it.sizes.filter(function (x) { return x.n === 'دبل'; })[0];
    return dbl || it.sizes[it.sizes.length - 1] || it.sizes[0];
  }
  function addCatalog() {
    var rows = [];
    (ITEMS || []).forEach(function (it) {
      var d = addDefaultSize(it);
      rows.push({ rid: 'i:' + it.id, sec: 'الأصناف', name: it.name, sizes: it.sizes, size: d.n, price: d.p, sub: null });
    });
    (OFFERS || []).forEach(function (o) {
      if (!offerLive(o)) return;
      rows.push({ rid: 'o:' + o.name, sec: 'العروض', name: o.name, size: '', price: o.price, sub: o.desc });
    });
    (FRIES || []).forEach(function (f) {
      rows.push({ rid: 'f:' + f.name, sec: 'البطاطس', name: f.name, size: '', price: f.price, sub: f.desc });
    });
    (EXTRAS || []).forEach(function (e) {
      rows.push({ rid: 'x:' + e.name, sec: 'الإضافات', name: e.name, size: '', price: e.price, sub: null });
    });
    Object.keys(OFFER_DEFS).forEach(function (k) {
      var d = OFFER_DEFS[k];
      if (!bannerLive(d)) return;
      rows.push({ rid: 'b:' + k, sec: 'عروض شغالة', name: d.name, def: d, price: d.base, sub: d.sub });
    });
    return rows;
  }
  function bannerItems(row) {
    var ex = (row.def && row.def.excluded) || [];
    return ITEMS.filter(function (it) { return ex.indexOf(it.id) < 0 && it.sizes && it.sizes.length; });
  }
  function bannerPicks(row) {
    if (!ADD_PICKS[row.rid]) {
      var list = bannerItems(row);
      var out = [];
      for (var i = 0; i < row.def.picks; i++) out.push(list[i % list.length].id);
      ADD_PICKS[row.rid] = out;
    }
    return ADD_PICKS[row.rid];
  }
  function bannerLabel(row) {
    var counts = {}, order = [];
    bannerPicks(row).forEach(function (id) {
      if (!counts[id]) { counts[id] = 0; order.push(id); }
      counts[id]++;
    });
    var parts = order.map(function (id) {
      var it = byId(id);
      var n = it ? it.name : '';
      return counts[id] > 1 ? n + ' ×' + counts[id] : n;
    });
    return row.def.label ? row.def.label(parts) : parts.join(' + ');
  }
  function rowPrice(row) {
    if (row.def) return offerPrice(row.def, bannerPicks(row));
    if (row.sizes) {
      var sz = row.sizes.filter(function (x) { return x.n === (ADD_SIZE[row.rid] || row.size); })[0];
      return sz ? sz.p : row.price;
    }
    return row.price;
  }
  function rowSize(row) {
    if (row.def) return bannerLabel(row);
    if (row.sizes) return ADD_SIZE[row.rid] || row.size;
    return '';
  }
  function addSum() {
    var total = 0;
    ADD_ROWS.forEach(function (row) {
      var q = ADD_QTY[row.rid] || 0;
      if (q) total += rowPrice(row) * q;
    });
    return total;
  }
  function addRefresh(row) {
    var el = ADD_EL[row.rid];
    if (el) {
      var span = el.querySelector('.m span');
      if (span) span.textContent = money(rowPrice(row));
    }
    var sum = $('#addSum');
    if (sum) sum.textContent = money(addSum());
  }
  function paintAdd() {
    var box = $('#addLines');
    if (!box) return;
    ADD_ROWS = addCatalog();
    ADD_EL = {};
    var html = '', lastSec = '';
    ADD_ROWS.forEach(function (row) {
      if (row.sec !== lastSec) { html += '<div class="add-sec">' + esc(row.sec) + '</div>'; lastSec = row.sec; }
      var qty = ADD_QTY[row.rid] || 0;
      var picksHtml = '';
      if (row.def) {
        var list = bannerItems(row);
        var cur = bannerPicks(row);
        picksHtml = '<div class="add-picks">';
        for (var i = 0; i < row.def.picks; i++) {
          picksHtml += '<select data-pick="' + i + '">' + list.map(function (it) {
            return '<option value="' + esc(it.id) + '"' + (cur[i] === it.id ? ' selected' : '') + '>' + esc(it.name) + '</option>';
          }).join('') + '</select>';
        }
        picksHtml += '</div>';
      }
      html += '<div class="add-item' + (qty ? ' on' : '') + (row.def ? ' add-banner' : '') + '" data-row="' + esc(row.rid) + '">' +
        '<div class="m"><b>' + esc(row.name) + '</b><span>' + money(rowPrice(row)) + '</span>' + picksHtml + '</div>' +
        (row.sizes ? '<select class="add-size" data-size="' + esc(row.rid) + '">' + row.sizes.map(function (sz) {
          return '<option value="' + esc(sz.n) + '"' + (rowSize(row) === sz.n ? ' selected' : '') + '>' + esc(sz.n) + '</option>';
        }).join('') + '</select>' : '') +
        '<div class="stepper"><button type="button" data-addqty="' + esc(row.rid) + '" data-d="-1">−</button>' +
        '<b data-addnum="' + esc(row.rid) + '">' + qty + '</b>' +
        '<button type="button" data-addqty="' + esc(row.rid) + '" data-d="1">+</button></div>' +
        '</div>';
    });
    box.innerHTML = html;
    ADD_ROWS.forEach(function (row) {
      var el = box.querySelector('[data-row="' + row.rid + '"]');
      if (el) ADD_EL[row.rid] = el;
    });
    $$('#addLines [data-size]').forEach(function (sel) {
      sel.addEventListener('change', function () {
        var rid = sel.getAttribute('data-size');
        ADD_SIZE[rid] = sel.value;
        var row = ADD_ROWS.filter(function (r) { return r.rid === rid; })[0];
        if (row) addRefresh(row);
      });
    });
    $$('#addLines [data-pick]').forEach(function (sel) {
      sel.addEventListener('change', function () {
        var wrap = sel.closest('.add-item');
        var rid = wrap ? wrap.getAttribute('data-row') : '';
        var row = ADD_ROWS.filter(function (r) { return r.rid === rid; })[0];
        if (!row) return;
        var idx = +sel.getAttribute('data-pick');
        bannerPicks(row)[idx] = sel.value;
        addRefresh(row);
      });
    });
    $$('#addLines [data-addqty]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var rid = btn.getAttribute('data-addqty');
        var next = (ADD_QTY[rid] || 0) + (+btn.getAttribute('data-d'));
        if (next <= 0) delete ADD_QTY[rid]; else ADD_QTY[rid] = next;
        var row = ADD_ROWS.filter(function (r) { return r.rid === rid; })[0];
        var num = btn.parentNode.querySelector('[data-addnum]');
        if (num) num.textContent = ADD_QTY[rid] || 0;
        if (row && ADD_EL[rid]) ADD_EL[rid].classList.toggle('on', (ADD_QTY[rid] || 0) > 0);
        var sum = $('#addSum');
        if (sum) sum.textContent = money(addSum());
      });
    });
    $('#addSum').textContent = money(addSum());
  }
  function openAdd() {
    if (!TRACK_CODE) return;
    ADD_QTY = {}; ADD_SIZE = {}; ADD_PICKS = {};
    $('#addWa').hidden = true;
    $('#addSend').disabled = false;
    paintAdd();
    openSheet($('#addSheet'));
  }
  function addLinesPayload() {
    var out = [];
    ADD_ROWS.forEach(function (row) {
      var q = ADD_QTY[row.rid] || 0;
      if (!q) return;
      out.push({ name: row.name, size: rowSize(row), qty: q, price: rowPrice(row) });
    });
    return out;
  }
  function wireAdd() {
    var btn = $('#addSend');
    if (!btn) return;
    btn.addEventListener('click', function () {
      var lines = addLinesPayload();
      if (!lines.length) { toast('اختار حاجة الأول'); return; }
      if (!API) return;
      btn.disabled = true;
      fetch(API + '/api/order/add', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ code: TRACK_CODE, items: lines })
      }).then(function (r) { return r.json().then(function (j) { return { ok: r.ok, j: j }; }); })
        .then(function (res) {
          btn.disabled = false;
          if (!res.ok || !res.j || !res.j.ok) {
            var msg = res.j && res.j.error === 'closed' ? 'الأوردر خرج للتوصيل — اطلب أوردر جديد' :
              (res.j && res.j.error === 'limit' ? 'الطلب ده اتضاف له كتير — كلّمنا' : 'مش قادرين نضيف دلوقتي — جرّب تاني');
            toast(msg);
            return;
          }
          var text = 'إضافة لطلب كود ' + TRACK_CODE + '\n';
          lines.forEach(function (l) {
            text += '- ' + l.qty + ' × ' + l.name + (l.size ? ' (' + l.size + ')' : '') + ' = ' + money(l.qty * l.price) + '\n';
          });
          text += 'الإجمالي الجديد: ' + money(res.j.total) + ' ج.م';
          var wa = $('#addWa');
          wa.href = 'https://wa.me/' + WA + '?text=' + encodeURIComponent(text);
          wa.hidden = false;
          toast('اتضاف للطلب · الإجمالي ' + money(res.j.total));
          ADD_QTY = {};
          paintAdd();
        })
        .catch(function () { btn.disabled = false; toast('مش قادرين نضيف دلوقتي — جرّب تاني'); });
    });
  }

  /* ---------- boot ---------- */
  renderItems(); renderOffers(); renderFries(); renderExtras(); renderAreas(); initOffers(); paintCart(); observeReveals(); wireAdd();
  (function () {
    var go = $('#trackGo'), inp = $('#trackCode');
    if (go && inp) {
      go.addEventListener('click', function () { trackLookup(inp.value); });
      inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); trackLookup(inp.value); } });
      try {
        var last = localStorage.getItem(LAST_CODE_KEY);
        if (last && !inp.value) inp.value = last;
      } catch (e) {}
    }
  })();
  loadRemoteMenu();
  setTimeout(flushPending, 1200);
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
