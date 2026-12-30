/**
 * ISRO Bhuvan WMS / WFS Integration & KML-to-GeoJSON Parser
 *
 * Bhuvan Geoportal (https://bhuvan.nrsc.gov.in/) serves cadastral and village
 * boundary layers via OGC WMS/WFS (typically bhuvan-vec1.nrsc.gov.in / bhuvan-vec2.nrsc.gov.in).
 * Because browser CORS policies or Bhuvan session auth may block direct client-side
 * WFS/WMS requests, this module supports:
 *   1. Direct WMS ImageMapType overlay (or routed through an optional CORS proxy URL)
 *   2. WFS GetFeature GeoJSON fetch (with BBOX filter)
 *   3. Local GeoJSON & KML file parsing (zero external dependencies)
 */

(function () {
  const ORIGIN_SHIFT = (2 * Math.PI * 6378137) / 2.0; // 20037508.342789244

  /**
   * Convert Google Maps XYZ tile coordinate to EPSG:3857 (Spherical Mercator) BBOX
   */
  function tileToMercatorBBox(x, y, zoom) {
    const res = (2 * ORIGIN_SHIFT) / (256 * Math.pow(2, zoom));
    const minX = x * 256 * res - ORIGIN_SHIFT;
    const maxX = (x + 1) * 256 * res - ORIGIN_SHIFT;
    const maxY = ORIGIN_SHIFT - y * 256 * res;
    const minY = ORIGIN_SHIFT - (y + 1) * 256 * res;
    return `${minX.toFixed(4)},${minY.toFixed(4)},${maxX.toFixed(4)},${maxY.toFixed(4)}`;
  }

  /**
   * Creates a Leaflet TileLayer for an OGC WMS 1.1.1 endpoint (EPSG:3857),
   * with optional CORS proxy prefix support.
   * @param {Object} opts
   * @param {string} opts.baseUrl - Bhuvan WMS endpoint (e.g. https://bhuvan-vec1.nrsc.gov.in/bhuvan/wms)
   * @param {string} opts.layers - Comma-separated WMS layer names
   * @param {string} [opts.proxyUrl] - Optional CORS proxy prefix (e.g. http://localhost:8085/proxy?url=)
   * @param {number} [opts.opacity] - 0..1
   */
  window.createBhuvanWmsLayer = function ({ baseUrl, layers, proxyUrl = "", opacity = 0.65 }) {
    const BhuvanWmsTileLayer = L.TileLayer.extend({
      getTileUrl: function (coords) {
        if (!baseUrl || !layers) return "";
        const bbox = tileToMercatorBBox(coords.x, coords.y, coords.z);
        const sep = baseUrl.includes("?") ? "&" : "?";
        const wmsUrl =
          `${baseUrl}${sep}SERVICE=WMS&VERSION=1.1.1&REQUEST=GetMap` +
          `&LAYERS=${encodeURIComponent(layers)}` +
          `&STYLES=&FORMAT=image/png&TRANSPARENT=TRUE` +
          `&SRS=EPSG:3857&WIDTH=256&HEIGHT=256&BBOX=${bbox}`;

        return proxyUrl ? `${proxyUrl}${encodeURIComponent(wmsUrl)}` : wmsUrl;
      }
    });

    return new BhuvanWmsTileLayer("", {
      tileSize: 256,
      opacity,
      zIndex: 350,
      attribution: "ISRO Bhuvan"
    });
  };

  /**
   * Fetches GeoJSON features from a Bhuvan WFS endpoint within the current map bounds.
   */
  window.fetchBhuvanWfsGeoJSON = async function ({ wfsBaseUrl, typeName, bounds, proxyUrl = "" }) {
    const sw = bounds.getSouthWest();
    const ne = bounds.getNorthEast();
    const swLng = typeof sw.lng === "function" ? sw.lng() : sw.lng;
    const swLat = typeof sw.lat === "function" ? sw.lat() : sw.lat;
    const neLng = typeof ne.lng === "function" ? ne.lng() : ne.lng;
    const neLat = typeof ne.lat === "function" ? ne.lat() : ne.lat;
    const bbox = `${swLng.toFixed(6)},${swLat.toFixed(6)},${neLng.toFixed(6)},${neLat.toFixed(6)},EPSG:4326`;
    const sep = wfsBaseUrl.includes("?") ? "&" : "?";
    const wfsUrl =
      `${wfsBaseUrl}${sep}service=WFS&version=1.1.0&request=GetFeature` +
      `&typeName=${encodeURIComponent(typeName)}` +
      `&outputFormat=application/json&srsName=EPSG:4326&bbox=${bbox}`;

    const targetUrl = proxyUrl ? `${proxyUrl}${encodeURIComponent(wfsUrl)}` : wfsUrl;
    const res = await fetch(targetUrl);
    if (!res.ok) {
      throw new Error(`WFS HTTP ${res.status}: ${res.statusText}`);
    }
    const json = await res.json();
    if (!json || !Array.isArray(json.features)) {
      throw new Error("Response is not a valid GeoJSON FeatureCollection.");
    }
    return json;
  };

  /**
   * Pure-JS KML to GeoJSON converter (handles Polygon, MultiGeometry, Placemark ExtendedData)
   */
  window.parseKmlToGeoJSON = function (kmlText) {
    const parser = new DOMParser();
    const xml = parser.parseFromString(kmlText, "text/xml");
    const parseError = xml.querySelector("parsererror");
    if (parseError) {
      throw new Error("Invalid KML XML file.");
    }

    const placemarks = Array.from(xml.getElementsByTagName("Placemark"));
    const features = [];

    function parseCoordString(coordText) {
      return coordText
        .trim()
        .split(/\s+/)
        .map((tuple) => {
          const [lng, lat] = tuple.split(",").map(Number);
          return [lng, lat];
        })
        .filter((pt) => Number.isFinite(pt[0]) && Number.isFinite(pt[1]));
    }

    function extractPolygonCoords(polyEl) {
      const rings = [];
      const outer = polyEl.getElementsByTagName("outerBoundaryIs")[0];
      if (outer) {
        const coordsEl = outer.getElementsByTagName("coordinates")[0];
        if (coordsEl) rings.push(parseCoordString(coordsEl.textContent));
      }
      const inners = Array.from(polyEl.getElementsByTagName("innerBoundaryIs"));
      for (const inner of inners) {
        const coordsEl = inner.getElementsByTagName("coordinates")[0];
        if (coordsEl) rings.push(parseCoordString(coordsEl.textContent));
      }
      return rings;
    }

    for (const pm of placemarks) {
      const props = {};
      const nameEl = pm.getElementsByTagName("name")[0];
      if (nameEl) props.name = nameEl.textContent.trim();

      const dataEls = Array.from(pm.getElementsByTagName("Data"));
      for (const d of dataEls) {
        const k = d.getAttribute("name");
        const vEl = d.getElementsByTagName("value")[0];
        if (k && vEl) props[k] = vEl.textContent.trim();
      }

      const simpleDataEls = Array.from(pm.getElementsByTagName("SimpleData"));
      for (const sd of simpleDataEls) {
        const k = sd.getAttribute("name");
        if (k) props[k] = sd.textContent.trim();
      }

      // Fallback: if survey_no not explicitly in ExtendedData, try extracting from <name>
      if (!props.survey_no && !props.SURVEY_NO && props.name) {
        const match = props.name.match(/(\d+(?:\/[A-Za-z0-9-]+)?)/);
        if (match) props.survey_no = match[1];
      }

      const polygons = Array.from(pm.getElementsByTagName("Polygon"));
      if (polygons.length === 1) {
        features.push({
          type: "Feature",
          properties: props,
          geometry: {
            type: "Polygon",
            coordinates: extractPolygonCoords(polygons[0])
          }
        });
      } else if (polygons.length > 1) {
        features.push({
          type: "Feature",
          properties: props,
          geometry: {
            type: "MultiPolygon",
            coordinates: polygons.map(extractPolygonCoords)
          }
        });
      }
    }

    return {
      type: "FeatureCollection",
      features
    };
  };
})();
