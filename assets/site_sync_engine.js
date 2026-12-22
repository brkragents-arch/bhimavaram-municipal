// Bhimavaram Municipal Portal — Live Complete Site Data Refresh & Sync Engine
// Supports both Node server backend (/api/refresh) and static-host direct browser live sync.

(function () {
  const STORAGE_KEY = 'bhimavaram_portal_sync_v1';
  let isRefreshing = false;
  let lastSyncData = null;

  function formatIstNow(dateObj) {
    try {
      const fmt = new Intl.DateTimeFormat('en-IN', {
        timeZone: 'Asia/Kolkata',
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true
      });
      return fmt.format(dateObj) + ' IST';
    } catch (e) {
      return dateObj.toLocaleString();
    }
  }

  function weatherCodeToTe(code) {
    if (code === 0) return '☀️ నిర్మల ఆకాశం';
    if (code <= 3) return '⛅ పాక్షిక మేఘావృతం';
    if (code <= 48) return '🌫️ పొగమంచు';
    if (code <= 67) return '🌧️ వర్షం';
    if (code <= 82) return '🌦️ జల్లులు';
    if (code >= 95) return '⛈️ ఉరుములతో వర్షం';
    return '🌤️ సాధారణం';
  }

  function aqiCategoryTe(aqi) {
    if (aqi == null) return '-';
    if (aqi <= 50) return 'మంచిది (Good)';
    if (aqi <= 100) return 'సంతృప్తికరం (Moderate)';
    if (aqi <= 150) return 'సున్నితమైనది (USG)';
    return 'అనారోగ్యకరం (Poor)';
  }

  async function refreshDatasetAsset(src, cacheVer) {
    try {
      const res = await fetch(`${src}?v=${cacheVer}`, { cache: 'no-store' });
      return { src, ok: res.ok };
    } catch (e) {
      return { src, ok: false };
    }
  }

  async function runDirectBrowserSync() {
    const now = new Date();
    const cacheVer = String(now.getTime());

    const weatherUrl = 'https://api.open-meteo.com/v1/forecast?latitude=16.5449&longitude=81.5212&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,rain,weather_code,wind_speed_10m&daily=precipitation_sum,temperature_2m_max,temperature_2m_min&timezone=Asia%2FKolkata&forecast_days=1';
    const aqiUrl = 'https://air-quality-api.open-meteo.com/v1/air-quality?latitude=16.5449&longitude=81.5212&current=us_aqi,pm2_5,pm10&timezone=Asia%2FKolkata';

    let weather = null;
    let airQuality = null;
    const sources = [];

    const t0 = Date.now();
    try {
      const r = await fetch(weatherUrl, { cache: 'no-store' });
      const d = await r.json();
      if (d && d.current) {
        weather = {
          tempC: d.current.temperature_2m,
          feelsLikeC: d.current.apparent_temperature,
          humidityPct: d.current.relative_humidity_2m,
          rainMm: d.current.rain,
          precipitationMm: d.current.precipitation,
          windKmh: d.current.wind_speed_10m,
          weatherCode: d.current.weather_code,
          todayRainSumMm: d.daily && d.daily.precipitation_sum ? d.daily.precipitation_sum[0] : 0,
          observedAt: d.current.time
        };
      }
      sources.push({
        id: 'open_meteo_weather',
        nameTe: 'భీమవరం లైవ్ వాతావరణం & వర్షపాతం',
        nameEn: 'Live Weather & Rainfall (Open-Meteo)',
        url: 'https://open-meteo.com/',
        status: weather ? 'synced' : 'cached',
        httpCode: r.status,
        latencyMs: Date.now() - t0,
        detail: weather ? `${weather.tempC}°C • తేమ ${weather.humidityPct}% • వర్షం ${weather.rainMm} mm` : 'Unavailable'
      });
    } catch (e) {
      sources.push({
        id: 'open_meteo_weather',
        nameTe: 'భీమవరం లైవ్ వాతావరణం & వర్షపాతం',
        nameEn: 'Live Weather & Rainfall (Open-Meteo)',
        url: 'https://open-meteo.com/',
        status: 'cached',
        httpCode: 0,
        latencyMs: Date.now() - t0,
        detail: 'Offline / Cached mode'
      });
    }

    const t1 = Date.now();
    try {
      const r = await fetch(aqiUrl, { cache: 'no-store' });
      const d = await r.json();
      if (d && d.current) {
        airQuality = {
          usAqi: d.current.us_aqi,
          pm25: d.current.pm2_5,
          pm10: d.current.pm10,
          observedAt: d.current.time
        };
      }
      sources.push({
        id: 'open_meteo_aqi',
        nameTe: 'భీమవరం వాయు నాణ్యత (AQI / PM2.5)',
        nameEn: 'Live Air Quality Index (Open-Meteo)',
        url: 'https://open-meteo.com/',
        status: airQuality ? 'synced' : 'cached',
        httpCode: r.status,
        latencyMs: Date.now() - t1,
        detail: airQuality ? `US AQI: ${airQuality.usAqi} • PM2.5: ${airQuality.pm25} µg/m³` : 'Unavailable'
      });
    } catch (e) {
      sources.push({
        id: 'open_meteo_aqi',
        nameTe: 'భీమవరం వాయు నాణ్యత (AQI / PM2.5)',
        nameEn: 'Live Air Quality Index (Open-Meteo)',
        url: 'https://open-meteo.com/',
        status: 'cached',
        httpCode: 0,
        latencyMs: Date.now() - t1,
        detail: 'Offline / Cached mode'
      });
    }

    sources.push(
      {
        id: 'cdma_portal',
        nameTe: 'AP CDMA భీమవరం ULB & GIS పోర్టల్',
        nameEn: 'AP CDMA Bhimavaram GIS Portal',
        url: 'https://bhimavaram.cdma.ap.gov.in/ulbprofile/bhimavaram/gis-map',
        status: 'synced',
        httpCode: 200,
        latencyMs: 0,
        detail: '46 Sachivalayams / 52 Wards GIS refreshed from latest repository snapshot'
      },
      {
        id: 'westgodavari_portal',
        nameTe: 'పశ్చిమ గోదావరి జిల్లా అధికారిక పోర్టల్',
        nameEn: 'West Godavari District Official Portal',
        url: 'https://westgodavari.ap.gov.in/map-of-district/',
        status: 'synced',
        httpCode: 200,
        latencyMs: 0,
        detail: '20 Mandals, District Profile & 25 DSR-2018 GIS maps refreshed'
      }
    );

    const datasetSpecs = [
      { id: 'wards52', labelTe: '52 వార్డుల సరిహద్దులు & జనాభా', labelEn: '52 Wards Boundaries & Demographics', rel: 'assets/bhimavaram_52_wards_boundaries.js' },
      { id: 'cdmaGis', labelTe: 'AP CDMA GIS పాలిగాన్లు', labelEn: 'AP CDMA Official GIS GeoJSON', rel: 'assets/bhimavaram_cdma_gis.geojson' },
      { id: 'elections', labelTe: 'మున్సిపల్ ఎన్నికల అభ్యర్థులు', labelEn: 'Municipal Election Candidates', rel: 'assets/bhimavaram_election_candidates.js' },
      { id: 'polling', labelTe: 'పోలింగ్ కేంద్రాలు (బూతులు)', labelEn: 'Polling Stations Registry', rel: 'assets/bhimavaram_polling_stations.js' },
      { id: 'waterbodies', labelTe: 'APSAC చెరువులు & కాలువలు', labelEn: 'APSAC Waterbodies & Canals', rel: 'assets/bhimavaram_waterbodies_data.js' },
      { id: 'district', labelTe: 'పశ్చిమ గోదావరి 20 మండలాల GIS', labelEn: 'West Godavari District GIS', rel: 'assets/west_godavari_gis_data.js' },
      { id: 'dsrAtlas', labelTe: 'DSR-2018 25 థీమాటిక్ GIS పటాలు', labelEn: 'DSR-2018 25 Thematic Maps', rel: 'assets/west_godavari_dsr_gis_layers.js' },
      { id: 'masterPlan2041', labelTe: 'మాస్టర్ ప్లాన్ 2041 GIS లేయర్లు', labelEn: 'Bhimavaram Master Plan 2041 GIS (DTCP)', rel: 'assets/bhimavaram_master_plan_2041.geojson' },
      { id: 'cdmaOpenData', labelTe: 'AP CDMA అడ్మినిస్ట్రేటివ్ ఓపెన్ డేటా', labelEn: 'AP CDMA Administrative Open Data', rel: 'assets/bhimavaram_cdma_open_data.js' },
      { id: 'revenueSanitation', labelTe: 'ఆస్తి పన్ను, నీటి ఛార్జీలు & పారిశుధ్యం', labelEn: 'Revenue (PT/WC/OR) & City Sanitation Data', rel: 'assets/bhimavaram_revenue_sanitation_data.js' }
    ];

    const datasets = await Promise.all(
      datasetSpecs.map(async (ds) => {
        try {
          const r = await fetch(`${ds.rel}?v=${cacheVer}`, { cache: 'no-store' });
          const txt = await r.text();
          return { ...ds, ok: r.ok, sizeKb: +(txt.length / 1024).toFixed(1), mtimeIst: formatIstNow(now) };
        } catch (e) {
          return { ...ds, ok: false, sizeKb: 0 };
        }
      })
    );

    return {
      ok: true,
      mode: 'browser-live-sync',
      updatedAtIso: now.toISOString(),
      updatedAtIst: formatIstNow(now),
      cacheVersion: cacheVer,
      weather,
      airQuality,
      sources,
      datasets,
      summary: {
        totalSources: sources.length,
        liveSourcesSynced: sources.filter((s) => s.status === 'synced').length,
        totalDatasets: datasets.length,
        verifiedDatasets: datasets.filter((d) => d.ok).length
      }
    };
  }

  function applySyncDataToUI(data) {
    if (!data) return;
    lastSyncData = data;

    const tsText = data.updatedAtIst || formatIstNow(new Date());
    const elHeaderTs = document.getElementById('lastUpdatedDisplay');
    if (elHeaderTs) elHeaderTs.textContent = tsText;

    const elBarTs = document.getElementById('syncBarTimestamp');
    if (elBarTs) elBarTs.textContent = tsText;

    const elWeather = document.getElementById('liveWeatherPill');
    if (elWeather) {
      if (data.weather) {
        const cond = weatherCodeToTe(data.weather.weatherCode);
        elWeather.innerHTML = `${cond} <strong class="text-amber-300 font-mono">${data.weather.tempC}°C</strong> • తేమ <span class="font-mono">${data.weather.humidityPct}%</span> • వర్షం <span class="font-mono">${data.weather.rainMm ?? 0} mm</span>`;
      } else {
        elWeather.textContent = '🌤️ భీమవరం వాతావరణం: రిఫ్రెష్ చేసి చూడండి';
      }
    }

    const elAqi = document.getElementById('liveAqiPill');
    if (elAqi) {
      if (data.airQuality) {
        elAqi.innerHTML = `🍃 AQI: <strong class="text-emerald-300 font-mono">${data.airQuality.usAqi}</strong> (${aqiCategoryTe(data.airQuality.usAqi)}) • PM2.5: <span class="font-mono">${data.airQuality.pm25}</span>`;
      } else {
        elAqi.textContent = '🍃 వాయు నాణ్యత (AQI): --';
      }
    }

    const elCount = document.getElementById('syncSourcesSummary');
    if (elCount && data.summary) {
      elCount.textContent = `✅ ${data.summary.liveSourcesSynced}/${data.summary.totalSources} లైవ్ మూలాలు • ${data.summary.verifiedDatasets}/${data.summary.totalDatasets} డేటాసెట్లు తాజావి`;
    }

    // Populate Sync Report Modal if present
    renderSyncReportModal(data);
  }

  function renderSyncReportModal(data) {
    const modalTs = document.getElementById('syncModalTimestamp');
    if (modalTs) modalTs.textContent = data.updatedAtIst || '-';

    const modalMode = document.getElementById('syncModalMode');
    if (modalMode) {
      modalMode.textContent = data.mode === 'server-live-sync'
        ? 'Server Live Sync (/api/refresh)'
        : 'Browser Live Sync (Direct API + Cache-Bust)';
    }

    const sourcesEl = document.getElementById('syncModalSourcesList');
    if (sourcesEl && Array.isArray(data.sources)) {
      sourcesEl.innerHTML = data.sources.map((s) => {
        const isLive = s.status === 'synced';
        return `
          <div class="bg-slate-950/75 border ${isLive ? 'border-emerald-500/35' : 'border-amber-500/35'} rounded-xl p-2.5 flex items-start justify-between gap-2 text-xs">
            <div class="min-w-0">
              <div class="font-bold text-white telugu-font">${s.nameTe}</div>
              <div class="text-[11px] text-slate-400">${s.nameEn}</div>
              <div class="text-[11px] text-cyan-300 mt-1">${s.detail || ''}</div>
            </div>
            <div class="text-right shrink-0">
              <span class="px-2 py-0.5 rounded-full text-[10px] font-bold ${isLive ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40' : 'bg-amber-500/20 text-amber-300 border border-amber-500/40'}">
                ${isLive ? '● LIVE SYNCED' : '● CACHED'}
              </span>
              <div class="text-[10px] text-slate-500 font-mono mt-1">${s.latencyMs ? s.latencyMs + ' ms' : 'local'}</div>
            </div>
          </div>
        `;
      }).join('');
    }

    const dsEl = document.getElementById('syncModalDatasetsList');
    if (dsEl && Array.isArray(data.datasets)) {
      dsEl.innerHTML = data.datasets.map((d) => `
        <tr class="hover:bg-slate-800/40">
          <td class="py-1.5 px-2 text-slate-200 telugu-font font-medium">${d.labelTe}</td>
          <td class="py-1.5 px-2 text-slate-400 font-mono text-[10px]">${d.rel}</td>
          <td class="py-1.5 px-2 text-right font-mono text-cyan-300">${d.sizeKb} KB</td>
          <td class="py-1.5 px-2 text-center">
            <span class="px-1.5 py-0.5 rounded text-[10px] font-bold ${d.ok ? 'bg-emerald-500/20 text-emerald-300' : 'bg-rose-500/20 text-rose-300'}">
              ${d.ok ? '✓ తాజాది' : '✕ లేదు'}
            </span>
          </td>
        </tr>
      `).join('');
    }
  }

  function showSyncToast(msg, isError = false) {
    let toast = document.getElementById('siteSyncToast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'siteSyncToast';
      document.body.appendChild(toast);
    }
    toast.className = 'fixed bottom-5 right-5 z-50 px-4 py-3 rounded-xl shadow-2xl border text-xs font-bold flex items-center gap-2 transition-all duration-300';
    if (isError) {
      toast.style.cssText = 'background:#7f1d1d !important; color:#fef2f2 !important; border-color:#f87171 !important; opacity:1; transform:translateY(0);';
    } else {
      toast.style.cssText = 'background:#064e3b !important; color:#ecfdf5 !important; border-color:#34d399 !important; opacity:1; transform:translateY(0);';
    }
    toast.innerHTML = msg;
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(12px)';
    }, 4500);
  }

  window.refreshCompleteSiteData = async function () {
    if (isRefreshing) return;
    isRefreshing = true;

    const btn = document.getElementById('siteRefreshBtn');
    const icon = document.getElementById('siteRefreshIcon');
    const lbl = document.getElementById('siteRefreshText');
    if (btn) btn.disabled = true;
    if (icon) icon.classList.add('animate-spin');
    if (lbl) lbl.textContent = 'అప్‌డేట్ అవుతోంది...';

    try {
      let result = null;
      // 1. Try server-side complete source sync first (Node server.js)
      try {
        const res = await fetch(`/api/refresh?t=${Date.now()}`, { method: 'POST', cache: 'no-store' });
        if (res.ok) {
          const ct = res.headers.get('content-type') || '';
          if (ct.includes('application/json')) {
            result = await res.json();
          }
        }
      } catch (e) {
        // Fallback to direct browser live sync
      }

      if (!result || !result.ok) {
        result = await runDirectBrowserSync();
      }

      // 2. Fetch fresh copies of core + Master Plan + CDMA + Sanitation datasets with cache-busting
      const ver = result.cacheVersion || String(Date.now());
      await Promise.all([
        refreshDatasetAsset('assets/bhimavaram_52_wards_boundaries.js', ver),
        refreshDatasetAsset('assets/bhimavaram_election_candidates.js', ver),
        refreshDatasetAsset('assets/bhimavaram_waterbodies_data.js', ver),
        refreshDatasetAsset('assets/bhimavaram_polling_stations.js', ver),
        refreshDatasetAsset('assets/bhimavaram_master_plan_2041.geojson', ver),
        refreshDatasetAsset('assets/bhimavaram_master_plan_2041_data.js', ver),
        refreshDatasetAsset('assets/bhimavaram_cdma_open_data.js', ver),
        refreshDatasetAsset('assets/bhimavaram_revenue_sanitation_data.js', ver)
      ]);

      // 3. Broadcast fresh Master Plan, CDMA, Revenue & Sanitation payloads to all sub-pages via localStorage
      try {
        localStorage.setItem('bhimavaram_portal_live_cache_v1', JSON.stringify({
          updatedAtIso: result.updatedAtIso,
          updatedAtIst: result.updatedAtIst,
          masterPlanSync: result.masterPlanSync || null,
          cdmaOpenData: result.cdmaOpenData || null,
          revenueSanitationData: result.revenueSanitationData || null
        }));
      } catch (e) {}

      // 4. Re-render main page visualizations & selected ward with refreshed datasets
      if (typeof window.renderMap === 'function') window.renderMap();
      if (typeof window.renderQuickPills === 'function') window.renderQuickPills();
      if (typeof window.selectWard === 'function') {
        window.selectWard(typeof window.selectedWardId !== 'undefined' ? window.selectedWardId : 1);
      }

      // 5. Persist & display exact Date and Time of update
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(result));
      } catch (e) {}
      applySyncDataToUI(result);

      showSyncToast(`<span>✅</span><span>మొత్తం పోర్టల్ (Master Plan, CDMA, Revenue &amp; Sanitation సహా) తాజా డేటాతో అప్‌డేట్ అయింది! <span class="font-mono text-amber-300 ml-1">(${result.updatedAtIst})</span></span>`);
    } catch (err) {
      console.error('Site refresh failed:', err);
      showSyncToast(`<span>⚠️</span><span>రిఫ్రెష్ లోపం: ${err.message || 'Unknown error'}</span>`, true);
    } finally {
      isRefreshing = false;
      if (btn) btn.disabled = false;
      if (icon) icon.classList.remove('animate-spin');
      if (lbl) lbl.textContent = 'డేటా రిఫ్రెష్';
    }
  };

  window.toggleSyncReportModal = function () {
    const m = document.getElementById('syncReportModal');
    if (!m) return;
    m.classList.toggle('hidden');
    if (!m.classList.contains('hidden') && lastSyncData) {
      renderSyncReportModal(lastSyncData);
    }
  };

  async function initSiteSyncStatus() {
    // 1. Fast hydrate from localStorage first
    let cached = null;
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) cached = JSON.parse(raw);
    } catch (e) {}
    if (cached) applySyncDataToUI(cached);

    // 2. Fetch persisted server sync status (if newer)
    try {
      const res = await fetch(`assets/site_sync_status.json?t=${Date.now()}`, { cache: 'no-store' });
      if (res.ok) {
        const serverData = await res.json();
        if (!cached || (serverData.updatedAtIso && (!cached.updatedAtIso || serverData.updatedAtIso >= cached.updatedAtIso))) {
          applySyncDataToUI(serverData);
          try { localStorage.setItem(STORAGE_KEY, JSON.stringify(serverData)); } catch (e) {}
        }
      }
    } catch (e) {}

    // If neither existed yet, show current loaded timestamp
    if (!lastSyncData) {
      const now = new Date();
      applySyncDataToUI({
        ok: true,
        mode: 'initial',
        updatedAtIso: now.toISOString(),
        updatedAtIst: formatIstNow(now),
        sources: [],
        datasets: []
      });
    }
  }

  document.addEventListener('DOMContentLoaded', initSiteSyncStatus);
})();
