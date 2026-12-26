/* @ds-bundle: {"format":4,"namespace":"Hardlight","components":[{"name":"Ground"},{"name":"Slab"},{"name":"Window"},{"name":"EmptyState"},{"name":"Button"},{"name":"Kbd"},{"name":"Field"},{"name":"Omnibar"},{"name":"Switch"},{"name":"Segmented"},{"name":"Tag"},{"name":"Signal"},{"name":"Tabs"},{"name":"ActivityRail"},{"name":"Diff"},{"name":"Message"},{"name":"Composer"},{"name":"ToolSteps"},{"name":"Gate"},{"name":"Meter"},{"name":"Readout"},{"name":"Scanline"},{"name":"Menu"},{"name":"Toast"},{"name":"Tooltip"},{"name":"Icons"}]} */
(function () {
  'use strict';
  var D = document;

  /* 24px grid, 1.5 stroke, square caps, mitred joins. Paths only, so stroke inherits. */
  var ICONS = {
    files: 'M6 3h8l4 4v14H6z M14 3v4h4',
    search: 'M10.5 4a6.5 6.5 0 1 0 0 13a6.5 6.5 0 1 0 0-13z M15.5 15.5L20 20',
    branch: 'M7 4v11 M7 15.5a2.5 2.5 0 1 0 0 5a2.5 2.5 0 1 0 0-5z M17 4.5a2.5 2.5 0 1 0 0 5a2.5 2.5 0 1 0 0-5z M17 9.5c0 4.5-10 2-10 6',
    run: 'M7 5l11 7l-11 7z',
    blocks: 'M4 13h7v7H4z M13 13h7v7h-7z M4 4h7v7H4z M16.5 3.5l4 4l-4 4l-4-4z',
    user: 'M12 4a4 4 0 1 0 0 8a4 4 0 1 0 0-8z M4.5 20c1-4 3.8-6 7.5-6s6.5 2 7.5 6',
    sliders: 'M4 7h9 M17 7h3 M15 4.5v5 M4 17h3 M11 17h9 M9 14.5v5',
    plus: 'M12 5v14 M5 12h14',
    attach: 'M8 12V7.5a4 4 0 0 1 8 0V16a2.5 2.5 0 0 1-5 0V8.5',
    mic: 'M9 3.5h6v10H9z M6 11v1a6 6 0 0 0 12 0v-1 M12 18v3',
    send: 'M12 19V5 M6 11l6-6l6 6',
    stop: 'M7 7h10v10H7z',
    x: 'M6.5 6.5l11 11 M17.5 6.5l-11 11',
    check: 'M5 12.5l4.5 4.5L19 7.5',
    down: 'M6.5 9.5l5.5 5.5l5.5-5.5',
    right: 'M9.5 6.5l5.5 5.5l-5.5 5.5',
    copy: 'M8.5 8.5h11v11h-11z M5 15.5V5h10.5',
    terminal: 'M4 5h16v14H4z M7.5 9l3 3l-3 3 M12.5 15h4.5',
    code: 'M6 3h8l4 4v14H6z M10.5 11.5l-2.5 2.5l2.5 2.5 M13.5 11.5l2.5 2.5l-2.5 2.5',
    undo: 'M9 6.5L5 10.5l4 4 M5 10.5h9.5a4.5 4.5 0 0 1 0 9H11',
    more: 'M5 11h2v2H5z M11 11h2v2h-2z M17 11h2v2h-2z',
    lock: 'M6 11h12v9H6z M9 11V8a3 3 0 0 1 6 0v3',
    layers: 'M12 4l8 4l-8 4l-8-4z M4 12.5l8 4l8-4 M4 16.5l8 4l8-4',
    clock: 'M12 4a8 8 0 1 0 0 16a8 8 0 1 0 0-16z M12 8v4.5l3 2',
    trash: 'M5 7h14 M9.5 7V4h5v3 M7 7l1 13h8l1-13',
    grid: 'M4 4h16v16H4z M4 12h16 M12 4v16',
    horizon: 'M3 16h18 M6.5 12.5a5.5 5.5 0 0 1 11 0 M5 19.5h14 M12 4v2.5',
    link: 'M10 14l4-4 M8.5 11.5L6.2 13.8a3 3 0 0 0 4 4l2.3-2.3 M15.5 12.5l2.3-2.3a3 3 0 0 0-4-4L11.5 8.5',
    globe: 'M12 4a8 8 0 1 0 0 16a8 8 0 1 0 0-16z M4 12h16 M12 4c2.5 2.5 3.5 5 3.5 8s-1 5.5-3.5 8c-2.5-2.5-3.5-5-3.5-8s1-5.5 3.5-8z'
  };

  function reducedMotion(el) {
    var host = el && el.closest ? el.closest('[data-motion]') : null;
    var a = host ? host.getAttribute('data-motion') : D.documentElement.getAttribute('data-motion');
    if (a === 'reduced') return true;
    if (a === 'full') return false;
    return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }

  function icons() {
    if (D.getElementById('hl-sprite')) return;
    var s = '<svg id="hl-sprite" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" style="position:absolute;width:0;height:0;overflow:hidden">';
    for (var k in ICONS) s += '<symbol id="hl-i-' + k + '" viewBox="0 0 24 24"><path d="' + ICONS[k] + '"/></symbol>';
    s += '</svg>';
    (D.body || D.documentElement).insertAdjacentHTML('afterbegin', s);
  }
  function icon(name, size) {
    var c = 'hl-icon' + (size === 20 ? ' is-20' : size === 12 ? ' is-12' : '');
    return '<svg class="' + c + '" aria-hidden="true"><use href="#hl-i-' + name + '"/></svg>';
  }

  function on(el, ev, fn, opt) { el.addEventListener(ev, fn, opt); return function () { el.removeEventListener(ev, fn, opt); }; }
  function qa(scope, sel) { return Array.prototype.slice.call((scope || D).querySelectorAll(sel)); }

  /* ---- Switch: button[role=switch].hl-switch ---- */
  function switchEl(el, onChange) {
    if (el.__hl) return el.__hl;
    on(el, 'click', function () {
      if (el.disabled || el.getAttribute('aria-disabled') === 'true') return;
      var v = el.getAttribute('aria-checked') !== 'true';
      el.setAttribute('aria-checked', String(v));
      if (onChange) onChange(v, el);
      el.dispatchEvent(new CustomEvent('hl-change', { bubbles: true, detail: { checked: v } }));
    });
    return (el.__hl = {
      set: function (v) { el.setAttribute('aria-checked', String(!!v)); },
      get checked() { return el.getAttribute('aria-checked') === 'true'; }
    });
  }

  /* ---- Roving radio group, shared by Segmented ---- */
  function seg(el, props) {
    if (el.__hl) return el.__hl;
    props = props || {};
    function getOpts() { return qa(el, '[role="radio"]'); }
    function isDisabled(o) { return !!(o.disabled || o.getAttribute('aria-disabled') === 'true'); }
    function getEnabled() { return getOpts().filter(function (o) { return !isDisabled(o); }); }
    function select(target, fire, focus) {
      var opts = getOpts();
      if (!opts.length) return;
      if (typeof target === 'number') target = opts[target];
      if (!target || opts.indexOf(target) === -1 || isDisabled(target)) return;
      opts.forEach(function (o) {
        var sel = o === target;
        o.setAttribute('aria-checked', String(sel));
        o.tabIndex = sel ? 0 : -1;
      });
      if (focus) target.focus();
      if (fire && props.onChange) props.onChange(target.getAttribute('data-value') || target.textContent.trim(), opts.indexOf(target));
    }
    var initEnabled = getEnabled();
    if (initEnabled.length) {
      var cur = initEnabled.find(function (o) { return o.getAttribute('aria-checked') === 'true'; }) || initEnabled[0];
      select(cur, false, false);
    } else {
      getOpts().forEach(function (o) { o.tabIndex = -1; });
    }
    on(el, 'click', function (e) {
      var o = e.target && e.target.closest ? e.target.closest('[role="radio"]') : null;
      if (!o || !el.contains(o) || isDisabled(o)) return;
      select(o, true, false);
    });
    on(el, 'keydown', function (e) {
      var o = e.target && e.target.closest ? e.target.closest('[role="radio"]') : null;
      if (!o || !el.contains(o)) return;
      var enabled = getEnabled();
      var n = enabled.length;
      if (!n) return;
      var i = enabled.indexOf(o), k = e.key, j = null;
      if (k === 'ArrowRight' || k === 'ArrowDown') j = i < 0 ? 0 : (i + 1) % n;
      else if (k === 'ArrowLeft' || k === 'ArrowUp') j = i <= 0 ? n - 1 : i - 1;
      else if (k === 'Home') j = 0; else if (k === 'End') j = n - 1;
      if (j !== null) { e.preventDefault(); select(enabled[j], true, true); }
    });
    return (el.__hl = {
      set: function (value, fire) {
        var opt = getOpts().find(function (o) { return o.getAttribute('data-value') === value; });
        if (opt && !isDisabled(opt)) select(opt, fire !== false, false);
      },
      get value() { var o = el.querySelector('[aria-checked="true"]'); return o ? (o.getAttribute('data-value') || o.textContent.trim()) : ''; }
    });
  }

  /* ---- Tabs: [role=tablist].hl-tabs ---- */
  function tabs(el, props) {
    if (el.__hl) return el.__hl;
    props = props || {};
    function getList() { return qa(el, '[role="tab"]'); }
    function show(i, focus, fire) {
      var list = getList();
      if (!list.length) return;
      i = Math.max(0, Math.min(list.length - 1, i));
      list.forEach(function (t, j) {
        var sel = i === j;
        t.setAttribute('aria-selected', String(sel));
        t.tabIndex = sel ? 0 : -1;
        var p = t.getAttribute('aria-controls') && D.getElementById(t.getAttribute('aria-controls'));
        if (p) p.hidden = !sel;
      });
      if (focus) list[i].focus();
      if (fire !== false && props.onChange) props.onChange(list[i], i);
    }
    var initList = getList();
    if (initList.length) {
      var cur = Math.max(0, initList.findIndex(function (t) { return t.getAttribute('aria-selected') === 'true'; }));
      show(cur, false, false);
    }
    on(el, 'click', function (e) {
      var t = e.target && e.target.closest ? e.target.closest('[role="tab"]') : null;
      if (!t || !el.contains(t)) return;
      var list = getList();
      if (!list.length) return;
      var i = list.indexOf(t);
      if (i === -1) return;
      if (e.target.closest('.hl-tab__close')) { t.dispatchEvent(new CustomEvent('hl-close', { bubbles: true, detail: { index: i } })); return; }
      show(i, false);
    });
    on(el, 'keydown', function (e) {
      var t = e.target && e.target.closest ? e.target.closest('[role="tab"]') : null;
      if (!t || !el.contains(t)) return;
      var list = getList();
      var n = list.length;
      if (!n) return;
      var i = list.indexOf(t);
      if (i === -1) return;
      var j = null;
      if (e.key === 'ArrowRight') j = (i + 1) % n;
      else if (e.key === 'ArrowLeft') j = (i - 1 + n) % n;
      else if (e.key === 'Home') j = 0;
      else if (e.key === 'End') j = n - 1;
      else if (e.key === 'Delete' && t.querySelector('.hl-tab__close')) { e.preventDefault(); t.dispatchEvent(new CustomEvent('hl-close', { bubbles: true, detail: { index: i } })); }
      if (j !== null) { e.preventDefault(); show(j, true); }
    });
    return (el.__hl = { select: function (i) { show(i, false); } });
  }

  /* ---- Menu: trigger[aria-haspopup=menu][aria-controls] + .hl-menu[role=menu] ---- */
  var openMenu = null;
  function closePopups(returnFocus) { if (openMenu) openMenu.close(returnFocus); }
  function menu(trigger, m, props) {
    if (trigger.__hl) return trigger.__hl;
    props = props || {};
    var items = function () { return qa(m, '[role^="menuitem"]:not(:disabled)'); };
    var offs = [];
    function place() {
      var r = trigger.getBoundingClientRect(), w = m.offsetWidth, h = m.offsetHeight;
      var left = (props.align === 'end') ? r.right - w : r.left;
      left = Math.max(8, Math.min(left, innerWidth - w - 8));
      var top = r.bottom + 6;
      if (top + h > innerHeight - 8 && r.top - h - 6 > 8) top = r.top - h - 6;
      m.style.left = left + 'px'; m.style.top = top + 'px';
    }
    function open(focusLast) {
      if (openMenu && openMenu !== api) openMenu.close(false);
      m.hidden = false; place();
      m.classList.remove('is-open');
      requestAnimationFrame(function () { if (!m.hidden) m.classList.add('is-open'); });
      trigger.setAttribute('aria-expanded', 'true');
      openMenu = api;
      var it = items(), n = it.length;
      if (n) it[focusLast ? n - 1 : 0].focus();
      offs.push(on(D, 'pointerdown', function (e) { if (!m.contains(e.target) && !trigger.contains(e.target)) close(false); }, true));
      offs.push(on(window, 'resize', function () { close(false); }));
      offs.push(on(window, 'scroll', function (e) { if (!e.target || !e.target.nodeType || !m.contains(e.target)) close(false); }, true));
    }
    function close(ret) {
      if (m.hidden) return;
      m.hidden = true; m.classList.remove('is-open'); trigger.setAttribute('aria-expanded', 'false');
      offs.forEach(function (f) { f(); }); offs = [];
      if (openMenu === api) openMenu = null;
      if (ret !== false) trigger.focus();
    }
    on(trigger, 'click', function () { m.hidden ? open(false) : close(true); });
    on(trigger, 'keydown', function (e) {
      if (e.key === 'ArrowDown') { e.preventDefault(); open(false); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); open(true); }
    });
    on(m, 'keydown', function (e) {
      var it = items(), i = it.indexOf(D.activeElement), n = it.length;
      if (e.key === 'Escape') { e.preventDefault(); close(true); return; }
      if (e.key === 'Tab') { close(false); return; }
      if (!n) return;
      if (e.key === 'ArrowDown') { e.preventDefault(); it[(i + 1) % n].focus(); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); it[i <= 0 ? n - 1 : i - 1].focus(); }
      else if (e.key === 'Home') { e.preventDefault(); it[0].focus(); }
      else if (e.key === 'End') { e.preventDefault(); it[n - 1].focus(); }
      else if (e.key.length === 1 && e.key !== ' ' && !e.ctrlKey && !e.metaKey && !e.altKey) {
        var ch = e.key.toLowerCase();
        for (var k = 1; k <= n; k++) { var c = it[(i + k) % n]; if (c.textContent.trim().toLowerCase().indexOf(ch) === 0) { c.focus(); break; } }
      }
    });
    on(m, 'click', function (e) {
      var it = e.target && e.target.closest ? e.target.closest('[role^="menuitem"]') : null;
      if (!it || !m.contains(it) || it.disabled || it.getAttribute('aria-disabled') === 'true') return;
      if (it.getAttribute('role') === 'menuitemcheckbox') it.setAttribute('aria-checked', String(it.getAttribute('aria-checked') !== 'true'));
      if (it.getAttribute('role') === 'menuitemradio') {
        var grp = it.closest('[role="group"]');
        var scope = grp && m.contains(grp) ? grp : m;
        qa(scope, '[role="menuitemradio"]').forEach(function (r) { r.setAttribute('aria-checked', String(r === it)); });
      }
      if (props.onSelect) props.onSelect(it);
      close(true);
    });
    m.hidden = true;
    var api = { open: function () { open(false); }, close: close };
    return (trigger.__hl = api);
  }

  /* ---- Tooltips: any element with data-tip (and optional data-tip-kbd) ---- */
  var tipEl = null, tipFor = null, tipsOn = false, hideTimer = null, addedDesc = false;
  function tooltips() {
    if (tipsOn) return; tipsOn = true;
    function cancelHide() { if (hideTimer) { clearTimeout(hideTimer); hideTimer = null; } }
    function clearDesc() {
      if (tipFor && addedDesc) {
        var cur = (tipFor.getAttribute('aria-describedby') || '').trim();
        var next = cur ? cur.split(/\s+/).filter(function (id) { return id !== 'hl-tip'; }) : [];
        if (next.length) tipFor.setAttribute('aria-describedby', next.join(' '));
        else tipFor.removeAttribute('aria-describedby');
      }
      addedDesc = false;
    }
    function hide() { cancelHide(); if (tipEl) tipEl.hidden = true; clearDesc(); tipFor = null; }
    function scheduleHide() { cancelHide(); hideTimer = setTimeout(hide, 120); }
    function show(t) {
      cancelHide();
      var txt = t.getAttribute('data-tip'); if (!txt) return;
      if (tipFor && tipFor !== t) clearDesc();
      if (!tipEl) {
        tipEl = D.createElement('div'); tipEl.className = 'hl-tip'; tipEl.setAttribute('role', 'tooltip'); tipEl.id = 'hl-tip';
        D.body.appendChild(tipEl);
        on(tipEl, 'pointerenter', cancelHide);
        on(tipEl, 'pointerleave', scheduleHide);
      }
      var k = t.getAttribute('data-tip-kbd');
      tipEl.innerHTML = '';
      tipEl.appendChild(D.createTextNode(txt));
      if (k) k.split(' ').forEach(function (x) { var s = D.createElement('span'); s.className = 'hl-kbd'; s.textContent = x; tipEl.appendChild(s); });
      tipEl.hidden = false;
      if (tipFor !== t) {
        tipFor = t;
        var prev = (t.getAttribute('aria-describedby') || '').trim();
        var tokens = prev ? prev.split(/\s+/) : [];
        if (tokens.indexOf('hl-tip') === -1) {
          tokens.push('hl-tip');
          t.setAttribute('aria-describedby', tokens.join(' '));
          addedDesc = true;
        } else {
          addedDesc = false;
        }
      }
      var r = t.getBoundingClientRect(), w = tipEl.offsetWidth, h = tipEl.offsetHeight;
      var place = t.getAttribute('data-tip-place') || 'top';
      var x, y;
      if (place === 'right') {
        x = r.right + 8;
        if (r.right + 8 + w > innerWidth - 4 && r.left - 8 - w >= 4) x = r.left - 8 - w;
        y = r.top + r.height / 2 - h / 2;
      } else {
        x = r.left + r.width / 2 - w / 2;
        y = place === 'bottom' ? r.bottom + 8 : r.top - h - 8;
        if (y < 4) y = r.bottom + 8;
      }
      tipEl.style.left = Math.max(4, Math.min(x, innerWidth - w - 4)) + 'px';
      tipEl.style.top = Math.max(4, Math.min(y, innerHeight - h - 4)) + 'px';
    }
    on(D, 'pointerover', function (e) {
      if (tipEl && e.target && e.target.nodeType && tipEl.contains(e.target)) { cancelHide(); return; }
      var t = e.target && e.target.closest ? e.target.closest('[data-tip]') : null;
      if (t) { cancelHide(); if (t !== tipFor) show(t); }
      else if (tipFor) scheduleHide();
    });
    on(D, 'pointerout', function (e) { if (!e.relatedTarget && tipFor) scheduleHide(); });
    on(D, 'focusin', function (e) { var t = e.target && e.target.closest ? e.target.closest('[data-tip]') : null; if (t) show(t); });
    on(D, 'focusout', function (e) {
      if (tipEl && e.relatedTarget && e.relatedTarget.nodeType && tipEl.contains(e.relatedTarget)) return;
      hide();
    });
    on(D, 'keydown', function (e) { if (e.key === 'Escape') hide(); });
    on(D, 'pointerdown', function (e) {
      if (tipEl && e.target && e.target.nodeType && tipEl.contains(e.target)) return;
      hide();
    });
  }

  /* ---- Toast ---- */
  var GLYPH = { done: 'done', run: 'run', wait: 'wait', fail: 'fail', info: 'info' };
  function toast(message, props) {
    props = props || {};
    var host = D.querySelector('.hl-toasts');
    if (!host) { host = D.createElement('div'); host.className = 'hl-toasts'; D.body.appendChild(host); }
    var polite = host.querySelector('.hl-toasts__polite');
    if (!polite) {
      polite = D.createElement('div'); polite.className = 'hl-toasts__polite';
      polite.setAttribute('role', 'status'); polite.setAttribute('aria-live', 'polite');
      host.appendChild(polite);
    }
    var alertBox = host.querySelector('.hl-toasts__alert');
    if (!alertBox) {
      alertBox = D.createElement('div'); alertBox.className = 'hl-toasts__alert';
      alertBox.setAttribute('role', 'alert'); alertBox.setAttribute('aria-live', 'assertive');
      host.appendChild(alertBox);
    }
    var t = D.createElement('div');
    var tone = GLYPH[props.tone] || 'done';
    t.className = 'hl-toast'; t.setAttribute('data-tone', tone);
    t.innerHTML = '<i class="hl-glyph" data-tone="' + tone + '" aria-hidden="true"></i><span class="hl-toast__msg"></span>';
    t.querySelector('.hl-toast__msg').textContent = message;
    var timer = null, dismissed = false;
    var duration = props.ms === 0 ? 0 : (props.ms || (props.action ? 8000 : 5000));
    var remaining = duration, startedAt = 0, hovered = false, focused = false;
    function dismiss() {
      if (dismissed) return;
      dismissed = true;
      clearTimeout(timer); timer = null;
      if (reducedMotion(t)) { t.remove(); return; }
      t.classList.add('is-leaving'); setTimeout(function () { t.remove(); }, 240);
    }
    function startTimer(ms) {
      if (!duration || dismissed) return;
      clearTimeout(timer);
      remaining = ms;
      startedAt = Date.now();
      timer = setTimeout(dismiss, remaining);
    }
    function pauseTimer() {
      if (!timer) return;
      clearTimeout(timer); timer = null;
      remaining = Math.max(0, remaining - (Date.now() - startedAt));
    }
    function maybeResume() {
      if (!duration || dismissed || hovered || focused) return;
      startTimer(Math.max(1500, remaining));
    }
    if (duration) {
      on(t, 'pointerenter', function () { hovered = true; pauseTimer(); });
      on(t, 'pointerleave', function () { hovered = false; maybeResume(); });
      on(t, 'focusin', function () { focused = true; pauseTimer(); });
      on(t, 'focusout', function (e) {
        if (e.relatedTarget && e.relatedTarget.nodeType && t.contains(e.relatedTarget)) return;
        focused = false;
        maybeResume();
      });
    }
    if (props.action) {
      var b = D.createElement('button');
      b.className = 'hl-btn hl-btn--ghost is-sm'; b.type = 'button'; b.textContent = props.action;
      on(b, 'click', function () { dismiss(); if (props.onAction) props.onAction(); });
      t.appendChild(b);
    }
    var x = D.createElement('button');
    x.className = 'hl-btn hl-btn--ghost hl-btn--icon is-sm'; x.type = 'button'; x.setAttribute('aria-label', 'Dismiss');
    x.innerHTML = icon('x', 12);
    on(x, 'click', dismiss);
    t.appendChild(x);
    (tone === 'fail' ? alertBox : polite).appendChild(t);
    if (duration) startTimer(duration);
    return dismiss;
  }

  /* ---- Meter: .hl-meter with data-max, data-value, data-warn ---- */
  function fmtK(v) { return v >= 1000 ? (Math.round(v / 100) / 10) + 'k' : String(v); }
  function meter(el, props) {
    if (el.__hl) return el.__hl;
    props = props || {};
    var rawMax = props.max != null ? +props.max : +(el.getAttribute('data-max') || 100);
    var max = (isFinite(rawMax) && rawMax > 0) ? rawMax : 100;
    var rawWarn = props.warnAt != null ? +props.warnAt : (el.hasAttribute('data-warn') ? +el.getAttribute('data-warn') : 0.8);
    var warnAt = isFinite(rawWarn) ? rawWarn : 0.8;
    var rawN = props.cells != null ? +props.cells : +(el.getAttribute('data-cells') || 24);
    var n = Math.max(1, isFinite(rawN) && rawN > 0 ? Math.round(rawN) : 24);
    var fmt = props.format || function (v, m) { return fmtK(v) + ' / ' + fmtK(m); };
    var box = el.querySelector('.hl-meter__cells');
    if (!box) {
      box = D.createElement('div'); box.className = 'hl-meter__cells';
      var top = el.querySelector('.hl-meter__top');
      if (top) top.after(box); else el.insertBefore(box, el.firstChild);
    }
    box.style.setProperty('--cells', n); box.setAttribute('aria-hidden', 'true');
    box.innerHTML = new Array(n + 1).join('<i class="hl-meter__cell"></i>');
    var cells = qa(box, '.hl-meter__cell');
    var out = el.querySelector('.hl-meter__value');
    var value = 0;
    el.setAttribute('role', 'meter'); el.setAttribute('aria-valuemin', '0'); el.setAttribute('aria-valuemax', String(max));
    function set(v) {
      var num = +v;
      value = Math.max(0, Math.min(max, isFinite(num) ? num : 0)); var f = value / max, lit = Math.round(f * n);
      cells.forEach(function (c, i) { c.classList.toggle('is-on', i < lit - 1); c.classList.toggle('is-head', i === lit - 1); });
      el.classList.toggle('is-warn', f >= warnAt);
      el.setAttribute('aria-valuenow', String(value));
      el.setAttribute('aria-valuetext', fmt(value, max));
      if (out) out.textContent = fmt(value, max);
      if (props.onChange) props.onChange(value, f);
    }
    set(props.value != null ? props.value : +(el.getAttribute('data-value') || 0));
    return (el.__hl = { set: set, get value() { return value; }, get max() { return max; } });
  }

  /* ---- Scanline ---- */
  function scan(el) {
    var f = el.querySelector('.hl-scan__fill');
    return {
      set: function (v) {
        if (!f) { f = D.createElement('i'); f.className = 'hl-scan__fill'; el.appendChild(f); }
        var c = Math.max(0, Math.min(1, isFinite(+v) ? +v : 0));
        el.classList.remove('is-sweep');
        el.style.setProperty('--v', c);
        el.setAttribute('aria-valuemin', '0');
        el.setAttribute('aria-valuemax', '100');
        el.setAttribute('aria-valuenow', String(Math.round(c * 100)));
      },
      sweep: function () {
        el.classList.add('is-sweep');
        el.removeAttribute('aria-valuenow');
        if (f) f.remove();
        f = null;
      }
    };
  }

  /* ---- Ignite: trace an entity's edge on as it arrives ---- */
  function ignite(el) {
    if (reducedMotion(el)) return;
    if (el.__hlIgniteEnd) { el.removeEventListener('animationend', el.__hlIgniteEnd); el.__hlIgniteEnd = null; }
    el.classList.remove('is-igniting');
    var onEnd = function (e) {
      if (e.target === el) {
        el.classList.remove('is-igniting');
        el.removeEventListener('animationend', onEnd);
        if (el.__hlIgniteEnd === onEnd) el.__hlIgniteEnd = null;
      }
    };
    el.__hlIgniteEnd = onEnd;
    el.addEventListener('animationend', onEnd);
    requestAnimationFrame(function () { el.classList.add('is-igniting'); });
  }

  /* ---- Stream: write agent text word by word ---- */
  function stream(el, text, props) {
    props = props || {};
    var words = text.split(/(\s+)/), i = 0, stopped = false, caret = D.createElement('span');
    caret.className = 'hl-caret'; caret.setAttribute('aria-hidden', 'true');
    el.textContent = ''; el.appendChild(caret);
    if (reducedMotion(el)) { el.textContent = text; if (props.onDone) props.onDone(); return { stop: function () {} }; }
    (function tick() {
      if (stopped) return;
      if (i >= words.length) { caret.remove(); if (props.onDone) props.onDone(); return; }
      caret.before(D.createTextNode(words[i++]));
      setTimeout(tick, props.speed || 38);
    })();
    return { stop: function () { stopped = true; caret.remove(); } };
  }

  /* ---- Theme: glass (dark) or frost (light), or follow the device ---- */
  var themeMq = window.matchMedia ? window.matchMedia('(prefers-color-scheme: light)') : null, themeFollow = false;
  function applySystem() { D.documentElement.setAttribute('data-theme', themeMq && themeMq.matches ? 'frost' : 'glass'); }
  if (themeMq && themeMq.addEventListener) themeMq.addEventListener('change', function () { if (themeFollow) applySystem(); });
  var theme = {
    set: function (mode) {
      themeFollow = mode === 'system';
      if (themeFollow) applySystem(); else D.documentElement.setAttribute('data-theme', mode === 'frost' ? 'frost' : 'glass');
    },
    get: function () { return D.documentElement.getAttribute('data-theme') === 'frost' ? 'frost' : 'glass'; },
    toggle: function () { theme.set(theme.get() === 'frost' ? 'glass' : 'frost'); }
  };

  var btnGuardOn = false;
  function guardButtons() {
    if (btnGuardOn) return;
    btnGuardOn = true;
    on(D, 'click', function (e) {
      if (e.target && e.target.closest && e.target.closest('.hl-btn.is-busy, .hl-btn[aria-disabled="true"]')) {
        e.preventDefault();
        e.stopImmediatePropagation();
      }
    }, true);
  }

  /* Optional satin (`hl-satin`) gives where the pointer is. */
  on(D, 'pointermove', satin, { passive: true });
  on(D, 'pointerdown', satin, { passive: true });
  function satin(e) {
    var el = e.target && e.target.closest && e.target.closest('.hl-satin');
    if (!el) return;
    var r = el.getBoundingClientRect();
    el.style.setProperty('--hl-px', (e.clientX - r.left).toFixed(1) + 'px');
    el.style.setProperty('--hl-py', (e.clientY - r.top).toFixed(1) + 'px');
  }

  function init(scope) {
    scope = scope || D;
    icons(); tooltips(); guardButtons();
    var made = [];
    qa(scope, '.hl-switch[role="switch"]').forEach(function (el) { made.push(switchEl(el)); });
    qa(scope, '.hl-seg[role="radiogroup"]').forEach(function (el) { made.push(seg(el)); });
    qa(scope, '.hl-tabs[role="tablist"]').forEach(function (el) { made.push(tabs(el)); });
    qa(scope, '.hl-meter[data-max]').forEach(function (el) { made.push(meter(el)); });
    qa(scope, '[aria-haspopup="menu"][aria-controls]').forEach(function (t) {
      var m = D.getElementById(t.getAttribute('aria-controls')); if (m) made.push(menu(t, m, { align: t.getAttribute('data-align') || 'start' }));
    });
    return made;
  }

  window.Hardlight = {
    iconNames: Object.keys(ICONS),
    theme: theme,
    reducedMotion: reducedMotion,
    icons: icons, icon: icon, init: init, closePopups: closePopups,
    switch: switchEl, segmented: seg, tabs: tabs, menu: menu, tooltips: tooltips, toast: toast,
    meter: meter, scan: scan, scanline: scan, ignite: ignite, stream: stream
  };

  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', icons); else icons();
})();
