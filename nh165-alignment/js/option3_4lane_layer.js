/**
 * Independent GIS Layer Controller: Bvrm Option-3 Bypass — 4-Lane Divided Highway
 * Renders IRC:SP:84-2019 cross-section (45m ROW, 26m formation, 2×2.0m earthen shoulders,
 * 2×1.5m paved shoulders, 2×7.0m 2-lane carriageways, 4.5m central median,
 * IRC:35-2015 solid edge lines & dashed lane dividers, and 1 km chainage markers).
 */

(function () {
  const HIGHWAY_PANE = "option3HighwayPane";

  function buildHighwayPopupHtml(props) {
    const p = props || {};
    return `
      <div class="iw-wrap">
        <div class="iw-title" style="color:#0f172a;">
          🛣️ ${p.highway || "NH-165 Bvrm Option-3 Bypass"} — 4-Lane
        </div>
        <table class="iw-table">
          <tr><td>Component</td><td><strong>${p.name || p.layer_type || "4-Lane Highway"}</strong></td></tr>
          <tr><td>Design Standard</td><td>${p.standard || "IRC:SP:84-2019 (MoRTH / NHAI)"}</td></tr>
          <tr><td>Road Markings</td><td>${p.marking_standard || "IRC:35-2015"}</td></tr>
          <tr><td>Design Speed</td><td>${p.design_speed_kmph || 100} km/h (Plain Terrain)</td></tr>
          <tr><td>Carriageways</td><td><strong>${p.carriageway_config || "2 × 7.0 m (4 × 3.5 m Lanes)"}</strong></td></tr>
          <tr><td>Central Median</td><td>${p.median_width_m || 4.5} m (Raised / Landscaped)</td></tr>
          <tr><td>Paved Shoulders</td><td>${p.paved_shoulder_m || "2 × 1.5 m"}</td></tr>
          <tr><td>Earthen Shoulders</td><td>${p.earthen_shoulder_m || "2 × 2.0 m"}</td></tr>
          <tr><td>Formation Width</td><td><strong>${p.formation_width_m || 26.0} m</strong> (${p.formation_area_ha ?? "—"} Ha)</td></tr>
          <tr><td>Proposed ROW</td><td><strong>${p.row_width_m || 45.0} m</strong> (${p.row_area_ha ?? "—"} Ha)</td></tr>
          <tr><td>Bypass Length</td><td><strong>${p.length_km ?? "—"} km</strong> (Paved: ${p.paved_area_ha ?? "—"} Ha)</td></tr>
        </table>
      </div>
    `;
  }

  window.createOption3FourLaneController = function (map) {
    if (!map.getPane(HIGHWAY_PANE)) {
      const pane = map.createPane(HIGHWAY_PANE);
      pane.style.zIndex = 455;
    }

    const masterGroup = L.layerGroup().addTo(map);
    let currentOptions = {
      enabled: true,
      showRow: true,
      showCrossSection: true,
      showMarkings: true,
      showChainage: true,
      opacity: 0.9
    };

    function getGeoJSON() {
      return window.OPTION3_4LANE_HIGHWAY_GEOJSON || null;
    }

    function render(opts) {
      if (opts) currentOptions = { ...currentOptions, ...opts };
      masterGroup.clearLayers();

      const fc = getGeoJSON();
      if (!fc || !fc.features || !currentOptions.enabled) return;

      const op = Number.isFinite(currentOptions.opacity) ? currentOptions.opacity : 0.9;
      const byType = (t) => fc.features.filter((f) => f.properties && f.properties.layer_type === t);

      const bindPopup = (feature, layer) => {
        layer.on("click", (e) => {
          L.popup({ maxWidth: 360 })
            .setLatLng(e.latlng)
            .setContent(buildHighwayPopupHtml(feature.properties))
            .openOn(map);
        });
      };

      // 1. 45.0 m Proposed ROW Corridor
      if (currentOptions.showRow) {
        L.geoJSON(
          { type: "FeatureCollection", features: byType("row_corridor") },
          {
            pane: HIGHWAY_PANE,
            style: {
              fillColor: "#f59e0b",
              fillOpacity: 0.15 * op,
              color: "#d97706",
              weight: 1.5,
              dashArray: "6, 4",
              opacity: 0.9 * op
            },
            onEachFeature: bindPopup
          }
        ).addTo(masterGroup);
      }

      // 2. Full IRC:SP:84-2019 Cross-Section (Earthen Shoulders, Paved Shoulders, 2×2-Lane Carriageways, 4.5m Median)
      if (currentOptions.showCrossSection) {
        // 26.0 m Formation / Earthen Shoulders (2 × 2.0 m outer)
        L.geoJSON(
          { type: "FeatureCollection", features: byType("formation_earthen") },
          {
            pane: HIGHWAY_PANE,
            style: {
              fillColor: "#a16207",
              fillOpacity: 0.52 * op,
              color: "#78350f",
              weight: 0.9,
              opacity: 0.75 * op
            },
            onEachFeature: bindPopup
          }
        ).addTo(masterGroup);

        // 2 × 1.5 m Paved Shoulders
        L.geoJSON(
          {
            type: "FeatureCollection",
            features: [...byType("paved_shoulder_lhs"), ...byType("paved_shoulder_rhs")]
          },
          {
            pane: HIGHWAY_PANE,
            style: {
              fillColor: "#475569",
              fillOpacity: 0.9 * op,
              color: "#94a3b8",
              weight: 0.7,
              opacity: 0.75 * op
            },
            onEachFeature: bindPopup
          }
        ).addTo(masterGroup);

        // 2 × 7.0 m Main 2-Lane Carriageways (4 × 3.5 m Lanes)
        L.geoJSON(
          {
            type: "FeatureCollection",
            features: [...byType("carriageway_lhs"), ...byType("carriageway_rhs")]
          },
          {
            pane: HIGHWAY_PANE,
            style: {
              fillColor: "#1e293b",
              fillOpacity: 0.94 * op,
              color: "#0f172a",
              weight: 0.6,
              opacity: 0.8 * op
            },
            onEachFeature: bindPopup
          }
        ).addTo(masterGroup);

        // 4.5 m Raised / Landscaped Central Median with yellow kerbs
        L.geoJSON(
          { type: "FeatureCollection", features: byType("central_median") },
          {
            pane: HIGHWAY_PANE,
            style: {
              fillColor: "#10b981",
              fillOpacity: 0.92 * op,
              color: "#facc15",
              weight: 1.3,
              opacity: 0.95 * op
            },
            onEachFeature: bindPopup
          }
        ).addTo(masterGroup);
      }

      // 3. IRC:35-2015 Road Markings (Solid White Edge Lines + Dashed White Lane Dividers)
      if (currentOptions.showMarkings) {
        L.geoJSON(
          {
            type: "FeatureCollection",
            features: [...byType("edge_line_lhs"), ...byType("edge_line_rhs")]
          },
          {
            pane: HIGHWAY_PANE,
            interactive: false,
            style: {
              color: "#ffffff",
              weight: 1.1,
              opacity: 0.9 * op
            }
          }
        ).addTo(masterGroup);

        L.geoJSON(
          {
            type: "FeatureCollection",
            features: [...byType("lane_divider_lhs"), ...byType("lane_divider_rhs")]
          },
          {
            pane: HIGHWAY_PANE,
            interactive: false,
            style: {
              color: "#ffffff",
              weight: 1.25,
              dashArray: "6, 8",
              opacity: 0.92 * op
            }
          }
        ).addTo(masterGroup);
      }

      // 4. Chainage Milestones (CH 0+000 .. CH 26+447)
      if (currentOptions.showChainage) {
        for (const f of byType("chainage_marker")) {
          const [lng, lat] = f.geometry.coordinates;
          const label = f.properties.label || "CH";
          const marker = L.marker([lat, lng], {
            pane: HIGHWAY_PANE,
            interactive: true,
            icon: L.divIcon({
              className: "ch-marker-icon",
              html: `<div class="ch-badge">${label}</div>`,
              iconSize: [0, 0]
            })
          });
          marker.bindPopup(
            `<div class="iw-wrap">
              <div class="iw-title" style="color:#0f172a;">NH-165 Option-3 Bypass Chainage</div>
              <table class="iw-table">
                <tr><td>Chainage</td><td><strong>${label}</strong></td></tr>
                <tr><td>Station</td><td>${f.properties.name}</td></tr>
                <tr><td>Coordinates</td><td>${lat.toFixed(6)}° N, ${lng.toFixed(6)}° E</td></tr>
              </table>
            </div>`
          );
          masterGroup.addLayer(marker);
        }
      }
    }

    function fitToHighway() {
      const fc = getGeoJSON();
      if (!fc || !fc.features || !fc.features.length) return;
      const b = L.geoJSON(fc).getBounds();
      if (b && b.isValid()) map.fitBounds(b, { padding: [30, 30] });
    }

    return {
      render,
      fitToHighway,
      getGeoJSON,
      getLayerGroup: () => masterGroup
    };
  };
})();
