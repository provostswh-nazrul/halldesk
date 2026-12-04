// Which hall this phone uses. The first time, the person picks their hall from the list (config.js);
// it is remembered on the phone. A link with ?hall=CODE (e.g. from an email) picks that hall.
// The chosen hall's server address goes to window.SWH_CONFIG.apiUrl, which api.js uses.
(function () {
  var KEY = 'halldesk_hall';
  var halls = window.HALLDESK_HALLS || [];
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

  function showPicker(canClose) {
    var old = document.getElementById('hall-picker');
    if (old) old.parentNode.removeChild(old);
    var box = document.createElement('div');
    box.id = 'hall-picker';
    box.innerHTML =
      '<style>#hall-picker{position:fixed;inset:0;z-index:100;background:var(--bg,#f4f6f8);overflow:auto;' +
      'padding:max(24px,calc(env(safe-area-inset-top) + 16px)) 16px 24px;font:15px/1.5 -apple-system,"Segoe UI",Roboto,Arial,sans-serif;color:var(--text,#1d2330)}' +
      '#hall-picker .in{max-width:520px;margin:0 auto}#hall-picker h2{margin:0 0 4px;font-size:20px}' +
      '#hall-picker p{margin:0 0 14px;color:var(--muted,#5d6776);font-size:14px}' +
      '#hall-picker button.h{display:flex;justify-content:space-between;align-items:center;width:100%;text-align:left;margin:0 0 8px;' +
      'padding:13px 14px;border:1px solid var(--line,#e1e5ea);border-radius:12px;background:var(--card,#fff);color:inherit;font:inherit;font-weight:600;cursor:pointer}' +
      '#hall-picker button.h.on{border-color:var(--brand,#137f78);box-shadow:0 0 0 2px var(--brand,#137f78) inset}' +
      '#hall-picker button.h:disabled{opacity:.55;cursor:default;font-weight:400}#hall-picker small{font-weight:400;color:var(--muted,#5d6776)}' +
      '#hall-picker .x{background:none;border:0;color:var(--brand,#137f78);font:inherit;font-weight:600;padding:8px 0;cursor:pointer}</style>' +
      '<div class="in"><h2>Choose your hall</h2><p>Bangladesh University of Engineering and Technology (BUET), Dhaka 1000. ' +
      'You can change it later.</p>' +
      halls.map(function (h) {
        var ok = ready(h);
        return '<button class="h' + (current && current.code === h.code ? ' on' : '') + '" type="button" data-code="' + esc(h.code) + '"' +
          (ok ? '' : ' disabled') + '><span>' + esc(h.name) + '</span>' + (ok ? '' : '<small>not set up yet</small>') + '</button>';
      }).join('') +
      (canClose && current ? '<button class="x" type="button" id="hall-picker-close">Cancel</button>' : '') + '</div>';
    document.body.appendChild(box);
    box.addEventListener('click', function (e) {
      var b = e.target.closest('button.h');
      if (b && !b.disabled) {
        var code = b.getAttribute('data-code');
        if (!current || current.code !== code) set(code);
        location.replace(location.pathname);           // reload without ?hall=
        return;
      }
      if (e.target.id === 'hall-picker-close') box.parentNode.removeChild(box);
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    fill();
    if (!current) showPicker(false);
  });
})();
