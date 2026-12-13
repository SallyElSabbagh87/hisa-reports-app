/* HISA Reports App: polished look (brand bar, welcome strip, grouped menu, phone tiles) */
(function () {
  var st = document.createElement('style');
  st.textContent = "\n  /* ===== Polished look (screen only) ===== */\n  @media screen {\n    body { background: #f4f1ec; }\n\n    /* Brand bar: school maroon with a gold rule */\n    .topbar { background: linear-gradient(90deg, var(--maroon-d), var(--maroon) 60%, #7d2219); border-bottom: none; backdrop-filter: none; box-shadow: 0 2px 12px rgba(79,18,13,.18); }\n    .topbar-in { height: 70px; }\n    .tb-brand img { width: 44px; height: 44px; background: #fff; border-radius: 50%; padding: 3px; box-shadow: 0 0 0 2px rgba(217,194,155,.7); }\n    .tb-brand b { color: #fff; font-size: 17px; }\n    .tb-brand span { color: #e2cfae; font-size: 12px; letter-spacing: .02em; }\n    .goldline { height: 3px; background: linear-gradient(90deg, #b99c6b, #e2cfae 50%, #b99c6b); }\n    .switch { background: rgba(255,255,255,.12); }\n    .switch button { color: rgba(255,255,255,.85); }\n    .switch button:hover { background: rgba(255,255,255,.12); }\n    .switch button.on { background: #fff; color: var(--maroon); }\n    .me .who b { color: #fff; }\n    .me .badge { background: rgba(226,207,174,.22); color: #f0e1c6; }\n    .me .avatar { background: #e2cfae; color: var(--maroon-d); border-color: #f0e1c6; }\n    .me button.ghost { color: #fff; border: 1px solid rgba(255,255,255,.3); }\n    .me button.ghost:hover { background: rgba(255,255,255,.12); }\n\n    /* Welcome strip */\n    .hello { display: flex; align-items: center; gap: 16px; background: #fff; border: 1px solid var(--line); border-radius: 16px; padding: 18px 22px; margin-bottom: 22px; box-shadow: var(--shadow); position: relative; overflow: hidden; }\n    .hello:before { content: \"\"; position: absolute; left: 0; top: 0; bottom: 0; width: 5px; background: linear-gradient(var(--maroon), var(--gold)); }\n    .hello .avatar { width: 48px; height: 48px; font-size: 16px; background: var(--maroon); color: #fff; border: none; }\n    .hello h1 { font-size: 21px; font-weight: 700; color: var(--ink); }\n    .hello p { margin: 3px 0 0; color: var(--muted); font-size: 13.5px; }\n    .hello .when { margin-left: auto; text-align: right; }\n    .hello .when b { display: block; font-size: 14px; color: var(--maroon); }\n    .hello .when span { font-size: 12.5px; color: var(--muted); }\n\n    /* Side menu as one panel with groups */\n    .side { background: #fff; border: 1px solid var(--line); border-radius: 16px; padding: 14px; box-shadow: var(--shadow); top: 96px; }\n    .side .scope { border: none; background: var(--cream); border-radius: 12px; }\n    .nav-g { font-size: 11px; font-weight: 700; letter-spacing: .1em; text-transform: uppercase; color: var(--gold-d); padding: 14px 12px 6px; }\n    .nav button { padding: 10px 12px; font-size: 14px; position: relative; }\n    .nav button:hover { background: var(--cream); color: var(--maroon); }\n    .nav button.on { background: var(--maroon); color: #fff; box-shadow: 0 4px 12px rgba(111,26,19,.22); }\n    .nav button.on svg { color: #e2cfae; }\n\n    /* Page titles */\n    .pagehead { padding-bottom: 16px; border-bottom: 1px solid var(--line); margin-bottom: 22px; }\n    .pagehead h2 { font-size: 25px; color: var(--ink); }\n    #tGreeting { display: none; }\n\n    /* Figures */\n    .kpi { border-radius: 16px; padding: 18px 20px; border-top: 3px solid var(--gold); }\n    .kpi.main { border-top: none; }\n    .kpi .v { font-size: 30px; }\n\n    /* Cards and tables */\n    .card { border-radius: 16px; }\n    th { background: #f7f1e8; color: var(--maroon-d); }\n    tbody tr:nth-child(even) td { background: #fcfaf7; }\n    tbody tr:hover td { background: #f8efed; }\n    .classbtn { border-radius: 16px; padding: 20px; }\n    .classbtn:before { width: 5px; background: linear-gradient(var(--maroon), var(--gold)); }\n    button.primary { box-shadow: 0 2px 8px rgba(111,26,19,.2); }\n\n    /* Sign in: the form sits on a white card */\n    .lg-form { background: radial-gradient(900px 500px at 100% 0, #fff 0, #f4f1ec 70%); }\n    .lg-card { background: #fff; border: 1px solid var(--line); border-radius: 20px; padding: 36px 34px 26px; box-shadow: 0 10px 40px rgba(79,18,13,.10); max-width: 420px; overflow: hidden; }\n    .lg-card:before { content: \"\"; display: block; height: 4px; margin: -36px -34px 30px; background: linear-gradient(90deg, var(--maroon), var(--gold)); }\n  }\n\n  @media screen and (max-width: 980px) {\n    .side { padding: 12px; }\n    .nav-g { display: none; }\n    .nav { grid-auto-flow: row; grid-template-columns: repeat(3, 1fr); gap: 8px; overflow: visible; margin-top: 4px; }\n    .nav button { flex-direction: column; justify-content: center; gap: 6px; padding: 12px 6px; font-size: 12.5px; white-space: normal; text-align: center; line-height: 1.2; background: var(--cream); border-radius: 12px; min-height: 70px; }\n    .nav button svg { width: 20px; height: 20px; color: var(--maroon); }\n  }\n\n  @media screen and (max-width: 640px) {\n    .topbar-in { height: 60px; }\n    .tb-brand img { width: 36px; height: 36px; }\n    .hello { padding: 14px 16px; gap: 12px; margin-bottom: 16px; }\n    .hello .avatar { width: 40px; height: 40px; font-size: 14px; }\n    .hello h1 { font-size: 17px; }\n    .hello .when { display: none; }\n    .hello p { font-size: 12.5px; }\n    .hello p .sch { display: none; }\n    .side .scope { font-size: 12.5px; padding: 10px 12px; }\n    .pagehead h2 { font-size: 22px; }\n    .kpi { padding: 14px 16px; }\n    .kpi .v { font-size: 26px; }\n    .lg-form { padding: 0; align-items: start; }\n    .lg-card { border-radius: 0; border: none; box-shadow: none; padding: 30px 22px; max-width: none; min-height: 100vh; }\n    .lg-card:before { display: none; }\n    .lg-mobile-logo { background: linear-gradient(135deg, var(--maroon), var(--maroon-d)); margin: -30px -22px 28px; padding: 34px 22px 26px; flex-direction: column; text-align: center; }\n    .lg-mobile-logo img { width: 72px; background: #fff; border-radius: 50%; padding: 4px; }\n    .lg-mobile-logo b { color: #fff !important; font-size: 19px !important; }\n  }\n";
  document.head.appendChild(st);

  function add(beforeSel, id) {
    var b = document.querySelector(beforeSel);
    if (b && !document.getElementById(id)) { var d = document.createElement('div'); d.className = 'hello'; d.id = id; b.parentNode.insertBefore(d, b); }
  }
  add('#adminView > .rp', 'aHello');
  add('#tHome > .pagehead', 'tHello');

  var GROUP = { missing: 'Follow up', followup: 'Follow up', card: 'Reports', student: 'Reports', 'class': 'Reports',
    subject: 'Reports', teacher: 'Reports', enter: 'Tools', 'export': 'Tools' };
  function groupNav() {
    var nav = document.getElementById('aNav');
    if (!nav || nav.querySelector('.nav-g')) return;
    var last = '';
    Array.prototype.forEach.call(nav.querySelectorAll('button[data-tab]'), function (b) {
      var g = GROUP[b.getAttribute('data-tab')] || '';
      if (g && g !== last) { var h = document.createElement('div'); h.className = 'nav-g'; h.textContent = g; nav.insertBefore(h, b); }
      last = g;
    });
  }
  var nav = document.getElementById('aNav');
  groupNav();
  if (nav && window.MutationObserver) new MutationObserver(groupNav).observe(nav, { childList: true });

  function e(v) { return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  window.fillHello = function () {
    var me = (window.S && S.me) || {}, d = new Date(), h = d.getHours();
    var hi = (h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening') + ', ' + (me.name || '');
    var day = d.toLocaleDateString('en-GB', { weekday: 'long' });
    var date = d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
    var sub = e(me.kind || (me.role === 'admin' ? 'Administration' : 'Teacher')) + (me.school ? '<span class="sch"> · ' + e(me.school) + '</span>' : '');
    var ini = typeof initials === 'function' ? initials(me.name) : '';
    var html = '<div class="avatar">' + e(ini) + '</div><div><h1>' + e(hi) + '</h1><p>' + sub + '</p></div>' +
      '<div class="when"><b>' + e(day) + '</b><span>' + e(date) + '</span></div>';
    ['aHello', 'tHello'].forEach(function (id) { var x = document.getElementById(id); if (x) x.innerHTML = html; });
  };
  if (typeof window.start === 'function') {
    var orig = window.start;
    window.start = function () { var r = orig.apply(this, arguments); try { fillHello(); } catch (err) {} return r; };
  }
  if (window.S && S.me) try { fillHello(); } catch (err) {}
})();
