// Which hall this phone uses. The first time, the person picks their hall from the list (config.js);
// it is remembered on the phone. A link with ?hall=CODE (e.g. from an email) picks that hall.
// The chosen hall's server address goes to window.SWH_CONFIG.apiUrl, which api.js uses.
(function () {
  var KEY = 'halldesk_hall';
  // Any number of halls; a line without a code or name is left out, small letters or spaces in a code do no harm.
  var halls = (window.HALLDESK_HALLS || []).filter(function (h) { return h && h.code && h.name; });
  halls.forEach(function (h) { h.code = String(h.code).trim().toUpperCase(); h.api = String(h.api || '').trim(); });
  window.HALLDESK_HALLS = halls;
  function find(code) {
    code = String(code || '').toUpperCase();
    for (var i = 0; i < halls.length; i++) if (halls[i].code === code) return halls[i];
    return null;
  }
  function ready(h) { return !!(h && /^https:\/\/script\.google\.com\/macros\/s\/.+\/exec$/.test(h.api || '')); }
  function get() { try { return localStorage.getItem(KEY) || ''; } catch (e) { return ''; } }

  // Forget everything saved for the previous hall (sign-in, verified email), then remember the new one.
  function set(code) {
    try {
      var drop = [];
      for (var i = 0; i < localStorage.length; i++) { var k = localStorage.key(i); if (/^swh/i.test(k)) drop.push(k); }
      drop.forEach(function (k) { localStorage.removeItem(k); });
      localStorage.setItem(KEY, code);
    } catch (e) {}
  }

  var fromLink = /[?&]hall=([A-Za-z]+)/.exec(location.search);
  if (fromLink) {
    var h = find(fromLink[1]);
    if (ready(h) && h.code !== get()) set(h.code);
  }
  var current = find(get());
  if (current && !ready(current)) current = null;
  // No usable hall: only the chooser is shown (the page's head hides everything else while
  // html has the class hall-needed; this also covers a saved hall that is no longer set up).
  if (!current && !/\bhall-needed\b/.test(document.documentElement.className)) {
    document.documentElement.className += ' hall-needed';
    var hide = document.createElement('style');
    hide.textContent = 'html.hall-needed body > *:not(#hall-picker){display:none !important}';
    document.head.appendChild(hide);
  }

  window.HallDesk = {
    halls: halls,
    current: current,                                   // {code, name, api} or null
    address: current ? current.name + ', BUET, Dhaka 1000' : 'BUET, Dhaka 1000',
    choose: showPicker
  };
  window.SWH_CONFIG = { apiUrl: current ? current.api : '' };

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  // Shows the hall's name wherever the page has data-hall="name" or data-hall="address".
  function fill() {
    var els = document.querySelectorAll('[data-hall]');
    for (var i = 0; i < els.length; i++) {
      var what = els[i].getAttribute('data-hall');
      els[i].textContent = what === 'name' ? (current ? current.name : 'your hall') : window.HallDesk.address;
    }
    var links = document.querySelectorAll('[data-hall-change]');
    for (var j = 0; j < links.length; j++) links[j].onclick = function (e) { e.preventDefault(); showPicker(true); };
  }

  // The hall chooser: a card with the app's icon and a drop-down of the halls.
  function showPicker(canClose) {
    var old = document.getElementById('hall-picker');
    if (old) old.parentNode.removeChild(old);
    var office = /officedesk/i.test(location.pathname) || /^OfficeDesk/.test(document.title);
    var app = office ? { name: 'OfficeDesk', sub: 'Hall Office System', icon: 'icons/supervisor-192.png', c1: '#0b4f7a', c2: '#14608f' }
                     : { name: 'HallDesk', sub: 'Hall Requisition System', icon: 'icons/icon-192.png', c1: '#137f78', c2: '#1a9d94' };
    var box = document.createElement('div');
    box.id = 'hall-picker';
    box.innerHTML =
      '<style>' +
      '#hall-picker{position:fixed;inset:0;z-index:100;overflow:auto;background:var(--bg,#f4f6f8);' +
        'font:15px/1.5 -apple-system,"Segoe UI",Roboto,Arial,sans-serif;color:var(--text,#1d2330);-webkit-font-smoothing:antialiased}' +
      '#hall-picker .top{background:linear-gradient(160deg,' + app.c1 + ',' + app.c2 + ');height:max(240px,36vh);' +
        'padding-top:env(safe-area-inset-top)}' +
      '#hall-picker .card{position:relative;max-width:440px;margin:-130px auto 20px;width:calc(100% - 32px);background:var(--card,#fff);' +
        'border-radius:20px;box-shadow:0 12px 32px rgba(0,0,0,.14);padding:28px 22px 22px;text-align:center}' +
      '#hall-picker .icon{width:76px;height:76px;border-radius:18px;box-shadow:0 4px 12px rgba(0,0,0,.18);display:block;margin:-66px auto 12px}' +
      '#hall-picker h2{margin:0;font-size:22px;font-weight:700;letter-spacing:.2px}' +
      '#hall-picker .sub{margin:2px 0 20px;color:var(--muted,#5d6776);font-size:14px}' +
      '#hall-picker label{display:block;text-align:left;font-size:13px;font-weight:600;color:var(--muted,#5d6776);margin:0 0 6px;text-transform:uppercase;letter-spacing:.5px}' +
      '#hall-picker .sel{position:relative}' +
      '#hall-picker select,#hall-picker button{font-family:-apple-system,\"Segoe UI\",Roboto,Arial,sans-serif}' +
      '#hall-picker select{width:100%;-webkit-appearance:none;appearance:none;font-size:16px;font-weight:600;color:inherit;' +
        'background:var(--bg,#f4f6f8);border:1.5px solid var(--line,#e1e5ea);border-radius:12px;padding:14px 44px 14px 14px;cursor:pointer;outline:none}' +
      '#hall-picker select:focus{border-color:' + app.c1 + ';box-shadow:0 0 0 3px ' + app.c1 + '33}' +
      '#hall-picker .sel:after{content:"";position:absolute;right:16px;top:50%;width:9px;height:9px;margin-top:-7px;' +
        'border-right:2.5px solid var(--muted,#5d6776);border-bottom:2.5px solid var(--muted,#5d6776);transform:rotate(45deg);pointer-events:none}' +
      '#hall-picker .addr{min-height:22px;margin:10px 0 18px;font-size:14px;color:var(--muted,#5d6776)}' +
      '#hall-picker .go{width:100%;border:0;border-radius:12px;padding:14px;font-size:16px;font-weight:700;color:#fff;' +
        'background:' + app.c1 + ';cursor:pointer}' +
      '#hall-picker .go:disabled{opacity:.45;cursor:default}' +
      '#hall-picker .x{display:block;margin:12px auto 0;background:none;border:0;color:' + app.c1 + ';font:inherit;font-weight:600;cursor:pointer;padding:6px 12px}' +
      '#hall-picker .note{max-width:440px;margin:0 auto;padding:0 24px 24px;text-align:center;font-size:12.5px;color:var(--muted,#5d6776);' +
        'border:0;background:none;box-shadow:none}' +
      '@media (prefers-color-scheme: dark){#hall-picker .card{box-shadow:0 12px 32px rgba(0,0,0,.5)}}' +
      '</style>' +
      '<div class="top"></div>' +
      '<div class="card">' +
        '<img class="icon" src="' + app.icon + '" alt="">' +
        '<h2>' + app.name + '</h2><div class="sub">' + app.sub + '</div>' +
        '<label for="hall-select">Your hall</label>' +
        '<div class="sel"><select id="hall-select">' +
          '<option value="" disabled' + (current ? '' : ' selected') + '>Choose your hall…</option>' +
          halls.map(function (h) {
            var ok = ready(h);
            return '<option value="' + esc(h.code) + '"' + (ok ? '' : ' disabled') +
              (current && current.code === h.code ? ' selected' : '') + '>' + esc(h.name) + (ok ? '' : ' (not set up yet)') + '</option>';
          }).join('') +
        '</select></div>' +
        '<div class="addr" id="hall-addr"></div>' +
        '<button class="go" type="button" id="hall-go">Continue</button>' +
        (canClose && current ? '<button class="x" type="button" id="hall-picker-close">Cancel</button>' : '') +
      '</div>' +
      '<div class="note">Bangladesh University of Engineering and Technology (BUET), Dhaka 1000.<br>You can change your hall later.</div>';
    document.body.appendChild(box);
    var sel = document.getElementById('hall-select'), go = document.getElementById('hall-go'), addr = document.getElementById('hall-addr');
    function update() {
      var h = find(sel.value);
      go.disabled = !ready(h);
      addr.textContent = h ? h.name + ', BUET, Dhaka 1000' : '';
    }
    sel.addEventListener('change', update);
    update();
    go.addEventListener('click', function () {
      var h = find(sel.value);
      if (!ready(h)) return;
      if (!current || current.code !== h.code) set(h.code);
      location.replace(location.pathname);              // reload without ?hall=
    });
    var close = document.getElementById('hall-picker-close');
    if (close) close.addEventListener('click', function () { box.parentNode.removeChild(box); });
  }
  document.addEventListener('DOMContentLoaded', function () {
    fill();
    if (!current) showPicker(false);
  });
})();
