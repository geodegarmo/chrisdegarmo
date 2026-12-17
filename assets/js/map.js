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
  // Optional shaded areas (GeoJSON footprints of multi-region projects)
  var areas = [];
  var areasEl = document.getElementById('map-areas');
  if (areasEl) {
    try {
      areas = JSON.parse(areasEl.textContent);
    } catch (e) {
      areas = [];
    }
  }
  if (!pins.length && !areas.length) return;

  // Viridis accents, matching _tokens.scss
  var TEAL = '#21918c';
  var GREEN = '#5ec962';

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

  function firstSymbolLayer(map) {
    var layers = map.getStyle().layers || [];
    for (var i = 0; i < layers.length; i++) {
      if (layers[i].type === 'symbol') return layers[i].id;
    }
    return undefined;
  }

  function addArea(map, area, i) {
    var id = 'area-' + i;
    var before = firstSymbolLayer(map);   // keep basemap place names on top
    map.addSource(id, {
      type: 'geojson',
      data: new URL(area.data, window.location.href).href,
      attribution: 'Shaded areas: Natural Earth'
    });
    map.addLayer({
      id: id + '-fill',
      type: 'fill',
      source: id,
      paint: { 'fill-color': TEAL, 'fill-opacity': 0.22 }
    }, before);
    map.addLayer({
      id: id + '-line',
      type: 'line',
      source: id,
      paint: { 'line-color': GREEN, 'line-width': 0.8, 'line-opacity': 0.55 }
    }, before);

    map.on('mouseenter', id + '-fill', function () {
      map.getCanvas().style.cursor = 'pointer';
      map.setPaintProperty(id + '-fill', 'fill-opacity', 0.34);
    });
    map.on('mouseleave', id + '-fill', function () {
      map.getCanvas().style.cursor = '';
      map.setPaintProperty(id + '-fill', 'fill-opacity', 0.22);
    });
    map.on('click', id + '-fill', function (e) {
      var box = document.createElement('div');
      var kicker = document.createElement('span');
      kicker.className = 'map-popup-kicker';
      kicker.textContent = area.name;
      var link = document.createElement('a');
      link.href = area.url;
      link.textContent = area.title;
      box.appendChild(kicker);
      box.appendChild(link);
      new maplibregl.Popup({ className: 'map-popup', maxWidth: '260px' })
        .setLngLat(e.lngLat)
        .setDOMContent(box)
        .addTo(map);
    });
  }

  function build() {
    var options = {
      container: container,
      style: STYLE_URL,
      maxZoom: 12,
      minZoom: 0.5,
      dragRotate: false,
      pitchWithRotate: false,
      touchPitch: false,
      cooperativeGestures: true,
      attributionControl: { compact: true }
    };
    if (pins.length) {
      var lons = pins.map(function (p) { return p.lon; });
      var lats = pins.map(function (p) { return p.lat; });
      options.bounds = [
        [Math.min.apply(null, lons), Math.min.apply(null, lats)],
        [Math.max.apply(null, lons), Math.max.apply(null, lats)]
      ];
      options.fitBoundsOptions = { padding: { top: 60, bottom: 60, left: 60, right: 60 } };
    } else {
      options.center = [0, 20];
      options.zoom = 1;
    }

    var map = new maplibregl.Map(options);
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
      areas.forEach(function (area, i) {
        try {
          addArea(map, area, i);
        } catch (err) {
          // a missing footprint should not take the pins down with it
        }
      });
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
