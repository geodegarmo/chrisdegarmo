/* Home page project map. Loads MapLibre GL from a CDN only when the map scrolls into view. */
(function () {
  'use strict';

  var MAPLIBRE_VERSION = '4.7.1';
  var CDN = 'https://unpkg.com/maplibre-gl@' + MAPLIBRE_VERSION + '/dist/';
  // Free dark basemap, no API key (CARTO Dark Matter; attribution is shown on the map)
  var STYLE_URL = 'https://basemaps.cartocdn.com/gl/dark-matter-gl-style/style.json';

  var container = document.getElementById('project-map');
  var dataEl = document.getElementById('map-pins');
  if (!container || !dataEl) return;

  var status = container.querySelector('[data-map-status]');
  var pins;
  try {
    pins = JSON.parse(dataEl.textContent);
  } catch (e) {
    return;
  }
  if (!pins.length) return;

  function setStatus(text) {
    if (status) status.textContent = text;
  }

  function loadCss(href) {
    var link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = href;
    document.head.appendChild(link);
  }

  function loadScript(src) {
    return new Promise(function (resolve, reject) {
      var s = document.createElement('script');
      s.src = src;
      s.async = true;
      s.onload = resolve;
      s.onerror = reject;
      document.head.appendChild(s);
    });
  }

  function build() {
    var lons = pins.map(function (p) { return p.lon; });
    var lats = pins.map(function (p) { return p.lat; });
    var bounds = [
      [Math.min.apply(null, lons), Math.min.apply(null, lats)],
      [Math.max.apply(null, lons), Math.max.apply(null, lats)]
    ];

    var map = new maplibregl.Map({
      container: container,
      style: STYLE_URL,
      bounds: bounds,
      fitBoundsOptions: { padding: { top: 60, bottom: 60, left: 60, right: 60 } },
      maxZoom: 12,
      minZoom: 0.5,
      dragRotate: false,
      pitchWithRotate: false,
      touchPitch: false,
      cooperativeGestures: true,
      attributionControl: { compact: true }
    });
    map.touchZoomRotate.disableRotation();
    map.addControl(new maplibregl.NavigationControl({ showCompass: false }), 'top-right');

    pins.forEach(function (p) {
      var el = document.createElement('a');
      el.className = 'map-pin';
      el.href = p.url;
      el.setAttribute('aria-label', p.name + ': ' + p.title);

      var dot = document.createElement('span');
      dot.className = 'map-pin-dot';
      var label = document.createElement('span');
      label.className = 'map-pin-label';
      label.textContent = p.name;
      el.appendChild(dot);
      el.appendChild(label);

      new maplibregl.Marker({ element: el, anchor: 'center' })
        .setLngLat([p.lon, p.lat])
        .addTo(map);
    });

    map.once('load', function () {
      container.classList.add('is-ready');
    });
    map.on('error', function (e) {
      if (!container.classList.contains('is-ready') && e && e.error && /style|fetch/i.test(String(e.error.message))) {
        setStatus('Basemap unavailable. Project links are listed below.');
      }
    });
  }

  function start() {
    setStatus('Loading map…');
    loadCss(CDN + 'maplibre-gl.css');
    loadScript(CDN + 'maplibre-gl.js')
      .then(function () {
        try {
          build();
        } catch (err) {
          setStatus('Map unavailable in this browser. Project links are listed below.');
        }
      })
      .catch(function () {
        setStatus('Map could not load. Project links are listed below.');
      });
  }

  var saveData = navigator.connection && navigator.connection.saveData;
  if (saveData) {
    setStatus('Map paused to save data. Project links are listed below.');
    return;
  }

  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      if (entries.some(function (e) { return e.isIntersecting; })) {
        io.disconnect();
        start();
      }
    }, { rootMargin: '200px 0px' });
    io.observe(container);
  } else {
    start();
  }
})();
