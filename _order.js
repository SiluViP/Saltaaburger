
    (function () {
        'use strict';

        var CART_KEY = 'salta_cart_v1';
        var INFO_KEY = 'salta_order_info_v1';
        var WA = 'https://wa.me/201145841110';

        // ═════════ مناطق الدليفري وأسعارها ═════════
        // كل سطر = سعر واحد لمجموعة مناطق. عدّل اسم منطقة أو سعر من هنا وخلاص.
        var DELIVERY_AREAS = [
            { fee: 15, areas: ['الجمالية', 'المصرب', 'مستشفى الجمالية'] },
            { fee: 20, areas: ['ميت شريف', 'عزبة عبده', 'عزبة عمر'] },
            { fee: 25, areas: ['ميت مرجا', 'البصراط', 'المحلاويات', 'الفشالك'] },
            { fee: 30, areas: ['أول الكفر الجديد', 'الموسي'] },
            { fee: 35, areas: ['الكفر الجديد', 'القرمه', 'طريق المنزلة (القاعات)', 'ميت خضير', 'السحاره', 'العلوايه'] },
            { fee: 45, areas: ['المنزلة', 'ميت سلسيل', 'اللسا', 'العامره', 'الجوابر'] },
            { fee: 50, areas: ['اسكندريه', 'مصر الجديده', 'المأموريه'] },
            { fee: 55, areas: ['جديده المنزله', 'الفروسات', 'السلام'] },
            { fee: 65, areas: ['الكردي', 'قريه الاتحاد'] }
        ];
        // القائمة المسطّحة اللي بتتبني منها الاختيارات: كل منطقة ومعاها سعرها
        var AREAS = [];
        DELIVERY_AREAS.forEach(function (band) {
            band.areas.forEach(function (name) { AREAS.push({ name: name, fee: band.fee }); });
        });
        function areaByName(name) {
            for (var i = 0; i < AREAS.length; i++) {
                if (AREAS[i].name === name) { return AREAS[i]; }
            }
            return null;
        }

        function load(key, fallback) {
            try {
                var raw = localStorage.getItem(key);
                if (raw === null) { return fallback; }
                var val = JSON.parse(raw);
                return (val === null || val === undefined) ? fallback : val;
            } catch (e) { return fallback; }
        }
        function save(key, value) {
            try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) {}
        }

        var cart = load(CART_KEY, []);
        if (!Array.isArray(cart)) { cart = []; }
        cart = cart.filter(function (l) {
            return l && typeof l.id === 'string' && typeof l.price === 'number' &&
                   typeof l.qty === 'number' && l.qty > 0 && l.name;
        });

        var bar = document.getElementById('cartBar');
        var barCount = document.getElementById('barCount');
        var barTotal = document.getElementById('barTotal');
        var sheet = document.getElementById('cartSheet');
        var linesBox = document.getElementById('cartLines');
        var sheetTotal = document.getElementById('sheetTotal');
        var nameInput = document.getElementById('custName');
        var phoneInput = document.getElementById('custPhone');
        var phone2Input = document.getElementById('custPhone2');
        var addrInput = document.getElementById('custAddress');
        var noteInput = document.getElementById('custNote');
        var formError = document.getElementById('formError');
        var sendBtn = document.getElementById('sendBtn');
        var areaBtn = document.getElementById('areaBtn');
        var areaBtnText = document.getElementById('areaBtnText');
        var areaBtnFee = document.getElementById('areaBtnFee');
        var areaChevron = document.getElementById('areaChevron');
        var areaPanel = document.getElementById('areaPanel');
        var areaList = document.getElementById('areaList');
        var sheetSubtotal = document.getElementById('sheetSubtotal');
        var sheetDelivery = document.getElementById('sheetDelivery');
        var deliveryLabel = document.getElementById('deliveryLabel');
        var deliveryRow = document.getElementById('deliveryRow');
        var deliveryFields = document.getElementById('deliveryFields');
        var modeDeliveryBtn = document.getElementById('modeDelivery');
        var modeTakeawayBtn = document.getElementById('modeTakeaway');
        var toastEl = document.getElementById('toast');
        var toastText = document.getElementById('toastText');

        var info = load(INFO_KEY, {}) || {};
        var chosenArea = (info.area && areaByName(info.area)) ? info.area : '';
        var orderMode = (info.mode === 'takeaway') ? 'takeaway' : 'delivery';
        nameInput.value = info.name || '';
        phoneInput.value = info.phone || '';
        phone2Input.value = info.phone2 || '';
        addrInput.value = info.address || '';
        noteInput.value = info.note || '';

        function money(n) { return n + ' ج.م'; }

        // Numbers as people actually type them: spaces, dashes, brackets,
        // Arabic-Indic digits, +20 / 0020 / 20 prefixes, or the plain 01... form.
        function cleanPhone(raw) {
            var s = (raw || '')
                .replace(/[\u0660-\u0669]/g, function (d) {
                    return String.fromCharCode(d.charCodeAt(0) - 0x0660 + 48);
                })
                .replace(/[\u06F0-\u06F9]/g, function (d) {
                    return String.fromCharCode(d.charCodeAt(0) - 0x06F0 + 48);
                })
                .replace(/[^0-9+]/g, '');
            return s;
        }
        function phoneDigits(raw) {
            return cleanPhone(raw).replace(/\D/g, '');
        }
        // Deliberately loose: any real number people type passes. Only clear
        // mistakes (too short, letters only) are blocked.
        function phoneLooksOk(raw) {
            var d = phoneDigits(raw);
            return d.length >= 8 && d.length <= 15;
        }
        function cartTotal() {
            return cart.reduce(function (s, l) { return s + l.price * l.qty; }, 0);
        }
        function cartCount() {
            return cart.reduce(function (s, l) { return s + l.qty; }, 0);
        }
        function deliveryFee() {
            if (orderMode === 'takeaway') { return 0; }
            var a = areaByName(chosenArea);
            return a ? a.fee : 0;
        }
        function orderTotal() {
            return cartTotal() + deliveryFee();
        }
        function saveInfo() {
            save(INFO_KEY, {
                name: nameInput.value,
                phone: phoneInput.value,
                phone2: phone2Input.value,
                mode: orderMode,
                area: chosenArea,
                address: addrInput.value,
                note: noteInput.value
            });
        }
        function lineKey(l) { return l.id + '|' + (l.variant || ''); }

        function addLine(id, name, variant, price) {
            if (!id || !name || !(price > 0)) { return; }
            var hit = null;
            for (var i = 0; i < cart.length; i++) {
                if (lineKey(cart[i]) === id + '|' + variant) { hit = cart[i]; break; }
            }
            if (hit) { hit.qty += 1; }
            else { cart.push({ id: id, name: name, variant: variant || '', price: price, qty: 1 }); }
            save(CART_KEY, cart);
            render();
            toast('تمت إضافة ' + name + (variant ? ' ' + variant : ''));
        }

        function changeQty(idx, delta) {
            var line = cart[idx];
            if (!line) { return; }
            line.qty += delta;
            if (line.qty <= 0) { cart.splice(idx, 1); }
            save(CART_KEY, cart);
            render();
        }

        function removeLine(idx) {
            cart.splice(idx, 1);
            save(CART_KEY, cart);
            render();
        }

        function toast(msg) {
            toastText.textContent = msg;
            toastEl.classList.remove('opacity-0');
            window.clearTimeout(toast._t);
            toast._t = window.setTimeout(function () {
                toastEl.classList.add('opacity-0');
            }, 1700);
        }

        function showError(msg) {
            formError.textContent = msg;
            formError.classList.remove('hidden');
        }
        function hideError() {
            formError.classList.add('hidden');
        }

        function stepBtn(label, act, idx, aria) {
            var b = document.createElement('button');
            b.type = 'button';
            b.className = 'w-9 h-9 grid place-items-center rounded-lg bg-white/10 text-white font-bold active:scale-95 transition';
            b.textContent = label;
            b.setAttribute('aria-label', aria);
            b.addEventListener('click', function () {
                changeQty(idx, act === 'inc' ? 1 : -1);
            });
            return b;
        }

        function lineNode(l, idx) {
            var row = document.createElement('div');
            row.className = 'flex items-center gap-2 bg-[#1a2633] rounded-xl p-3';

            var box = document.createElement('div');
            box.className = 'flex-1 min-w-0';
            var title = document.createElement('p');
            title.className = 'font-bold text-sm leading-snug text-white';
            title.textContent = l.name + (l.variant ? ' (' + l.variant + ')' : '');
            var sub = document.createElement('p');
            sub.className = 'text-[11px] text-slate-400 mt-0.5';
            sub.textContent = money(l.price) + ' × ' + l.qty + ' = ';
            var lineTotal = document.createElement('span');
            lineTotal.className = 'text-[#ff6b00] font-bold';
            lineTotal.textContent = money(l.price * l.qty);
            sub.appendChild(lineTotal);
            box.appendChild(title);
            box.appendChild(sub);

            var qtyBox = document.createElement('div');
            qtyBox.className = 'flex items-center gap-1 shrink-0';
            qtyBox.appendChild(stepBtn('−', 'dec', idx, 'أنقص ' + l.name));
            var q = document.createElement('span');
            q.className = 'w-6 text-center font-bold text-sm text-white';
            q.textContent = l.qty;
            qtyBox.appendChild(q);
            qtyBox.appendChild(stepBtn('+', 'inc', idx, 'زود ' + l.name));

            var del = document.createElement('button');
            del.type = 'button';
            del.className = 'shrink-0 w-9 h-9 grid place-items-center rounded-lg text-red-400/80 hover:bg-red-500/10 active:scale-95 transition';
            del.setAttribute('aria-label', 'شيل ' + l.name);
            del.innerHTML = '<svg class="text-xs i-svg" viewBox="0 0 448 512" width="0.875em" height="1em" fill="currentColor" aria-hidden="true" focusable="false"><path d="M135.2 17.7C140.6 6.8 151.7 0 163.8 0H284.2c12.1 0 23.2 6.8 28.6 17.7L320 32h96c17.7 0 32 14.3 32 32s-14.3 32-32 32H32C14.3 96 0 81.7 0 64S14.3 32 32 32h96l7.2-14.3zM32 128H416V448c0 35.3-28.7 64-64 64H96c-35.3 0-64-28.7-64-64V128zm96 64c-8.8 0-16 7.2-16 16V432c0 8.8 7.2 16 16 16s16-7.2 16-16V208c0-8.8-7.2-16-16-16zm96 0c-8.8 0-16 7.2-16 16V432c0 8.8 7.2 16 16 16s16-7.2 16-16V208c0-8.8-7.2-16-16-16zm96 0c-8.8 0-16 7.2-16 16V432c0 8.8 7.2 16 16 16s16-7.2 16-16V208c0-8.8-7.2-16-16-16z"/></svg>';
            del.addEventListener('click', function () { removeLine(idx); });

            row.appendChild(box);
            row.appendChild(qtyBox);
            row.appendChild(del);
            return row;
        }

        function buildMessage() {
            var nm = nameInput.value.trim();
            var ph = cleanPhone(phoneInput.value);
            var ph2 = cleanPhone(phone2Input.value);
            var ad = addrInput.value.trim();
            var nt = noteInput.value.trim();
            var area = areaByName(chosenArea);
            var takeaway = orderMode === 'takeaway';

            var out = ['طلب جديد من موقع سلطع برجر', ''];
            if (nm) { out.push('الاسم: ' + nm); }
            if (ph) { out.push('التليفون: ' + ph); }
            if (ph2) { out.push('تليفون إضافي: ' + ph2); }
            out.push('نوع الطلب: ' + (takeaway ? 'تيك اواي' : 'ديليفري'));
            if (!takeaway && area) { out.push('منطقة الدليفري: ' + area.name); }
            if (!takeaway && ad) { out.push('العنوان بالتفصيل: ' + ad); }
            if (nt) { out.push('ملاحظة: ' + nt); }
            out.push('');
            cart.forEach(function (l, i) {
                out.push((i + 1) + ') ' + l.name + (l.variant ? ' (' + l.variant + ')' : '') +
                         ' × ' + l.qty + ' = ' + money(l.price * l.qty));
            });
            out.push('');
            out.push('المجموع: ' + money(cartTotal()));
            if (!takeaway) {
                out.push('الدليفري' + (area ? ' (' + area.name + ')' : '') + ': ' + money(deliveryFee()));
            }
            out.push('الإجمالي: ' + money(orderTotal()));
            return out.join('\n');
        }

        function updateSendHref() {
            sendBtn.setAttribute('href', WA + '?text=' + encodeURIComponent(buildMessage()));
        }

        function render() {
            var count = cartCount();
            var total = cartTotal();
            if (count > 0) { bar.classList.remove('hidden'); }
            else { bar.classList.add('hidden'); }
            barCount.textContent = count;
            barTotal.textContent = money(orderTotal());
            sheetSubtotal.textContent = money(total);
            var chosen = areaByName(chosenArea);
            deliveryLabel.textContent = chosen ? 'الدليفري (' + chosen.name + ')' : 'الدليفري';
            sheetDelivery.textContent = chosen ? money(chosen.fee) : 'اختار المنطقة';
            if (chosen) { sheetDelivery.classList.add('text-[#ff6b00]', 'font-bold'); }
            else { sheetDelivery.classList.remove('text-[#ff6b00]', 'font-bold'); }
            sheetTotal.textContent = money(orderTotal());
            syncAreaBtn();

            var perItem = {};
            cart.forEach(function (l) { perItem[l.id] = (perItem[l.id] || 0) + l.qty; });
            var badges = document.querySelectorAll('[data-badge-for]');
            for (var i = 0; i < badges.length; i++) {
                var b = badges[i];
                var n = perItem[b.getAttribute('data-badge-for')] || 0;
                if (n > 0) {
                    b.textContent = '× ' + n;
                    b.classList.remove('hidden');
                } else {
                    b.textContent = '';
                    b.classList.add('hidden');
                }
            }

            linesBox.innerHTML = '';
            if (!cart.length) {
                var empty = document.createElement('p');
                empty.className = 'text-center text-sm text-slate-400 py-6';
                empty.textContent = 'السلة فاضية، اختار من المنيو الأول.';
                linesBox.appendChild(empty);
            }
            cart.forEach(function (l, idx) { linesBox.appendChild(lineNode(l, idx)); });

            updateSendHref();
        }

        function openSheet() {
            sheet.classList.remove('hidden');
            document.body.style.overflow = 'hidden';
            render();
        }
        function closeSheet() {
            sheet.classList.add('hidden');
            document.body.style.overflow = '';
            closeAreaPanel();
        }

        document.addEventListener('click', function (e) {
            var btn = e.target.closest ? e.target.closest('.add-btn') : null;
            if (!btn) { return; }
            e.preventDefault();
            addLine(btn.getAttribute('data-id'),
                    btn.getAttribute('data-name'),
                    btn.getAttribute('data-variant') || '',
                    parseInt(btn.getAttribute('data-price'), 10));
        });

        document.getElementById('openCart').addEventListener('click', openSheet);
        document.getElementById('closeCart').addEventListener('click', closeSheet);
        document.getElementById('sheetBackdrop').addEventListener('click', closeSheet);

        sendBtn.addEventListener('click', function (e) {
            if (!cart.length) {
                e.preventDefault();
                showError('السلة فاضية، ضيف أصناف الأول.');
                return;
            }
            if (!nameInput.value.trim()) {
                e.preventDefault();
                showError('اكتب الاسم عشان نعرف الطلب لمين.');
                nameInput.focus();
                return;
            }
            var nameWords = nameInput.value.trim().split(/\s+/).filter(function (w) { return w.length > 0; });
            if (nameWords.length < 3) {
                e.preventDefault();
                showError('اكتب الاسم ثلاثي: الاسم واسم الأب واسم العيلة.');
                nameInput.focus();
                return;
            }
            if (!phoneInput.value.trim()) {
                e.preventDefault();
                showError('اكتب رقم التليفون عشان نكلمك لو احتجنا.');
                phoneInput.focus();
                return;
            }
            if (!phoneLooksOk(phoneInput.value)) {
                e.preventDefault();
                showError('الرقم ناقص، اكتبه زي 01012345678.');
                phoneInput.focus();
                return;
            }
            if (phone2Input.value.trim() && !phoneLooksOk(phone2Input.value)) {
                e.preventDefault();
                showError('الرقم الإضافي ناقص، اكتبه زي 01012345678 أو سيب الخانة فاضية.');
                phone2Input.focus();
                return;
            }
            if (orderMode === 'delivery' && !areaByName(chosenArea)) {
                e.preventDefault();
                showError('اختار منطقة الدليفري عشان نعرف نحسب التوصيل.');
                openAreaPanel();
                return;
            }
            if (orderMode === 'delivery' && !addrInput.value.trim()) {
                e.preventDefault();
                showError('اكتب العنوان بالتفصيل عشان نوصل الطلب.');
                addrInput.focus();
                return;
            }
            hideError();
            updateSendHref();
        });

        [nameInput, phoneInput, phone2Input, addrInput, noteInput].forEach(function (el) {
            el.addEventListener('input', function () {
                saveInfo();
                hideError();
                updateSendHref();
            });
        });

        // ═════════ اختيار منطقة الدليفري ═════════
        function buildAreaList() {
            areaList.innerHTML = '';
            AREAS.forEach(function (a) {
                var row = document.createElement('button');
                row.type = 'button';
                row.setAttribute('role', 'option');
                row.setAttribute('data-area', a.name);
                row.className = 'w-full flex items-center justify-between gap-3 px-4 py-3 text-sm text-white text-right hover:bg-white/5 active:bg-white/10 transition';
                var nm = document.createElement('span');
                nm.className = 'flex-1 min-w-0 truncate';
                nm.textContent = a.name;
                var fee = document.createElement('span');
                fee.className = 'shrink-0 font-bold text-[#ff6b00]';
                fee.textContent = money(a.fee);
                row.appendChild(nm);
                row.appendChild(fee);
                row.addEventListener('click', function () { chooseArea(a.name); });
                areaList.appendChild(row);
            });
            syncAreaBtn();
        }

        function syncAreaBtn() {
            var a = areaByName(chosenArea);
            if (a) {
                areaBtnText.textContent = a.name;
                areaBtnText.classList.remove('text-slate-500');
                areaBtnFee.textContent = money(a.fee);
                areaBtnFee.classList.remove('hidden');
            } else {
                areaBtnText.textContent = 'اختار منطقة الدليفري';
                areaBtnText.classList.add('text-slate-500');
                areaBtnFee.textContent = '';
                areaBtnFee.classList.add('hidden');
            }
            var rows = areaList.querySelectorAll('[data-area]');
            for (var i = 0; i < rows.length; i++) {
                var on = rows[i].getAttribute('data-area') === chosenArea;
                rows[i].setAttribute('aria-selected', on ? 'true' : 'false');
                if (on) { rows[i].classList.add('bg-[#ff6b00]/10'); }
                else { rows[i].classList.remove('bg-[#ff6b00]/10'); }
            }
        }

        function openAreaPanel() {
            areaPanel.classList.remove('hidden');
            areaBtn.setAttribute('aria-expanded', 'true');
            areaChevron.classList.remove('rotate-180');
            syncAreaBtn();
            var sel = areaList.querySelector('[aria-selected="true"]');
            if (sel && sel.scrollIntoView) { sel.scrollIntoView({ block: 'nearest' }); }
        }
        function closeAreaPanel() {
            areaPanel.classList.add('hidden');
            areaBtn.setAttribute('aria-expanded', 'false');
            areaChevron.classList.add('rotate-180');
        }
        function chooseArea(name) {
            chosenArea = areaByName(name) ? name : '';
            closeAreaPanel();
            saveInfo();
            hideError();
            render();
        }

        areaBtn.addEventListener('click', function () {
            if (areaPanel.classList.contains('hidden')) { openAreaPanel(); }
            else { closeAreaPanel(); }
        });

        document.getElementById('clearCart').addEventListener('click', function () {
            if (!cart.length) { return; }
            if (!window.confirm('تمسح الطلب كله؟')) { return; }
            cart = [];
            save(CART_KEY, cart);
            render();
        });

        document.addEventListener('keydown', function (e) {
            if (e.key !== 'Escape') { return; }
            if (!areaPanel.classList.contains('hidden')) { closeAreaPanel(); return; }
            if (!sheet.classList.contains('hidden')) { closeSheet(); }
        });

        // ═════════ نوع الطلب: ديليفري ولا تيك اواي ═════════
        function applyMode() {
            var takeaway = orderMode === 'takeaway';
            var on = 'rounded-lg py-2.5 text-sm font-bold transition bg-[#ff6b00] text-white';
            var off = 'rounded-lg py-2.5 text-sm font-bold transition text-slate-400';
            modeDeliveryBtn.className = takeaway ? off : on;
            modeTakeawayBtn.className = takeaway ? on : off;
            modeDeliveryBtn.setAttribute('aria-pressed', takeaway ? 'false' : 'true');
            modeTakeawayBtn.setAttribute('aria-pressed', takeaway ? 'true' : 'false');
            if (takeaway) {
                deliveryRow.classList.add('hidden');
                deliveryFields.classList.add('hidden');
                closeAreaPanel();
            } else {
                deliveryRow.classList.remove('hidden');
                deliveryFields.classList.remove('hidden');
            }
            hideError();
            render();
            updateSendHref();
        }
        function setMode(m) {
            var next = (m === 'takeaway') ? 'takeaway' : 'delivery';
            if (next === orderMode) { return; }
            orderMode = next;
            saveInfo();
            applyMode();
        }
        modeDeliveryBtn.addEventListener('click', function () { setMode('delivery'); });
        modeTakeawayBtn.addEventListener('click', function () { setMode('takeaway'); });

        buildAreaList();
        applyMode();
    })();
    