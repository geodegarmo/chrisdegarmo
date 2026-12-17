/* Site behaviour: mobile menu, image lightbox, project tag filter. No dependencies. */
(function () {
  'use strict';

  var doc = document;
  var root = doc.documentElement;

  var ICONS = {
    close: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" d="M6 6l12 12M18 6L6 18"/></svg>',
    prev: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M15 5l-7 7 7 7"/></svg>',
    next: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7"/></svg>'
  };

  /* ---------------------------------------------------------------- menu */
  function initNav() {
    var toggle = doc.querySelector('.nav-toggle');
    var nav = doc.getElementById('site-nav');
    if (!toggle || !nav) return;

    function setOpen(open) {
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      root.classList.toggle('nav-open', open);
    }

    toggle.addEventListener('click', function () {
      setOpen(toggle.getAttribute('aria-expanded') !== 'true');
    });

    doc.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        setOpen(false);
        toggle.focus();
      }
    });

    doc.addEventListener('click', function (e) {
      if (toggle.getAttribute('aria-expanded') !== 'true') return;
      if (e.target.closest('.site-nav a') || !e.target.closest('.site-header')) setOpen(false);
    });

    var wide = window.matchMedia('(min-width: 860px)');
    var onWide = function (e) { if (e.matches) setOpen(false); };
    if (wide.addEventListener) wide.addEventListener('change', onWide);
    else if (wide.addListener) wide.addListener(onWide);
  }

  /* ------------------------------------------------------------ lightbox */
  function isImageUrl(url) {
    return /\.(jpe?g|png|gif|webp|avif|svg)(\?.*)?$/i.test(url || '');
  }

  // Caption = the italic text that follows the image in the original markup:
  //   <a><img></a> <em>caption</em>            (markdown paragraph)
  //   <img> <img> <em>caption</em>             (two images sharing one caption)
  //   <a><img></a> <p><i>caption</i></p>       (inside <details>)
  function findCaption(node) {
    var el = node.nextElementSibling;
    while (el && (el.tagName === 'IMG' || el.tagName === 'BR' || (el.tagName === 'A' && el.querySelector('img')))) {
      el = el.nextElementSibling;
    }
    if (!el) return '';
    if (el.tagName === 'EM' || el.tagName === 'I') return el.textContent.trim();
    if (el.tagName === 'P' && el.children.length === 1 && /^(I|EM)$/.test(el.firstElementChild.tagName)) {
      return el.textContent.trim();
    }
    return '';
  }

  function initLightbox() {
    var imgs = Array.prototype.slice.call(doc.querySelectorAll('.project .prose img'));
    if (!imgs.length) return;

    var dialogSupported = typeof HTMLDialogElement === 'function' &&
      typeof doc.createElement('dialog').showModal === 'function';
    if (!dialogSupported) return; // links still open the full image

    var heading = doc.querySelector('.project-header h1');
    var pageTitle = heading ? heading.textContent.trim() : doc.title;
    var items = [];

    var dlg = doc.createElement('dialog');
    dlg.className = 'lightbox';
    dlg.setAttribute('aria-label', 'Image viewer');
    dlg.innerHTML =
      '<p class="lightbox-count mono" aria-live="polite"></p>' +
      '<figure class="lightbox-figure">' +
      '<div class="lightbox-stage"><img class="lightbox-img" alt=""></div>' +
      '<figcaption class="lightbox-caption"></figcaption>' +
      '</figure>' +
      '<a class="lightbox-open-link mono" target="_blank" rel="noopener">Open original</a>' +
      '<button type="button" class="lightbox-btn lightbox-close" aria-label="Close image viewer">' + ICONS.close + '</button>' +
      '<button type="button" class="lightbox-btn lightbox-prev" aria-label="Previous image">' + ICONS.prev + '</button>' +
      '<button type="button" class="lightbox-btn lightbox-next" aria-label="Next image">' + ICONS.next + '</button>';
    doc.body.appendChild(dlg);

    var big = dlg.querySelector('.lightbox-img');
    var cap = dlg.querySelector('.lightbox-caption');
    var count = dlg.querySelector('.lightbox-count');
    var openLink = dlg.querySelector('.lightbox-open-link');
    var prevBtn = dlg.querySelector('.lightbox-prev');
    var nextBtn = dlg.querySelector('.lightbox-next');
    var current = 0;
    var lastTrigger = null;

    imgs.forEach(function (img, i) {
      var link = img.parentElement && img.parentElement.tagName === 'A' ? img.parentElement : null;
      var trigger = link && isImageUrl(link.getAttribute('href')) ? link : img;
      var caption = findCaption(trigger);

      if (!img.getAttribute('alt')) img.setAttribute('alt', caption || 'Figure from ' + pageTitle);

      trigger.classList.add('zoomable');
      trigger.setAttribute('aria-label', 'View full screen: ' + (caption || img.getAttribute('alt')));
      if (trigger === img) {
        img.setAttribute('tabindex', '0');
        img.setAttribute('role', 'button');
        img.addEventListener('keydown', function (e) {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            open(i, img);
          }
        });
      }
      trigger.addEventListener('click', function (e) {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1) return; // let new-tab clicks through
        e.preventDefault();
        open(i, trigger);
      });

      items.push({
        src: trigger === link ? link.href : (img.currentSrc || img.src),
        caption: caption,
        alt: img.getAttribute('alt')
      });
    });

    var multiple = items.length > 1;
    prevBtn.hidden = !multiple;
    nextBtn.hidden = !multiple;

    function show(i) {
      current = (i + items.length) % items.length;
      var item = items[current];
      big.classList.add('is-loading');
      big.onload = function () { big.classList.remove('is-loading'); };
      big.onerror = function () { big.classList.remove('is-loading'); };
      big.src = item.src;
      big.alt = item.alt || '';
      cap.textContent = item.caption;
      openLink.href = item.src;
      count.textContent = multiple ? (current + 1) + ' / ' + items.length : '';
    }

    function open(i, trigger) {
      lastTrigger = trigger;
      show(i);
      root.classList.add('lightbox-open');
      dlg.showModal();
      dlg.querySelector('.lightbox-close').focus();
    }

    dlg.addEventListener('close', function () {
      root.classList.remove('lightbox-open');
      big.removeAttribute('src');
      if (lastTrigger) lastTrigger.focus();
    });

    dlg.querySelector('.lightbox-close').addEventListener('click', function () { dlg.close(); });
    prevBtn.addEventListener('click', function () { show(current - 1); });
    nextBtn.addEventListener('click', function () { show(current + 1); });

    // Click on the dark area around the image closes the viewer
    dlg.addEventListener('click', function (e) {
      if (e.target === dlg || e.target.classList.contains('lightbox-stage') || e.target.classList.contains('lightbox-figure')) {
        dlg.close();
      }
    });

    dlg.addEventListener('keydown', function (e) {
      if (!multiple) return;
      if (e.key === 'ArrowLeft') { e.preventDefault(); show(current - 1); }
      if (e.key === 'ArrowRight') { e.preventDefault(); show(current + 1); }
    });

    // Basic swipe on touch screens
    var startX = null;
    dlg.addEventListener('touchstart', function (e) {
      startX = e.touches.length === 1 ? e.touches[0].clientX : null;
    }, { passive: true });
    dlg.addEventListener('touchend', function (e) {
      if (startX === null || !multiple) return;
      var dx = e.changedTouches[0].clientX - startX;
      if (Math.abs(dx) > 50) show(current + (dx < 0 ? 1 : -1));
      startX = null;
    });
  }

  /* -------------------------------------------------------------- filter */
  function initFilter() {
    var filter = doc.querySelector('[data-filter]');
    var grid = doc.querySelector('[data-filter-grid]');
    if (!filter || !grid) return;

    var cards = Array.prototype.slice.call(grid.querySelectorAll('[data-tags]'));
    var buttons = Array.prototype.slice.call(filter.querySelectorAll('[data-filter-tag]'));
    var status = filter.querySelector('[data-filter-status]');
    filter.hidden = false;

    function apply(tag, updateUrl) {
      var button = null;
      buttons.forEach(function (b) { if (b.getAttribute('data-filter-tag') === tag) button = b; });
      if (!button) { tag = 'all'; button = buttons[0]; }

      var shown = 0;
      cards.forEach(function (card) {
        var tags = ' ' + card.getAttribute('data-tags') + ' ';
        var match = tag === 'all' || tags.indexOf(' ' + tag + ' ') !== -1;
        card.hidden = !match;
        if (match) shown += 1;
      });

      buttons.forEach(function (b) { b.setAttribute('aria-pressed', b === button ? 'true' : 'false'); });

      var label = button.getAttribute('data-filter-label');
      status.textContent = 'Showing ' + shown + (shown === 1 ? ' project' : ' projects') +
        (tag === 'all' ? '' : ' tagged ' + label);

      if (updateUrl && window.history && history.replaceState) {
        history.replaceState(null, '', tag === 'all' ? location.pathname + location.search : '#' + tag);
      }
    }

    buttons.forEach(function (b) {
      b.addEventListener('click', function () { apply(b.getAttribute('data-filter-tag'), true); });
    });
    window.addEventListener('hashchange', function () { apply(location.hash.slice(1), false); });
    apply(location.hash.slice(1), false);
  }

  function init() {
    initNav();
    initLightbox();
    initFilter();
  }

  if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', init);
  else init();
})();
