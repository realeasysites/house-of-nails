(function () {
  'use strict';
  var d = document, root = d.documentElement;

  requestAnimationFrame(function () { requestAnimationFrame(function () { root.classList.add('is-ready'); }); });

  // Close the phone menu after choosing a section.
  var mnav = d.querySelector('.mnav');
  if (mnav) mnav.addEventListener('click', function (e) { if (e.target.closest('a')) mnav.removeAttribute('open'); });

  // Mark today's row in the hours table (salon time).
  try {
    var today = new Date().toLocaleDateString('en-US', { weekday: 'long', timeZone: 'America/New_York' });
    var row = d.querySelector('.hours tr[data-day="' + today + '"]');
    if (row) row.classList.add('is-today');
  } catch (e) {}

  // Menu tabs (without JS every category simply shows, one after another).
  var tabs = Array.prototype.slice.call(d.querySelectorAll('.menu-tabs [role="tab"]'));
  function select(tab, focus) {
    tabs.forEach(function (t) {
      var on = t === tab;
      t.setAttribute('aria-selected', on);
      t.tabIndex = on ? 0 : -1;
      var panel = d.getElementById(t.getAttribute('aria-controls'));
      if (on) panel.removeAttribute('data-hidden'); else panel.setAttribute('data-hidden', '');
    });
    if (focus) tab.focus();
    tab.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  }
  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () { select(t); });
    t.addEventListener('keydown', function (e) {
      var n = e.key === 'ArrowRight' ? i + 1 : e.key === 'ArrowLeft' ? i - 1 : null;
      if (n === null) return;
      e.preventDefault();
      select(tabs[(n + tabs.length) % tabs.length], true);
    });
  });

  // Party & group request.
  var form = d.getElementById('group-form');
  if (!form) return;
  var status = form.querySelector('.form-status');
  var button = form.querySelector('button[type="submit"]');

  function clearErrors() {
    form.querySelectorAll('.has-error').forEach(function (el) { el.classList.remove('has-error'); });
    form.querySelectorAll('.err').forEach(function (el) { el.textContent = ''; });
    form.querySelectorAll('[aria-invalid]').forEach(function (el) { el.removeAttribute('aria-invalid'); });
  }
  function showErrors(fields) {
    var first = null;
    Object.keys(fields || {}).forEach(function (name) {
      var input = form.elements[name];
      var err = d.getElementById('err-' + name);
      if (!input || !err) return;
      err.textContent = fields[name];
      input.setAttribute('aria-invalid', 'true');
      input.closest('.f').classList.add('has-error');
      if (!first) first = input;
    });
    if (first) first.focus();
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    clearErrors();
    status.classList.remove('is-error');

    var data = {};
    new FormData(form).forEach(function (v, k) {
      if (k === 'services') (data.services = data.services || []).push(v);
      else data[k] = v;
    });

    var local = {};
    var digits = (data.phone || '').replace(/\D/g, '');
    var email = (data.email || '').trim();
    if (!data.name || data.name.trim().length < 2) local.name = 'Enter your name.';
    if (digits && digits.length < 10) local.phone = 'Enter a 10-digit phone number.';
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) local.email = 'Check this email address.';
    if (!digits && !email) local.phone = 'Add a phone number (or an email) so we can reach you.';
    if (Object.keys(local).length) { showErrors(local); status.textContent = 'Check the highlighted fields.'; status.classList.add('is-error'); return; }

    button.disabled = true;
    status.textContent = 'Sending…';

    fetch('/api/inquiry', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) })
      .then(function (r) { return r.json().then(function (j) { return { ok: r.ok, body: j }; }); })
      .then(function (res) {
        if (!res.ok) {
          showErrors(res.body.fields);
          status.textContent = res.body.error || 'Your request didn’t send. Try again, or give us a call.';
          status.classList.add('is-error');
          button.disabled = false;
          return;
        }
        form.classList.add('is-sent');
        var first = (data.name || '').trim().split(' ')[0];
        status.textContent = 'Thank you, ' + first + '! Your request is in. We’ll reach out soon to line up your group.';
        form.scrollIntoView({ behavior: 'smooth', block: 'center' });
      })
      .catch(function () {
        status.textContent = 'Your request didn’t send because the connection dropped. Try again, or give us a call.';
        status.classList.add('is-error');
        button.disabled = false;
      });
  });
})();
