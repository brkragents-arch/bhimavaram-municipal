/**
 * Main Application Controller: NH-165 Land Acquisition GIS Viewer
 */

(function () {
  const REQUESTED_TALUKS = new Set(["Palakoderu", "Bhimavaram", "Kalla"]);

  let map = null;
  let baseLayers = {};
  let activeBaseLayer = null;
  let geoJsonLayer = null;
  let labelLayerGroup = null;
  let bhuvanWmsLayer = null;
  let option3BypassController = null;
  let bypassHighwayController = null;
  let currentGeoJSON = null;
  let activeAcquiredFeatures = [];
  let renderedFeatureLayers = [];

  const state = {
    scopeMode: "requested", // "requested" | "all"
    taluk: "ALL",
    village: "ALL",
    landType: "ALL",
    search: "",
    showLabels: true,
    showNonAcquired: true,
    bhuvanWmsEnabled: false,
    option3Enabled: true,
    option3ShowAlign: true,
    option3ShowStructures: true,
    option3ShowLandmarks: true,
    option3ShowLabels: true,
    hwEnabled: true,
    hwShowRow: true,
    hwShowCrossSection: true,
    hwShowMarkings: true,
    hwShowChainage: true,
    hwOpacity: 0.9
  };

  // --- Helper: Normalize strings for matching ---
  function norm(val) {
    return String(val ?? "").trim().toLowerCase();
  }

  function extractSurveyInfo(props) {
    const raw =
      props.survey_no ??
      props.SURVEY_NO ??
      props.Survey_No ??
      props.SY_NO ??
      props.RS_NO ??
      props.PLOT_NO ??
      props.Khasra_No ??
      props.name ??
      "";
    const str = String(raw).trim();
    const parts = str.split(/[\/\-]/);
    return {
      full: str,
      base: parts[0].trim(),
      subDiv: props.sub_division || props.SUB_DIV || (parts.length > 1 ? parts.slice(1).join("/") : "—")
    };
  }

  function extractVillage(props) {
    return String(
      props.village ?? props.VILLAGE ?? props.vil_name ?? props.Village ?? props.VILLAGE_NAME ?? ""
    ).trim();
  }

  function getFilteredSchedule() {
    return window.GO_SCHEDULE.filter((row) => {
      if (state.scopeMode === "requested" && !REQUESTED_TALUKS.has(row.taluk)) return false;
      if (state.taluk !== "ALL" && row.taluk !== state.taluk) return false;
      if (state.village !== "ALL" && row.village !== state.village) return false;
      if (state.landType !== "ALL" && row.landType !== state.landType) return false;
      if (state.search) {
        const q = norm(state.search);
        if (!norm(row.surveyNo).includes(q) && !norm(row.village).includes(q)) return false;
      }
      return true;
    });
  }

  function buildScheduleLookup(rows) {
    const byVillageSurvey = new Map();
    const bySurveyOnly = new Map();

    for (const r of rows) {
      const key = `${norm(r.village)}::${norm(r.surveyNo)}`;
      if (!byVillageSurvey.has(key)) {
        byVillageSurvey.set(key, { ...r, totalAreaHa: r.areaHa, count: 1 });
      } else {
        const existing = byVillageSurvey.get(key);
        existing.totalAreaHa = +(existing.totalAreaHa + r.areaHa).toFixed(4);
        existing.count += 1;
      }

      const sKey = norm(r.surveyNo);
      if (!bySurveyOnly.has(sKey)) {
        bySurveyOnly.set(sKey, r);
      }
    }
    return { byVillageSurvey, bySurveyOnly };
  }

  // --- Permanent Label Helpers (Leaflet) ---
  function clearLabels() {
    if (labelLayerGroup) {
      labelLayerGroup.clearLayers();
    }
  }

  function getLayerBoundsAndCenter(layer) {
    if (!layer || typeof layer.getBounds !== "function") return null;
    const bounds = layer.getBounds();
    if (!bounds || !bounds.isValid()) return null;
    return { bounds, center: bounds.getCenter() };
  }

  // --- Render GeoJSON onto Leaflet Map ---
  function renderGeoJSON() {
    if (!map || !currentGeoJSON) return;

    // Clear previous GeoJSON features & labels
    if (geoJsonLayer) {
      map.removeLayer(geoJsonLayer);
      geoJsonLayer = null;
    }
    clearLabels();
    activeAcquiredFeatures = [];
    renderedFeatureLayers = [];

    const filteredRows = getFilteredSchedule();
    const { byVillageSurvey, bySurveyOnly } = buildScheduleLookup(filteredRows);

    const matchedFeatures = [];

    for (const rawFeature of currentGeoJSON.features || []) {
      const props = { ...(rawFeature.properties || {}) };
      const surveyInfo = extractSurveyInfo(props);
      const vil = extractVillage(props);

      // Filter by active Taluk/Village if feature carries village metadata
      if (vil && state.village !== "ALL" && norm(vil) !== norm(state.village)) {
        continue;
      }
      if (vil && state.scopeMode === "requested") {
        const vilMeta = window.VILLAGE_COORDS[vil];
        if (vilMeta && !REQUESTED_TALUKS.has(vilMeta.taluk)) continue;
      }

      // Match against GO Schedule
      let goMatch = null;
      if (vil) {
        goMatch =
          byVillageSurvey.get(`${norm(vil)}::${norm(surveyInfo.full)}`) ||
          byVillageSurvey.get(`${norm(vil)}::${norm(surveyInfo.base)}`);
      } else {
        goMatch =
          bySurveyOnly.get(norm(surveyInfo.full)) ||
          bySurveyOnly.get(norm(surveyInfo.base));
      }

      const isAcquired = Boolean(goMatch);
      if (!isAcquired && !state.showNonAcquired) continue;

      props._isAcquired = isAcquired;
      props._goMatch = goMatch;
      props._surveyLabel = surveyInfo.full || "?";
      props._subDiv = surveyInfo.subDiv;

      const featureCopy = {
        type: "Feature",
        properties: props,
        geometry: rawFeature.geometry
      };
      matchedFeatures.push(featureCopy);
      if (isAcquired) activeAcquiredFeatures.push(featureCopy);
    }

    geoJsonLayer = L.geoJSON(
      {
        type: "FeatureCollection",
        features: matchedFeatures
      },
      {
        style: (feature) => {
          const isAcq = feature.properties && feature.properties._isAcquired;
          if (isAcq) {
            return {
              fillColor: "#FF0000",
              fillOpacity: 0.4,
              color: "#FF0000",
              weight: 2.2
            };
          }
          return {
            fillColor: "#64748b",
            fillOpacity: 0.08,
            color: "#475569",
            weight: 1
          };
        },
        onEachFeature: (feature, layer) => {
          renderedFeatureLayers.push({ feature, layer });

          layer.on("click", (e) => {
            openFeaturePopup(feature, e.latlng);
          });

          if (state.showLabels) {
            const info = getLayerBoundsAndCenter(layer);
            if (info) {
              const isAcq = Boolean(feature.properties._isAcquired);
              const labelText = `RS ${feature.properties._surveyLabel}`;
              const marker = L.marker(info.center, {
                interactive: false,
                icon: L.divIcon({
                  className: "parcel-label-icon",
                  html: `<div class="survey-label${isAcq ? "" : " non-acquired"}">${labelText}</div>`,
                  iconSize: [0, 0]
                })
              });
              labelLayerGroup.addLayer(marker);
            }
          }
        }
      }
    ).addTo(map);

    // Ensure acquired plots render on top of non-acquired plots
    for (const item of renderedFeatureLayers) {
      if (item.feature.properties._isAcquired && typeof item.layer.bringToFront === "function") {
        item.layer.bringToFront();
      }
    }

    updateStatsAndLegend(filteredRows);
  }

  function openFeaturePopup(feature, latLng) {
    const props = feature.properties || {};
    const isAcq = props._isAcquired;
    const go = props._goMatch;
    const surveyLabel = props._surveyLabel;
    const subDiv = props._subDiv || "—";
    const meta = window.GO_METADATA;

    let html = "";
    if (isAcq && go) {
      const extentHa = go.totalAreaHa ?? go.areaHa;
      const extentAcres = +(extentHa * 2.47105).toFixed(4);
      html = `
        <div class="iw-wrap">
          <div class="iw-title">Acquired Plot — RS / Survey No. ${surveyLabel}</div>
          <table class="iw-table">
            <tr><td>GO Reference</td><td>${meta.goReference}<br/><small>${meta.soNumber} (${meta.notificationDate})</small></td></tr>
            <tr><td>Village / Taluk</td><td>${go.village} (${go.taluk})</td></tr>
            <tr><td>RS / Survey No.</td><td><strong>${go.surveyNo}</strong></td></tr>
            <tr><td>Sub-division</td><td>${subDiv}</td></tr>
            <tr><td>Acquired Extent</td><td><strong>${extentHa} Ha</strong> (${extentAcres} Acres)</td></tr>
            <tr><td>Classification</td><td>${go.landType} — ${go.landNature}</td></tr>
          </table>
        </div>
      `;
    } else {
      const vil = extractVillage(props) || "N/A";
      html = `
        <div class="iw-wrap">
          <div class="iw-title" style="color:#475569;">Non-Acquired Plot — RS No. ${surveyLabel}</div>
          <table class="iw-table">
            <tr><td>Village</td><td>${vil}</td></tr>
            <tr><td>Status</td><td>Not listed in ${meta.soNumber}</td></tr>
          </table>
        </div>
      `;
    }

    L.popup({ maxWidth: 340 })
      .setLatLng(latLng)
      .setContent(html)
      .openOn(map);
  }

  // --- UI & Dropdowns ---
  function populateFilters() {
    const talukSelect = document.getElementById("talukFilter");
    const villageSelect = document.getElementById("villageFilter");

    const rowsInScope = window.GO_SCHEDULE.filter((r) =>
      state.scopeMode === "requested" ? REQUESTED_TALUKS.has(r.taluk) : true
    );

    const taluks = [...new Set(rowsInScope.map((r) => r.taluk))];
    talukSelect.innerHTML = `<option value="ALL">All Taluks (${taluks.length})</option>` +
      taluks.map((t) => `<option value="${t}">${t}</option>`).join("");

    if (!taluks.includes(state.taluk)) state.taluk = "ALL";
    talukSelect.value = state.taluk;

    const vilRows = state.taluk === "ALL" ? rowsInScope : rowsInScope.filter((r) => r.taluk === state.taluk);
    const villages = [...new Set(vilRows.map((r) => r.village))];
    villageSelect.innerHTML = `<option value="ALL">All Villages (${villages.length})</option>` +
      villages.map((v) => `<option value="${v}">${v}</option>`).join("");

    if (!villages.includes(state.village)) state.village = "ALL";
    villageSelect.value = state.village;
  }

  function renderScheduleList(rows) {
    const listEl = document.getElementById("scheduleList");
    const maxShow = 150;
    const slice = rows.slice(0, maxShow);

    listEl.innerHTML = slice
      .map(
        (r) => `
      <div class="schedule-item" data-village="${r.village}" data-survey="${r.surveyNo}">
        <div class="schedule-item-top">
          <span>RS / Sy. No. ${r.surveyNo} — ${r.village}</span>
          <span class="${r.landType === "Private" ? "badge-private" : "badge-govt"}">${r.landType}</span>
        </div>
        <div class="schedule-item-meta">
          <span>${r.taluk} • ${r.landNature}</span>
          <strong>${r.areaHa} Ha</strong>
        </div>
      </div>`
      )
      .join("");

    if (rows.length > maxShow) {
      listEl.innerHTML += `<div style="text-align:center;font-size:11px;color:#64748b;padding:8px;">Showing ${maxShow} of ${rows.length} plots. Narrow filter or search to see more.</div>`;
    }

    listEl.querySelectorAll(".schedule-item").forEach((el) => {
      el.addEventListener("click", () => {
        const vil = el.dataset.village;
        const sy = el.dataset.survey;
        focusPlotOnMap(vil, sy);
      });
    });
  }

  function focusPlotOnMap(village, surveyNo) {
    if (!map) return;
    let found = null;
    for (const item of renderedFeatureLayers) {
      const go = item.feature.properties && item.feature.properties._goMatch;
      if (go && norm(go.village) === norm(village) && norm(go.surveyNo) === norm(surveyNo)) {
        found = item;
        break;
      }
    }

    if (found) {
      const info = getLayerBoundsAndCenter(found.layer);
      if (info) {
        const targetZoom = Math.max(map.getZoom(), 17);
        map.setView(info.center, targetZoom);
        openFeaturePopup(found.feature, info.center);
      }
    } else if (window.VILLAGE_COORDS[village]) {
      const c = window.VILLAGE_COORDS[village];
      map.setView([c.lat, c.lng], 15);
    }
  }

  function updateStatsAndLegend(rows) {
    const totalHa = rows.reduce((acc, r) => acc + r.areaHa, 0);
    const totalAcres = totalHa * 2.47105;

    document.getElementById("statPlotCount").textContent = rows.length;
    document.getElementById("statTotalHa").textContent = totalHa.toFixed(4) + " Ha";

    const scopeLabel =
      state.village !== "ALL"
        ? `${state.village} (${state.taluk !== "ALL" ? state.taluk : "Selected"})`
        : state.taluk !== "ALL"
        ? `${state.taluk} Taluk`
        : state.scopeMode === "requested"
        ? "Palakoderu, Bhimavaram & Kalla"
        : "All 6 Taluks (Full GO)";

    document.getElementById("legendScope").textContent = scopeLabel;
    document.getElementById("legendArea").textContent = `${totalHa.toFixed(4)} Ha (${totalAcres.toFixed(2)} Ac)`;
    document.getElementById("legendCount").textContent = `${rows.length} plots`;

    renderScheduleList(rows);
  }

  function panToSelectedVillage() {
    if (!map) return;
    if (state.village !== "ALL" && window.VILLAGE_COORDS[state.village]) {
      const c = window.VILLAGE_COORDS[state.village];
      const zoom =
        state.village === "Srungavruksham" ||
        state.village === "Goraganamudi" ||
        state.village === "Vissakoderu" ||
        state.village === "China Amiram" ||
        state.village === "Peda Amiram" ||
        state.village === "Vempadu" ||
        state.village === "Jakkaram" ||
        state.village === "Kopalle" ||
        state.village === "Kolanapalli" ||
        state.village === "Taderu" ||
        state.village === "Rayalam" ||
        state.village === "Gunupudi" ||
        state.village === "Veeravasaram" ||
        state.village === "Ajjamuru" ||
        state.village === "Pedapuleru" ||
        state.village === "Chinapulleru" ||
        state.village === "Seesali" ||
        state.village === "Pennada Agraharam" ||
        state.village === "Bhimavaram" ||
        state.village === "Cherukawada"
          ? 16
          : 15;
      map.setView([c.lat, c.lng], zoom);
    } else if (state.taluk !== "ALL") {
      const firstRow = window.GO_SCHEDULE.find((r) => r.taluk === state.taluk);
      if (firstRow && window.VILLAGE_COORDS[firstRow.village]) {
        const c = window.VILLAGE_COORDS[firstRow.village];
        map.setView([c.lat, c.lng], 13);
      }
    } else {
      map.setView([16.5449, 81.5212], 12);
    }
  }

  // --- Bhuvan WMS Layer Control ---
  function syncBhuvanWmsLayer() {
    if (!map) return;
    if (bhuvanWmsLayer) {
      map.removeLayer(bhuvanWmsLayer);
      bhuvanWmsLayer = null;
    }

    if (!state.bhuvanWmsEnabled) return;

    const baseUrl = document.getElementById("bhuvanWmsUrl").value.trim();
    const layers = document.getElementById("bhuvanWmsLayers").value.trim();
    const proxyUrl = document.getElementById("bhuvanProxyUrl").value.trim();
    const opacity = parseFloat(document.getElementById("bhuvanOpacity").value);

    bhuvanWmsLayer = window.createBhuvanWmsLayer({ baseUrl, layers, proxyUrl, opacity });
    bhuvanWmsLayer.addTo(map);
  }

  function setBaseMap(type) {
    if (!map || !baseLayers[type]) return;
    if (activeBaseLayer) {
      map.removeLayer(activeBaseLayer);
    }
    activeBaseLayer = baseLayers[type];
    activeBaseLayer.addTo(map);
    if (bhuvanWmsLayer && map.hasLayer(bhuvanWmsLayer)) {
      bhuvanWmsLayer.bringToFront();
    }
  }

  // --- Leaflet Map Initialization ---
  function initAcquisitionMap() {
    map = L.map("map", {
      center: [16.5449, 81.5212],
      zoom: 13,
      zoomControl: false
    });

    L.control.zoom({ position: "topright" }).addTo(map);

    const osmRoadmap = L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
      attribution: "&copy; OpenStreetMap contributors"
    });

    const esriSatellite = L.tileLayer(
      "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
      {
        maxZoom: 19,
        attribution: "Tiles &copy; Esri"
      }
    );

    const esriHybrid = L.layerGroup([
      L.tileLayer(
        "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
        {
          maxZoom: 19,
          attribution: "Tiles &copy; Esri"
        }
      ),
      L.tileLayer(
        "https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}",
        {
          maxZoom: 19,
          attribution: "Labels &copy; Esri"
        }
      ),
      L.tileLayer(
        "https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Transportation/MapServer/tile/{z}/{y}/{x}",
        {
          maxZoom: 19
        }
      )
    ]);

    baseLayers = {
      roadmap: osmRoadmap,
      satellite: esriSatellite,
      hybrid: esriHybrid
    };

    setBaseMap("hybrid");
    labelLayerGroup = L.layerGroup().addTo(map);

    // Load demo cadastral parcels immediately so the map is populated out-of-the-box
    currentGeoJSON = window.generateDemoCadastralGeoJSON(window.GO_SCHEDULE);
    renderGeoJSON();

    // Initialize separate Bvrm Option-3 Bypass RHS (KML) GIS layer
    if (typeof window.createOption3BypassController === "function") {
      option3BypassController = window.createOption3BypassController(map);
      populateOption3Placemarks();
      syncOption3Layer();
    }

    // Initialize separate 4-Lane Bypass Highway (IRC:SP:84-2019) GIS layer
    if (typeof window.createOption3FourLaneController === "function") {
      bypassHighwayController = window.createOption3FourLaneController(map);
      syncBypassHighwayLayer();
    }
  }

  function syncBypassHighwayLayer() {
    if (!bypassHighwayController) return;
    bypassHighwayController.render({
      enabled: state.hwEnabled,
      showRow: state.hwShowRow,
      showCrossSection: state.hwShowCrossSection,
      showMarkings: state.hwShowMarkings,
      showChainage: state.hwShowChainage,
      opacity: state.hwOpacity
    });
    const sub = document.getElementById("bypassHighwaySubControls");
    if (sub) {
      sub.classList.toggle("disabled", !state.hwEnabled);
    }
  }

  function populateOption3Placemarks() {
    const sel = document.getElementById("option3PlacemarkSelect");
    const fc = window.BVRM_OPTION3_BYPASS_GEOJSON;
    if (!sel || !fc || !fc.features) return;

    const groups = [
      { label: "Bypass Alignment", filter: (f) => f.properties.category === "alignment" },
      { label: "Bridges, VUPs & Viaduct (18)", filter: (f) => ["minor_bridge", "vup", "viaduct"].includes(f.properties.category) },
      { label: "Site & Landmark Pins (6)", filter: (f) => ["site_blue", "landmark_red"].includes(f.properties.category) }
    ];

    sel.innerHTML =
      `<option value="">— Jump to KML placemark (${fc.features.length}) —</option>` +
      groups
        .map((g) => {
          const items = fc.features.filter(g.filter);
          if (!items.length) return "";
          return `<optgroup label="${g.label}">${items
            .map((f) => `<option value="${f.properties.kml_id}">${f.properties.name}</option>`)
            .join("")}</optgroup>`;
        })
        .join("");
  }

  function syncOption3Layer() {
    if (!option3BypassController) return;
    option3BypassController.render({
      enabled: state.option3Enabled,
      showAlignment: state.option3ShowAlign,
      showStructures: state.option3ShowStructures,
      showLandmarks: state.option3ShowLandmarks,
      showLabels: state.option3ShowLabels
    });
    const sub = document.getElementById("option3SubControls");
    if (sub) {
      sub.classList.toggle("disabled", !state.option3Enabled);
    }
  }

  // --- Wire UI Events ---
  document.addEventListener("DOMContentLoaded", () => {
    populateFilters();
    updateStatsAndLegend(getFilteredSchedule());

    // Tabs
    document.querySelectorAll(".tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
        document.querySelectorAll(".tab-content").forEach((c) => c.classList.remove("active"));
        btn.classList.add("active");
        document.getElementById(btn.dataset.tab).classList.add("active");
      });
    });

    // Sidebar toggle
    document.getElementById("sidebarToggle").addEventListener("click", () => {
      document.getElementById("sidebar").classList.toggle("collapsed");
      if (map) {
        setTimeout(() => map.invalidateSize(), 250);
      }
    });

    // Map type buttons
    document.querySelectorAll(".maptype-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".maptype-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        setBaseMap(btn.dataset.maptype);
      });
    });

    // Scope & Filters
    document.getElementById("scopeFilter").addEventListener("change", (e) => {
      state.scopeMode = e.target.value;
      populateFilters();
      renderGeoJSON();
    });

    document.getElementById("talukFilter").addEventListener("change", (e) => {
      state.taluk = e.target.value;
      state.village = "ALL";
      populateFilters();
      renderGeoJSON();
      panToSelectedVillage();
    });

    document.getElementById("villageFilter").addEventListener("change", (e) => {
      state.village = e.target.value;
      renderGeoJSON();
      panToSelectedVillage();
    });

    document.getElementById("landTypeFilter").addEventListener("change", (e) => {
      state.landType = e.target.value;
      renderGeoJSON();
    });

    document.getElementById("surveySearch").addEventListener("input", (e) => {
      state.search = e.target.value;
      renderGeoJSON();
    });

    document.getElementById("toggleLabels").addEventListener("change", (e) => {
      state.showLabels = e.target.checked;
      renderGeoJSON();
    });

    document.getElementById("toggleNonAcquired").addEventListener("change", (e) => {
      state.showNonAcquired = e.target.checked;
      renderGeoJSON();
    });

    // Bvrm Option-3 Bypass RHS (KML) Separate GIS Layer Controls
    document.getElementById("toggleOption3Layer").addEventListener("change", (e) => {
      state.option3Enabled = e.target.checked;
      syncOption3Layer();
    });

    document.getElementById("toggleOption3Align").addEventListener("change", (e) => {
      state.option3ShowAlign = e.target.checked;
      syncOption3Layer();
    });

    document.getElementById("toggleOption3Structures").addEventListener("change", (e) => {
      state.option3ShowStructures = e.target.checked;
      syncOption3Layer();
    });

    document.getElementById("toggleOption3Landmarks").addEventListener("change", (e) => {
      state.option3ShowLandmarks = e.target.checked;
      syncOption3Layer();
    });

    document.getElementById("toggleOption3Labels").addEventListener("change", (e) => {
      state.option3ShowLabels = e.target.checked;
      syncOption3Layer();
    });

    document.getElementById("option3PlacemarkSelect").addEventListener("change", (e) => {
      const kmlId = e.target.value;
      if (kmlId && option3BypassController) {
        if (!state.option3Enabled) {
          state.option3Enabled = true;
          document.getElementById("toggleOption3Layer").checked = true;
          syncOption3Layer();
        }
        option3BypassController.focusPlacemark(kmlId);
      }
    });

    document.getElementById("zoomOption3Btn").addEventListener("click", () => {
      if (option3BypassController) option3BypassController.fitToBypass();
    });

    document.getElementById("exportOption3GeoJsonBtn").addEventListener("click", () => {
      if (!window.BVRM_OPTION3_BYPASS_GEOJSON) {
        alert("Option-3 Bypass GIS layer data is not loaded.");
        return;
      }
      window.exportRoadLayerAsGeoJSON(
        window.BVRM_OPTION3_BYPASS_GEOJSON,
        "Bvrm_Option3_Bypass_RHS.geojson"
      );
    });

    // 4-Lane Bypass Highway (IRC:SP:84-2019) Separate GIS Layer Controls
    document.getElementById("toggleBypassHighway").addEventListener("change", (e) => {
      state.hwEnabled = e.target.checked;
      syncBypassHighwayLayer();
    });

    document.getElementById("toggleHwRow").addEventListener("change", (e) => {
      state.hwShowRow = e.target.checked;
      syncBypassHighwayLayer();
    });

    document.getElementById("toggleHwCrossSection").addEventListener("change", (e) => {
      state.hwShowCrossSection = e.target.checked;
      syncBypassHighwayLayer();
    });

    document.getElementById("toggleHwMarkings").addEventListener("change", (e) => {
      state.hwShowMarkings = e.target.checked;
      syncBypassHighwayLayer();
    });

    document.getElementById("toggleHwChainage").addEventListener("change", (e) => {
      state.hwShowChainage = e.target.checked;
      syncBypassHighwayLayer();
    });

    document.getElementById("hwLayerOpacity").addEventListener("input", (e) => {
      state.hwOpacity = parseFloat(e.target.value);
      syncBypassHighwayLayer();
    });

    document.getElementById("zoomHwBtn").addEventListener("click", () => {
      if (bypassHighwayController) bypassHighwayController.fitToHighway();
    });

    document.getElementById("exportHwGeoJsonBtn").addEventListener("click", () => {
      if (!window.OPTION3_4LANE_HIGHWAY_GEOJSON) {
        alert("4-Lane Bypass Highway GIS layer data is not loaded.");
        return;
      }
      window.exportRoadLayerAsGeoJSON(
        window.OPTION3_4LANE_HIGHWAY_GEOJSON,
        "Bvrm_Option3_4Lane_Highway_IRC_SP_84.geojson"
      );
    });

    document.getElementById("exportHwKmlBtn").addEventListener("click", () => {
      if (!window.OPTION3_4LANE_HIGHWAY_GEOJSON) {
        alert("4-Lane Bypass Highway GIS layer data is not loaded.");
        return;
      }
      window.exportRoadLayerAsKML(
        window.OPTION3_4LANE_HIGHWAY_GEOJSON,
        "Bvrm_Option3_4Lane_Highway_IRC_SP_84.kml"
      );
    });

    // Bhuvan WMS Controls
    document.getElementById("toggleBhuvanWms").addEventListener("change", (e) => {
      state.bhuvanWmsEnabled = e.target.checked;
      syncBhuvanWmsLayer();
    });

    document.getElementById("bhuvanOpacity").addEventListener("input", () => {
      if (state.bhuvanWmsEnabled) syncBhuvanWmsLayer();
    });

    document.getElementById("applyBhuvanBtn").addEventListener("click", () => {
      state.bhuvanWmsEnabled = true;
      document.getElementById("toggleBhuvanWms").checked = true;
      syncBhuvanWmsLayer();
    });

    // Fetch Bhuvan WFS
    document.getElementById("fetchWfsBtn").addEventListener("click", async () => {
      if (!map) return;
      const statusEl = document.getElementById("overlayStatus");
      statusEl.textContent = "Fetching Bhuvan WFS features...";
      try {
        const fc = await window.fetchBhuvanWfsGeoJSON({
          wfsBaseUrl: document.getElementById("bhuvanWfsUrl").value.trim(),
          typeName: document.getElementById("bhuvanWfsType").value.trim(),
          bounds: map.getBounds(),
          proxyUrl: document.getElementById("bhuvanProxyUrl").value.trim()
        });
        currentGeoJSON = fc;
        renderGeoJSON();
        statusEl.textContent = `Loaded ${fc.features.length} parcels from Bhuvan WFS.`;
      } catch (err) {
        statusEl.textContent = `WFS Error: ${err.message} (Check CORS proxy or upload local GeoJSON/KML).`;
      }
    });

    // Local GeoJSON / KML Upload
    const fileInput = document.getElementById("cadastralFileInput");
    const dropzone = document.getElementById("dropzone");

    function handleUploadedFile(file) {
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (ev) => {
        const text = ev.target.result;
        const statusEl = document.getElementById("overlayStatus");
        try {
          if (file.name.toLowerCase().endsWith(".kml")) {
            currentGeoJSON = window.parseKmlToGeoJSON(text);
          } else {
            currentGeoJSON = JSON.parse(text);
          }
          renderGeoJSON();
          statusEl.textContent = `Loaded ${currentGeoJSON.features.length} polygons from ${file.name}.`;
        } catch (err) {
          statusEl.textContent = `Parse error: ${err.message}`;
        }
      };
      reader.readAsText(file);
    }

    dropzone.addEventListener("click", () => fileInput.click());
    fileInput.addEventListener("change", (e) => handleUploadedFile(e.target.files[0]));
    dropzone.addEventListener("dragover", (e) => {
      e.preventDefault();
      dropzone.classList.add("dragover");
    });
    dropzone.addEventListener("dragleave", () => dropzone.classList.remove("dragover"));
    dropzone.addEventListener("drop", (e) => {
      e.preventDefault();
      dropzone.classList.remove("dragover");
      handleUploadedFile(e.dataTransfer.files[0]);
    });

    // Reload Demo Data
    document.getElementById("loadDemoBtn").addEventListener("click", () => {
      currentGeoJSON = window.generateDemoCadastralGeoJSON(window.GO_SCHEDULE);
      renderGeoJSON();
      document.getElementById("overlayStatus").textContent = "Demo cadastral parcels loaded.";
    });

    // Export & Print
    document.getElementById("exportKmlBtn").addEventListener("click", () => {
      if (!activeAcquiredFeatures.length) {
        alert("No highlighted acquisition polygons in the current view to export.");
        return;
      }
      window.exportAcquiredAsKML(activeAcquiredFeatures);
    });

    document.getElementById("exportGeoJsonBtn").addEventListener("click", () => {
      if (!activeAcquiredFeatures.length) {
        alert("No highlighted acquisition polygons in the current view to export.");
        return;
      }
      window.exportAcquiredAsGeoJSON(activeAcquiredFeatures);
    });

    document.getElementById("printBtn").addEventListener("click", () => window.print());

    // Initialize Leaflet map immediately (no API key required)
    initAcquisitionMap();
  });
})();
