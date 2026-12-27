const PANEL_HTML = "<!doctype html>\n<html lang=\"ar\" dir=\"rtl\">\n<head>\n<meta charset=\"utf-8\">\n<meta name=\"viewport\" content=\"width=device-width,initial-scale=1,minimum-scale=1,maximum-scale=5,viewport-fit=cover\">\n<meta name=\"theme-color\" content=\"#FBEEDE\">\n<meta name=\"robots\" content=\"noindex,nofollow\">\n<title>لوحة سلطع برجر</title>\n<link rel=\"icon\" href=\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Ctext y='25' font-size='24'%3E%F0%9F%8D%94%3C/text%3E%3C/svg%3E\">\n<style>\n:root{\n  --ink:#FBEEDE; --ink2:#FFF9EF; --surface:#FFF9EF; --surface2:#F4E4CE; --line:rgba(46,24,16,.12);\n  --text:#2E1810; --dim:#7A6252; --accent:#B63A0A; --accent2:#883B1D; --gold:#8A5A00;\n  --green:#1F6B47; --red:#A32318; --blue:#2A5A8F; --violet:#6A3E8F;\n  --r:20px; --shadow:0 14px 30px -22px rgba(70,35,15,.55);\n  --spring:cubic-bezier(.16,1,.3,1); --out:cubic-bezier(.22,.61,.36,1);\n}\n*{box-sizing:border-box;-webkit-tap-highlight-color:transparent}\n[hidden]{display:none!important}\nhtml,body{margin:0;padding:0;background:var(--ink);color:var(--text);\n  font-family:-apple-system,BlinkMacSystemFont,\"Segoe UI\",Tahoma,\"Noto Naskh Arabic\",sans-serif;\n  font-size:16px;line-height:1.55;overscroll-behavior-y:none;color-scheme:light;-webkit-text-size-adjust:100%;text-size-adjust:100%}\nbody{min-height:100vh;padding-bottom:calc(148px + env(safe-area-inset-bottom))}\nbutton{font:inherit;color:inherit;background:none;border:0;cursor:pointer;padding:0}\ninput,textarea,select{font:inherit;color:var(--text);background:#FFFDF8;border:1px solid rgba(46,24,16,.18);\n  border-radius:14px;padding:14px 15px;width:100%;outline:none;font-size:16px;min-height:52px;\n  transition:border-color .18s,box-shadow .18s}\ninput:focus,textarea:focus,select:focus{border-color:rgba(182,58,10,.7);box-shadow:0 0 0 4px rgba(182,58,10,.13)}\ntextarea{resize:vertical;min-height:88px}\n.num{font-variant-numeric:tabular-nums}\n.wrap{max-width:720px;margin:0 auto;padding:0 16px}\n\n/* ---------- gate ---------- */\n.gate{min-height:100vh;display:grid;place-items:center;padding:26px;\n  background:radial-gradient(120% 80% at 50% -10%,rgba(182,58,10,.12),transparent 60%),var(--ink)}\n.gate .box{width:100%;max-width:420px;background:var(--surface);\n  border:1px solid var(--line);border-radius:26px;padding:30px 22px;box-shadow:var(--shadow);\n  animation:rise .5s var(--spring) both}\n.gate .mark{width:56px;height:56px;border-radius:17px;display:grid;place-items:center;font-size:26px;\n  background:linear-gradient(145deg,#C2410C,#9A3007);box-shadow:0 12px 30px -14px rgba(182,58,10,.7);margin-bottom:16px}\n.gate h1{font-size:22px;margin:0 0 6px;letter-spacing:-.3px}\n.gate p{color:var(--dim);font-size:15px;margin:0 0 20px}\n.gate .err{color:var(--red);font-size:14px;min-height:20px;margin-top:10px}\n\n/* ---------- buttons ---------- */\n.btn{display:inline-flex;align-items:center;justify-content:center;gap:9px;border-radius:16px;\n  padding:14px 18px;min-height:50px;font-weight:800;font-size:16px;\n  transition:transform .14s var(--out),filter .18s,opacity .2s;\n  background:linear-gradient(145deg,#C2410C,#A8350A);color:#FFF7EC;\n  box-shadow:0 12px 24px -18px rgba(154,48,7,.9)}\n.btn:active{transform:scale(.97)}\n.btn.ghost{background:var(--surface2);color:var(--text);border:1px solid rgba(46,24,16,.16);box-shadow:none;font-weight:700}\ninput[type=\"date\"]{color-scheme:light}\n.btn.green{background:linear-gradient(145deg,#C2410C,#A8350A);color:#FFF7EC}\n.btn.red{background:#FBE0DA;color:var(--red);border:1px solid rgba(163,35,24,.28);box-shadow:none}\n.btn.sm{padding:11px 14px;min-height:44px;border-radius:13px;font-size:15px;font-weight:700}\n.btn.block{width:100%}\n.btn:disabled{opacity:.45}\n.icon-btn{width:44px;height:44px;border-radius:13px;display:grid;place-items:center;background:var(--surface2);\n  border:1px solid rgba(46,24,16,.14);font-size:16px}\n\n/* ---------- header ---------- */\nheader{position:sticky;top:0;z-index:30;padding-top:env(safe-area-inset-top);\n  background:linear-gradient(180deg,rgba(251,238,222,.99),rgba(251,238,222,.9));backdrop-filter:blur(14px);\n  border-bottom:1px solid var(--line)}\n.hd{display:flex;align-items:center;gap:12px;padding:15px 0 12px}\n.mark{width:44px;height:44px;border-radius:14px;display:grid;place-items:center;font-size:22px;\n  background:linear-gradient(145deg,#C2410C,#9A3007);box-shadow:0 10px 22px -16px rgba(182,58,10,.9)}\n.hd h1{font-size:18px;margin:0;letter-spacing:-.2px}\n.hd .sub{font-size:12.5px;color:var(--dim);display:flex;align-items:center;gap:6px;margin-top:2px}\n.live{width:7px;height:7px;border-radius:50%;background:var(--green);box-shadow:0 0 0 3px rgba(31,107,71,.16)}\n.stat{display:flex;gap:10px;padding:0 0 14px}\n.stat .cell{flex:1;background:var(--surface);border:1px solid var(--line);border-radius:16px;padding:12px 14px;\n  box-shadow:0 8px 18px -18px rgba(70,35,15,.5)}\n.stat .k{font-size:12.5px;color:var(--dim);font-weight:600}\n.stat .v{font-size:22px;font-weight:900;letter-spacing:-.6px;margin-top:2px;line-height:1.15;white-space:nowrap}\n.stat .v small{font-size:12px;font-weight:700;color:var(--dim);margin-inline-start:3px;white-space:nowrap}\n\n/* ---------- views ---------- */\nmain{padding:20px 0 0}\n.view{animation:viewIn .34s var(--spring) both}\n@keyframes viewIn{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}\n@keyframes rise{from{opacity:0;transform:translateY(18px) scale(.98)}to{opacity:1;transform:none}}\n.sect-title{display:flex;align-items:center;gap:10px;margin:6px 0 14px}\n.sect-title h2{font-size:17px;margin:0;font-weight:800;letter-spacing:-.2px}\n.sect-title .line{flex:1;height:1px;background:var(--line)}\n\n/* ---------- segmented ---------- */\n.seg{display:flex;gap:6px;overflow:auto;padding:5px;background:var(--surface2);border:1px solid rgba(46,24,16,.1);\n  border-radius:18px;scrollbar-width:none;margin-bottom:16px}\n.seg::-webkit-scrollbar{display:none}\n.seg button{white-space:nowrap;padding:9px 12px;min-height:42px;border-radius:13px;font-size:14.5px;font-weight:600;color:var(--dim);\n  transition:background .2s,color .2s,transform .14s var(--out);display:flex;align-items:center;gap:7px}\n.seg button:active{transform:scale(.96)}\n.seg button.on{background:var(--surface);color:var(--text);box-shadow:0 6px 14px -12px rgba(70,35,15,.9);font-weight:800}\n.seg button b{font-size:13px;background:rgba(46,24,16,.08);border-radius:999px;padding:2px 8px;color:var(--dim);font-weight:800}\n.seg button.on b{background:rgba(182,58,10,.14);color:var(--accent2)}\n\n/* ---------- order cards ---------- */\n.ocard{position:relative;background:var(--surface);\n  border:1px solid var(--line);border-radius:var(--r);padding:16px 16px 14px;margin-bottom:14px;\n  box-shadow:var(--shadow);animation:rise .4s var(--spring) both;animation-delay:calc(var(--i,0) * 45ms)}\n.ocard::before{content:\"\";position:absolute;inset-inline-start:0;top:16px;bottom:16px;width:4px;border-radius:4px;background:var(--edge,var(--line))}\n.ocard.new{--edge:#C98A00}\n.ocard.preparing{--edge:var(--blue)}\n.ocard.onway{--edge:var(--violet)}\n.ocard.done{--edge:var(--green)}\n.ocard.cancelled{--edge:#8B7A69;opacity:.75}\n.ocard .top{display:flex;align-items:center;gap:9px;margin-bottom:12px}\n.ocard .id{font-weight:900;font-size:18px;letter-spacing:-.4px}\n.ocard .ago{font-size:13px;color:var(--dim)}\n.editflag{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin:0 0 10px;padding:10px 12px;\n  border-radius:12px;background:#FBEBC8;border:1px solid rgba(138,90,0,.35);color:#6B4500;\n  font-size:13.5px;font-weight:800;line-height:1.6}\n.editflag span{flex:1;min-width:0}\n.editflag .btn{flex:none}\n.ocode{font-size:12.5px;font-weight:800;letter-spacing:.12em;background:rgba(46,24,16,.07);\n  border-radius:7px;padding:2px 8px;color:var(--dim)}\n.pill{font-size:12.5px;font-weight:800;padding:5px 11px;border-radius:999px}\n.pill.new{background:#F8E4BE;color:#7A4F00}\n.pill.preparing{background:#DFEAF7;color:#234D7C}\n.pill.onway{background:#EBDFF7;color:#5C3480}\n.pill.done{background:#DBEFE2;color:#1A5C3C}\n.pill.cancelled{background:#EDE5DA;color:#5F5B57}\n.ocard .who{display:flex;align-items:baseline;gap:8px;flex-wrap:wrap}\n.ocard .who b{font-size:16.5px}\n.ocard .who span{font-size:14.5px;color:var(--dim)}\n.ocard .meta{font-size:14.5px;color:var(--dim);margin-top:4px}\n.ocard .lines{margin:13px 0 10px;border-top:1px solid var(--line);padding-top:11px}\n.ocard .line{display:flex;justify-content:space-between;gap:10px;font-size:15px;padding:4px 0}\n.ocard .line .n{color:var(--text)}\n.addhead{font-size:12px;font-weight:800;color:var(--accent2);margin:8px 0 2px;letter-spacing:.02em}\n.ocard .line .n em{font-style:normal;color:var(--dim);font-size:13.5px}\n.ocard .foot{display:flex;align-items:center;gap:9px;border-top:1px solid var(--line);padding-top:12px}\n.ocard .total{font-weight:900;font-size:17px}\n.ocard .total small{font-weight:700;font-size:12.5px;color:var(--dim);margin-inline-start:4px}\n.ocard .sum{display:flex;align-items:baseline;justify-content:space-between;gap:10px;\n  border-top:1px solid var(--line);padding-top:12px;margin-top:2px}\n.ocard .sum .lbl2{font-size:14px;color:var(--dim);font-weight:700}\n.ocard .sum .total{font-size:24px;letter-spacing:-.6px}\n.ocard .sum .total small{font-size:13px}\n.ocard .contacts{display:flex;gap:9px;margin-top:12px;opacity:.92}\n.ocard .acts{display:flex;gap:8px;margin-top:12px}\n.ocard .acts .btn{flex:1}\n.tag{font-size:12px;font-weight:700;background:#F8E4BE;color:#7A4F00;border-radius:7px;padding:2px 8px;margin-inline-start:6px}\n.note{background:#FBF1DC;border:1px solid rgba(138,90,0,.22);color:#6B4500;\n  border-radius:12px;padding:10px 12px;font-size:14.5px;margin-top:10px}\n\n/* ---------- list rows (menu / offers / areas) ---------- */\n.row{display:flex;align-items:center;gap:13px;background:var(--surface);border:1px solid var(--line);\n  border-radius:18px;padding:13px 14px;margin-bottom:10px;animation:rise .38s var(--spring) both;\n  animation-delay:calc(var(--i,0) * 35ms);transition:transform .16s var(--out),border-color .2s}\n.row:active{transform:scale(.985)}\n.row .thumb{width:56px;height:56px;border-radius:15px;object-fit:cover;background:var(--surface2);flex:none}\n.row .ph{width:56px;height:56px;border-radius:15px;background:var(--surface2);display:grid;place-items:center;\n  color:var(--accent2);font-weight:800;flex:none;font-size:18px}\n.row .m{flex:1;min-width:0}\n.row .m b{display:block;font-size:16px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.row .m span{font-size:13px;color:var(--dim);display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.row .price{font-weight:900;font-size:16px;white-space:nowrap}\n.row.off{opacity:.55}\n.chev{width:20px;height:20px;color:var(--dim);flex:none}\n\n/* switch */\n.sw{width:50px;height:30px;border-radius:999px;background:#E3D2B8;position:relative;flex:none;transition:background .22s}\n.sw::after{content:\"\";position:absolute;top:3px;inset-inline-start:3px;width:24px;height:24px;border-radius:50%;\n  background:#FFFDF8;box-shadow:0 2px 5px rgba(70,35,15,.28);transition:transform .24s var(--spring),background .22s}\n.sw.on{background:rgba(31,107,71,.85)}\n.sw.on::after{transform:translateX(-20px);background:#FFFDF8}\nhtml[dir=rtl] .sw.on::after{transform:translateX(-20px)}\n\n/* ---------- sheets ---------- */\n.scrim{position:fixed;inset:0;background:rgba(46,24,16,.45);backdrop-filter:blur(3px);opacity:0;pointer-events:none;\n  transition:opacity .26s;z-index:60}\n.scrim.on{opacity:1;pointer-events:auto}\n.sheet{position:fixed;inset-inline:0;bottom:0;z-index:61;max-height:92vh;display:flex;flex-direction:column;\n  background:var(--surface);border-radius:26px 26px 0 0;border:1px solid var(--line);\n  border-bottom:0;transform:translateY(102%);transition:transform .42s var(--spring);\n  box-shadow:0 -18px 40px -28px rgba(70,35,15,.6);\n  padding-bottom:env(safe-area-inset-bottom)}\n.sheet.on{transform:none}\n.sheet .grab{width:48px;height:5px;border-radius:99px;background:#DCC7A9;margin:10px auto 0;flex:none}\n.sheet .head{display:flex;align-items:center;gap:10px;padding:14px 18px 12px;flex:none}\n.sheet .head h3{font-size:17px;margin:0;flex:1}\n.sheet .body{overflow:auto;padding:4px 18px 22px;-webkit-overflow-scrolling:touch}\n.sheet .foot{padding:13px 18px calc(15px + env(safe-area-inset-bottom));border-top:1px solid var(--line);\n  display:flex;gap:9px;flex:none;background:var(--surface)}\n\n/* ---------- fields ---------- */\n.lbl{display:block;font-size:13.5px;color:var(--dim);margin:16px 0 7px;font-weight:700}\n.lbl:first-child{margin-top:4px}\n.grid2{display:grid;grid-template-columns:1fr 1fr;gap:10px}\n.mini{font-size:13.5px;color:var(--dim);margin:8px 0 0}\n.err-box{background:#FBE0DA;border:1px solid rgba(163,35,24,.28);color:#8C1D13;\n  border-radius:12px;padding:12px 14px;font-size:14.5px;margin-top:12px}\n\n/* ---------- size rows ---------- */\n.sizerow{display:grid;grid-template-columns:1fr 96px 46px;gap:9px;align-items:center;margin-bottom:9px}\n.sizerow input{padding:13px 14px;min-height:50px}\n.xbtn{width:46px;height:46px;border-radius:12px;display:grid;place-items:center;background:#FBE0DA;\n  color:var(--red);border:1px solid rgba(163,35,24,.24);font-size:15px}\n\n/* ---------- photo ---------- */\n.photo-pick{display:flex;gap:13px;align-items:center}\n.photo-pick .prev{width:88px;height:88px;border-radius:18px;object-fit:cover;background:var(--surface2);flex:none;\n  border:1px dashed rgba(46,24,16,.25);display:grid;place-items:center;color:var(--dim);font-size:24px;overflow:hidden}\n.photo-pick .prev img{width:100%;height:100%;object-fit:cover}\n\n/* ---------- nav ---------- */\nnav{position:fixed;inset-inline:0;bottom:0;z-index:50;padding:8px 10px calc(8px + env(safe-area-inset-bottom));\n  background:linear-gradient(180deg,rgba(251,238,222,.9),rgba(251,238,222,.99));backdrop-filter:blur(16px);\n  border-top:1px solid var(--line)}\nnav .in{max-width:720px;margin:0 auto;display:flex;gap:2px}\nnav button{flex:1;display:flex;flex-direction:column;align-items:center;gap:4px;padding:9px 2px;border-radius:15px;\n  color:var(--dim);font-size:11.5px;font-weight:700;transition:color .2s,transform .16s var(--out);position:relative}\nnav button:active{transform:scale(.94)}\nnav button svg{width:23px;height:23px}\nnav button.on{color:var(--accent)}\nnav button.on::before{content:\"\";position:absolute;top:-8px;width:26px;height:4px;border-radius:0 0 4px 4px;background:var(--accent)}\nnav .dot{position:absolute;top:4px;inset-inline-end:20%;min-width:19px;height:19px;border-radius:999px;\n  background:#C0392B;color:#fff;font-size:11.5px;font-weight:800;display:grid;place-items:center;padding:0 4px}\n\n/* ---------- publish bar ---------- */\n.pub{position:fixed;inset-inline:12px;bottom:calc(96px + env(safe-area-inset-bottom));z-index:55;\n  background:#FFF3E1;border:1px solid rgba(182,58,10,.4);border-radius:20px;\n  padding:11px 13px;display:flex;align-items:center;gap:10px;box-shadow:0 18px 36px -24px rgba(70,35,15,.8);\n  opacity:0;pointer-events:none;transform:translateY(16px);\n  transition:opacity .24s,transform .4s var(--spring)}\n.pub.on{opacity:1;pointer-events:auto;transform:none}\n.pub .t{flex:1;font-size:14.5px;color:var(--accent2);font-weight:700}\n\n/* ---------- toast ---------- */\n.toast{position:fixed;inset-inline:0;bottom:calc(184px + env(safe-area-inset-bottom));z-index:70;\n  display:flex;justify-content:center;pointer-events:none;padding:0 16px}\n.toast span{background:#2E1810;border:1px solid rgba(255,247,236,.14);color:#FBEEDE;padding:12px 16px;border-radius:14px;\n  font-size:14px;font-weight:600;opacity:0;transform:translateY(10px) scale(.98);transition:.24s var(--spring);max-width:100%}\n.toast.on span{opacity:1;transform:none}\n\n/* ---------- misc ---------- */\n.empty{text-align:center;color:var(--dim);font-size:15px;padding:38px 16px;border:1px dashed rgba(46,24,16,.2);border-radius:18px}\n.empty b{display:block;color:var(--text);font-size:17px;margin-bottom:4px}\n.skel{height:96px;border-radius:18px;margin-bottom:14px;background:linear-gradient(100deg,#F3E2C9 30%,#FBF2E3 50%,#F3E2C9 70%);\n  background-size:200% 100%;animation:shim 1.3s infinite}\n@keyframes shim{from{background-position:120% 0}to{background-position:-60% 0}}\n@media (prefers-reduced-motion:reduce){*{animation-duration:.001ms!important;transition-duration:.001ms!important}}\n</style>\n</head>\n<body>\n\n<section class=\"gate\" id=\"gate\" hidden>\n  <div class=\"box\">\n    <div class=\"mark\">🍔</div>\n    <h1 id=\"gateTitle\">لوحة سلطع برجر</h1>\n    <p id=\"gateSub\">ادخل كلمة السر عشان تشوف الطلبات وتعدّل المنيو.</p>\n    <div id=\"gateSetup\" hidden>\n      <label class=\"lbl\">كلمة سر جديدة (8 حروف على الأقل)</label>\n      <input id=\"pw1\" type=\"password\" autocomplete=\"new-password\" placeholder=\"••••••••\">\n      <label class=\"lbl\">تأكيد كلمة السر</label>\n      <input id=\"pw2\" type=\"password\" autocomplete=\"new-password\" placeholder=\"••••••••\">\n      <div class=\"err\" id=\"gateErr1\"></div>\n      <button class=\"btn block\" id=\"btnSetup\" style=\"margin-top:14px\">حفظ وابدأ</button>\n    </div>\n    <div id=\"gateLogin\" hidden>\n      <label class=\"lbl\">كلمة السر</label>\n      <input id=\"pw\" type=\"password\" autocomplete=\"current-password\" placeholder=\"••••••••\">\n      <div class=\"err\" id=\"gateErr\"></div>\n      <button class=\"btn block\" id=\"btnLogin\" style=\"margin-top:14px\">دخول</button>\n    </div>\n  </div>\n</section>\n\n<div id=\"app\" hidden>\n  <header>\n    <div class=\"wrap\">\n      <div class=\"hd\">\n        <div class=\"mark\">🍔</div>\n        <div style=\"flex:1\">\n          <h1>سلطع برجر</h1>\n          <div class=\"sub\"><i class=\"live\"></i><span id=\"hdStatus\">متصل · آخر تحديث الآن</span></div>\n        </div>\n        <button class=\"icon-btn\" id=\"btnMore\" aria-label=\"المزيد\">\n          <svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\"><circle cx=\"12\" cy=\"5\" r=\"1.4\"/><circle cx=\"12\" cy=\"12\" r=\"1.4\"/><circle cx=\"12\" cy=\"19\" r=\"1.4\"/></svg>\n        </button>\n      </div>\n      <div class=\"stat\" id=\"stats\"></div>\n    </div>\n  </header>\n\n  <main class=\"wrap\"><div id=\"view\"></div></main>\n\n  <div class=\"pub\" id=\"pubBar\">\n    <span class=\"t\" id=\"pubText\">فيه تغييرات لسه متنشرتش</span>\n    <button class=\"btn sm ghost\" id=\"btnDiscard\">تراجع</button>\n    <button class=\"btn sm green\" id=\"btnPublish\">انشر</button>\n  </div>\n\n  <nav>\n    <div class=\"in\" id=\"nav\"></div>\n  </nav>\n\n  <div class=\"scrim\" id=\"scrim\"></div>\n\n  <!-- ===== item editor ===== -->\n  <section class=\"sheet\" id=\"itemSheet\">\n    <div class=\"grab\"></div>\n    <div class=\"head\"><h3 id=\"isTitle\">صنف</h3><button class=\"icon-btn\" data-close>✕</button></div>\n    <div class=\"body\" id=\"isBody\"></div>\n    <div class=\"foot\"><button class=\"btn block green\" id=\"isSave\">حفظ الصنف</button></div>\n  </section>\n\n  <!-- ===== offer builder ===== -->\n  <section class=\"sheet\" id=\"offerSheet\">\n    <div class=\"grab\"></div>\n    <div class=\"head\"><h3 id=\"ofTitle\">عرض جديد</h3><button class=\"icon-btn\" data-close>✕</button></div>\n    <div class=\"body\" id=\"ofBody\"></div>\n    <div class=\"foot\"><button class=\"btn block green\" id=\"ofSave\">حفظ العرض</button></div>\n  </section>\n\n  <!-- ===== banner offer builder ===== -->\n  <section class=\"sheet\" id=\"bannerSheet\">\n    <div class=\"grab\"></div>\n    <div class=\"head\"><h3 id=\"bnTitle\">عرض بانر جديد</h3><button class=\"icon-btn\" data-close>✕</button></div>\n    <div class=\"body\" id=\"bnBody\"></div>\n    <div class=\"foot\"><button class=\"btn block green\" id=\"bnSave\">حفظ العرض</button></div>\n  </section>\n\n  <!-- ===== area editor ===== -->\n  <section class=\"sheet\" id=\"areaSheet\">\n    <div class=\"grab\"></div>\n    <div class=\"head\"><h3 id=\"arTitle\">منطقة توصيل</h3><button class=\"icon-btn\" data-close>✕</button></div>\n    <div class=\"body\" id=\"arBody\"></div>\n    <div class=\"foot\"><button class=\"btn block green\" id=\"arSave\">حفظ</button></div>\n  </section>\n\n  <div class=\"toast\" id=\"toast\"><span></span></div>\n</div>\n<input type=\"file\" id=\"filePick\" accept=\"image/*\" hidden>\n\n<script>\n'use strict';\nconst $ = (s, r) => (r || document).querySelector(s);\nconst $$ = (s, r) => Array.from((r || document).querySelectorAll(s));\nconst clone = (o) => JSON.parse(JSON.stringify(o));\nconst esc = (s) => String(s == null ? '' : s).replace(/[&<>\"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '\"': '&quot;' }[c]));\nconst nf = (n) => Number(n || 0).toLocaleString('ar-EG');\nconst money = (n) => nf(n) + ' ج.م';\nconst MONTHS = ['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];\n/* تاريخ النهاردة بتوقيت القاهرة — نفس اللي الموقع بيحسب بيه */\nfunction cairoToday() {\n  try {\n    return new Intl.DateTimeFormat('en-CA', { timeZone: 'Africa/Cairo', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());\n  } catch (e) {\n    const d = new Date();\n    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');\n  }\n}\n/* شغال · لسه بدري · خلص · مقفول */\nfunction winState(o) {\n  if (!o) return 'off';\n  if (o.active === false || o.hidden) return 'off';\n  const t = cairoToday();\n  const s = o.start ? String(o.start).slice(0, 10) : '';\n  const e = o.end ? String(o.end).slice(0, 10) : '';\n  if (s && t < s) return 'soon';\n  if (e && t > e) return 'done';\n  return 'live';\n}\nconst WSTATE = { live: ['شغال', 'done'], soon: ['لسه بدري', 'preparing'], done: ['خلص', 'cancelled'], off: ['مقفول', 'cancelled'] };\nfunction dayText(v) {\n  const p = String(v || '').slice(0, 10).split('-');\n  if (p.length !== 3) return String(v || '');\n  return (+p[2]) + ' ' + (MONTHS[+p[1] - 1] || '');\n}\n/* أرقام عربية من غير فاصل آلاف — السنة متتقراش ٢٬٠٢٦ */\nconst nd = (n) => Number(n).toLocaleString('ar-EG', { useGrouping: false });\nfunction dayWords(v) {\n  const p = String(v || '').slice(0, 10).split('-');\n  if (p.length !== 3) return '';\n  return nd(+p[2]) + ' ' + (MONTHS[+p[1] - 1] || '') + ' ' + nd(+p[0]);\n}\nfunction winText(o) {\n  const s = o && o.start ? dayText(o.start) : '';\n  const e = o && o.end ? dayText(o.end) : '';\n  if (!s && !e) return 'من غير تاريخ — شغال على طول';\n  if (s && e) return 'من ' + s + ' لحد ' + e;\n  if (s) return 'من ' + s + ' ومالوش نهاية';\n  return 'لحد ' + e;\n}\nconst STATUS = {\n  new: ['جديد', 'new'], preparing: ['بيتحضر', 'preparing'], onway: ['في الطريق', 'onway'],\n  done: ['تم', 'done'], cancelled: ['ملغي', 'cancelled']\n};\nconst NEXT = { new: ['preparing', 'ابدأ التحضير'], preparing: ['onway', 'خرج مع الدليفري'], onway: ['done', 'تم التسليم'] };\n\nconst S = {\n  menu: null, published: null, draft: null, snapshots: [], summary: {}, orders: [],\n  tab: 'orders', filter: 'all', q: '', dirty: false, lastNew: -1, lastEdits: -1, ready: false, ocache: {}\n};\n\n/* ---------- api ---------- */\nasync function api(path, opts) {\n  const o = Object.assign({ headers: {} }, opts || {});\n  if (o.body && typeof o.body !== 'string') { o.body = JSON.stringify(o.body); o.headers['content-type'] = 'application/json'; }\n  o.credentials = 'same-origin';\n  const r = await fetch(path, o);\n  let data = null;\n  try { data = await r.json(); } catch (e) {}\n  if (!r.ok) {\n    const err = new Error((data && (data.message || data.error)) || ('HTTP ' + r.status));\n    err.data = data; err.status = r.status;\n    throw err;\n  }\n  return data;\n}\nfunction toast(msg, ms) {\n  const t = $('#toast'); t.firstElementChild.textContent = msg; t.classList.add('on');\n  clearTimeout(toast._t); toast._t = setTimeout(() => t.classList.remove('on'), ms || 2600);\n}\nfunction beep() {\n  try {\n    const C = window.AudioContext || window.webkitAudioContext; if (!C) return;\n    const ctx = new C();\n    [0, 0.14].forEach((d, i) => {\n      const o = ctx.createOscillator(), g = ctx.createGain();\n      o.type = 'sine'; o.frequency.value = i ? 1180 : 880;\n      g.gain.setValueAtTime(0.0001, ctx.currentTime + d);\n      g.gain.exponentialRampToValueAtTime(0.22, ctx.currentTime + d + 0.02);\n      g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + d + 0.32);\n      o.connect(g); g.connect(ctx.destination); o.start(ctx.currentTime + d); o.stop(ctx.currentTime + d + 0.36);\n    });\n  } catch (e) {}\n}\nfunction ago(iso) {\n  const m = Math.max(0, Math.round((Date.now() - Date.parse(iso)) / 60000));\n  if (m < 1) return 'الآن';\n  if (m < 60) return 'من ' + nf(m) + ' دقيقة';\n  const h = Math.round(m / 60);\n  if (h < 24) return 'من ' + nf(h) + ' ساعة';\n  return new Date(iso).toLocaleDateString('ar-EG', { day: '2-digit', month: '2-digit' });\n}\nfunction timeShort(iso) {\n  return new Date(iso).toLocaleTimeString('ar-EG', { timeZone: 'Africa/Cairo', hour: '2-digit', minute: '2-digit' });\n}\nconst SITE_ORIGIN = 'https://saltaburger.pages.dev/';\nfunction imgUrl(u) {\n  if (!u) return '';\n  if (/^https?:/i.test(u)) return u;\n  return SITE_ORIGIN + String(u).replace(/^\\//, '');\n}\nconst ICON = {\n  orders: '<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\"><path d=\"M6 3h12a1 1 0 0 1 1 1v16l-3-2-3 2-3-2-3 2V4a1 1 0 0 1 1-1z\"/><path d=\"M9 8h6M9 12h6\"/></svg>',\n  menu: '<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\"><path d=\"M4 6h16M4 12h16M4 18h10\"/></svg>',\n  offers: '<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\"><path d=\"M20.6 12.6 12 21l-9-9 8.4-8.4a2 2 0 0 1 1.4-.6H19a2 2 0 0 1 2 2v6.2a2 2 0 0 1-.4 1.4z\"/><circle cx=\"16.5\" cy=\"7.5\" r=\"1.3\"/></svg>',\n  areas: '<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\"><path d=\"M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 1 1 16 0z\"/><circle cx=\"12\" cy=\"10\" r=\"2.6\"/></svg>',\n  more: '<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\"><circle cx=\"12\" cy=\"12\" r=\"3\"/><path d=\"M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-2.9 1.2 2 2 0 1 1-4 0 1.7 1.7 0 0 0-2.9-1.2l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1A1.7 1.7 0 0 0 3 15a2 2 0 1 1 0-4 1.7 1.7 0 0 0 1.2-2.9l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1A1.7 1.7 0 0 0 10 4.6a2 2 0 1 1 4 0 1.7 1.7 0 0 0 2.9 1.2l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1A1.7 1.7 0 0 0 21 11a2 2 0 1 1 0 4z\"/></svg>'\n};\n\n/* ---------- gate ---------- */\nasync function boot() {\n  $('#gate').hidden = false;\n  let me = { authed: false, setup: true };\n  try { me = await api('/api/admin/me'); } catch (e) {}\n  if (me.authed) return start();\n  if (!me.setup) {\n    $('#gateSetup').hidden = false;\n    $('#gateTitle').textContent = 'أول مرة — اعمل كلمة سر';\n    $('#gateSub').textContent = 'كلمة السر بتاعتك انت، هتحتاجها كل مرة تفتح اللوحة.';\n  } else {\n    $('#gateLogin').hidden = false;\n    $('#pw').focus();\n  }\n}\n$('#btnSetup').onclick = async () => {\n  const a = $('#pw1').value, b = $('#pw2').value;\n  $('#gateErr1').textContent = '';\n  if (a.length < 8) return ($('#gateErr1').textContent = 'كلمة السر لازم 8 حروف على الأقل');\n  if (a !== b) return ($('#gateErr1').textContent = 'الكلمتين مش زي بعض');\n  try { await api('/api/admin/setup', { method: 'POST', body: { password: a } }); start(); }\n  catch (e) { $('#gateErr1').textContent = e.message; }\n};\n$('#btnLogin').onclick = async () => {\n  $('#gateErr').textContent = '';\n  try { await api('/api/admin/login', { method: 'POST', body: { password: $('#pw').value } }); start(); }\n  catch (e) { $('#gateErr').textContent = e.message; }\n};\n$('#pw').addEventListener('keydown', e => { if (e.key === 'Enter') $('#btnLogin').click(); });\n$('#btnMore').onclick = () => go('more');\n\n/* ---------- start ---------- */\nconst CACHE_KEY = 'salta_panel_cache';\nfunction readCache() {\n  // المنيو والإحصائيات بس: الطلبات بتتجاب من السيرفر كل مرة، عشان مايتعرضش طلب قديم بحالة قديمة.\n  try {\n    const c = JSON.parse(localStorage.getItem(CACHE_KEY) || 'null');\n    if (c) delete c.orders;\n    return c;\n  } catch (e) { return null; }\n}\nfunction writeCache() {\n  try {\n    localStorage.setItem(CACHE_KEY, JSON.stringify({\n      published: S.published, menu: S.draft || S.published, summary: S.summary,\n      at: Date.now()\n    }));\n  } catch (e) {}\n}\nasync function start() {\n  window.__steps = ['start'];\n  $('#gate').hidden = true;\n  $('#app').hidden = false;\n  $('#view').innerHTML = '<div class=\"skel\"></div><div class=\"skel\"></div><div class=\"skel\"></div>';\n  buildNav();\n  const cached = readCache();\n  if (cached && cached.published && cached.menu) {\n    try {\n      S.published = cached.published; S.draft = cached.menu; S.menu = clone(cached.menu.menu);\n      S.summary = cached.summary || {}; S.orders = cached.orders || [];\n      paintStats(); render();\n    } catch (e) {}\n  }\n  try {\n    await loadState();\n    window.__steps.push('loaded');\n  } catch (e) {\n    console.error(e);\n    toast('مشكلة في تحميل البيانات: ' + (e && e.message), 6000);\n  }\n  S.ready = true;\n  try { render(); window.__steps = (window.__steps || []).concat('rendered'); }\n  catch (e) { window.__err = String(e && e.stack || e); console.error(e); }\n  setTimeout(() => { if (!$('#view .view')) render(); }, 900);\n  setInterval(poll, 15000);\n  document.addEventListener('visibilitychange', () => { if (!document.hidden) poll(); });\n}\nfunction buildNav() {\n  const tabs = [['orders', 'الطلبات'], ['menu', 'المنيو'], ['offers', 'العروض'], ['areas', 'التوصيل'], ['more', 'المزيد']];\n  $('#nav').innerHTML = tabs.map(([k, t]) =>\n    `<button data-tab=\"${k}\" class=\"${S.tab === k ? 'on' : ''}\">${ICON[k]}<span>${t}</span>${k === 'orders' ? '<i class=\"dot\" id=\"navDot\" hidden></i>' : ''}</button>`\n  ).join('');\n  $$('#nav button').forEach(b => b.onclick = () => go(b.getAttribute('data-tab')));\n}\nfunction go(tab) { S.tab = tab; buildNav(); render(); window.scrollTo({ top: 0, behavior: 'smooth' }); }\n\nasync function loadState() {\n  const st = await api('/api/admin/state');\n  S.published = st.published;\n  S.draft = st.draft || st.published;\n  S.menu = clone((S.draft || S.published).menu);\n  S.snapshots = st.snapshots || [];\n  S.summary = st.summary || {};\n  S.dirty = false;\n  S.ocache = {};\n  S.lastNew = (S.summary && S.summary.new) || 0;\n  S.lastEdits = (S.summary && S.summary.edits) || 0;\n  paintStats(); paintBar();\n  await loadOrders();\n  writeCache();\n  prefetchFilters();\n}\nfunction paintStats() {\n  const s = S.summary || {};\n  $('#stats').innerHTML = `\n    <div class=\"cell\"><div class=\"k\">طلبات النهاردة</div><div class=\"v num\">${nf(s.today || 0)}</div></div>\n    <div class=\"cell\"><div class=\"k\">دخل النهاردة</div><div class=\"v num\">${nf(s.revenueToday || 0)}<small>ج.م</small></div></div>\n    <div class=\"cell\"><div class=\"k\">جديد مستني</div><div class=\"v num\" style=\"color:${(s.new || 0) ? 'var(--gold)' : 'inherit'}\">${nf(s.new || 0)}</div></div>`;\n  const dot = $('#navDot');\n  if (dot) { dot.hidden = !(s.new || 0); dot.textContent = s.new || 0; }\n}\nfunction paintBar() {\n  const changed = JSON.stringify(stripMeta(S.menu)) !== JSON.stringify(stripMeta(S.published ? S.published.menu : {}));\n  $('#pubBar').classList.toggle('on', changed);\n  if (changed) $('#pubText').textContent = S.dirty ? 'فيه تغييرات محفوظة — محتاجة تنشر' : 'فيه تعديلات لسه متنشرتش';\n  return changed;\n}\nfunction stripMeta(m) { const c = clone(m || {}); delete c.version; delete c.updated_at; return c; }\n\n/* ---------- router ---------- */\nfunction render() {\n  const v = $('#view');\n  const html = S.tab === 'orders' ? viewOrders()\n    : S.tab === 'menu' ? viewMenu()\n    : S.tab === 'offers' ? viewOffers()\n    : S.tab === 'areas' ? viewAreas()\n    : viewMore();\n  v.innerHTML = `<div class=\"view\">${html}</div>`;\n  paintBar();\n}\n\n/* ---------- orders ---------- */\nasync function loadOrders() {\n  const qs = new URLSearchParams();\n  const key = S.filter + (S.q ? '|' + S.q : '');\n  if (S.filter !== 'all') qs.set('status', S.filter);\n  if (S.q) qs.set('q', S.q);\n  qs.set('limit', '60');\n  const r = await api('/api/admin/orders?' + qs.toString());\n  S.orders = r.orders || [];\n  S.ocache[key] = S.orders;\n  return S.orders;\n}\nfunction prefetchFilters() {\n  ['new', 'preparing', 'onway', 'done'].forEach(function (f) {\n    if (S.ocache[f]) return;\n    const qs = new URLSearchParams();\n    qs.set('status', f); qs.set('limit', '60');\n    api('/api/admin/orders?' + qs.toString())\n      .then(function (r) { S.ocache[f] = r.orders || []; })\n      .catch(function () {});\n  });\n}\nasync function refreshSummary() {\n  const before = (S.summary && S.summary.new) || 0;\n  const r = await api('/api/admin/summary').catch((e) => { console.error('summary', e); return null; });\n  if (!r) return;\n  S.summary = r.summary || S.summary;\n  paintStats();\n  const n = (S.summary && S.summary.new) || 0;\n  if (S.lastNew >= 0 && n > S.lastNew) { beep(); toast('طلب جديد وصل', 3200); }\n  S.lastNew = n;\n  const e = (S.summary && S.summary.edits) || 0;\n  if (S.lastEdits >= 0 && e > S.lastEdits) { beep(); toast('العميل زوّد على طلب', 4000); }\n  S.lastEdits = e;\n}\nasync function poll() {\n  await loadOrders().catch(() => {});\n  await refreshSummary().catch(() => {});\n  if (S.tab === 'orders') render();\n}\n\nfunction viewOrders() {\n  const counts = { all: (S.summary && S.summary.all) || 0 };\n  const chips = [['all', 'الكل'], ['new', 'جديد'], ['preparing', 'بيتحضر'], ['onway', 'في الطريق'], ['done', 'تم']];\n  const seg = chips.map(([k, t]) =>\n    `<button data-filter=\"${k}\" class=\"${S.filter === k ? 'on' : ''}\">${t}${k === 'new' && (S.summary.new || 0) ? `<b>${nf(S.summary.new)}</b>` : ''}</button>`\n  ).join('');\n  if (!S.orders.length) {\n    return `<div class=\"seg\">${seg}</div>\n      <div class=\"empty\"><b>مفيش طلبات هنا</b>أول ما ييجي طلب من الموقع هيظهر هنا على طول.</div>`;\n  }\n  const cards = S.orders.map((o, i) => orderCard(o, i)).join('');\n  return `<div class=\"seg\">${seg}</div>${cards}`;\n}\n\nfunction orderCard(o, i) {\n  const st = STATUS[o.status] || STATUS.new;\n  const next = NEXT[o.status];\n  const lineOf = it =>\n    `<div class=\"line\"><span class=\"n\">${nf(it.qty)} × ${esc(it.name)}${it.size ? ` <em>${esc(it.size)}</em>` : ''}${it.unverified ? '<span class=\"tag\">سعر غير متحقق</span>' : ''}</span>\n     <span class=\"num\">${nf(it.price * it.qty)}</span></div>`;\n  const allItems = o.items || [];\n  const baseItems = allItems.filter(it => !it.add);\n  const addBatches = {};\n  allItems.filter(it => it.add).forEach(it => { (addBatches[it.add] = addBatches[it.add] || []).push(it); });\n  let lines = baseItems.map(lineOf).join('');\n  Object.keys(addBatches).sort().forEach(k => {\n    lines += `<div class=\"addhead\">+ إضافة</div>` + addBatches[k].map(lineOf).join('');\n  });\n  const wa = `https://wa.me/2${o.phone}?text=${encodeURIComponent('أهلاً ' + o.name + '، بخصوص طلبك #' + o.id.replace('SLT-', '') + ' من سلطع برجر')}`;\n  const others = Object.keys(STATUS).filter(k => k !== o.status && (!next || k !== next[0]));\n  return `<article class=\"ocard ${st[1]}\" style=\"--i:${i}\">\n    <div class=\"top\">\n      <span class=\"id num\">#${o.id.replace('SLT-', '')}</span>\n      ${o.code ? `<span class=\"ocode num\">${esc(o.code)}</span>` : ''}\n      <span class=\"pill ${st[1]}\">${st[0]}</span>\n      <span style=\"flex:1\"></span>\n      <span class=\"ago\">${ago(o.created_at)} · ${timeShort(o.created_at)}</span>\n    </div>\n    ${o.edited_at && !o.edited_seen ? `<div class=\"editflag\">\n      <span>🔔 العميل زوّد على الطلب — شوف الإضافة تحت قبل ما تحرّكه.</span>\n      <button class=\"btn sm ghost\" data-seen=\"${esc(o.id)}\">شفت التعديل</button>\n    </div>` : ''}\n    <div class=\"who\"><b>${esc(o.name)}</b><span class=\"num\">${esc(o.phone)}</span></div>\n    <div class=\"meta\">${o.kind === 'استلام' ? 'استلام من الفرع' : 'توصيل' + (o.area ? ' — ' + esc(o.area) : '')}${o.address ? ' · ' + esc(o.address) : ''}</div>\n    ${o.notes ? `<div class=\"note\">📝 ${esc(o.notes)}</div>` : ''}\n    <div class=\"lines\">${lines}</div>\n    <div class=\"sum\">\n      <span class=\"lbl2\">الإجمالي</span>\n      <span class=\"total num\">${nf(o.total)}<small>ج.م</small></span>\n    </div>\n    ${o.status === 'done' || o.status === 'cancelled' ? '' : `\n      ${next ? `<button class=\"btn block green\" data-status=\"${o.id}\" data-to=\"${next[0]}\" style=\"margin-top:12px\">${next[1]}</button>` : ''}\n      <div class=\"acts\" style=\"margin-top:8px\">\n        <button class=\"btn sm ghost\" style=\"flex:1\" data-status=\"${o.id}\" data-to=\"cancelled\">إلغاء الطلب</button>\n      </div>`}\n    <div class=\"acts\" style=\"flex-wrap:wrap\">\n      ${others.map(k => `<button class=\"btn sm ghost\" style=\"flex:0 0 auto;opacity:.7\" data-status=\"${o.id}\" data-to=\"${k}\">${STATUS[k][0]}</button>`).join('')}\n    </div>\n    <div class=\"contacts\">\n      <a class=\"btn sm ghost\" style=\"flex:1\" href=\"tel:${esc(o.phone)}\">اتصال</a>\n      <a class=\"btn sm ghost\" style=\"flex:1\" href=\"${wa}\" target=\"_blank\" rel=\"noopener\">واتساب</a>\n    </div>\n  </article>`;\n}\n\n/* ---------- menu ---------- */\nlet MENU_Q = '';\nfunction viewMenu() {\n  const m = S.menu;\n  const q = MENU_Q.trim();\n  const items = m.items.map((it, i) => ({ it, i })).filter(({ it }) => !q || it.name.includes(q) || (it.desc || '').includes(q));\n  const rows = items.map(({ it, i }) => `\n    <div class=\"row ${it.hidden ? 'off' : ''}\" data-item=\"${i}\" style=\"--i:${i}\">\n      ${it.img ? `<img class=\"thumb\" src=\"${esc(imgUrl(it.img))}\" alt=\"\">` : `<div class=\"ph\">${esc((it.name || '?').charAt(0))}</div>`}\n      <div class=\"m\"><b>${esc(it.name)}</b><span>من ${nf(Math.min(...it.sizes.map(s => s.p)))} ج.م</span></div>\n      <button class=\"sw ${it.hidden ? '' : 'on'}\" data-toggle=\"${i}\" aria-label=\"ظاهر\"></button>\n      <svg class=\"chev\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\"><path d=\"M15 6l-6 6 6 6\"/></svg>\n    </div>`).join('');\n\n  return `\n  <div class=\"sect-title\"><h2>المنيو</h2><span class=\"line\"></span><span class=\"mini\">${nf(m.items.length)} صنف</span></div>\n  <input id=\"menuQ\" placeholder=\"دوّر على صنف…\" value=\"${esc(MENU_Q)}\" style=\"margin-bottom:12px\">\n  <button class=\"btn block\" id=\"addItem\" style=\"margin-bottom:14px\">+ صنف جديد</button>\n  ${rows || '<div class=\"empty\"><b>مفيش نتايج</b>جرّب كلمة تانية.</div>'}\n\n  <div class=\"sect-title\" style=\"margin-top:22px\"><h2>أطباق البطاطس</h2><span class=\"line\"></span>\n    <button class=\"btn sm ghost\" data-add=\"fries\">+</button></div>\n  ${m.fries.map((f, i) => `\n    <div class=\"row ${f.hidden ? 'off' : ''}\" data-fry=\"${i}\" style=\"--i:${i}\">\n      <div class=\"ph\">🍟</div>\n      <div class=\"m\"><b>${esc(f.name)}</b><span>${esc(f.desc || '')}</span></div>\n      <span class=\"price num\">${nf(f.price)}</span>\n      <svg class=\"chev\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\"><path d=\"M15 6l-6 6 6 6\"/></svg>\n    </div>`).join('')}\n\n  <div class=\"sect-title\" style=\"margin-top:22px\"><h2>الإضافات</h2><span class=\"line\"></span>\n    <button class=\"btn sm ghost\" data-add=\"extras\">+</button></div>\n  <div class=\"row\" style=\"display:block\">\n    ${m.extras.map((x, i) => `<div class=\"line\" style=\"display:flex;justify-content:space-between;align-items:center;gap:10px;padding:7px 0;border-bottom:1px solid var(--line)\">\n      <span>${esc(x.name)}</span>\n      <span style=\"display:flex;align-items:center;gap:8px\">\n        <span class=\"num\" style=\"color:var(--dim)\">${nf(x.price)}</span>\n        <button class=\"xbtn\" data-delex=\"${i}\" style=\"width:30px;height:30px\">✕</button>\n      </span></div>`).join('')}\n    <button class=\"btn sm ghost\" data-add=\"extras\" style=\"margin-top:12px\">+ إضافة</button>\n  </div>`;\n}\n\n/* ---------- item editor ---------- */\nlet EDIT = null;\nfunction openItem(i) {\n  const isNew = i == null;\n  EDIT = isNew\n    ? { idx: null, item: { id: 'item-' + Date.now().toString(36), name: '', desc: '', img: '', lg: '', tag: null, sizes: [{ n: 'سنجل', p: 0 }], hidden: false } }\n    : { idx: i, item: clone(S.menu.items[i]) };\n  $('#isTitle').textContent = isNew ? 'صنف جديد' : 'تعديل الصنف';\n  paintItemSheet();\n  openSheet('#itemSheet');\n}\nfunction paintItemSheet() {\n  const it = EDIT.item;\n  const tagVal = it.tag ? it.tag.k : '';\n  $('#isBody').innerHTML = `\n    <div class=\"photo-pick\">\n      <div class=\"prev\" id=\"photoPrev\">${it.img ? `<img src=\"${esc(imgUrl(it.img))}\" alt=\"\">` : '📷'}</div>\n      <div style=\"flex:1\">\n        <button class=\"btn sm ghost block\" id=\"pickPhoto\">${it.img ? 'غيّر الصورة' : 'زوّد صورة'}</button>\n        <p class=\"mini\">صورة مربعة أحسن حاجة. بتتصغّر لوحدها قبل الرفع.</p>\n      </div>\n    </div>\n    <label class=\"lbl\">اسم الصنف</label>\n    <input id=\"itName\" value=\"${esc(it.name)}\" placeholder=\"مثال: مستر سلطع\">\n    <label class=\"lbl\">الوصف (يظهر تحت الاسم)</label>\n    <input id=\"itDesc\" value=\"${esc(it.desc)}\" placeholder=\"بيج تيستي + خس + صوص شيدر\">\n    <label class=\"lbl\">المقاسات والأسعار</label>\n    <div id=\"itSizes\">\n      ${it.sizes.map((s, j) => `<div class=\"sizerow\">\n        <input data-sz=\"${j}\" data-k=\"n\" value=\"${esc(s.n)}\" placeholder=\"دبل\">\n        <input data-sz=\"${j}\" data-k=\"p\" type=\"number\" inputmode=\"numeric\" min=\"0\" value=\"${s.p}\">\n        <button class=\"xbtn\" data-delsize=\"${j}\">✕</button>\n      </div>`).join('')}\n    </div>\n    <button class=\"btn sm ghost block\" id=\"addSize\" style=\"margin-top:4px\">+ مقاس</button>\n    <label class=\"lbl\">علامة على الصنف</label>\n    <div class=\"grid2\">\n      <select id=\"itTag\">\n        <option value=\"\">بدون</option>\n        <option value=\"best\" ${tagVal === 'best' ? 'selected' : ''}>الأكثر طلباً</option>\n        <option value=\"hot\" ${tagVal === 'hot' ? 'selected' : ''}>حار</option>\n      </select>\n      <button class=\"btn sm ghost\" id=\"itVisible\">${it.hidden ? 'مخفي — اضغط للظهور' : 'ظاهر في الموقع ✓'}</button>\n    </div>\n    ${EDIT.idx != null ? `<button class=\"btn red block\" id=\"delItem\" style=\"margin-top:20px\">شيل الصنف من المنيو</button>` : ''}\n  `;\n  $('#itName').oninput = e => { EDIT.item.name = e.target.value; };\n  $('#itDesc').oninput = e => { EDIT.item.desc = e.target.value; };\n  $('#itTag').onchange = e => { EDIT.item.tag = e.target.value ? { t: e.target.value === 'best' ? 'الأكثر طلباً' : 'حار', k: e.target.value } : null; };\n  $('#itVisible').onclick = () => { EDIT.item.hidden = !EDIT.item.hidden; paintItemSheet(); };\n  $('#addSize').onclick = () => { EDIT.item.sizes.push({ n: 'دبل', p: 0 }); paintItemSheet(); };\n  $('#pickPhoto').onclick = () => pickPhoto();\n  $$('#itSizes input').forEach(inp => inp.oninput = e => {\n    const j = +e.target.getAttribute('data-sz'), k = e.target.getAttribute('data-k');\n    EDIT.item.sizes[j][k] = k === 'p' ? Math.max(0, parseInt(e.target.value, 10) || 0) : e.target.value;\n  });\n  $$('#itSizes [data-delsize]').forEach(b => b.onclick = () => {\n    if (EDIT.item.sizes.length === 1) return toast('لازم مقاس واحد على الأقل');\n    EDIT.item.sizes.splice(+b.getAttribute('data-delsize'), 1); paintItemSheet();\n  });\n  const del = $('#delItem');\n  if (del) del.onclick = () => {\n    if (!confirm('تشيل «' + EDIT.item.name + '» من المنيو؟')) return;\n    S.menu.items.splice(EDIT.idx, 1);\n    closeSheets(); S.dirty = true; render(); toast('الصنف اتشال — انشر عشان يتمسح من الموقع');\n  };\n}\n$('#isSave').onclick = () => {\n  const it = EDIT.item;\n  if (!it.name.trim()) return toast('اكتب اسم الصنف');\n  if (!it.sizes.length || it.sizes.some(s => !s.n.trim())) return toast('كل مقاس محتاج اسم');\n  it.sizes = it.sizes.map(s => ({ n: s.n.trim(), p: Math.max(0, parseInt(s.p, 10) || 0) }));\n  if (EDIT.idx == null) S.menu.items.push(it);\n  else S.menu.items[EDIT.idx] = it;\n  S.dirty = true;\n  closeSheets(); render();\n  toast(EDIT.idx == null ? 'الصنف اتضاف — انشر عشان يظهر' : 'التعديل اتسجل — انشر عشان يظهر');\n};\n\n/* ---------- photo ---------- */\nfunction pickPhoto() {\n  const inp = $('#filePick');\n  inp.value = '';\n  inp.onchange = async () => {\n    const f = inp.files && inp.files[0];\n    if (!f) return;\n    toast('بنرفع الصورة…', 8000);\n    try {\n      const dataUrl = await shrink(f, 900, 0.82);\n      const r = await api('/api/admin/photo', { method: 'POST', body: { data: dataUrl.split(',')[1], mime: 'image/jpeg' } });\n      EDIT.item.img = r.url; EDIT.item.lg = r.url;\n      paintItemSheet();\n      toast('الصورة اتظبطت');\n    } catch (e) { toast('الصورة مش راضية ترفع: ' + e.message); }\n  };\n  inp.click();\n}\nfunction shrink(file, max, q) {\n  return new Promise((resolve, reject) => {\n    const img = new Image();\n    const url = URL.createObjectURL(file);\n    img.onload = () => {\n      const scale = Math.min(1, max / Math.max(img.width, img.height));\n      const c = document.createElement('canvas');\n      c.width = Math.round(img.width * scale); c.height = Math.round(img.height * scale);\n      const ctx = c.getContext('2d');\n      ctx.drawImage(img, 0, 0, c.width, c.height);\n      URL.revokeObjectURL(url);\n      resolve(c.toDataURL('image/jpeg', q));\n    };\n    img.onerror = () => { URL.revokeObjectURL(url); reject(new Error('ملف مش صورة')); };\n    img.src = url;\n  });\n}\n\n/* ---------- offers ---------- */\nfunction offerContents(o) {\n  const ids = (o.items || []).map(i => i.id);\n  if (!ids.length) return '';\n  return ids.map(id => {\n    const it = S.menu.items.find(x => x.id === id);\n    const qty = (o.items.find(i => i.id === id) || {}).qty || 1;\n    return `${nf(qty)}× ${it ? it.name : id}`;\n  }).join(' + ');\n}\nfunction viewOffers() {\n  const m = S.menu;\n  const cards = (m.offers || []).map((o, i) => `\n    <article class=\"ocard\" style=\"--edge:var(--accent);--i:${i}\">\n      <div class=\"top\"><span class=\"id\">${esc(o.name)}</span>\n        <span class=\"pill ${WSTATE[winState(o)][1]}\">${WSTATE[winState(o)][0]}</span>\n        <span style=\"flex:1\"></span>\n        <span class=\"total num\">${nf(o.price)}<small>ج.م</small></span></div>\n      <div class=\"meta\">${winText(o)}</div>\n      ${o.desc ? `<div class=\"meta\">${esc(o.desc)}</div>` : ''}\n      ${offerContents(o) ? `<div class=\"note\">🧾 ${esc(offerContents(o))}</div>` : ''}\n      <div class=\"acts\"><button class=\"btn sm ghost\" data-offer=\"${i}\">تعديل</button>\n        <button class=\"btn sm red\" data-deloffer=\"${i}\">شيل</button></div>\n    </article>`).join('');\n  const banners = (m.banners || []).map((b, i) => `\n    <div class=\"row\" style=\"--i:${i}\" data-editbanner=\"${i}\">\n      <div class=\"ph\">🎯</div>\n      <div class=\"m\"><b>${esc(b.name)}</b><span>${esc(b.sub || '')}</span>\n        <span class=\"mini\">${WSTATE[winState(b)][0]} · ${winText(b)}</span></div>\n      <span class=\"price num\">${nf(b.base)}</span>\n      <button class=\"sw ${b.active === false ? '' : 'on'}\" data-banner=\"${i}\"></button>\n    </div>`).join('');\n  return `\n    <div class=\"sect-title\"><h2>العروض</h2><span class=\"line\"></span><span class=\"mini\">${nf((m.offers || []).length)} عرض</span></div>\n    <button class=\"btn block\" id=\"addOffer\" style=\"margin-bottom:14px\">+ اعمل عرض جديد</button>\n    ${cards || '<div class=\"empty\"><b>مفيش عروض</b>اعمل أول عرض من أصناف المنيو.</div>'}\n    <div class=\"sect-title\" style=\"margin-top:24px\"><h2>عروض البنر (الموسمية)</h2><span class=\"line\"></span><span class=\"mini\">${nf((m.banners || []).length)} عرض</span></div>\n    <p class=\"mini\" style=\"margin:0 0 10px\">اللي بتظهر فوق في الموقع. السعر الأساسي هنا هو اللي السيرفر بيحسب بيه الأوردر. دوس على أي عرض تعدّله.</p>\n    <button class=\"btn block\" id=\"addBanner\" style=\"margin-bottom:14px\">+ عرض بانر جديد</button>\n    ${banners || '<div class=\"empty\"><b>مفيش عروض بانر</b>اعمل أول عرض من الزر اللي فوق.</div>'}`;\n}\n\n/* ---------- offer builder ---------- */\nlet OF = null;\nfunction openOffer(i) {\n  const isNew = i == null;\n  OF = isNew\n    ? { idx: null, offer: { id: 'offer-' + Date.now().toString(36), name: '', price: 0, desc: '', items: [], hidden: false } }\n    : { idx: i, offer: clone(S.menu.offers[i]) };\n  if (!Array.isArray(OF.offer.items)) OF.offer.items = [];\n  $('#ofTitle').textContent = isNew ? 'عرض جديد' : 'تعديل العرض';\n  paintOfferSheet();\n  openSheet('#offerSheet');\n}\nfunction ofSum() {\n  return OF.offer.items.reduce((a, line) => {\n    const it = S.menu.items.find(x => x.id === line.id);\n    if (!it) return a;\n    const dbl = it.sizes.find(s => s.n === 'دبل') || it.sizes[it.sizes.length - 1] || { p: 0 };\n    return a + dbl.p * line.qty;\n  }, 0);\n}\nfunction paintOfferSheet() {\n  const o = OF.offer;\n  const sum = ofSum();\n  const picked = o.items.map(l => {\n    const it = S.menu.items.find(x => x.id === l.id);\n    return it ? `${nf(l.qty)}× ${it.name}` : '';\n  }).filter(Boolean).join(' + ');\n  $('#ofBody').innerHTML = `\n    <label class=\"lbl\">اختار الأصناف اللي في العرض</label>\n    <div id=\"ofItems\">\n      ${S.menu.items.map((it, j) => {\n        const line = o.items.find(l => l.id === it.id);\n        const qty = line ? line.qty : 0;\n        const dbl = it.sizes.find(s => s.n === 'دبل') || it.sizes[it.sizes.length - 1] || { p: 0 };\n        return `<div class=\"row\" style=\"margin-bottom:7px;--i:${j}\">\n          ${it.img ? `<img class=\"thumb\" src=\"${esc(imgUrl(it.img))}\" alt=\"\">` : `<div class=\"ph\">${esc(it.name.charAt(0))}</div>`}\n          <div class=\"m\"><b>${esc(it.name)}</b><span>دبل ${nf(dbl.p)} ج.م</span></div>\n          <div style=\"display:flex;align-items:center;gap:6px\">\n            <button class=\"icon-btn\" data-ofq=\"${it.id}\" data-d=\"1\" style=\"width:32px;height:32px\">+</button>\n            <b class=\"num\" style=\"min-width:18px;text-align:center\">${nf(qty)}</b>\n            <button class=\"icon-btn\" data-ofq=\"${it.id}\" data-d=\"-1\" style=\"width:32px;height:32px\">−</button>\n          </div>\n        </div>`;\n      }).join('')}\n    </div>\n    <div class=\"note\" id=\"ofSum\" style=\"margin-top:12px\">${picked ? '🧾 ' + esc(picked) : 'لسه مختارتش حاجة'}<br>\n      <span class=\"mini\">مجموع أسعار الأصناف لوحدها: ${nf(sum)} ج.م</span></div>\n    <label class=\"lbl\">اسم العرض</label>\n    <input id=\"ofName\" value=\"${esc(o.name)}\" placeholder=\"مثال: عرض السلطعاوية\">\n    <label class=\"lbl\">سعر العرض</label>\n    <input id=\"ofPrice\" type=\"number\" inputmode=\"numeric\" min=\"0\" value=\"${o.price || ''}\" placeholder=\"${sum || 0}\">\n    <p class=\"mini\" id=\"ofSaveHint\">${sum ? 'لو خليته فاضي بيتحسب ' + nf(sum) + ' ج.م' : ''}</p>\n    <label class=\"lbl\">الوصف اللي يظهر تحت العرض</label>\n    <input id=\"ofDesc\" value=\"${esc(o.desc)}\" placeholder=\"مثال: 2 مستر سلطع دبل + لتر كولا\">\n    <label class=\"lbl\">يبدأ من (اختياري)</label>\n    <input id=\"ofStart\" type=\"date\" value=\"${esc(o.start || '')}\">\n    <p class=\"mini\" id=\"ofStartHint\">${o.start ? 'من ' + esc(dayWords(o.start)) : 'سيبها فاضية لو العرض شغال على طول. لو حطيت تاريخ، العرض مش هيظهر قبل اليوم ده.'}</p>\n    <label class=\"lbl\">لحد (اختياري)</label>\n    <input id=\"ofEnd\" type=\"date\" value=\"${esc(o.end || '')}\">\n    <p class=\"mini\" id=\"ofEndHint\">${o.end ? 'لحد ' + esc(dayWords(o.end)) : 'سيبها فاضية لو مش عايزه يقف خالص. آخر يوم في التاريخ ده العرض لسه شغال فيه، وبعديه بيختفي لوحده.'}</p>\n  `;\n  $('#ofName').oninput = e => { o.name = e.target.value; };\n  $('#ofPrice').oninput = e => { o.price = Math.max(0, parseInt(e.target.value, 10) || 0); };\n  $('#ofDesc').oninput = e => { o.desc = e.target.value; };\n  const START_EMPTY = 'سيبها فاضية لو العرض شغال على طول. لو حطيت تاريخ، العرض مش هيظهر قبل اليوم ده.';\n  const END_EMPTY = 'سيبها فاضية لو مش عايزه يقف خالص. آخر يوم في التاريخ ده العرض لسه شغال فيه، وبعديه بيختفي لوحده.';\n  $('#ofStart').oninput = e => {\n    o.start = e.target.value;\n    $('#ofStartHint').textContent = o.start ? 'من ' + dayWords(o.start) : START_EMPTY;\n  };\n  $('#ofEnd').oninput = e => {\n    o.end = e.target.value;\n    $('#ofEndHint').textContent = o.end ? 'لحد ' + dayWords(o.end) : END_EMPTY;\n  };\n  $$('#ofBody [data-ofq]').forEach(b => b.onclick = () => {\n    const id = b.getAttribute('data-ofq'), d = +b.getAttribute('data-d');\n    const line = o.items.find(l => l.id === id);\n    if (line) { line.qty += d; if (line.qty <= 0) o.items = o.items.filter(l => l.id !== id); }\n    else if (d > 0) o.items.push({ id, qty: 1 });\n    if (!o.name && o.items.length) o.name = 'عرض ' + (S.menu.items.find(x => x.id === o.items[0].id) || {}).name;\n    if (!o.desc) {\n      o.desc = o.items.map(l => {\n        const it = S.menu.items.find(x => x.id === l.id);\n        return it ? (l.qty > 1 ? l.qty + ' ' : '') + it.name : '';\n      }).filter(Boolean).join(' + ');\n    }\n    paintOfferSheet();\n  });\n}\n$('#ofSave').onclick = () => {\n  const o = OF.offer;\n  if (!o.name.trim()) return toast('اكتب اسم العرض');\n  if (!o.items.length) return toast('اختار صنف واحد على الأقل');\n  o.price = o.price || ofSum();\n  if (!o.price) return toast('حدد سعر العرض');\n  if (!o.desc) o.desc = o.items.map(l => {\n    const it = S.menu.items.find(x => x.id === l.id);\n    return it ? (l.qty > 1 ? l.qty + ' ' : '') + it.name : '';\n  }).filter(Boolean).join(' + ');\n  if (OF.idx == null) S.menu.offers.push(o); else S.menu.offers[OF.idx] = o;\n  S.dirty = true;\n  closeSheets(); render();\n  toast('العرض اتحفظ — انشر عشان يظهر في الموقع');\n};\n\n/* ---------- banner offers ---------- */\nlet BN = null;\nfunction openBanner(i) {\n  const isNew = i == null;\n  BN = isNew\n    ? { idx: null, b: { id: 'banner-' + Date.now().toString(36), name: '', sub: '', note: '', base: 0, prices: {}, picks: 1, exclude: [], active: true, start: '', end: '', img: '' } }\n    : { idx: i, b: clone(S.menu.banners[i]) };\n  if (!Array.isArray(BN.b.exclude)) BN.b.exclude = [];\n  if (!BN.b.prices || typeof BN.b.prices !== 'object') BN.b.prices = {};\n  $('#bnTitle').textContent = isNew ? 'عرض بانر جديد' : 'تعديل عرض البانر';\n  paintBannerSheet();\n  openSheet('#bannerSheet');\n}\nfunction paintBannerSheet() {\n  const b = BN.b;\n  $('#bnBody').innerHTML = `\n    <div class=\"photo-pick\">\n      <div class=\"prev\" id=\"bnPrev\">${b.img ? `<img src=\"${esc(imgUrl(b.img))}\" alt=\"\">` : '📷'}</div>\n      <div style=\"flex:1\">\n        <button class=\"btn sm ghost block\" id=\"bnPhoto\">${b.img ? 'غيّر الصورة' : 'زوّد صورة'}</button>\n        <p class=\"mini\">صورة عريضة للبانر. بتتصغّر لوحدها قبل الرفع.</p>\n      </div>\n    </div>\n    <label class=\"lbl\">اسم العرض</label>\n    <input id=\"bnName\" value=\"${esc(b.name)}\" placeholder=\"مثال: عرض أعالي البحار\">\n    <label class=\"lbl\">السطر اللي تحت الاسم</label>\n    <input id=\"bnSub\" value=\"${esc(b.sub || '')}\" placeholder=\"اختار ٣ سندوتشات دبل من المنيو\">\n    <div class=\"grid2\">\n      <div><label class=\"lbl\">السعر الأساسي</label>\n        <input id=\"bnBase\" type=\"number\" inputmode=\"numeric\" min=\"0\" value=\"${b.base || ''}\" placeholder=\"400\"></div>\n      <div><label class=\"lbl\">العميل يختار كام صنف</label>\n        <input id=\"bnPicks\" type=\"number\" inputmode=\"numeric\" min=\"1\" max=\"6\" value=\"${b.picks || 1}\"></div>\n    </div>\n    <p class=\"mini\">السعر الأساسي هو اللي السيرفر بيحسب بيه الطلب، و«يختار كام صنف» هو عدد السندوتشات في العرض.</p>\n    <label class=\"lbl\">ملاحظة تظهر في البانر (اختياري)</label>\n    <input id=\"bnNote\" value=\"${esc(b.note || '')}\" placeholder=\"مدام نفيخة غير متاحة في العرض\">\n    <label class=\"lbl\">أصناف مش داخلة في العرض</label>\n    <div class=\"grid2\" id=\"bnEx\">\n      ${S.menu.items.map(it => `<button class=\"btn sm ${b.exclude.indexOf(it.id) >= 0 ? 'red' : 'ghost'}\" data-bnex=\"${esc(it.id)}\">${esc(it.name)}</button>`).join('')}\n    </div>\n    <p class=\"mini\">اللي بتبقى أحمر معناها مش متاحة جوه العرض.</p>\n    <label class=\"lbl\">يبدأ من (اختياري)</label>\n    <input id=\"bnStart\" type=\"date\" value=\"${esc(b.start || '')}\">\n    <p class=\"mini\" id=\"bnStartHint\">${b.start ? 'من ' + esc(dayWords(b.start)) : 'سيبها فاضية لو العرض شغال على طول.'}</p>\n    <label class=\"lbl\">لحد (اختياري)</label>\n    <input id=\"bnEnd\" type=\"date\" value=\"${esc(b.end || '')}\">\n    <p class=\"mini\" id=\"bnEndHint\">${b.end ? 'لحد ' + esc(dayWords(b.end)) : 'سيبها فاضية لو مش عايزه يقف خالص.'}</p>\n    <label class=\"lbl\">ظهور العرض</label>\n    <button class=\"btn sm ${b.active === false ? 'ghost' : 'green'} block\" id=\"bnActive\">${b.active === false ? 'مقفول — اضغط للتشغيل' : 'شغّال في الموقع ✓'}</button>\n    ${BN.idx != null ? `<button class=\"btn red block\" id=\"bnDel\" style=\"margin-top:18px\">شيل عرض البانر</button>` : ''}\n  `;\n  $('#bnName').oninput = e => { b.name = e.target.value; };\n  $('#bnSub').oninput = e => { b.sub = e.target.value; };\n  $('#bnBase').oninput = e => { b.base = Math.max(0, parseInt(e.target.value, 10) || 0); };\n  $('#bnPicks').oninput = e => { b.picks = Math.min(6, Math.max(1, parseInt(e.target.value, 10) || 1)); };\n  $('#bnNote').oninput = e => { b.note = e.target.value; };\n  $('#bnStart').oninput = e => {\n    b.start = e.target.value;\n    $('#bnStartHint').textContent = b.start ? 'من ' + dayWords(b.start) : 'سيبها فاضية لو العرض شغال على طول.';\n  };\n  $('#bnEnd').oninput = e => {\n    b.end = e.target.value;\n    $('#bnEndHint').textContent = b.end ? 'لحد ' + dayWords(b.end) : 'سيبها فاضية لو مش عايزه يقف خالص.';\n  };\n  $('#bnActive').onclick = () => { b.active = b.active === false; paintBannerSheet(); };\n  $('#bnPhoto').onclick = () => pickBannerPhoto();\n  $$('#bnEx [data-bnex]').forEach(btn => btn.onclick = () => {\n    const id = btn.getAttribute('data-bnex');\n    const at = b.exclude.indexOf(id);\n    if (at >= 0) b.exclude.splice(at, 1); else b.exclude.push(id);\n    paintBannerSheet();\n  });\n  const del = $('#bnDel');\n  if (del) del.onclick = () => {\n    if (!confirm('تشيل عرض البانر «' + b.name + '»؟')) return;\n    S.menu.banners.splice(BN.idx, 1);\n    closeSheets(); S.dirty = true; render(); toast('عرض البانر اتشال — انشر عشان يتمسح من الموقع');\n  };\n}\nfunction pickBannerPhoto() {\n  const inp = $('#filePick');\n  inp.value = '';\n  inp.onchange = async () => {\n    const f = inp.files && inp.files[0];\n    if (!f) return;\n    toast('بنرفع الصورة…', 8000);\n    try {\n      const dataUrl = await shrink(f, 1200, 0.82);\n      const r = await api('/api/admin/photo', { method: 'POST', body: { data: dataUrl.split(',')[1], mime: 'image/jpeg' } });\n      BN.b.img = r.url;\n      paintBannerSheet();\n      toast('الصورة اتظبطت');\n    } catch (e) { toast('الصورة مش راضية ترفع: ' + e.message); }\n  };\n  inp.click();\n}\n$('#bnSave').onclick = () => {\n  const b = BN.b;\n  if (!b.name.trim()) return toast('اكتب اسم العرض');\n  if (!b.base) return toast('حدد السعر الأساسي');\n  b.name = b.name.trim();\n  b.sub = String(b.sub || '').trim();\n  b.note = String(b.note || '').trim();\n  b.picks = Math.min(6, Math.max(1, parseInt(b.picks, 10) || 1));\n  if (!Array.isArray(S.menu.banners)) S.menu.banners = [];\n  if (BN.idx == null) S.menu.banners.push(b); else S.menu.banners[BN.idx] = b;\n  S.dirty = true;\n  closeSheets(); render();\n  toast(BN.idx == null ? 'عرض البانر اتضاف — انشر عشان يظهر' : 'التعديل اتسجل — انشر عشان يظهر');\n};\n\n/* ---------- generic small form sheet ---------- */\nlet FORM = null;\nfunction openForm(title, fields, onSubmit) {\n  FORM = { fields, onSubmit };\n  $('#arTitle').textContent = title;\n  $('#arBody').innerHTML = fields.map(f => `\n    <label class=\"lbl\">${esc(f.label)}</label>\n    ${f.type === 'textarea'\n      ? `<textarea data-f=\"${f.key}\" placeholder=\"${esc(f.placeholder || '')}\">${esc(f.value || '')}</textarea>`\n      : `<input data-f=\"${f.key}\" type=\"${f.type || 'text'}\" ${f.type === 'number' ? 'inputmode=\"numeric\" min=\"0\"' : ''} value=\"${esc(f.value == null ? '' : f.value)}\" placeholder=\"${esc(f.placeholder || '')}\">`}\n  `).join('');\n  $$('#arBody [data-f]').forEach(el => el.oninput = () => {\n    const f = fields.find(x => x.key === el.getAttribute('data-f'));\n    f.value = f.type === 'number' ? Math.max(0, parseInt(el.value, 10) || 0) : el.value;\n  });\n  openSheet('#areaSheet');\n}\n$('#arSave').onclick = () => {\n  if (!FORM) return;\n  const missing = FORM.fields.find(f => f.required && !String(f.value || '').trim());\n  if (missing) return toast('اكتب ' + missing.label);\n  FORM.onSubmit(FORM.fields);\n};\n\n/* ---------- areas ---------- */\nfunction viewAreas() {\n  const m = S.menu;\n  return `\n    <div class=\"sect-title\"><h2>مناطق التوصيل</h2><span class=\"line\"></span>\n      <button class=\"btn sm ghost\" id=\"addArea\">+ منطقة</button></div>\n    <p class=\"mini\" style=\"margin:-4px 0 14px\">كل صف = رسوم واحدة لكل المناطق اللي فيه.</p>\n    ${m.areas.map((a, i) => `\n      <div class=\"row\" data-area=\"${i}\" style=\"--i:${i};align-items:flex-start\">\n        <div class=\"ph\" style=\"font-size:13px;font-weight:800\">${nf(a.fee)}</div>\n        <div class=\"m\"><b>${nf(a.fee)} ج.م</b><span style=\"white-space:normal\">${esc(a.names.join(' · '))}</span></div>\n        <svg class=\"chev\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\"><path d=\"M15 6l-6 6 6 6\"/></svg>\n      </div>`).join('')}\n    <div class=\"row\" style=\"display:block;margin-top:6px\">\n      <p class=\"mini\" style=\"margin:0\">التوصيل بيتحسب على السيرفر من هنا، فلو غيّرت الرسوم الأوردر الجديد بياخد الجديد على طول بعد النشر.</p>\n    </div>`;\n}\n\n/* ---------- more ---------- */\nfunction viewMore() {\n  const m = S.menu;\n  return `\n    <div class=\"sect-title\"><h2>بيانات المطعم</h2><span class=\"line\"></span></div>\n    <div class=\"row\" style=\"display:block\">\n      <label class=\"lbl\">رقم واتساب المطعم (20…)</label>\n      <input data-rest=\"wa\" value=\"${esc(m.restaurant.wa)}\" inputmode=\"tel\">\n      <label class=\"lbl\">ساعات العمل (بتظهر في الموقع)</label>\n      <input data-rest=\"hours\" value=\"${esc(m.restaurant.hours)}\">\n    </div>\n\n    <div class=\"sect-title\" style=\"margin-top:24px\"><h2>النسخ والنشر</h2><span class=\"line\"></span></div>\n    <div class=\"row\" style=\"display:block\">\n      <p class=\"mini\" style=\"margin:0 0 10px\">الموقع شغال على نسخة ${nf(S.published ? S.published.version : 0)}.</p>\n      <a class=\"btn sm ghost block\" href=\"/api/admin/backup\">تنزيل نسخة احتياطية (JSON)</a>\n      <a class=\"btn sm ghost block\" href=\"/api/admin/orders.csv\" style=\"margin-top:8px\">تنزيل الطلبات (CSV)</a>\n      ${S.snapshots.length ? `<label class=\"lbl\">آخر النسخ</label>\n        ${S.snapshots.slice(0, 5).map(s => `<div class=\"line\" style=\"display:flex;justify-content:space-between;align-items:center;gap:10px;padding:6px 0\">\n          <span class=\"mini\">نسخة ${nf(s.version)} · ${timeShort(s.created_at)}</span>\n          <button class=\"btn sm ghost\" data-revert=\"${s.id}\">رجوع</button></div>`).join('')}` : ''}\n    </div>\n\n    <div class=\"sect-title\" style=\"margin-top:24px\"><h2>كلمة السر</h2><span class=\"line\"></span></div>\n    <div class=\"row\" style=\"display:block\">\n      <label class=\"lbl\">الحالية</label><input id=\"curPw\" type=\"password\" autocomplete=\"current-password\">\n      <label class=\"lbl\">الجديدة</label><input id=\"newPw\" type=\"password\" autocomplete=\"new-password\">\n      <button class=\"btn sm ghost block\" id=\"chpw\" style=\"margin-top:12px\">حفظ كلمة السر</button>\n      <button class=\"btn sm red block\" id=\"logout\" style=\"margin-top:10px\">خروج</button>\n    </div>`;\n}\n\n/* ---------- sheets ---------- */\nconst scrim = $('#scrim');\nfunction openSheet(sel) {\n  scrim.classList.add('on');\n  $$('.sheet').forEach(s => s.classList.remove('on'));\n  const el = $(sel); el.classList.add('on'); el.setAttribute('aria-hidden', 'false');\n  document.body.style.overflow = 'hidden';\n}\nfunction closeSheets() {\n  scrim.classList.remove('on');\n  $$('.sheet').forEach(s => { s.classList.remove('on'); s.setAttribute('aria-hidden', 'true'); });\n  document.body.style.overflow = '';\n}\nscrim.onclick = closeSheets;\ndocument.addEventListener('keydown', e => { if (e.key === 'Escape') closeSheets(); });\ndocument.addEventListener('click', e => { if (e.target.closest('[data-close]')) closeSheets(); });\n\n/* ---------- events ---------- */\ndocument.addEventListener('click', async (e) => {\n  const t = e.target;\n  const q = (sel) => t.closest(sel);\n\n  if (q('[data-filter]')) {\n    S.filter = q('[data-filter]').getAttribute('data-filter');\n    const key = S.filter + (S.q ? '|' + S.q : '');\n    if (S.ocache[key]) { S.orders = S.ocache[key]; render(); }\n    await loadOrders().catch(() => {});\n    if (S.tab === 'orders') render();\n    return;\n  }\n  if (q('#addItem')) { openItem(null); return; }\n  if (q('#addOffer')) { openOffer(null); return; }\n  if (q('#addArea')) {\n    openForm('منطقة جديدة', [\n      { key: 'fee', label: 'رسوم التوصيل', type: 'number', value: 20, required: true },\n      { key: 'names', label: 'أسماء المناطق (بينهم فاصلة)', type: 'textarea', value: '', placeholder: 'مثال: الجمالية، المصرب', required: true }\n    ], f => {\n      S.menu.areas.push({ fee: f[0].value || 0, names: f[1].value.split(/[,،\\n]/).map(s => s.trim()).filter(Boolean) });\n      S.dirty = true; closeSheets(); render(); toast('المنطقة اتضافت — انشر');\n    });\n    return;\n  }\n  if (q('[data-add]')) {\n    const kind = q('[data-add]').getAttribute('data-add');\n    if (kind === 'fries') {\n      openForm('طبق بطاطس جديد', [\n        { key: 'name', label: 'الاسم', value: '', required: true },\n        { key: 'price', label: 'السعر', type: 'number', value: 90, required: true },\n        { key: 'desc', label: 'الوصف', type: 'textarea', value: '' }\n      ], f => {\n        S.menu.fries.push({ name: f[0].value.trim(), price: f[1].value || 0, desc: f[2].value, hidden: false });\n        S.dirty = true; closeSheets(); render(); toast('الطبق اتضاف — انشر');\n      });\n    } else {\n      openForm('إضافة جديدة', [\n        { key: 'name', label: 'الاسم', value: '', required: true },\n        { key: 'price', label: 'السعر', type: 'number', value: 10, required: true }\n      ], f => {\n        S.menu.extras.push({ name: f[0].value.trim(), price: f[1].value || 0, hidden: false });\n        S.dirty = true; closeSheets(); render(); toast('الإضافة اتضافت — انشر');\n      });\n    }\n    return;\n  }\n  if (q('[data-item]')) { openItem(+q('[data-item]').getAttribute('data-item')); return; }\n  if (q('[data-toggle]')) {\n    const i = +q('[data-toggle]').getAttribute('data-toggle');\n    S.menu.items[i].hidden = !S.menu.items[i].hidden;\n    S.dirty = true; render(); return;\n  }\n  if (q('[data-fry]')) {\n    const i = +q('[data-fry]').getAttribute('data-fry');\n    const f0 = S.menu.fries[i];\n    openForm('تعديل الطبق', [\n      { key: 'name', label: 'الاسم', value: f0.name, required: true },\n      { key: 'price', label: 'السعر', type: 'number', value: f0.price, required: true },\n      { key: 'desc', label: 'الوصف', type: 'textarea', value: f0.desc || '' }\n    ], f => {\n      S.menu.fries[i] = { ...f0, name: f[0].value.trim(), price: f[1].value || 0, desc: f[2].value };\n      S.dirty = true; closeSheets(); render(); toast('اتعدّل — انشر');\n    });\n    return;\n  }\n  if (q('[data-delex]')) { S.menu.extras.splice(+q('[data-delex]').getAttribute('data-delex'), 1); S.dirty = true; render(); return; }\n  if (q('[data-area]')) {\n    const i = +q('[data-area]').getAttribute('data-area');\n    const a = S.menu.areas[i];\n    openForm('تعديل منطقة', [\n      { key: 'fee', label: 'رسوم التوصيل', type: 'number', value: a.fee, required: true },\n      { key: 'names', label: 'أسماء المناطق (بينهم فاصلة)', type: 'textarea', value: a.names.join('، '), required: true }\n    ], f => {\n      S.menu.areas[i] = { fee: f[0].value || 0, names: f[1].value.split(/[,،\\n]/).map(s => s.trim()).filter(Boolean) };\n      S.dirty = true; closeSheets(); render(); toast('اتعدّلت — انشر');\n    });\n    return;\n  }\n  if (q('[data-offer]')) { openOffer(+q('[data-offer]').getAttribute('data-offer')); return; }\n  if (q('[data-deloffer]')) {\n    const i = +q('[data-deloffer]').getAttribute('data-deloffer');\n    if (!confirm('تشيل العرض «' + S.menu.offers[i].name + '»؟')) return;\n    S.menu.offers.splice(i, 1); S.dirty = true; render(); toast('العرض اتشال — انشر'); return;\n  }\n  if (q('#addBanner')) { openBanner(null); return; }\n  if (q('[data-banner]')) {\n    const i = +q('[data-banner]').getAttribute('data-banner');\n    S.menu.banners[i].active = S.menu.banners[i].active === false;\n    S.dirty = true; render(); return;\n  }\n  if (q('[data-editbanner]')) { openBanner(+q('[data-editbanner]').getAttribute('data-editbanner')); return; }\n  if (q('[data-seen]')) {\n    const id = q('[data-seen]').getAttribute('data-seen');\n    try {\n      await api('/api/admin/seen', { method: 'POST', body: { id } });\n      const ord = (S.orders || []).find(o => o.id === id);\n      if (ord) ord.edited_seen = 1;\n      render(); await refreshSummary();\n    } catch (err) { toast(err.message); }\n    return;\n  }\n  if (q('[data-status]')) {\n    const btn = q('[data-status]');\n    btn.disabled = true;\n    try {\n      const to = btn.getAttribute('data-to');\n      const oid = btn.getAttribute('data-status');\n      const ord = (S.orders || []).find(o => o.id === oid);\n      if (to !== 'cancelled' && ord && ord.edited_at && !ord.edited_seen) {\n        if (!confirm('العميل زوّد على الطلب ده\\n\\n' + (ord.items || []).filter(i => i.add).map(i => nf(i.qty) + ' × ' + i.name + (i.size ? ' (' + i.size + ')' : '')).join('\\n') + '\\n\\nالإجمالي بقى ' + nf(ord.total) + ' ج.م.\\n\\nتحرّكه لـ ' + (STATUS[to] || ['تم'])[0] + '؟')) return;\n      }\n      await api('/api/admin/order', { method: 'POST', body: { id: oid, status: to } });\n      await loadOrders(); render();\n      toast('اتنقل لـ ' + ((STATUS[to] || ['تم'])[0]));\n    } catch (err) { toast(err.message); btn.disabled = false; }\n    return;\n  }\n  if (q('[data-revert]')) {\n    if (!confirm('نرجّع الموقع للنسخة دي؟')) return;\n    try { await api('/api/admin/revert', { method: 'POST', body: { snapshotId: +q('[data-revert]').getAttribute('data-revert') } }); await loadState(); render(); toast('رجعت النسخة'); }\n    catch (err) { toast(err.message); }\n    return;\n  }\n  if (q('#chpw')) {\n    try {\n      await api('/api/admin/password', { method: 'POST', body: { current: $('#curPw').value, next: $('#newPw').value } });\n      toast('كلمة السر اتغيرت'); $('#curPw').value = ''; $('#newPw').value = '';\n    } catch (err) { toast(err.message); }\n    return;\n  }\n  if (q('#logout')) { await api('/api/admin/logout', { method: 'POST' }); location.reload(); return; }\n});\n\ndocument.addEventListener('input', (e) => {\n  const t = e.target;\n  if (t.id === 'menuQ') { MENU_Q = t.value; const v = t.value; render(); const el = $('#menuQ'); el.focus(); el.setSelectionRange(v.length, v.length); return; }\n  const r = t.getAttribute && t.getAttribute('data-rest');\n  if (r) { S.menu.restaurant[r] = t.value; S.dirty = true; paintBar(); }\n});\n\n/* ---------- publish ---------- */\nasync function saveDraft(silent) {\n  try {\n    const r = await api('/api/admin/menu', { method: 'POST', body: { menu: S.menu } });\n    S.menu = r.menu; S.dirty = false; paintBar();\n    if (!silent) toast('اتحفظ — انشر عشان يظهر على الموقع');\n    return true;\n  } catch (e) {\n    const msg = (e.data && e.data.errors && e.data.errors.length) ? e.data.errors.slice(0, 2).join(' · ') : e.message;\n    toast('مش هينفع يتحفظ: ' + msg, 4000);\n    return false;\n  }\n}\nasync function publish() {\n  if (!(await saveDraft(true))) return;\n  const b = $('#btnPublish'); b.disabled = true;\n  try {\n    await api('/api/admin/publish', { method: 'POST' });\n    await loadState(); render(); toast('تم النشر على الموقع ✓', 3200);\n  } catch (e) {\n    const msg = (e.data && e.data.errors && e.data.errors.length) ? e.data.errors.slice(0, 2).join(' · ') : e.message;\n    toast('مش هينفع ينشر: ' + msg, 4000);\n  } finally { b.disabled = false; }\n}\n$('#btnPublish').onclick = publish;\n$('#btnDiscard').onclick = async () => {\n  if (!confirm('نرجّع كل التعديلات اللي معملتهاش؟')) return;\n  await loadState(); render(); toast('رجعت لآخر نسخة منشورة');\n};\n\nwindow.addEventListener('beforeunload', (e) => {\n  if (JSON.stringify(stripMeta(S.menu)) !== JSON.stringify(stripMeta((S.draft || S.published || {}).menu || {}))) {\n    e.preventDefault(); e.returnValue = '';\n  }\n});\n\nboot().catch(() => {\n  $('#gate').hidden = false; $('#gateLogin').hidden = false;\n  $('#gateErr').textContent = 'مشكلة في الاتصال، حدّث الصفحة.';\n});\n</script>\n</body>\n</html>\n";
// Salta Burger — orders API + owner panel (Cloudflare Worker + D1, free plan)
// الأوردر بيتسجل هنا على السيرفر، والمنيو والأسعار بتتعدل من اللوحة من غير deploy.

/* ============================ helpers ============================ */
const BUILD = '2026-12-25a';
const JSONH = { 'content-type': 'application/json; charset=utf-8' };
const BASE = {
  'x-content-type-options': 'nosniff',
  'referrer-policy': 'no-referrer',
  'strict-transport-security': 'max-age=15552000',
  'x-frame-options': 'DENY',
  'content-security-policy': "frame-ancestors 'none'",
  'permissions-policy': 'camera=(), microphone=(), geolocation=()'
};
const PANEL_CSP = "default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src 'self' data: https://saltaburger.pages.dev https://preview.saltaburger.pages.dev; connect-src 'self'; font-src 'self'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'";

function json(body, status = 200, extra = {}) {
  return new Response(JSON.stringify(body), { status, headers: { ...JSONH, ...BASE, ...extra } });
}
function cors(extra = {}) {
  return {
    ...BASE,
    'access-control-allow-origin': '*',
    'access-control-allow-methods': 'GET,POST,OPTIONS',
    'access-control-allow-headers': 'content-type',
    'access-control-max-age': '86400',
    ...extra
  };
}
function nowISO() { return new Date().toISOString(); }
function int(v, min, max, dflt) {
  if (v == null || v === '') return dflt;
  const n = Math.round(Number(v));
  if (!Number.isFinite(n)) return dflt;
  return Math.min(max, Math.max(min, n));
}
/* تاريخ بصيغة YYYY-MM-DD أو فاضي. الفاضي معناه مفيش حد للتاريخ. */
function dateStr(v) {
  const t = String(v == null ? '' : v).trim().slice(0, 10);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(t)) return '';
  const [y, m, d] = t.split('-').map(Number);
  const probe = new Date(Date.UTC(y, m - 1, d));
  if (probe.getUTCFullYear() !== y || probe.getUTCMonth() !== m - 1 || probe.getUTCDate() !== d) return '';
  return t;
}
function parseJSON(s, dflt) { try { return JSON.parse(s); } catch (e) { return dflt; } }
function str(v, max) {
  return String(v == null ? '' : v).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, '').trim().slice(0, max);
}
function uid(bytes = 16) {
  const b = new Uint8Array(bytes); crypto.getRandomValues(b);
  return [...b].map(x => x.toString(16).padStart(2, '0')).join('');
}
async function sha256(text) {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return [...new Uint8Array(buf)].map(x => x.toString(16).padStart(2, '0')).join('');
}
async function pbkdf2(password, saltHex, iterations) {
  const salt = new Uint8Array(saltHex.match(/.{2}/g).map(h => parseInt(h, 16)));
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(password), 'PBKDF2', false, ['deriveBits']);
  const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', salt, iterations, hash: 'SHA-256' }, key, 256);
  return [...new Uint8Array(bits)].map(x => x.toString(16).padStart(2, '0')).join('');
}
async function hashPassword(password) {
  const salt = uid(16), it = 100000;
  return `pbkdf2$${it}$${salt}$${await pbkdf2(password, salt, it)}`;
}
async function verifyPassword(password, stored) {
  const parts = String(stored || '').split('$');
  if (parts.length !== 4 || parts[0] !== 'pbkdf2') return false;
  const got = await pbkdf2(password, parts[2], parseInt(parts[1], 10));
  if (got.length !== parts[3].length) return false;
  let diff = 0;
  for (let i = 0; i < got.length; i++) diff |= got.charCodeAt(i) ^ parts[3].charCodeAt(i);
  return diff === 0;
}
function cookie(req, name) {
  const raw = req.headers.get('cookie') || '';
  for (const part of raw.split(';')) {
    const [k, ...v] = part.trim().split('=');
    if (k === name) return v.join('=');
  }
  return '';
}
function getSetting(env, k) {
  return env.DB.prepare('SELECT v FROM settings WHERE k = ?').bind(k).first().then(r => (r ? r.v : null));
}
function setSetting(env, k, v) {
  return env.DB.prepare('INSERT INTO settings (k, v) VALUES (?, ?) ON CONFLICT(k) DO UPDATE SET v = excluded.v').bind(k, String(v)).run();
}
async function audit(env, action, detail) {
  await env.DB.prepare('INSERT INTO audit (ts, action, detail) VALUES (?, ?, ?)')
    .bind(nowISO(), str(action, 40), str(detail, 400)).run();
}

/* ============================ menu validation ============================ */
// كل حاجة جاية من اللوحة بتعدي من هنا. لو فيها غلط، مفيش حفظ ومفيش نشر.
const MAX_ITEMS = 40, MAX_AREAS = 80, MAX_PRICE = 2000, MAX_FEE = 250;

function bad(errors, path, msg) { errors.push(path + ': ' + msg); }

function validateMenu(m) {
  const errors = [];
  if (!m || typeof m !== 'object') return { ok: false, errors: ['المنيو مش موجود'] };
  const out = {};

  const r = m.restaurant && typeof m.restaurant === 'object' ? m.restaurant : {};
  const wa = str(r.wa, 20).replace(/[^\d]/g, '');
  if (!/^20\d{10}$/.test(wa)) bad(errors, 'رقم واتساب المطعم', 'لازم يبقى 20 + 10 أرقام (زي 201145841110)');
  out.restaurant = {
    name: str(r.name, 40) || 'سلطع برجر',
    wa,
    hours: str(r.hours, 80) || 'من 2 العصر إلى 2 بعد منتصف الليل',
  };

  const arr = (v) => (Array.isArray(v) ? v : []);
  const items = arr(m.items);
  if (!items.length) bad(errors, 'المنيو', 'لازم يبقى فيه صنف واحد على الأقل');
  if (items.length > MAX_ITEMS) bad(errors, 'المنيو', 'أقصى عدد أصناف ' + MAX_ITEMS);
  out.items = items.map((it, i) => {
    const tag = it && it.tag && typeof it.tag === 'object' && str(it.tag.t, 20)
      ? { t: str(it.tag.t, 20), k: ['best', 'hot'].includes(it.tag.k) ? it.tag.k : 'best' } : null;
    const sizes = arr(it && it.sizes).map((s, j) => {
      const n = str(s && s.n, 20);
      const p = int(s && s.p, 0, MAX_PRICE, NaN);
      if (!n) bad(errors, `صنف ${i + 1} حجم ${j + 1}`, 'الاسم فاضي');
      if (!Number.isFinite(p)) bad(errors, `صنف ${i + 1} حجم ${j + 1}`, 'السعر مش رقم');
      return { n, p: Number.isFinite(p) ? p : 0 };
    });
    if (!sizes.length) bad(errors, `صنف ${i + 1}`, 'لازم حجم واحد على الأقل');
    const id = str(it && it.id, 40).replace(/[^a-z0-9-]/gi, '') || 'item-' + (i + 1);
    if (!str(it && it.name, 60)) bad(errors, `صنف ${i + 1}`, 'الاسم فاضي');
    return {
      id,
      name: str(it && it.name, 60),
      desc: str(it && it.desc, 200),
      img: str(it && it.img, 120),
      lg: str(it && it.lg, 120),
      tag,
      sizes,
      hidden: !!(it && it.hidden)
    };
  });
  const ids = out.items.map(i => i.id);
  if (new Set(ids).size !== ids.length) bad(errors, 'المنيو', 'فيه صنفين بنفس المعرّف');

  const listOf = (v, label, key, extra) => arr(v).map((x, i) => {
    const price = int(x && x.price, 0, MAX_PRICE, NaN);
    if (!Number.isFinite(price)) bad(errors, `${label} ${i + 1}`, 'السعر مش رقم');
    if (!str(x && x.name, 60)) bad(errors, `${label} ${i + 1}`, 'الاسم فاضي');
    return { name: str(x && x.name, 60), price: Number.isFinite(price) ? price : 0, desc: str(x && x.desc, 200), hidden: !!(x && x.hidden), ...(extra ? extra(x) : {}) };
  });
  out.offers = listOf(m.offers, 'عرض', 'offers', x => ({
    id: str(x && x.id, 40) || 'offer',
    items: arr(x && x.items).map(i => ({ id: str(i && i.id, 40), qty: int(i && i.qty, 1, 20, 1) })).filter(i => i.id),
    start: dateStr(x && x.start),
    end: dateStr(x && x.end)
  }));
  out.fries = listOf(m.fries, 'بطاطس', 'fries');
  out.extras = listOf(m.extras, 'إضافة', 'extras');

  const areas = arr(m.areas);
  if (!areas.length) bad(errors, 'مناطق التوصيل', 'لازم منطقة واحدة على الأقل');
  if (areas.length > MAX_AREAS) bad(errors, 'مناطق التوصيل', 'أقصى عدد ' + MAX_AREAS);
  out.areas = areas.map((a, i) => {
    const fee = int(a && a.fee, 0, MAX_FEE, NaN);
    if (!Number.isFinite(fee)) bad(errors, `منطقة ${i + 1}`, 'الرسوم مش رقم');
    const names = arr(a && a.names).map(n => str(n, 40)).filter(Boolean);
    if (!names.length) bad(errors, `منطقة ${i + 1}`, 'مفيش اسم');
    return { fee: Number.isFinite(fee) ? fee : 0, names };
  });

  out.banners = arr(m.banners).map((b, i) => {
    const base = int(b && b.base, 0, MAX_PRICE, NaN);
    if (!Number.isFinite(base)) bad(errors, `عرض البانر ${i + 1}`, 'السعر مش رقم');
    if (!str(b && b.name, 60)) bad(errors, `عرض البانر ${i + 1}`, 'الاسم فاضي');
    const prices = {};
    if (b && b.prices && typeof b.prices === 'object') {
      for (const k of Object.keys(b.prices)) {
        const v = int(b.prices[k], 0, MAX_PRICE, NaN);
        if (Number.isFinite(v)) prices[str(k, 40)] = v;
      }
    }
    return {
      id: str(b && b.id, 40) || 'banner-' + (i + 1),
      name: str(b && b.name, 60),
      base: Number.isFinite(base) ? base : 0,
      prices,
      picks: int(b && b.picks, 1, 6, 1),
      exclude: arr(b && b.exclude).map(x => str(x, 40)).filter(Boolean),
      active: !(b && b.active === false),
      start: dateStr(b && b.start),
      end: dateStr(b && b.end),
      sub: str(b && b.sub, 160),
      note: str(b && b.note, 160),
      img: str(b && b.img, 120)
    };
  });

  return { ok: errors.length === 0, errors, menu: out };
}

/* ============================ orders ============================ */
function findPrice(menu, line) {
  const name = str(line.name, 80);
  const size = str(line.size, 120);
  // سطر من غير مقاس = إضافة أو بطاطس أو عرض، مش سندوتش. لازم يتسعّر من قايمته الصح
  // قبل الأصناف، وإلا «مستر سلطع» الصوص يتسعّر سندوتش.
  if (!size) {
    for (const e of menu.extras) if (e.name === name) return { price: e.price, matched: true };
    for (const f of menu.fries) if (f.name === name) return { price: f.price, matched: true };
    for (const o of menu.offers) if (o.name === name) return { price: o.price, matched: true };
    for (const b of (menu.banners || [])) if (b.name === name) return { price: b.base, matched: true };
  }
  for (const it of menu.items) {
    if (it.name === name) {
      const s = it.sizes.find(x => x.n === size) || it.sizes[0];
      if (s) return { price: s.p, matched: true };
    }
  }
  for (const o of menu.offers) if (o.name === name) return { price: o.price, matched: true };
  for (const f of menu.fries) if (f.name === name) return { price: f.price, matched: true };
  for (const e of menu.extras) if (e.name === name) return { price: e.price, matched: true };
  // عروض البانر (الموسمية): السعر الأساسي من المنيو، وأي صنف ليه سعر خاص جوه العرض
  // بيتعرف من اسمه في سطر الطلب — نفس منطق الصفحة بالظبط.
  for (const b of (menu.banners || [])) {
    if (b.name === name) {
      let price = b.base;
      const prices = b.prices || {};
      for (const id of Object.keys(prices)) {
        const it = menu.items.find(x => x.id === id);
        if (it && it.name && size.indexOf(it.name) >= 0) { price = prices[id]; break; }
      }
      return { price, matched: true };
    }
  }
  return { price: 0, matched: false };
}
function areaFee(menu, areaName) {
  const a = str(areaName, 40);
  for (const band of menu.areas) if (band.names.includes(a)) return band.fee;
  return null;
}

async function createOrder(req, env) {
  const body = await req.json().catch(() => null);
  if (!body || typeof body !== 'object') return json({ ok: false, error: 'bad_body' }, 400, cors());
  const pub = await loadPublished(env);
  if (!pub) return json({ ok: false, error: 'menu_unavailable' }, 503, cors());

  const ref = str(body.ref, 40);
  if (ref) {
    const dup = await env.DB.prepare('SELECT id, code, subtotal, fee FROM orders WHERE ref = ?').bind(ref).first();
    if (dup) return json({ ok: true, id: dup.id, code: dup.code || '', duplicate: true, total: dup.subtotal + dup.fee }, 200, cors());
  }

  const name = str(body.name, 80);
  const phone = str(body.phone, 20).replace(/[^\d]/g, '');
  const phone2 = str(body.phone2, 20).replace(/[^\d]/g, '');
  const kind = body.kind === 'استلام' ? 'استلام' : 'توصيل';
  const lines = Array.isArray(body.items) ? body.items.slice(0, 40) : [];
  if (name.split(/\s+/).filter(Boolean).length < 3) return json({ ok: false, error: 'name' }, 400, cors());
  if (!/^01\d{9}$/.test(phone)) return json({ ok: false, error: 'phone' }, 400, cors());
  if (!lines.length) return json({ ok: false, error: 'empty' }, 400, cors());
  if (await tooManyOrders(req, env)) return json({ ok: false, error: 'throttled' }, 429, cors());

  const items = [];
  let subtotal = 0, unverified = 0;
  for (const l of lines) {
    const qty = int(l && l.qty, 1, 50, 1);
    const hit = findPrice(pub, l || {});
    const clientPrice = int(l && l.price, 0, MAX_PRICE, 0);
    const price = hit.matched ? hit.price : 0;
    if (!hit.matched) unverified++;
    items.push({ name: str(l.name, 80), size: str(l.size, 120), qty, price, unverified: !hit.matched });
    subtotal += price * qty;
  }
  const area = kind === 'توصيل' ? str(body.area, 40) : '';
  const feeFound = kind === 'توصيل' ? areaFee(pub, area) : 0;
  const fee = feeFound == null ? 0 : feeFound;
  if (kind === 'توصيل' && feeFound == null) unverified++;

  let code = '';
  for (let attempt = 0; attempt < 6 && !code; attempt++) {
    const candidate = newOrderCode(6);
    const taken = await env.DB.prepare('SELECT 1 FROM orders WHERE code = ?').bind(candidate).first();
    if (!taken) code = candidate;
  }
  if (!code) code = newOrderCode(8);
  const seqRow = await env.DB.prepare("INSERT INTO orders (id, created_at, status, kind, name, phone, phone2, area, fee, address, notes, payment, items, subtotal, total, wa_text, ua, ip, status_at, ref, code) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)")
    .bind('pending', nowISO(), 'new', kind, name, phone, phone2, area, fee,
      str(body.address, 200), str(body.notes, 300), str(body.payment, 40),
      JSON.stringify(items), subtotal, subtotal + fee, str(body.wa_text, 2000),
      str(req.headers.get('user-agent'), 200), str(req.headers.get('cf-connecting-ip'), 40), nowISO(), ref || null, code)
    .run();
  const seq = seqRow.meta.last_row_id;
  const id = 'SLT-' + String(seq).padStart(4, '0');
  await env.DB.prepare('UPDATE orders SET id = ? WHERE seq = ?').bind(id, seq).run();
  await env.DB.prepare('INSERT INTO order_events (order_id, ts, status, note) VALUES (?,?,?,?)')
    .bind(id, nowISO(), 'new', 'طلب جديد من الموقع').run();
  await audit(env, 'order.new', `${id} · ${subtotal + fee} ج.م · ${name}`);
  return json({ ok: true, id, code, seq, total: subtotal + fee, unverified }, 200, cors());
}
async function addToOrder(req, env) {
  const body = await req.json().catch(() => null);
  if (!body || typeof body !== 'object') return json({ ok: false, error: 'bad_body' }, 400, cors());
  const code = normCode(body.code).slice(0, 12);
  if (code.length < 4) return json({ ok: false, error: 'code' }, 400, cors());
  if (await tooManyTrack(req, env)) return json({ ok: false, error: 'throttled', message: 'محاولات كتير، جرّب بعد شوية' }, 429, cors());
  await env.DB.prepare('INSERT INTO track_attempts (ip, ts) VALUES (?,?)').bind(clientIp(req), nowISO()).run();

  const row = await env.DB.prepare('SELECT id, status, items, subtotal, fee, total FROM orders WHERE code = ?').bind(code).first();
  if (!row) return json({ ok: false, error: 'not_found' }, 404, cors());
  if (row.status === 'onway' || row.status === 'done' || row.status === 'cancelled') return json({ ok: false, error: 'closed', message: 'الأوردر خرج للتوصيل، اطلب أوردر جديد' }, 409, cors());

  const pub = await loadPublished(env);
  if (!pub) return json({ ok: false, error: 'menu_unavailable' }, 503, cors());
  const lines = Array.isArray(body.items) ? body.items.slice(0, 20) : [];
  if (!lines.length) return json({ ok: false, error: 'empty' }, 400, cors());

  const old = parseJSON(row.items, []);
  if (!Array.isArray(old)) return json({ ok: false, error: 'server' }, 500, cors());
  const batches = old.reduce((m, it) => Math.max(m, it && it.add ? it.add : 0), 0);
  if (batches >= 5) return json({ ok: false, error: 'limit', message: 'الطلب ده اتضاف له كتير — كلّمنا' }, 409, cors());
  const batch = batches + 1;

  const added = [];
  let extra = 0;
  for (const l of lines) {
    const qty = int(l && l.qty, 1, 50, 1);
    const hit = findPrice(pub, l || {});
    const price = hit.matched ? hit.price : 0;
    added.push({ name: str(l.name, 80), size: str(l.size, 120), qty, price, unverified: !hit.matched, add: batch });
    extra += price * qty;
  }
  if (!added.length) return json({ ok: false, error: 'empty' }, 400, cors());

  const items = old.concat(added);
  const subtotal = (row.subtotal || 0) + extra;
  const total = subtotal + (row.fee || 0);
  await env.DB.prepare('UPDATE orders SET items = ?, subtotal = ?, total = ?, edited_at = ?, edited_seen = 0 WHERE id = ?')
    .bind(JSON.stringify(items), subtotal, total, nowISO(), row.id).run();
  await env.DB.prepare('INSERT INTO order_events (order_id, ts, status, note) VALUES (?,?,?,?)')
    .bind(row.id, nowISO(), row.status, 'إضافة ' + added.length + ' صنف').run();
  await audit(env, 'order.add', `${row.id} · +${extra} ج.م`);
  return json({ ok: true, id: row.id, added: added.length, extra, subtotal, total }, 200, cors());
}

function total2(sub, fee) { return sub + fee; }

/* ============================ menu storage ============================ */
async function loadPublished(env) {
  const row = await env.DB.prepare("SELECT json FROM menu WHERE id = 'published'").first();
  if (!row) return null;
  try { return JSON.parse(row.json); } catch (e) { return null; }
}

/* ============================ admin auth ============================ */
const SESSION_DAYS = 30;

async function currentSession(req, env) {
  const token = cookie(req, 'slt');
  if (!token) return null;
  const hash = await sha256(token);
  const row = await env.DB.prepare('SELECT * FROM sessions WHERE token_hash = ?').bind(hash).first();
  if (!row) return null;
  if (Date.parse(row.expires_at) < Date.now()) {
    await env.DB.prepare('DELETE FROM sessions WHERE token_hash = ?').bind(hash).run();
    return null;
  }
  return row;
}
/* ---------- customer order codes ---------- */
const CODE_ALPHABET = '23456789ABCDEFGHJKMNPQRSTVWXYZ'; // no 0/1/I/L/O/U
function newOrderCode(len = 6) {
  const b = new Uint8Array(len);
  crypto.getRandomValues(b);
  let out = '';
  for (let i = 0; i < len; i++) out += CODE_ALPHABET[b[i] % CODE_ALPHABET.length];
  return out;
}
function normCode(v) {
  return String(v == null ? '' : v).toUpperCase().replace(/[^0-9A-Z]/g, '').replace(/[IL]/g, '1').replace(/O/g, '0');
}
async function tooManyTrack(req, env) {
  const since = new Date(Date.now() - 3600 * 1000).toISOString();
  const row = await env.DB.prepare('SELECT count(*) AS n FROM track_attempts WHERE ip = ? AND ts > ?').bind(clientIp(req), since).first();
  return (row && row.n) >= 40;
}
function clientIp(req) { return req.headers.get('cf-connecting-ip') || 'unknown'; }

async function tooManyOrders(req, env) {
  const since = new Date(Date.now() - 10 * 60 * 1000).toISOString();
  const row = await env.DB.prepare('SELECT count(*) AS n FROM orders WHERE ip = ? AND created_at > ?')
    .bind(clientIp(req), since).first();
  return (row && row.n) >= 10;
}
async function tooManyAttempts(req, env) {
  const since = new Date(Date.now() - 3600 * 1000).toISOString();
  const row = await env.DB.prepare('SELECT count(*) AS n FROM login_attempts WHERE ip = ? AND ts > ?')
    .bind(clientIp(req), since).first();
  return (row && row.n) >= 12;
}
async function noteAttempt(req, env) {
  await env.DB.prepare('INSERT INTO login_attempts (ip, ts) VALUES (?, ?)').bind(clientIp(req), nowISO()).run();
}

async function makeSession(env, req, label) {
  const token = uid(32);
  const expires = new Date(Date.now() + SESSION_DAYS * 864e5).toISOString();
  await env.DB.prepare('INSERT INTO sessions (token_hash, created_at, expires_at, label) VALUES (?,?,?,?)')
    .bind(await sha256(token), nowISO(), expires, str(label, 60)).run();
  const secure = new URL(req.url).protocol === 'https:' ? ' Secure;' : '';
  return `slt=${token}; Path=/; HttpOnly; SameSite=Lax;${secure} Max-Age=${SESSION_DAYS * 86400}`;
}

/* ============================ admin API ============================ */
async function adminState(env) {
  const rows = await env.DB.prepare('SELECT id, json, version, updated_at FROM menu').all();
  const byId = {};
  for (const r of rows.results || []) byId[r.id] = r;
  const pub = byId.published ? { menu: parseJSON(byId.published.json, null), version: byId.published.version, updated_at: byId.published.updated_at } : null;
  const draft = byId.draft ? { menu: parseJSON(byId.draft.json, null), version: byId.draft.version, updated_at: byId.draft.updated_at } : null;
  const snaps = await env.DB.prepare('SELECT id, version, created_at, note FROM snapshots ORDER BY id DESC LIMIT 10').all();
  const today = new Date(Date.now() - 3 * 3600 * 1000).toISOString().slice(0, 10);
  const c = await env.DB.prepare(
    "SELECT (SELECT count(*) FROM orders) AS all_n, " +
    "(SELECT count(*) FROM orders WHERE status = 'new') AS new_n, " +
    "(SELECT count(*) FROM orders WHERE created_at >= ?1) AS today_n, " +
    "(SELECT COALESCE(SUM(total),0) FROM orders WHERE created_at >= ?1 AND status != 'cancelled') AS rev"
  ).bind(today).first();
  const summary = { all: c.all_n, new: c.new_n, today: c.today_n, revenueToday: c.rev };
  return {
    published: pub, draft, snapshots: snaps.results || [], summary,
    setup: !!(await getSetting(env, 'admin_hash')),
    menuUrl: '/api/menu'
  };
}

async function adminRoute(req, env, url) {
  const path = url.pathname;
  const method = req.method;

  // --- public-ish: who am I / setup / login
  if (path === '/api/admin/me') {
    const s = await currentSession(req, env);
    const setup = !!(await getSetting(env, 'admin_hash'));
    return json({ authed: !!s, setup });
  }
  if (path === '/api/admin/setup' && method === 'POST') {
    if (await getSetting(env, 'admin_hash')) return json({ ok: false, error: 'already_setup' }, 409);
    if (await tooManyAttempts(req, env)) return json({ ok: false, error: 'throttled', message: 'محاولات كتير، استنى ساعة' }, 429);
    await noteAttempt(req, env);
    const b = await req.json().catch(() => null);
    const pw = String((b && b.password) || '');
    if (pw.length < 8) return json({ ok: false, error: 'weak', message: 'كلمة السر لازم 8 حروف على الأقل' }, 400);
    await setSetting(env, 'admin_hash', await hashPassword(pw));
    await audit(env, 'admin.setup', clientIp(req));
    const c = await makeSession(env, req, 'setup');
    return json({ ok: true }, 200, { 'set-cookie': c });
  }
  if (path === '/api/admin/login' && method === 'POST') {
    if (await tooManyAttempts(req, env)) return json({ ok: false, error: 'throttled', message: 'محاولات كتير، استنى ساعة' }, 429);
    const b = await req.json().catch(() => null);
    const pw = String((b && b.password) || '');
    const stored = await getSetting(env, 'admin_hash');
    if (!stored) return json({ ok: false, error: 'no_setup' }, 409);
    const good = await verifyPassword(pw, stored);
    await noteAttempt(req, env);
    if (!good) return json({ ok: false, error: 'bad', message: 'كلمة السر غلط' }, 401);
    const c = await makeSession(env, req, 'panel');
    await audit(env, 'admin.login', clientIp(req));
    return json({ ok: true }, 200, { 'set-cookie': c });
  }
  if (path === '/api/admin/logout' && method === 'POST') {
    const token = cookie(req, 'slt');
    if (token) await env.DB.prepare('DELETE FROM sessions WHERE token_hash = ?').bind(await sha256(token)).run();
    return json({ ok: true }, 200, { 'set-cookie': 'slt=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0' });
  }

  // --- everything below needs a session
  const session = await currentSession(req, env);
  if (!session) return json({ ok: false, error: 'unauthorized' }, 401);
  if (method !== 'GET') {
    const origin = req.headers.get('origin');
    if (origin && new URL(origin).host !== url.host) return json({ ok: false, error: 'bad_origin' }, 403);
  }

  if (path === '/api/admin/state') return json(await adminState(env));

  if (path === '/api/admin/photo' && method === 'POST') {
    const b = await req.json().catch(() => null);
    const data = String((b && b.data) || '');
    const mime = ['image/jpeg', 'image/png', 'image/webp'].includes(b && b.mime) ? b.mime : 'image/jpeg';
    if (!data) return json({ ok: false, error: 'empty' }, 400);
    let bytes;
    try { bytes = Uint8Array.from(atob(data), c => c.charCodeAt(0)); } catch (e) { return json({ ok: false, error: 'bad_data' }, 400); }
    if (bytes.length > 600 * 1024) return json({ ok: false, error: 'too_big', message: 'الصورة كبيرة، جرّب صورة أصغر' }, 413);
    const id = uid(10);
    await env.DB.prepare('INSERT INTO photos (id, mime, bytes, size, created_at) VALUES (?,?,?,?,?)')
      .bind(id, mime, bytes, bytes.length, nowISO()).run();
    await audit(env, 'photo.add', id + ' ' + bytes.length + 'B');
    return json({ ok: true, id, url: new URL(req.url).origin + '/img/' + id, size: bytes.length });
  }

  if (path === '/api/admin/menu' && method === 'POST') {
    const b = await req.json().catch(() => null);
    const v = validateMenu(b && b.menu);
    if (!v.ok) return json({ ok: false, error: 'invalid', errors: v.errors }, 400);
    await env.DB.prepare("INSERT INTO menu (id, json, version, updated_at) VALUES ('draft', ?, ?, ?) ON CONFLICT(id) DO UPDATE SET json = excluded.json, updated_at = excluded.updated_at")
      .bind(JSON.stringify(v.menu), 0, nowISO()).run();
    await audit(env, 'menu.draft', 'حفظ مسودة');
    return json({ ok: true, menu: v.menu });
  }

  if (path === '/api/admin/publish' && method === 'POST') {
    const draftRow = await env.DB.prepare("SELECT json, version FROM menu WHERE id = 'draft'").first();
    if (!draftRow) return json({ ok: false, error: 'no_draft', message: 'مفيش تغييرات محفوظة' }, 400);
    const v = validateMenu(JSON.parse(draftRow.json));
    if (!v.ok) return json({ ok: false, error: 'invalid', errors: v.errors }, 400);
    const pubRow = await env.DB.prepare("SELECT json, version FROM menu WHERE id = 'published'").first();
    const nextVersion = (pubRow ? pubRow.version : 0) + 1;
    if (pubRow) {
      await env.DB.prepare('INSERT INTO snapshots (version, json, note, created_at) VALUES (?,?,?,?)')
        .bind(pubRow.version, pubRow.json, 'قبل النشر', nowISO()).run();
    }
    const body = { ...v.menu, version: nextVersion, updated_at: nowISO() };
    await env.DB.prepare("INSERT INTO menu (id, json, version, updated_at) VALUES ('published', ?, ?, ?) ON CONFLICT(id) DO UPDATE SET json = excluded.json, version = excluded.version, updated_at = excluded.updated_at")
      .bind(JSON.stringify(body), nextVersion, nowISO()).run();
    await env.DB.prepare("UPDATE menu SET json = ?, version = ? WHERE id = 'draft'").bind(JSON.stringify(body), nextVersion).run();
    await audit(env, 'menu.publish', 'نسخة ' + nextVersion);
    return json({ ok: true, version: nextVersion, menu: body });
  }

  if (path === '/api/admin/discard' && method === 'POST') {
    const pubRow = await env.DB.prepare("SELECT json, version FROM menu WHERE id = 'published'").first();
    if (!pubRow) return json({ ok: false, error: 'no_published' }, 400);
    await env.DB.prepare("UPDATE menu SET json = ?, version = ? WHERE id = 'draft'").bind(pubRow.json, pubRow.version).run();
    return json({ ok: true });
  }

  if (path === '/api/admin/revert' && method === 'POST') {
    const b = await req.json().catch(() => null);
    const snapId = int(b && b.snapshotId, 1, 1e9, 0);
    const snap = await env.DB.prepare('SELECT * FROM snapshots WHERE id = ?').bind(snapId).first();
    if (!snap) return json({ ok: false, error: 'not_found' }, 404);
    const v = validateMenu(JSON.parse(snap.json));
    if (!v.ok) return json({ ok: false, error: 'invalid', errors: v.errors }, 400);
    const pubRow = await env.DB.prepare("SELECT json, version FROM menu WHERE id = 'published'").first();
    const nextVersion = (pubRow ? pubRow.version : 0) + 1;
    if (pubRow) {
      await env.DB.prepare('INSERT INTO snapshots (version, json, note, created_at) VALUES (?,?,?,?)')
        .bind(pubRow.version, pubRow.json, 'قبل الرجوع', nowISO()).run();
    }
    const body = { ...v.menu, version: nextVersion, updated_at: nowISO() };
    await env.DB.prepare("UPDATE menu SET json = ?, version = ?, updated_at = ? WHERE id = 'published'")
      .bind(JSON.stringify(body), nextVersion, nowISO()).run();
    await env.DB.prepare("UPDATE menu SET json = ?, version = ? WHERE id = 'draft'").bind(JSON.stringify(body), nextVersion).run();
    await audit(env, 'menu.revert', 'نسخة ' + snap.version + ' → ' + nextVersion);
    return json({ ok: true, version: nextVersion, menu: body });
  }

  if (path === '/api/admin/orders' && method === 'GET') {
    const status = str(url.searchParams.get('status'), 20);
    const q = str(url.searchParams.get('q'), 40);
    const limit = int(url.searchParams.get('limit'), 1, 100, 30);
    let sql = 'SELECT * FROM orders WHERE 1=1';
    const args = [];
    if (status && status !== 'all') { sql += ' AND status = ?'; args.push(status); }
    if (q) { sql += ' AND (phone LIKE ? OR name LIKE ? OR id LIKE ? OR code LIKE ?)'; args.push('%' + q + '%', '%' + q + '%', '%' + q + '%', '%' + q.toUpperCase() + '%'); }
    sql += ' ORDER BY seq DESC LIMIT ?'; args.push(limit);
    const rows = await env.DB.prepare(sql).bind(...args).all();
    const orders = (rows.results || []).map(r => ({ ...r, items: parseJSON(r.items, []) }));
    return json({ ok: true, orders });
  }

  if (path === '/api/admin/summary' && method === 'GET') {
    const today = new Date(Date.now() - 3 * 3600 * 1000).toISOString().slice(0, 10);
    const c = await env.DB.prepare(
      "SELECT (SELECT count(*) FROM orders) AS all_n, " +
      "(SELECT count(*) FROM orders WHERE status = 'new') AS new_n, " +
      "(SELECT count(*) FROM orders WHERE created_at >= ?1) AS today_n, " +
      "(SELECT COALESCE(SUM(total),0) FROM orders WHERE created_at >= ?1 AND status != 'cancelled') AS rev, " +
      "(SELECT count(*) FROM orders WHERE edited_at IS NOT NULL AND edited_seen = 0) AS edits"
    ).bind(today).first();
    return json({ ok: true, summary: { all: c.all_n, new: c.new_n, today: c.today_n, revenueToday: c.rev, edits: c.edits } });
  }

  if (path === '/api/admin/seen' && method === 'POST') {
    const b = await req.json().catch(() => null);
    const id = str(b && b.id, 20);
    if (!id) return json({ ok: false, error: 'id' }, 400);
    await env.DB.prepare('UPDATE orders SET edited_seen = 1 WHERE id = ?').bind(id).run();
    await audit(env, 'order.seen', id);
    return json({ ok: true });
  }

  if (path === '/api/admin/order' && method === 'POST') {
    const b = await req.json().catch(() => null);
    const id = str(b && b.id, 20);
    const status = str(b && b.status, 20);
    if (!['new', 'preparing', 'onway', 'done', 'cancelled'].includes(status)) return json({ ok: false, error: 'bad_status' }, 400);
    const row = await env.DB.prepare('SELECT id FROM orders WHERE id = ?').bind(id).first();
    if (!row) return json({ ok: false, error: 'not_found' }, 404);
    await env.DB.prepare('UPDATE orders SET status = ?, status_at = ? WHERE id = ?').bind(status, nowISO(), id).run();
    await env.DB.prepare('INSERT INTO order_events (order_id, ts, status, note) VALUES (?,?,?,?)')
      .bind(id, nowISO(), status, str(b && b.note, 200)).run();
    await audit(env, 'order.status', id + ' → ' + status);
    return json({ ok: true });
  }

  if (path === '/api/admin/orders.csv') {
    const rows = await env.DB.prepare('SELECT * FROM orders ORDER BY seq DESC LIMIT 5000').all();
    const head = ['رقم', 'التاريخ', 'الحالة', 'النوع', 'الاسم', 'الموبايل', 'المنطقة', 'العنوان', 'الطلب', 'الأصناف', 'التوصيل', 'الإجمالي', 'الدفع', 'ملاحظات'];
    const esc = (v) => '"' + String(v == null ? '' : v).replace(/"/g, '""') + '"';
    const lines = [head.map(esc).join(',')];
    for (const r of rows.results || []) {
      const items = parseJSON(r.items, []).map(i => `${i.qty}× ${i.name}${i.size ? ' (' + i.size + ')' : ''}`).join(' | ');
      lines.push([r.id, r.created_at, r.status, r.kind, r.name, r.phone, r.area, r.address, r.wa_text, items, r.fee, r.total, r.payment, r.notes].map(esc).join(','));
    }
    return new Response('\ufeff' + lines.join('\r\n'), {
      headers: { ...BASE, 'content-type': 'text/csv; charset=utf-8', 'content-disposition': 'attachment; filename="salta-orders.csv"' }
    });
  }

  if (path === '/api/admin/backup') {
    const menu = await env.DB.prepare('SELECT * FROM menu').all();
    const orders = await env.DB.prepare('SELECT * FROM orders ORDER BY seq').all();
    const snaps = await env.DB.prepare('SELECT * FROM snapshots ORDER BY id').all();
    return json({ ok: true, exported_at: nowISO(), menu: menu.results, orders: orders.results, snapshots: snaps.results },
      200, { 'content-disposition': 'attachment; filename="salta-backup.json"' });
  }

  if (path === '/api/admin/password' && method === 'POST') {
    const b = await req.json().catch(() => null);
    const stored = await getSetting(env, 'admin_hash');
    if (!(await verifyPassword(String((b && b.current) || ''), stored))) return json({ ok: false, error: 'bad_current', message: 'كلمة السر الحالية غلط' }, 401);
    const next = String((b && b.next) || '');
    if (next.length < 8) return json({ ok: false, error: 'weak', message: 'كلمة السر الجديدة لازم 8 حروف على الأقل' }, 400);
    await setSetting(env, 'admin_hash', await hashPassword(next));
    await env.DB.prepare('DELETE FROM sessions').run();
    const c = await makeSession(env, req, 'after-password');
    await audit(env, 'admin.password', clientIp(req));
    return json({ ok: true }, 200, { 'set-cookie': c });
  }

  if (path === '/api/admin/audit') {
    const rows = await env.DB.prepare('SELECT * FROM audit ORDER BY id DESC LIMIT 100').all();
    return json({ ok: true, rows: rows.results || [] });
  }

  return json({ ok: false, error: 'not_found' }, 404);
}

/* ============================ router ============================ */
export default {
  async fetch(req, env, ctx) {
    const url = new URL(req.url);
    const path = url.pathname;

    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors() });

    try {
      if (path === '/api/health') return json({ ok: true, build: BUILD, ts: nowISO() }, 200, cors());

      if (path === '/api/menu' && req.method === 'GET') {
        const row = await env.DB.prepare("SELECT json, version FROM menu WHERE id = 'published'").first();
        if (!row) return json({ ok: false, error: 'empty' }, 503, cors({ 'cache-control': 'no-store' }));
        const etag = 'W/"' + row.version + '"';
        if (req.headers.get('if-none-match') === etag) return new Response(null, { status: 304, headers: cors({ etag }) });
        let body = row.json;
        try { const m = JSON.parse(row.json); m.version = row.version; body = JSON.stringify(m); } catch (e) {}
        return new Response(body, {
          headers: { ...JSONH, ...cors({ etag, 'cache-control': 'public, max-age=30' }) }
        });
      }

      if (path === '/api/track' && req.method === 'GET') {
        const code = normCode(url.searchParams.get('code')).slice(0, 12);
        if (code.length < 4) return json({ ok: false, error: 'code' }, 400, cors());
        if (await tooManyTrack(req, env)) return json({ ok: false, error: 'throttled', message: 'محاولات كتير، جرّب بعد شوية' }, 429, cors());
        await env.DB.prepare('INSERT INTO track_attempts (ip, ts) VALUES (?,?)').bind(clientIp(req), nowISO()).run();
        const row = await env.DB.prepare('SELECT status FROM orders WHERE code = ?').bind(code).first();
        if (!row) return json({ ok: false, error: 'not_found' }, 404, cors());
        return json({ ok: true, status: row.status }, 200, cors({ 'cache-control': 'no-store' }));
      }

      if (path === '/api/order' && req.method === 'POST') return await createOrder(req, env);
      if (path === '/api/order/add' && req.method === 'POST') return await addToOrder(req, env);

      if (path.startsWith('/img/')) {
        const id = path.slice(5).replace(/[^a-z0-9]/gi, '');
        const row = await env.DB.prepare('SELECT mime, bytes FROM photos WHERE id = ?').bind(id).first();
        if (!row) return new Response('', { status: 404 });
        return new Response(row.bytes, {
          headers: { ...BASE, 'content-type': row.mime, 'cache-control': 'public, max-age=31536000, immutable' }
        });
      }

      if (path === '/admin' || path === '/admin/') {
        return new Response(PANEL_HTML, {
          headers: { ...BASE, 'content-type': 'text/html; charset=utf-8', 'content-security-policy': PANEL_CSP, 'x-robots-tag': 'noindex, nofollow', 'cache-control': 'no-store' }
        });
      }
      if (path === '/robots.txt') return new Response('User-agent: *\nDisallow: /admin\nDisallow: /api/admin\n', { headers: { ...BASE, 'content-type': 'text/plain' } });

      if (path.startsWith('/api/admin')) return await adminRoute(req, env, url);

      if (path === '/' ) return Response.redirect(url.origin + '/admin', 302);
      return json({ ok: false, error: 'not_found' }, 404);
    } catch (e) {
      console.error('salta-api', (e && e.stack) || e);
      return json({ ok: false, error: 'server', ref: req.headers.get('cf-ray') || '' }, 500);
    }
  }
};
