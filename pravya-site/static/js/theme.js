/* Pravya Industries: light / dark theme. Load inside <head> on every page. */
(function () {
  var root = document.documentElement, theme = 'light';
  try { if (localStorage.getItem('pravya-theme') === 'dark') theme = 'dark'; } catch (e) {}
  root.setAttribute('data-theme', theme);

  var L = 'html[data-theme="light"] ', D = 'html[data-theme="dark"] ';
  function rule(prefix, selectors, css) {
    return selectors.split(',').map(function (s) { return prefix + s; }).join(',') + '{' + css + '}';
  }

  var css = [
    /* ---------- LIGHT: no dark blocks ---------- */
    rule(L, '.topbar', 'background:#E8EEF6;color:#33445C'),
    rule(L, '.topbar a:hover', 'color:#0C2542'),
    rule(L, '.hero', 'color:#12365E;background:linear-gradient(90deg,rgba(244,247,251,.96) 30%,rgba(244,247,251,.6)),url(static/images/hero.jpg) center/cover no-repeat,#EEF3F9'),
    rule(L, '.hero::before', 'opacity:.25'),
    rule(L, '.hero h1,.page-hero h1,.cta h2,.quote h2,.dark h2,.footer h4', 'color:#12365E'),
    rule(L, '.hero p.sub,.hero small,.page-hero p,.page-hero p.crumbs,.cta p,.quote p,.dark .head p,.note2', 'color:#4A5768'),
    rule(L, '.page-hero,.cta,.quote,.section.dark', 'background:#EAF0F7;color:#16202B'),
    rule(L, '.footer', 'background:#F1F4F8;color:#4A5768;border-top:1px solid #DCE2E8'),
    rule(L, '.footer a:hover,.crumbs a:hover', 'color:#12365E'),
    rule(L, '.fbot', 'border-color:#DCE2E8'),
    rule(L, '.btn-ghost', 'border-color:#12365E;color:#12365E'),
    rule(L, '.btn-ghost:hover', 'background:#12365E;color:#fff'),
    rule(L, '.stage', 'background:#EEF2F6'),
    rule(L, '.cap', 'background:rgba(255,255,255,.92);color:#16202B'),
    rule(L, '.card .media', 'background:#E3EAF3'),
    rule(L, '.card .media::before', 'color:#5B6579'),
    rule(L, 'form', 'border:1px solid #DCE2E8'),

    /* ---------- DARK ---------- */
    'html[data-theme="dark"]{color-scheme:dark;--ink:#E6ECF4;--muted:#A7B4C6;--line:#27364D}',
    rule(D, 'body', 'background:#0B1422;color:#E6ECF4'),
    rule(D, '.site-header,.nav,.stats,.stats-grid,.section.alt,.marquee', 'background:#101C2E;border-color:#27364D'),
    rule(D, '.card,form,details,.fbtn', 'background:#14233A;border-color:#27364D;color:#E6ECF4'),
    rule(D, '.inds span', 'background:#14233A'),
    rule(D, 'h1,h2,h3,summary,label,.cinfo b', 'color:#F1F5FB'),
    rule(D, '.stat b,.link,.spec:not(table)', 'color:#8AB8F0'),
    rule(D, '.btn-line', 'border-color:#8AB8F0;color:#8AB8F0'),
    rule(D, '.btn-line:hover,.fbtn.on,.fbtn:hover', 'background:#1F6FD6;color:#fff'),
    rule(D, '.steps li::before', 'background:#1F6FD6;color:#fff'),
    rule(D, 'input,select,textarea', 'background:#0B1422;border-color:#3A4B66;color:#E6ECF4'),
    rule(D, '.nav-toggle span', 'background:#E6ECF4'),
    rule(D, '.fchip', 'background:transparent;padding-left:0'),

    /* ---------- toggle button ---------- */
    '.theme-btn{position:relative;flex:none;margin-left:auto;width:74px;height:34px;padding:0;border:0;border-radius:99px;cursor:pointer;background:#ECECEA;box-shadow:inset 0 2px 6px rgba(0,0,0,.18),0 1px 0 #fff;transition:background .3s}',
    '.theme-btn svg{position:absolute;top:7px;width:20px;height:20px;fill:#FFC64D;transition:opacity .3s}',
    '.theme-btn .sun{left:10px;stroke:#FFC64D;stroke-width:2;stroke-linecap:round}',
    '.theme-btn .moon{right:10px;opacity:0}',
    '.theme-btn i{position:absolute;top:0;left:40px;width:34px;height:34px;border-radius:50%;background:linear-gradient(145deg,#fff,#DDDDDA);box-shadow:0 3px 8px rgba(0,0,0,.3),inset 0 0 0 4px rgba(255,255,255,.6);transition:left .3s}',
    'html[data-theme="dark"] .theme-btn{background:#3A3A3A;box-shadow:inset 0 2px 6px rgba(0,0,0,.5)}',
    'html[data-theme="dark"] .theme-btn i{left:0}',
    'html[data-theme="dark"] .theme-btn .sun{opacity:0}',
    'html[data-theme="dark"] .theme-btn .moon{opacity:1}',
    '.hright .theme-btn{margin-left:0}',
    '@media (prefers-reduced-motion:reduce){.theme-btn,.theme-btn *{transition:none}}'
  ].join('\n');

  var style = document.createElement('style');
  style.textContent = css;

  document.addEventListener('DOMContentLoaded', function () {
    document.head.appendChild(style); /* added last so it overrides page styles */

    var header = document.querySelector('.hin');
    if (!header) return;
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'theme-btn';

    btn.setAttribute('role', 'switch');
    btn.setAttribute('aria-label', 'Dark theme');
    btn.innerHTML =
      '<svg class="sun" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="5"/>' +
      '<path d="M12 1.5v3M12 19.5v3M1.5 12h3M19.5 12h3M4.6 4.6l2.1 2.1M17.3 17.3l2.1 2.1M4.6 19.4l2.1-2.1M17.3 6.7l2.1-2.1"/></svg>' +
      '<svg class="moon" viewBox="0 0 24 24" aria-hidden="true"><path d="M11 3a9 9 0 1 0 10 12A8 8 0 0 1 11 3z"/>' +
      '<path d="M18 3l1.1 2.6 2.7.3-2 1.8.6 2.7-2.4-1.4-2.4 1.4.6-2.7-2-1.8 2.7-.3z"/></svg><i></i>';

    function label() {
      var dark = root.getAttribute('data-theme') === 'dark';
      btn.setAttribute('aria-checked', dark);
      /* dark theme uses the second logo (header and footer) */
      document.querySelectorAll('.logo img, .fchip img').forEach(function (img) {
        img.src = 'static/images/' + (dark ? 'pravya_logo2.png' : 'pravya_logo.png');
      });
    }
    btn.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('pravya-theme', next); } catch (e) {}
      label();
      document.dispatchEvent(new Event('themechange'));
    });
    label();

    var right = header.querySelector('.hright');
    if (right) right.insertBefore(btn, right.firstChild);
    else header.insertBefore(btn, header.querySelector('.nav-toggle'));
    document.dispatchEvent(new Event('themechange')); /* repaint the 3D rack */
  });
})();