/**
 * Separate GIS Layer Controller: Bvrm Option-3 Bypass RHS (KML)
 * Renders the imported KML alignment path, 15 Minor Bridges (MNB-1..15),
 * 2 VUPs, 1 Viaduct (230 m), and 6 Site/Landmark pins in an independent
 * Leaflet pane with full KML metadata in popups.
 */

(function () {
  const BYPASS_PANE = "option3BypassPane";

  const CATEGORY_META = {
    alignment: { label: "Bypass Alignment Path (RHS)", badge: "PATH", color: "#ff00ff" },
    minor_bridge: { label: "Minor Bridge (MNB)", badge: "MNB", color: "#eab308" },
    vup: { label: "Vehicular Underpass (VUP)", badge: "VUP", color: "#f97316" },
    viaduct: { label: "Viaduct Structure", badge: "VDCT", color: "#a855f7" },
    site_blue: { label: "Site / Land Parcel Pin", badge: "SITE", color: "#1976d2" },
    landmark_red: { label: "Landmark / Property Pin", badge: "PIN", color: "#d32f2f" }
  };

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function buildKmlPopupHtml(feature) {
    const p = feature.properties || {};
    const cat = CATEGORY_META[p.category] || { label: p.category || "KML Feature", color: "#ff00ff" };
    const geom = feature.geometry || {};

    let rows = `
      <tr><td>Source KML</td><td>Bvrm Option-3_Bypass_RHS.kmz</td></tr>
      <tr><td>Category</td><td><strong style="color:${cat.color};">${escapeHtml(cat.label)}</strong></td></tr>
      <tr><td>KML ID</td><td><code>${escapeHtml(p.kml_id || "—")}</code></td></tr>
    `;

    if (p.original_name && p.original_name !== p.name) {
      rows += `<tr><td>Original KML Name</td><td>${escapeHtml(p.original_name)}</td></tr>`;
    }

    if (geom.type === "LineString") {
      rows += `
        <tr><td>Alignment Length</td><td><strong>${p.length_km ?? "—"} km</strong></td></tr>
        <tr><td>Vertices</td><td>${p.vertex_count ?? "—"} coordinates</td></tr>
        <tr><td>KML Line Style</td><td><span style="display:inline-block;width:12px;height:8px;background:${escapeHtml(p.lineColor || "#ff00ff")};border:1px solid #000;vertical-align:middle;margin-right:4px;"></span>${escapeHtml(p.lineColor || "#ff00ff")} (width ${p.lineWidth || 2})</td></tr>
      `;
    } else if (geom.type === "Point" && Array.isArray(geom.coordinates)) {
      const [lng, lat] = geom.coordinates;
      rows += `<tr><td>Coordinates</td><td>${lat.toFixed(6)}° N, ${lng.toFixed(6)}° E</td></tr>`;
      if (p.altitude_m && p.altitude_m !== 0) {
        rows += `<tr><td>Elevation / Altitude</td><td><strong>${p.altitude_m} m</strong>${p.extrude ? " (extruded)" : ""}</td></tr>`;
      }
      if (p.iconColor) {
        rows += `<tr><td>KML Pin Color</td><td><span style="display:inline-block;width:10px;height:10px;border-radius:50%;background:${escapeHtml(p.iconColor)};border:1px solid #000;vertical-align:middle;margin-right:4px;"></span>${escapeHtml(p.iconColor)}</td></tr>`;
      }
    }

    if (p.extendedData && Object.keys(p.extendedData).length > 0) {
      for (const [k, v] of Object.entries(p.extendedData)) {
        rows += `<tr><td>${escapeHtml(k)}</td><td>${escapeHtml(v)}</td></tr>`;
      }
    }

    if (p.view) {
      const v = p.view;
      const parts = [];
      if (Number.isFinite(v.heading)) parts.push(`Heading ${v.heading.toFixed(1)}°`);
      if (Number.isFinite(v.tilt)) parts.push(`Tilt ${v.tilt.toFixed(1)}°`);
      if (Number.isFinite(v.range)) parts.push(`Range ${Math.round(v.range)} m`);
      if (v.altitudeMode) parts.push(v.altitudeMode);
      rows += `<tr><td>KML ${escapeHtml(v.type || "LookAt")}</td><td style="font-size:11px;">${escapeHtml(parts.join(" • "))}</td></tr>`;
    }

    if (p.description) {
      rows += `<tr><td>Description</td><td>${escapeHtml(p.description)}</td></tr>`;
    }

    return `
      <div class="iw-wrap">
        <div class="iw-title" style="color:${cat.color === "#eab308" ? "#a16207" : cat.color};">
          📍 ${escapeHtml(p.name)}
        </div>
        <table class="iw-table">${rows}</table>
      </div>
    `;
  }

  window.createOption3BypassController = function (map) {
    if (!map.getPane(BYPASS_PANE)) {
      const pane = map.createPane(BYPASS_PANE);
      pane.style.zIndex = 470;
    }

    const masterGroup = L.layerGroup().addTo(map);
    const markerIndex = new Map();

    let currentOptions = {
      enabled: true,
      showAlignment: true,
      showStructures: true,
      showLandmarks: true,
      showLabels: true
    };

    function getGeoJSON() {
      return window.BVRM_OPTION3_BYPASS_GEOJSON || null;
    }

    function render(opts) {
      if (opts) {
        currentOptions = { ...currentOptions, ...opts };
      }

      masterGroup.clearLayers();
      markerIndex.clear();

      const fc = getGeoJSON();
      if (!fc || !fc.features || !currentOptions.enabled) return;

      for (const feature of fc.features) {
        const p = feature.properties || {};
        const cat = p.category;

        // 1. Magenta Bypass Alignment LineString
        if (cat === "alignment") {
          if (!currentOptions.showAlignment) continue;
          const latlngs = feature.geometry.coordinates.map(([lng, lat]) => [lat, lng]);

          // Dark halo casing for legibility on satellite imagery
          L.polyline(latlngs, {
            pane: BYPASS_PANE,
            color: "#1e1b4b",
            weight: 6,
            opacity: 0.65,
            interactive: false
          }).addTo(masterGroup);

          const mainLine = L.polyline(latlngs, {
            pane: BYPASS_PANE,
            color: p.lineColor || "#ff00ff",
            weight: 3.2,
            opacity: 0.96
          }).addTo(masterGroup);

          mainLine.on("click", (e) => {
            L.popup({ maxWidth: 360 })
              .setLatLng(e.latlng)
              .setContent(buildKmlPopupHtml(feature))
              .openOn(map);
          });
          markerIndex.set(p.kml_id, { feature, layer: mainLine });
          continue;
        }

        // 2. Engineering Structures (MNB-1..15, VUP-1, VUP-2, Viaduct)
        const isStructure = cat === "minor_bridge" || cat === "vup" || cat === "viaduct";
        if (isStructure && !currentOptions.showStructures) continue;

        // 3. Site & Landmark Pins (Blue / Red)
        const isLandmark = cat === "site_blue" || cat === "landmark_red";
        if (isLandmark && !currentOptions.showLandmarks) continue;

        if (feature.geometry.type === "Point") {
          const [lng, lat] = feature.geometry.coordinates;
          const catMeta = CATEGORY_META[cat] || { color: "#eab308" };
          const pinColor = p.iconColor || catMeta.color;
          const cls = `kml-pin kml-pin-${cat}`;
          const labelHtml = currentOptions.showLabels
            ? `<span class="kml-pin-label">${escapeHtml(p.name)}</span>`
            : "";

          const marker = L.marker([lat, lng], {
            pane: BYPASS_PANE,
            icon: L.divIcon({
              className: "kml-pin-wrap",
              html: `<div class="${cls}" style="--pin-color:${pinColor};"><span class="kml-pin-dot"></span>${labelHtml}</div>`,
              iconSize: [0, 0]
            })
          });

          marker.bindPopup(buildKmlPopupHtml(feature), { maxWidth: 360 });
          marker.addTo(masterGroup);
          markerIndex.set(p.kml_id, { feature, layer: marker, latlng: [lat, lng] });
        }
      }
    }

    function fitToBypass() {
      const fc = getGeoJSON();
      if (!fc || !fc.features || !fc.features.length) return;
      const b = L.geoJSON(fc).getBounds();
      if (b && b.isValid()) {
        map.fitBounds(b, { padding: [30, 30] });
      }
    }

    function focusPlacemark(kmlId) {
      if (!kmlId) return;
      const entry = markerIndex.get(kmlId);
      if (!entry) return;
      if (entry.latlng) {
        map.setView(entry.latlng, Math.max(map.getZoom(), 16));
        entry.layer.openPopup();
      } else if (typeof entry.layer.getBounds === "function") {
        map.fitBounds(entry.layer.getBounds(), { padding: [30, 30] });
      }
    }

    return {
      render,
      fitToBypass,
      focusPlacemark,
      getGeoJSON,
      getLayerGroup: () => masterGroup
    };
  };
})();
