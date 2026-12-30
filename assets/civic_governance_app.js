/**
 * ============================================================================
 * Bhimavaram Multi-Agent Ward Governance & Civic Issue Portal — UI Controller
 * ============================================================================
 * Connects the 5-Tier RBAC UI (civic-governance-portal.html) to:
 *   1. Live Node.js REST API (/api/governance/*) with seamless localStorage fallback
 *   2. CivicAgentsEngine (4-Agent AI Pipeline + AP SSR 2026-27 + Dynamic Priority)
 *   3. Real Bhimavaram Datasets (52 Ward Polygons, 52 Elected Councillors, AP CDMA Revenue)
 *   4. Interactive Leaflet GIS Maps & Chart.js Financial Visualizations
 */

(function () {
  'use strict';

  const STORAGE_KEY = 'bvrm_civic_governance_state_v2_te';
  const Engine = window.CivicAgentsEngine;
  const I18n = window.CivicI18n || { t: (k) => k, tNested: (g, k) => k, getLang: () => 'en', applyStaticTranslations: () => {} };
  const tr = (k) => I18n.t(k);
  const tN = (g, k) => I18n.tNested(g, k);
  const WARDS = Array.isArray(window.BHIMAVARAM_52_WARDS_DATA) ? window.BHIMAVARAM_52_WARDS_DATA : [];
  const COUNCILLORS = window.BHIMAVARAM_ELECTION_CANDIDATES || {};
  const REV_DATA = (window.BHIMAVARAM_REVENUE_SANITATION && window.BHIMAVARAM_REVENUE_SANITATION.propertyTax)
    ? window.BHIMAVARAM_REVENUE_SANITATION.propertyTax.wards || []
    : [];

  let appState = null;
  let budgetReport = null;
  let apiAvailable = false;
  let activeRole = 'CITIZEN';
  let activeDeptFilter = 'ALL';
  let editingBoqTicketCode = null;
  let editingBoqItems = [];

  // Citizen intake state
  let citizenPin = { lat: 16.5432, lng: 81.5228, wardNo: 14, wardNameEn: 'Mavullamma Temple & Main Market' };
  let citizenPhotoDataUrl = null;
  let riPhotoDataUrl = null;
  let speechRecognition = null;
  let isRecordingVoice = false;

  // Map & Chart instances
  let citizenMap = null;
  let citizenPinMarker = null;
  let citizenDupCircle = null;
  let citizenTicketLayer = null;
  let councillorMap = null;
  let councillorWardLayer = null;
  let budgetGaugeChart = null;
  let yoyBudgetChart = null;

  // --------------------------------------------------------------------------
  // HELPERS
  // --------------------------------------------------------------------------
  function fmtINR(num) {
    const v = Number(num) || 0;
    return '₹' + Math.round(v).toLocaleString('en-IN');
  }
  function fmtCr(num) {
    return '₹' + ((Number(num) || 0) / 10000000).toFixed(2) + ' Cr';
  }
  function fmtLakhs(num) {
    return '₹' + ((Number(num) || 0) / 100000).toFixed(2) + ' L';
  }
  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function timeAgo(iso) {
    if (!iso) return 'Just now';
    const diffMin = Math.max(0, Math.round((Date.now() - new Date(iso).getTime()) / 60000));
    if (diffMin < 1) return 'Just now';
    if (diffMin < 60) return diffMin + 'm ago';
    const h = Math.round(diffMin / 60);
    if (h < 48) return h + 'h ago';
    return Math.round(h / 24) + 'd ago';
  }
  function showToast(msg, type) {
    const box = document.getElementById('toastBox');
    if (!box) return;
    const colors = {
      success: 'bg-emerald-950/95 border-emerald-400 text-emerald-100',
      warn: 'bg-amber-950/95 border-amber-400 text-amber-100',
      error: 'bg-rose-950/95 border-rose-400 text-rose-100',
      info: 'bg-slate-900/95 border-cyan-400 text-cyan-100'
    };
    const el = document.createElement('div');
    el.className = `px-3.5 py-2.5 rounded-xl border text-xs font-semibold shadow-xl backdrop-blur ${colors[type || 'info']}`;
    el.textContent = msg;
    box.appendChild(el);
    setTimeout(() => { el.remove(); }, 4500);
  }
  function priorityBadge(score) {
    if (score >= 80) return `<span class="px-2 py-0.5 rounded-full text-[10px] font-black bg-rose-500/20 text-rose-300 border border-rose-400/50">P-${score} CRITICAL</span>`;
    if (score >= 60) return `<span class="px-2 py-0.5 rounded-full text-[10px] font-black bg-amber-500/20 text-amber-300 border border-amber-400/50">P-${score} HIGH</span>`;
    return `<span class="px-2 py-0.5 rounded-full text-[10px] font-black bg-sky-500/20 text-sky-300 border border-sky-400/50">P-${score} NORMAL</span>`;
  }
  function stageBadge(stage) {
    const s = Engine.STAGES[stage] || Engine.STAGES.SUBMITTED;
    const label = tN('stages', stage) || s.label;
    const prefix = I18n.getLang() === 'te' ? `దశ ${s.step}` : `Stage ${s.step}`;
    return `<span class="px-2 py-0.5 rounded-full text-[10px] font-bold border" style="color:${s.color};border-color:${s.color}66;background:${s.color}1a">${prefix}: ${esc(label)}</span>`;
  }
  function deptBadge(dept) {
    const d = Engine.DEPARTMENTS[dept] || Engine.DEPARTMENTS.ROADS;
    const dLabel = tN('depts', dept) || d.name.split(' ')[0];
    return `<span class="px-2 py-0.5 rounded-md text-[10px] font-bold bg-slate-800 text-slate-200 border border-slate-700">${d.icon} ${esc(dLabel)}</span>`;
  }

  // --------------------------------------------------------------------------
  // PERSISTENCE LAYER (LIVE API WITH LOCALSTORAGE FALLBACK)
  // --------------------------------------------------------------------------
  async function apiCall(path, method, body) {
    if (!apiAvailable) return null;
    try {
      const res = await fetch(path, {
        method: method || 'GET',
        headers: { 'Content-Type': 'application/json' },
        body: body ? JSON.stringify(body) : undefined
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || (json.errors && json.errors.join('; ')) || 'API error');
      return json;
    } catch (err) {
      if (method === 'GET') {
        apiAvailable = false;
        return null;
      }
      throw err;
    }
  }

  function saveLocalState() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(appState)); } catch (e) {}
  }

  function appendLocalAudit(entry) {
    appState.auditLogs = appState.auditLogs || [];
    appState.auditLogs.unshift({
      id: 'AUD-' + Date.now(),
      timestamp: new Date().toISOString(),
      ...entry
    });
  }

  async function initState() {
    try {
      const res = await fetch('/api/governance/state');
      if (res.ok) {
        const json = await res.json();
        if (json && json.ok && json.state) {
          apiAvailable = true;
          appState = json.state;
          budgetReport = json.budget;
          updateApiBadge(true);
          return;
        }
      }
    } catch (e) {}

    // Static hosting / offline fallback
    apiAvailable = false;
    updateApiBadge(false);
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && Array.isArray(parsed.tickets)) appState = parsed;
      }
    } catch (e) {}
    if (!appState) appState = Engine.createSeedState();
    Engine.reprioritizeAllTickets(appState.tickets);
    budgetReport = Engine.reconcileBudget(appState.tickets, appState.yoyBudgets);
    saveLocalState();
  }

  function updateApiBadge(isLive) {
    const el = document.getElementById('apiModeBadge');
    if (!el) return;
    if (isLive) {
      el.textContent = tr('liveApi');
      el.className = 'px-2 py-0.5 text-[11px] font-bold rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/40';
    } else {
      el.textContent = tr('localSync');
      el.className = 'px-2 py-0.5 text-[11px] font-bold rounded-full bg-amber-500/20 text-amber-300 border border-amber-400/40';
    }
  }

  function recomputeAndRenderAll() {
    Engine.reprioritizeAllTickets(appState.tickets);
    budgetReport = Engine.reconcileBudget(appState.tickets, appState.yoyBudgets);
    saveLocalState();
    renderGlobalCounters();
    renderCitizenTracker();
    renderCitizenMapPins();
    if (activeRole === 'REVENUE_INSPECTOR') renderRiDashboard();
    if (activeRole === 'WARD_COUNCILLOR') renderCouncillorDashboard();
    if (activeRole === 'SECTION_HEAD') renderSectionHeadDashboard();
    if (activeRole === 'COUNCIL_COMMISSIONER') renderCouncilDashboard();
  }

  // --------------------------------------------------------------------------
  // GLOBAL COUNTERS & ROLE SWITCHING
  // --------------------------------------------------------------------------
  function renderGlobalCounters() {
    const counts = { SUBMITTED: 0, TECH_VERIFIED: 0, COUNCIL_APPROVED: 0, WORK_ORDER_ISSUED: 0, EXECUTION_CLOSED: 0 };
    appState.tickets.forEach((t) => { if (counts[t.stage] !== undefined) counts[t.stage]++; });
    document.getElementById('cnt-stage1').textContent = counts.SUBMITTED;
    document.getElementById('cnt-stage2').textContent = counts.TECH_VERIFIED;
    document.getElementById('cnt-stage3').textContent = counts.COUNCIL_APPROVED;
    document.getElementById('cnt-stage4').textContent = counts.WORK_ORDER_ISSUED;
    document.getElementById('cnt-stage5').textContent = counts.EXECUTION_CLOSED;

    document.getElementById('tel-agent1').textContent = `${appState.tickets.length} Tickets Triaged • 52-Ward PIP`;
    const avgPrio = appState.tickets.length ? Math.round(appState.tickets.reduce((s, t) => s + (t.priorityScore || 0), 0) / appState.tickets.length) : 0;
    document.getElementById('tel-agent2').textContent = `Avg Priority ${avgPrio}/100 • AP SSR 2026–27`;
    document.getElementById('tel-agent3').textContent = `${(appState.slaNudges || []).length} SLA Nudges Logged • 5 Depts`;
    if (budgetReport) {
      document.getElementById('tel-agent4').textContent = `FY 26-27: ${budgetReport.totals.utilizationPct}% Utilized (${fmtCr(budgetReport.totals.remainingBudget)} Left)`;
    }
  }

  window.switchRole = function (role) {
    activeRole = role;
    document.querySelectorAll('.role-panel').forEach((p) => p.classList.add('hidden'));
    const target = document.getElementById('panel-' + role);
    if (target) target.classList.remove('hidden');

    document.querySelectorAll('.role-tab').forEach((btn) => {
      if (btn.dataset.role === role) btn.classList.add('role-tab-active');
      else btn.classList.remove('role-tab-active');
    });
    document.getElementById('activeRoleBadge').textContent = tN('roles', role) || role.replace(/_/g, ' ');

    if (role === 'CITIZEN') {
      setTimeout(() => { if (citizenMap) citizenMap.invalidateSize(); }, 120);
      renderCitizenTracker();
    } else if (role === 'REVENUE_INSPECTOR') {
      renderRiDashboard();
    } else if (role === 'WARD_COUNCILLOR') {
      renderCouncillorDashboard();
      setTimeout(() => { if (councillorMap) councillorMap.invalidateSize(); }, 150);
    } else if (role === 'SECTION_HEAD') {
      renderSectionHeadDashboard();
    } else if (role === 'COUNCIL_COMMISSIONER') {
      renderCouncilDashboard();
    }
  };

  // --------------------------------------------------------------------------
  // PANEL 1: CITIZEN PORTAL (VOICE + MAP PIN-DROPPER + TRACKER)
  // --------------------------------------------------------------------------
  function initCitizenMap() {
    if (citizenMap || typeof L === 'undefined') return;
    citizenMap = L.map('citizenMap', { zoomControl: true }).setView([16.5449, 81.5212], 13);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '&copy; OpenStreetMap | Bhimavaram 52 Wards GIS'
    }).addTo(citizenMap);

    // Draw all 52 official Bhimavaram ward boundaries
    WARDS.forEach((w) => {
      if (!w.polygon) return;
      const poly = L.polygon(w.polygon, {
        color: '#38bdf8', weight: 1.2, opacity: 0.65, fillColor: '#0ea5e9', fillOpacity: 0.08
      }).addTo(citizenMap);
      poly.bindTooltip(`Ward ${w.ward}: ${w.nameEn}`, { sticky: true });
      poly.on('click', (e) => setCitizenLocation(e.latlng.lat, e.latlng.lng));
    });

    citizenTicketLayer = L.layerGroup().addTo(citizenMap);
    citizenMap.on('click', (e) => setCitizenLocation(e.latlng.lat, e.latlng.lng));
    setCitizenLocation(citizenPin.lat, citizenPin.lng);
    renderCitizenMapPins();
  }

  function setCitizenLocation(lat, lng) {
    const detected = Engine.detectWardFromCoords(lat, lng, WARDS);
    citizenPin = { lat: Number(lat.toFixed(5)), lng: Number(lng.toFixed(5)), ...detected };

    if (citizenPinMarker) citizenMap.removeLayer(citizenPinMarker);
    if (citizenDupCircle) citizenMap.removeLayer(citizenDupCircle);

    const customPinIcon = L.divIcon({
      className: '',
      html: '<div style="width:26px;height:26px;border-radius:9999px;background:#ef4444;border:3px solid #ffffff;box-shadow:0 4px 12px rgba(0,0,0,0.5);display:flex;align-items:center;justify-content:center;color:#fff;font-size:12px;font-weight:900;">📍</div>',
      iconSize: [26, 26],
      iconAnchor: [13, 13],
      popupAnchor: [0, -14]
    });
    citizenPinMarker = L.marker([citizenPin.lat, citizenPin.lng], { icon: customPinIcon }).addTo(citizenMap)
      .bindPopup(`<b>Selected Location</b><br/>Ward ${citizenPin.wardNo}: ${esc(citizenPin.nameEn)}`).openPopup();

    citizenDupCircle = L.circle([citizenPin.lat, citizenPin.lng], {
      radius: 250, color: '#f59e0b', fillColor: '#f59e0b', fillOpacity: 0.12, dashArray: '5,5', weight: 1.5
    }).addTo(citizenMap);

    document.getElementById('citWardDetected').textContent = `Ward ${citizenPin.wardNo} — ${citizenPin.nameEn}`;
    document.getElementById('citCoordsDisplay').textContent = `${citizenPin.lat}, ${citizenPin.lng} (${citizenPin.method})`;
    const addrInput = document.getElementById('citAddress');
    if (addrInput && !addrInput.value.trim()) {
      addrInput.value = `Near ${(citizenPin.landmarks && citizenPin.landmarks[0]) || citizenPin.nameEn}, Ward ${citizenPin.wardNo}, Bhimavaram`;
    }

    // Live 250m duplicate radar check
    const deptGuess = document.getElementById('citDept').value ||
      Engine.classifyIssueNLP(document.getElementById('citTitle').value + ' ' + document.getElementById('citDesc').value).department;
    const dup = Engine.detectDuplicateTickets(citizenPin.lat, citizenPin.lng, deptGuess, appState.tickets, 250);
    const warnEl = document.getElementById('duplicateWarningBanner');
    if (dup.isDuplicate) {
      warnEl.classList.remove('hidden');
      warnEl.innerHTML = `<strong>⚠️ Duplicate Radar Alert (250m):</strong> ${dup.nearbyMatches.length} similar open ticket(s) found nearby (e.g., <b>${esc(dup.nearbyMatches[0].ticketCode)}</b> — ${dup.nearbyMatches[0].distanceMeters}m away). Submitting will cluster and boost priority volume score!`;
    } else {
      warnEl.classList.add('hidden');
    }
  }

  function renderCitizenMapPins() {
    if (!citizenTicketLayer) return;
    citizenTicketLayer.clearLayers();
    appState.tickets.forEach((t) => {
      if (typeof t.lat !== 'number' || typeof t.lng !== 'number') return;
      const st = Engine.STAGES[t.stage] || Engine.STAGES.SUBMITTED;
      L.circleMarker([t.lat, t.lng], {
        radius: 7, color: '#ffffff', weight: 1.5, fillColor: st.color, fillOpacity: 0.9
      })
        .bindPopup(`<b>${esc(t.ticketCode)}</b> (Ward ${t.wardNo})<br/>${esc(t.title)}<br/>Priority: <b>${t.priorityScore}/100</b> • ${esc(st.label)}`)
        .addTo(citizenTicketLayer);
    });
  }

  window.useBrowserGps = function () {
    if (!navigator.geolocation) {
      showToast('Browser GPS not supported — click anywhere on the map.', 'warn');
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setCitizenLocation(pos.coords.latitude, pos.coords.longitude);
        if (citizenMap) citizenMap.setView([pos.coords.latitude, pos.coords.longitude], 15);
        showToast('GPS location locked and ward auto-detected!', 'success');
      },
      () => {
        // Default to Bhimavaram central if permission denied
        setCitizenLocation(16.5449, 81.5212);
        showToast('GPS permission unavailable — pinned to Bhimavaram Prakasam Chowk (Ward 22).', 'info');
      }
    );
  };

  window.toggleVoiceRecording = function () {
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRec) {
      showToast('Web Speech API not supported in this browser. Try Chrome/Edge or use Quick AI Test buttons.', 'warn');
      return;
    }
    const btn = document.getElementById('voiceRecordBtn');
    const txt = document.getElementById('voiceBtnText');
    const status = document.getElementById('voiceStatusLabel');

    if (isRecordingVoice && speechRecognition) {
      speechRecognition.stop();
      return;
    }

    const lang = document.getElementById('voiceLangSelect').value || 'en-IN';
    speechRecognition = new SpeechRec();
    speechRecognition.lang = lang;
    speechRecognition.continuous = true;
    speechRecognition.interimResults = true;

    speechRecognition.onstart = () => {
      isRecordingVoice = true;
      btn.classList.add('pulse-mic');
      txt.textContent = 'Stop Recording';
      status.textContent = `🔴 Listening (${lang})...`;
    };
    speechRecognition.onresult = (event) => {
      let transcript = '';
      for (let i = 0; i < event.results.length; i++) {
        transcript += event.results[i][0].transcript + ' ';
      }
      document.getElementById('citDesc').value = transcript.trim();
      if (!document.getElementById('citTitle').value.trim()) {
        document.getElementById('citTitle').value = transcript.trim().slice(0, 68);
      }
    };
    speechRecognition.onerror = (e) => {
      showToast('Voice recognition error: ' + e.error, 'warn');
    };
    speechRecognition.onend = () => {
      isRecordingVoice = false;
      btn.classList.remove('pulse-mic');
      txt.textContent = 'Speak Issue';
      status.textContent = '✅ Voice transcript captured';
    };
    speechRecognition.start();
  };

  window.fillDemoComplaint = function (kind) {
    if (kind === 'drainage_te') {
      document.getElementById('voiceLangSelect').value = 'te-IN';
      document.getElementById('citTitle').value = 'మావుళ్ళమ్మ ఆలయం వెనుక డ్రైనేజీ వరద & స్లాబ్ పగిలింది';
      document.getElementById('citDesc').value = 'మావుళ్ళమ్మ ఆలయం వెనుక మెయిన్ రోడ్డులో డ్రైనేజీ పొంగి మురుగు నీరు నిలిచిపోతోంది. స్కూల్ పిల్లలకు ప్రమాదం ఉంది, వెంటనే సిల్ట్ తీసి కొత్త RCC స్లాబులు వేయాలి.';
      document.getElementById('citDept').value = '';
      setCitizenLocation(16.5435, 81.5231);
    } else if (kind === 'road_en') {
      document.getElementById('voiceLangSelect').value = 'te-IN';
      document.getElementById('citTitle').value = 'పాత బస్టాండ్ కూడలి వద్ద లోతైన గుంతలు & రోడ్డు ప్రమాదం';
      document.getElementById('citDesc').value = 'పాత బస్టాండ్ జంక్షన్ మెయిన్ రోడ్డులో పెద్ద గుంతలు ఏర్పడి ప్రతిరోజూ ప్రమాదాలు జరుగుతున్నాయి. వెంటనే WMM మరియు తారు రోడ్డు మరమ్మతు అవసరం.';
      document.getElementById('citDept').value = '';
      setCitizenLocation(16.5452, 81.5205);
    } else if (kind === 'water_en') {
      document.getElementById('voiceLangSelect').value = 'te-IN';
      document.getElementById('citTitle').value = 'రాయలం రోడ్డు వద్ద 150mm మంచినీటి పైప్‌లైన్ పగిలిపోయింది';
      document.getElementById('citDesc').value = 'రాయలం రోడ్డు కూడలి వద్ద ప్రధాన మంచినీటి పైపు పగిలి వేల లీటర్ల తాగునీరు వృథా అవుతోంది. 300 ఇళ్లకు కుళాయి నీరు రావడం లేదు, అత్యవసర మరమ్మతు చేయాలి.';
      document.getElementById('citDept').value = '';
      setCitizenLocation(16.5528, 81.5112);
    }
    showToast('Demo complaint prefilled — click Submit to run all 4 AI Agents!', 'info');
  };

  window.handleCitizenPhoto = function (ev) {
    const file = ev.target.files && ev.target.files[0];
    if (!file) { citizenPhotoDataUrl = null; return; }
    const reader = new FileReader();
    reader.onload = () => { citizenPhotoDataUrl = reader.result; };
    reader.readAsDataURL(file);
  };

  window.submitCitizenIssue = async function (ev) {
    ev.preventDefault();
    const payload = {
      citizen: {
        name: document.getElementById('citName').value,
        phone: document.getElementById('citPhone').value,
        idType: document.getElementById('citIdType').value,
        idNumber: document.getElementById('citIdNumber').value
      },
      title: document.getElementById('citTitle').value,
      description: document.getElementById('citDesc').value,
      department: document.getElementById('citDept').value || undefined,
      streetAddress: document.getElementById('citAddress').value,
      lat: citizenPin.lat,
      lng: citizenPin.lng,
      wardNo: citizenPin.wardNo,
      language: document.getElementById('voiceLangSelect').value,
      inputMode: isRecordingVoice || document.getElementById('voiceStatusLabel').textContent.includes('captured') ? 'VOICE' : (citizenPhotoDataUrl ? 'MULTIMODAL' : 'TEXT'),
      photoDataUrl: citizenPhotoDataUrl
    };

    // Client-side validation first
    const idCheck = Engine.validateCitizenIdentity(payload.citizen);
    const badge = document.getElementById('idVerifyBadge');
    if (!idCheck.valid) {
      badge.textContent = '❌ Validation Failed';
      badge.className = 'text-[10px] px-2 py-0.5 rounded-full bg-rose-500/20 text-rose-300 font-bold';
      showToast(idCheck.errors[0], 'error');
      return;
    }
    badge.textContent = `✅ Verified (${idCheck.normalized.maskedId})`;
    badge.className = 'text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-bold';

    try {
      let agentTrace = null;
      let createdTicket = null;
      if (apiAvailable) {
        const res = await apiCall('/api/governance/tickets', 'POST', payload);
        appState = res.state;
        budgetReport = res.budget;
        agentTrace = res.agentTrace;
        createdTicket = res.ticket;
      } else {
        const res = Engine.runFullIntakePipeline(payload, appState.tickets, WARDS, appState.yoyBudgets);
        if (!res.ok) { showToast(res.errors[0], 'error'); return; }
        appState.tickets.unshift(res.ticket);
        appendLocalAudit({
          ticketCode: res.ticket.ticketCode,
          actorRole: 'CITIZEN',
          actorName: res.ticket.citizen.name + ' (AI Intake Agent)',
          action: 'TICKET_SUBMITTED_AI_TRIAGED',
          fromStage: null,
          toStage: 'SUBMITTED',
          budgetDelta: 0,
          note: `Ward ${res.ticket.wardNo} | ${res.ticket.department} | SSR Est: ${fmtINR(res.ticket.aiEstimatedCost)} | Priority ${res.ticket.priorityScore}/100`
        });
        agentTrace = res.agentTrace;
        createdTicket = res.ticket;
      }

      renderAgentTrace(createdTicket, agentTrace);
      recomputeAndRenderAll();
      document.getElementById('citTitle').value = '';
      document.getElementById('citDesc').value = '';
      document.getElementById('citPhoto').value = '';
      citizenPhotoDataUrl = null;
      showToast(`Ticket ${createdTicket.ticketCode} logged! Priority ${createdTicket.priorityScore}/100, SSR Est ${fmtINR(createdTicket.aiEstimatedCost)}`, 'success');
    } catch (err) {
      showToast('Submission failed: ' + err.message, 'error');
    }
  };

  function renderAgentTrace(ticket, trace) {
    document.getElementById('traceTicketBadge').textContent = ticket.ticketCode;
    const body = document.getElementById('agentTraceBody');
    body.innerHTML = `
      <div class="p-2.5 rounded-lg bg-slate-950/70 border border-cyan-500/30 gov-subcard">
        <div class="font-bold text-cyan-400">1. Intake &amp; Triage Agent ✅</div>
        <div>Ward: <b>${esc(trace.agent1_intakeTriage.wardDetected)}</b></div>
        <div>Dept: <b>${esc(trace.agent1_intakeTriage.department)}</b> (Conf: ${Math.round(trace.agent1_intakeTriage.confidence * 100)}%)</div>
        <div>Duplicate (250m): <b>${trace.agent1_intakeTriage.duplicateFound ? 'Yes (' + trace.agent1_intakeTriage.nearbyDuplicatesCount + ' nearby)' : 'None (Unique)'}</b></div>
      </div>
      <div class="p-2.5 rounded-lg bg-slate-950/70 border border-violet-500/30 gov-subcard">
        <div class="font-bold text-violet-400">2. Cost &amp; Priority Agent ✅</div>
        <div>AP SSR Est: <b>${fmtINR(trace.agent2_costPriority.estimatedCostINR)}</b> (${trace.agent2_costPriority.boqLineItems} BOQ items)</div>
        <div>Priority: <b>${trace.agent2_costPriority.priorityScore}/100</b> (${esc(trace.agent2_costPriority.relativeRank)})</div>
      </div>
      <div class="p-2.5 rounded-lg bg-slate-950/70 border border-amber-500/30 gov-subcard">
        <div class="font-bold text-amber-400">3. Routing &amp; SLA Agent ✅</div>
        <div>Routed To: <b>${esc(trace.agent3_routingSla.routedTo)}</b></div>
        <div>SLA Timer: <b>${trace.agent3_routingSla.slaHours}h</b> auto-nudge armed</div>
      </div>
      <div class="p-2.5 rounded-lg bg-slate-950/70 border border-emerald-500/30 gov-subcard">
        <div class="font-bold text-emerald-400">4. Budget Reconciler ✅</div>
        <div>Dept Status: <b>${esc(trace.agent4_budgetReconciliation.departmentStatus)}</b></div>
        <div>Dept Remaining: <b>${fmtCr(trace.agent4_budgetReconciliation.departmentRemainingINR)}</b></div>
      </div>
    `;
  }

  window.renderCitizenTracker = function () {
    const q = (document.getElementById('publicSearchInput')?.value || '').toLowerCase().trim();
    const stFilter = document.getElementById('publicStageFilter')?.value || 'ALL';
    const list = appState.tickets.filter((t) => {
      if (stFilter !== 'ALL' && t.stage !== stFilter) return false;
      if (q && !(t.ticketCode.toLowerCase().includes(q) || t.title.toLowerCase().includes(q) || String(t.wardNo).includes(q) || (t.streetAddress || '').toLowerCase().includes(q))) return false;
      return true;
    });

    const container = document.getElementById('citizenTrackerList');
    if (!container) return;
    if (list.length === 0) {
      container.innerHTML = '<div class="col-span-2 text-center py-8 text-xs text-slate-400">No civic tickets match your filter.</div>';
      return;
    }

    container.innerHTML = list.map((t) => {
      const step = (Engine.STAGES[t.stage] || Engine.STAGES.SUBMITTED).step;
      const cost = t.verifiedCost != null ? t.verifiedCost : t.aiEstimatedCost;
      const pctBar = t.stage === 'EXECUTION_CLOSED' ? 100 : (t.stage === 'WORK_ORDER_ISSUED' ? Math.max(70, t.completionPct || 70) : step * 20);
      return `
        <div class="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800 space-y-2 gov-subcard">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div class="flex items-center gap-1.5">
              <span class="font-mono text-xs font-black text-cyan-300">${esc(t.ticketCode)}</span>
              <span class="px-1.5 py-0.5 rounded bg-slate-800 text-[10px] font-bold text-slate-300">Ward ${t.wardNo}</span>
              ${deptBadge(t.department)}
            </div>
            ${priorityBadge(t.priorityScore)}
          </div>
          <div class="text-xs font-bold text-white gov-heading">${esc(t.title)}</div>
          <div class="text-[11px] text-slate-400 gov-muted line-clamp-2">${esc(t.description)}</div>
          <div class="flex flex-wrap items-center justify-between gap-2 text-[11px]">
            ${stageBadge(t.stage)}
            <span class="font-bold text-emerald-300">${fmtINR(cost)}</span>
          </div>
          <div class="w-full h-1.5 rounded-full bg-slate-800 overflow-hidden">
            <div class="h-full rounded-full bg-gradient-to-r from-cyan-400 via-indigo-500 to-emerald-400" style="width:${pctBar}%"></div>
          </div>
          <div class="flex items-center justify-between text-[10px] text-slate-400 gov-muted">
            <span>📍 ${esc(t.streetAddress || t.wardNameEn)}</span>
            <span>${t.workOrderNo ? '📜 ' + esc(t.workOrderNo) + ' (' + (t.completionPct || 0) + '%)' : timeAgo(t.createdAt)}</span>
          </div>
        </div>
      `;
    }).join('');
  };

  // --------------------------------------------------------------------------
  // PANEL 2: REVENUE INSPECTOR (RI) DASHBOARD
  // --------------------------------------------------------------------------
  function populateRiWardSelect() {
    const sel = document.getElementById('riWardSelect');
    if (!sel || sel.options.length > 0) return;
    if (REV_DATA.length > 0) {
      REV_DATA.slice(0, 41).forEach((w, idx) => {
        const opt = document.createElement('option');
        opt.value = idx;
        opt.textContent = `${w.wardName} — RI: ${w.revenueInspector}`;
        sel.appendChild(opt);
      });
    } else {
      const opt = document.createElement('option');
      opt.value = '0';
      opt.textContent = 'Ward 1–52 Revenue Circle — M. Ravi (RI)';
      sel.appendChild(opt);
    }
  }

  window.renderRiDashboard = function () {
    populateRiWardSelect();
    const idx = Number(document.getElementById('riWardSelect')?.value || 0);
    const rev = REV_DATA[idx] || {
      wardName: 'BHIMAVARAM CENTRAL',
      revenueInspector: 'M. Ravi (Incharge) (9849907053)',
      wardSecretary: 'G.B.S. Rajesh',
      totalDemandLakhs: 34.92,
      cumulativeCollLakhs: 16.21,
      achievementPct: 46.4,
      yoyVariationPct: 6.8
    };

    document.getElementById('riRevenueContextGrid').innerHTML = `
      <div class="p-3 rounded-xl bg-slate-950/70 border border-slate-800 gov-subcard">
        <div class="text-[10px] text-slate-400">${esc(tr('riCardInspector'))}</div>
        <div class="text-xs font-extrabold text-cyan-300 mt-1">${esc(rev.revenueInspector)}</div>
        <div class="text-[10px] text-slate-400 mt-0.5">Sec: ${esc(rev.wardSecretary || 'Assigned')}</div>
      </div>
      <div class="p-3 rounded-xl bg-slate-950/70 border border-slate-800 gov-subcard">
        <div class="text-[10px] text-slate-400">${esc(tr('riCardDemand'))}</div>
        <div class="text-lg font-black text-white gov-heading mt-0.5">₹${Number(rev.totalDemandLakhs || 0).toFixed(2)} L</div>
        <div class="text-[10px] text-slate-400">FY 2026–27 AP CDMA</div>
      </div>
      <div class="p-3 rounded-xl bg-slate-950/70 border border-slate-800 gov-subcard">
        <div class="text-[10px] text-slate-400">${esc(tr('riCardColl'))}</div>
        <div class="text-lg font-black text-emerald-400 mt-0.5">₹${Number(rev.cumulativeCollLakhs || 0).toFixed(2)} L</div>
        <div class="text-[10px] text-emerald-300">${Number(rev.achievementPct || 0).toFixed(1)}%</div>
      </div>
      <div class="p-3 rounded-xl bg-slate-950/70 border border-slate-800 gov-subcard">
        <div class="text-[10px] text-slate-400">${esc(tr('riCardYoy'))}</div>
        <div class="text-lg font-black text-amber-400 mt-0.5">+${Number(rev.yoyVariationPct || 0).toFixed(1)}%</div>
        <div class="text-[10px] text-slate-400">FY 2026–27</div>
      </div>
    `;

    const activeWO = appState.tickets.filter((t) => t.stage === 'WORK_ORDER_ISSUED');
    const sel = document.getElementById('riTicketSelect');
    sel.innerHTML = activeWO.length
      ? activeWO.map((t) => `<option value="${esc(t.ticketCode)}">${esc(t.ticketCode)} • ${esc(t.workOrderNo)} (Ward ${t.wardNo} — ${t.completionPct || 0}%)</option>`).join('')
      : '<option value="">No active Stage 4 Work Orders (Issue one from Council tab)</option>';

    const queue = document.getElementById('riWorkOrderQueue');
    if (activeWO.length === 0) {
      queue.innerHTML = '<div class="p-4 rounded-xl bg-slate-950/60 border border-slate-800 text-xs text-slate-400">All issued work orders have been completed! Issue a new Work Order from the Council &amp; Commissioner dashboard to track field execution.</div>';
      return;
    }

    queue.innerHTML = activeWO.map((t) => `
      <div class="p-3.5 rounded-xl bg-slate-950/70 border border-emerald-500/30 space-y-2 gov-subcard">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span class="font-mono text-xs font-black text-emerald-300">${esc(t.workOrderNo)}</span>
            <span class="text-[11px] text-slate-400 ml-1.5">(${esc(t.ticketCode)} • Ward ${t.wardNo})</span>
          </div>
          <span class="px-2 py-0.5 rounded-full text-[10px] font-black bg-emerald-500/20 text-emerald-300">${t.completionPct || 0}% Complete</span>
        </div>
        <div class="text-xs font-bold text-white gov-heading">${esc(t.title)}</div>
        <div class="text-[11px] text-slate-400">Contractor: <strong class="text-slate-200">${esc(t.contractorName)}</strong> • Value: <strong class="text-amber-300">${fmtINR(t.verifiedCost || t.aiEstimatedCost)}</strong></div>
        <div class="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
          <div class="h-full bg-gradient-to-r from-emerald-500 to-cyan-400" style="width:${t.completionPct || 0}%"></div>
        </div>
        <div class="space-y-1 pt-1">
          ${(t.inspections || []).map((ins) => `
            <div class="text-[10px] p-2 rounded-lg bg-slate-900 border border-slate-800 flex items-start justify-between gap-2">
              <div>
                <span class="font-bold text-cyan-300">[${esc(ins.phase)} • ${ins.completionPct}%]</span>
                <span class="text-slate-300"> ${esc(ins.remarks)}</span>
                <div class="text-slate-500 mt-0.5">📍 ${ins.lat}, ${ins.lng} • ${esc(ins.inspectorName)} • ${timeAgo(ins.inspectedAt)}</div>
              </div>
              ${ins.photoDataUrl ? `<img src="${ins.photoDataUrl}" class="w-10 h-10 rounded object-cover border border-slate-700 shrink-0" />` : ''}
            </div>
          `).join('') || '<div class="text-[10px] text-slate-500">No field inspections logged yet.</div>'}
        </div>
      </div>
    `).join('');
  };

  window.handleRiPhoto = function (ev) {
    const file = ev.target.files && ev.target.files[0];
    if (!file) { riPhotoDataUrl = null; return; }
    const reader = new FileReader();
    reader.onload = () => { riPhotoDataUrl = reader.result; };
    reader.readAsDataURL(file);
  };

  window.submitRiInspection = async function (ev) {
    ev.preventDefault();
    const code = document.getElementById('riTicketSelect').value;
    if (!code) { showToast('No active Work Order selected.', 'warn'); return; }
    const pct = Number(document.getElementById('riPctRange').value);
    const phase = document.getElementById('riPhaseSelect').value;
    const remarks = document.getElementById('riRemarks').value.trim();
    const riIdx = Number(document.getElementById('riWardSelect')?.value || 0);
    const inspectorName = (REV_DATA[riIdx] && REV_DATA[riIdx].revenueInspector) || 'M. Ravi (Revenue Inspector)';

    try {
      if (apiAvailable) {
        const res = await apiCall(`/api/governance/tickets/${encodeURIComponent(code)}/inspect`, 'PATCH', {
          phase, completionPct: pct, remarks, inspectorName, inspectorRole: 'REVENUE_INSPECTOR', photoDataUrl: riPhotoDataUrl
        });
        appState = res.state;
        budgetReport = res.budget;
      } else {
        const t = appState.tickets.find((x) => x.ticketCode === code);
        if (!t) return;
        t.inspections = t.inspections || [];
        t.inspections.push({
          id: 'INSP-' + Date.now(), phase, completionPct: pct, inspectorName, inspectorRole: 'REVENUE_INSPECTOR',
          lat: t.lat, lng: t.lng, photoDataUrl: riPhotoDataUrl, remarks, inspectedAt: new Date().toISOString()
        });
        t.completionPct = pct;
        if (pct >= 100) { t.stage = 'EXECUTION_CLOSED'; t.paymentReleased = true; }
        appendLocalAudit({
          ticketCode: code, actorRole: 'REVENUE_INSPECTOR', actorName: inspectorName,
          action: pct >= 100 ? 'EXECUTION_SIGNED_OFF_CLOSED' : 'FIELD_INSPECTION_LOGGED',
          fromStage: 'WORK_ORDER_ISSUED', toStage: t.stage, budgetDelta: 0,
          note: `${phase} inspection (${pct}%): ${remarks}`
        });
      }
      document.getElementById('riRemarks').value = '';
      document.getElementById('riPhotoInput').value = '';
      riPhotoDataUrl = null;
      recomputeAndRenderAll();
      showToast(pct >= 100 ? `${code} verified 100% — Ticket Closed & Payment Released!` : `Field inspection (${pct}%) logged for ${code}.`, 'success');
    } catch (err) {
      showToast('Inspection failed: ' + err.message, 'error');
    }
  };

  // --------------------------------------------------------------------------
  // PANEL 3: WARD COUNCILLOR DASHBOARD (52 ELECTED COUNCILLORS + HEATMAP)
  // --------------------------------------------------------------------------
  function populateCouncillorWardSelect() {
    const sel = document.getElementById('councillorWardSelect');
    if (!sel || sel.options.length > 0) return;
    for (let w = 1; w <= 52; w++) {
      const c = COUNCILLORS[w];
      const opt = document.createElement('option');
      opt.value = w;
      opt.textContent = `Ward ${w} — ${c ? c.councillorEn + ' (' + c.party + ')' : 'Bhimavaram'}`;
      if (w === 14) opt.selected = true;
      sel.appendChild(opt);
    }
  }

  function initCouncillorMap() {
    if (councillorMap || typeof L === 'undefined') return;
    councillorMap = L.map('councillorMap', { zoomControl: true }).setView([16.5449, 81.5212], 14);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19 }).addTo(councillorMap);
    councillorWardLayer = L.layerGroup().addTo(councillorMap);
  }

  window.renderCouncillorDashboard = function () {
    populateCouncillorWardSelect();
    initCouncillorMap();
    const wardNo = Number(document.getElementById('councillorWardSelect')?.value || 14);
    const c = COUNCILLORS[wardNo] || { councillorEn: 'Elected Councillor', councillorTe: 'వార్డు కౌన్సిలర్', party: 'IND', partyColor: '#9333ea', majorityTextEn: 'Elected', photo: '' };
    const wInfo = WARDS.find((x) => x.ward === wardNo) || { nameEn: 'Bhimavaram Ward ' + wardNo, nameTe: 'వార్డు ' + wardNo, center: [16.5449, 81.5212] };

    document.getElementById('councillorMapBadge').textContent = `Ward ${wardNo} • ${wInfo.nameEn}`;
    document.getElementById('councillorProfileCard').innerHTML = `
      <img src="${esc(c.photo)}" onerror="this.style.display='none'" class="w-14 h-14 rounded-xl object-cover border-2" style="border-color:${c.partyColor || '#38bdf8'}" />
      <div>
        <div class="flex flex-wrap items-center gap-2">
          <h2 class="text-base font-extrabold text-white gov-heading">${esc(c.councillorEn)}</h2>
          <span class="px-2 py-0.5 rounded-full text-[10px] font-black text-white" style="background:${c.partyColor || '#6366f1'}">${esc(c.party)}</span>
          <span class="text-[11px] text-slate-400">Ward ${wardNo} • ${esc(c.majorityTextEn || '')}</span>
        </div>
        <div class="text-xs text-amber-300 telugu-font">${esc(c.councillorTe)} — ${esc(wInfo.nameTe || wInfo.nameEn)}</div>
      </div>
    `;

    // Render ward polygon + heatmap circles on Councillor map
    if (councillorWardLayer) {
      councillorWardLayer.clearLayers();
      if (wInfo.polygon) {
        const p = L.polygon(wInfo.polygon, { color: '#f59e0b', weight: 2.5, fillColor: '#f59e0b', fillOpacity: 0.14 }).addTo(councillorWardLayer);
        councillorMap.fitBounds(p.getBounds(), { padding: [20, 20] });
      } else if (wInfo.center) {
        councillorMap.setView(wInfo.center, 15);
      }

      const wardTickets = appState.tickets.filter((t) => t.wardNo === wardNo);
      const displayTickets = wardTickets.length > 0 ? wardTickets : appState.tickets;
      displayTickets.forEach((t) => {
        if (typeof t.lat !== 'number') return;
        const heatColor = t.priorityScore >= 80 ? '#ef4444' : (t.priorityScore >= 60 ? '#f59e0b' : '#38bdf8');
        L.circle([t.lat, t.lng], { radius: 130, color: heatColor, fillColor: heatColor, fillOpacity: 0.25, weight: 1 }).addTo(councillorWardLayer);
        L.circleMarker([t.lat, t.lng], { radius: 7, color: '#fff', weight: 1.5, fillColor: heatColor, fillOpacity: 0.95 })
          .bindPopup(`<b>${esc(t.ticketCode)}</b> (Ward ${t.wardNo})<br/>${esc(t.title)}<br/>Priority: ${t.priorityScore}/100`)
          .addTo(councillorWardLayer);
      });
    }

    // Queue (show selected ward first, then nearby municipality tickets)
    const wardTickets = appState.tickets.filter((t) => t.wardNo === wardNo);
    const otherTickets = appState.tickets.filter((t) => t.wardNo !== wardNo).slice(0, 4);
    const queue = document.getElementById('councillorTicketQueue');
    const renderCard = (t, isOwnWard) => `
      <div class="p-3 rounded-xl bg-slate-950/70 border ${isOwnWard ? 'border-amber-500/40' : 'border-slate-800'} space-y-2 gov-subcard">
        <div class="flex items-center justify-between gap-2">
          <div class="flex items-center gap-1.5">
            <span class="font-mono text-xs font-black text-cyan-300">${esc(t.ticketCode)}</span>
            <span class="text-[10px] px-1.5 py-0.5 rounded bg-slate-800 text-slate-300">Ward ${t.wardNo}</span>
            ${deptBadge(t.department)}
          </div>
          ${priorityBadge(t.priorityScore)}
        </div>
        <div class="text-xs font-bold text-white gov-heading">${esc(t.title)}</div>
        <div class="flex items-center justify-between text-[11px]">
          ${stageBadge(t.stage)}
          <span class="font-bold text-emerald-300">${fmtINR(t.verifiedCost || t.aiEstimatedCost)}</span>
        </div>
        ${t.councillorNote ? `<div class="text-[10px] text-amber-300 bg-amber-500/10 border border-amber-500/25 rounded px-2 py-1">📌 Councillor Note (${t.councillorOverrideBoost >= 0 ? '+' : ''}${t.councillorOverrideBoost}): ${esc(t.councillorNote)}</div>` : ''}
        ${t.stage !== 'EXECUTION_CLOSED' ? `
          <div class="flex flex-wrap items-center gap-1.5 pt-1">
            <button onclick="applyCouncillorOverride('${esc(t.ticketCode)}', 10)" class="px-2.5 py-1 rounded-lg bg-amber-500/20 hover:bg-amber-500/35 text-amber-300 text-[10px] font-bold border border-amber-400/40">${esc(tr('btnBoost10'))}</button>
            <button onclick="applyCouncillorOverride('${esc(t.ticketCode)}', 15)" class="px-2.5 py-1 rounded-lg bg-rose-500/20 hover:bg-rose-500/35 text-rose-300 text-[10px] font-bold border border-rose-400/40">${esc(tr('btnBoost15'))}</button>
          </div>
        ` : ''}
      </div>
    `;

    queue.innerHTML =
      (wardTickets.length
        ? `<div class="text-[11px] font-bold text-amber-300">Ward ${wardNo} Grievances (${wardTickets.length})</div>` + wardTickets.map((t) => renderCard(t, true)).join('')
        : `<div class="p-3 rounded-xl bg-slate-950/60 border border-slate-800 text-xs text-slate-400">No open grievances currently in Ward ${wardNo}. Showing neighboring high-priority municipal works below:</div>`) +
      `<div class="text-[11px] font-bold text-slate-400 pt-2">Other High-Priority Municipal Works</div>` +
      otherTickets.map((t) => renderCard(t, false)).join('');
  };

  window.applyCouncillorOverride = async function (code, boost) {
    const wardNo = Number(document.getElementById('councillorWardSelect')?.value || 14);
    const c = COUNCILLORS[wardNo];
    const actorName = c ? `${c.councillorEn} (Ward ${wardNo} Councillor)` : `Ward ${wardNo} Councillor`;
    const note = prompt(`Enter official recommendation / justification for +${boost} priority boost on ${code}:`, 'High citizen footfall and urgent safety priority in ward.');
    if (note === null) return;

    try {
      if (apiAvailable) {
        const res = await apiCall(`/api/governance/tickets/${encodeURIComponent(code)}/priority-override`, 'PATCH', { boost, note, actorName });
        appState = res.state;
      } else {
        const t = appState.tickets.find((x) => x.ticketCode === code);
        if (!t) return;
        t.councillorOverrideBoost = boost;
        t.councillorNote = note;
        appendLocalAudit({
          ticketCode: code, actorRole: 'WARD_COUNCILLOR', actorName, action: 'COUNCILLOR_PRIORITY_OVERRIDE',
          fromStage: t.stage, toStage: t.stage, budgetDelta: 0, note: `Boost +${boost}: ${note}`
        });
      }
      recomputeAndRenderAll();
      showToast(`Priority override (+${boost}) logged for ${code} & recorded in Audit Trail.`, 'success');
    } catch (err) {
      showToast('Override failed: ' + err.message, 'error');
    }
  };

  // --------------------------------------------------------------------------
  // PANEL 4: SECTION HEADS DASHBOARD (BOQ EDITOR & SLA NUDGES)
  // --------------------------------------------------------------------------
  window.renderSectionHeadDashboard = function () {
    // Department filter pills
    const pills = document.getElementById('deptFilterPills');
    const depts = ['ALL', ...Object.keys(Engine.DEPARTMENTS)];
    pills.innerHTML = depts.map((d) => {
      const count = appState.tickets.filter((t) => (d === 'ALL' || t.department === d) && t.stage === 'SUBMITTED').length;
      const meta = Engine.DEPARTMENTS[d];
      const active = activeDeptFilter === d;
      return `<button onclick="setDeptFilter('${d}')" class="px-2.5 py-1.5 rounded-lg text-[11px] font-bold border transition ${active ? 'bg-violet-600 text-white border-violet-400' : 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700'}">
        ${meta ? meta.icon + ' ' + esc(tN('depts', d)) : esc(tr('allDepts'))} (${count})
      </button>`;
    }).join('');

    // SLA Nudges Panel
    const nudges = appState.slaNudges || [];
    document.getElementById('slaNudgesPanel').innerHTML = `
      <div class="flex items-center justify-between">
        <span class="font-bold text-amber-300">🔔 Routing &amp; Verification Agent — Automated SLA Escalations (${nudges.length})</span>
        <button onclick="triggerSlaNudgeScan()" class="px-2 py-0.5 rounded bg-amber-500/20 hover:bg-amber-500/35 text-amber-200 font-bold text-[10px] border border-amber-400/40">Run Live SLA Scan</button>
      </div>
      ${nudges.slice(0, 3).map((n) => `<div class="text-[11px] text-amber-100/90">• <span class="font-mono font-bold">[${esc(n.severity)}]</span> ${esc(n.message)} <span class="text-slate-400">(${timeAgo(n.timestamp)})</span></div>`).join('') || '<div class="text-[11px] text-slate-400">All departments currently within SLA windows.</div>'}
    `;

    // Ticket queue sorted by priority
    const filtered = appState.tickets
      .filter((t) => activeDeptFilter === 'ALL' || t.department === activeDeptFilter)
      .sort((a, b) => (a.stage === 'SUBMITTED' ? -1 : 1) - (b.stage === 'SUBMITTED' ? -1 : 1) || b.priorityScore - a.priorityScore);

    document.getElementById('sectionHeadQueue').innerHTML = filtered.map((t) => {
      const isSelected = editingBoqTicketCode === t.ticketCode;
      return `
        <div onclick="openBoqEditor('${esc(t.ticketCode)}')" class="cursor-pointer p-3 rounded-xl bg-slate-950/70 border ${isSelected ? 'border-violet-400 ring-1 ring-violet-400' : 'border-slate-800 hover:border-slate-600'} space-y-1.5 transition gov-subcard">
          <div class="flex items-center justify-between gap-2">
            <span class="font-mono text-xs font-black text-cyan-300">${esc(t.ticketCode)} • W${t.wardNo}</span>
            ${priorityBadge(t.priorityScore)}
          </div>
          <div class="text-xs font-bold text-white gov-heading">${esc(t.title)}</div>
          <div class="flex flex-wrap items-center justify-between gap-1 text-[10px]">
            ${stageBadge(t.stage)}
            <span class="font-bold text-emerald-300">Est: ${fmtINR(t.verifiedCost || t.aiEstimatedCost)}</span>
          </div>
          <div class="text-[10px] text-slate-400">Assigned: ${esc(t.assignedSectionHead)}</div>
        </div>
      `;
    }).join('');

    if (editingBoqTicketCode) renderBoqEditor();
  };

  window.setDeptFilter = function (d) {
    activeDeptFilter = d;
    renderSectionHeadDashboard();
  };

  window.openBoqEditor = function (code) {
    const t = appState.tickets.find((x) => x.ticketCode === code);
    if (!t) return;
    editingBoqTicketCode = code;
    editingBoqItems = JSON.parse(JSON.stringify(t.boqItems || []));
    renderSectionHeadDashboard();
  };

  window.addBoqRow = function () {
    editingBoqItems.push({ code: 'SSR-ADD-' + (editingBoqItems.length + 1), desc: 'Additional Site Protection / Civil Work', unit: 'LS', qty: 1, rate: 15000, amount: 15000 });
    renderBoqEditor();
  };

  window.updateBoqCell = function (idx, field, val) {
    if (!editingBoqItems[idx]) return;
    editingBoqItems[idx][field] = (field === 'qty' || field === 'rate') ? Math.max(0, Number(val) || 0) : val;
    renderBoqEditor();
  };

  window.removeBoqRow = function (idx) {
    editingBoqItems.splice(idx, 1);
    renderBoqEditor();
  };

  function renderBoqEditor() {
    const t = appState.tickets.find((x) => x.ticketCode === editingBoqTicketCode);
    const container = document.getElementById('boqEditorContainer');
    const addBtn = document.getElementById('addBoqRowBtn');
    if (!t || !container) return;

    const editable = t.stage === 'SUBMITTED';
    addBtn.classList.toggle('hidden', !editable);
    document.getElementById('boqEditorSubtitle').textContent = `${t.ticketCode} • Ward ${t.wardNo} • ${t.assignedSectionHead}`;

    const totals = Engine.recalculateBoqTotal(editingBoqItems);
    const variance = totals.totalCost - t.aiEstimatedCost;

    container.innerHTML = `
      <div class="space-y-3">
        <div class="p-3 rounded-xl bg-slate-950/70 border border-slate-800 space-y-1 gov-subcard">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <span class="text-xs font-extrabold text-white gov-heading">${esc(t.title)}</span>
            ${stageBadge(t.stage)}
          </div>
          <p class="text-[11px] text-slate-300 gov-muted">${esc(t.description)}</p>
          ${t.voiceTranscript ? `<p class="text-[11px] text-cyan-300 telugu-font">🎙️ Voice: "${esc(t.voiceTranscript)}"</p>` : ''}
        </div>

        <div class="overflow-x-auto">
          <table class="w-full text-left text-[11px] border-collapse">
            <thead>
              <tr class="border-b border-slate-800 text-slate-400">
                <th class="py-1.5 pr-2">SSR Code</th>
                <th class="py-1.5 pr-2">BOQ Item Description</th>
                <th class="py-1.5 pr-2 w-16">Qty</th>
                <th class="py-1.5 pr-2 w-24">Rate (₹)</th>
                <th class="py-1.5 pr-2 text-right">Amount (₹)</th>
                ${editable ? '<th class="py-1.5 w-6"></th>' : ''}
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-800/70">
              ${totals.boqItems.map((it, i) => `
                <tr>
                  <td class="py-1.5 pr-2 font-mono text-cyan-300">${esc(it.code)}</td>
                  <td class="py-1.5 pr-2">
                    ${editable
                      ? `<input value="${esc(it.desc)}" onchange="updateBoqCell(${i},'desc',this.value)" class="w-full gov-input bg-slate-950 border border-slate-700 rounded px-1.5 py-1 text-[11px] text-white" />`
                      : esc(it.desc)}
                  </td>
                  <td class="py-1.5 pr-2">
                    ${editable
                      ? `<input type="number" min="0" value="${it.qty}" onchange="updateBoqCell(${i},'qty',this.value)" class="w-16 gov-input bg-slate-950 border border-slate-700 rounded px-1.5 py-1 text-[11px] text-white" />`
                      : `${it.qty} ${esc(it.unit)}`}
                  </td>
                  <td class="py-1.5 pr-2">
                    ${editable
                      ? `<input type="number" min="0" value="${it.rate}" onchange="updateBoqCell(${i},'rate',this.value)" class="w-24 gov-input bg-slate-950 border border-slate-700 rounded px-1.5 py-1 text-[11px] text-white" />`
                      : fmtINR(it.rate)}
                  </td>
                  <td class="py-1.5 pr-2 text-right font-bold text-white gov-heading">${fmtINR(it.amount)}</td>
                  ${editable ? `<td class="py-1.5"><button onclick="removeBoqRow(${i})" class="text-rose-400 hover:text-rose-300 font-bold">✕</button></td>` : ''}
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>

        <div class="grid grid-cols-2 sm:grid-cols-4 gap-2 p-3 rounded-xl bg-slate-950/70 border border-slate-800 text-[11px] gov-subcard">
          <div><span class="text-slate-400 block">Base Cost</span><strong class="text-white gov-heading">${fmtINR(totals.baseCost)}</strong></div>
          <div><span class="text-slate-400 block">GST (12%) + Cont. (5%)</span><strong class="text-white gov-heading">${fmtINR(totals.gst + totals.contingency)}</strong></div>
          <div><span class="text-slate-400 block">Verified BOQ Total</span><strong class="text-emerald-400 text-sm">${fmtINR(totals.totalCost)}</strong></div>
          <div><span class="text-slate-400 block">vs. AI Estimate</span><strong class="${variance > 0 ? 'text-amber-300' : 'text-cyan-300'}">${variance >= 0 ? '+' : ''}${fmtINR(variance)}</strong></div>
        </div>

        ${editable ? `
          <div class="space-y-2">
            <input id="techFeasibilityNote" type="text" value="Site inspected & BOQ verified against AP SSR 2026-27. Technically feasible for immediate execution." class="w-full gov-input bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white" placeholder="Technical feasibility remarks..." />
            <button onclick="verifyAndForwardToCouncil('${esc(t.ticketCode)}')" class="w-full py-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-black text-xs shadow-lg transition">
              ${esc(tr('btnVerifyForward'))}
            </button>
          </div>
        ` : `<div class="p-2.5 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-semibold">✅ Technical BOQ already verified (${fmtINR(t.verifiedCost || t.aiEstimatedCost)}). Current Stage: ${esc(t.stage)}.</div>`}
      </div>
    `;
  }

  window.verifyAndForwardToCouncil = async function (code) {
    const notes = document.getElementById('techFeasibilityNote')?.value || 'Technically verified.';
    const t = appState.tickets.find((x) => x.ticketCode === code);
    if (!t) return;
    try {
      if (apiAvailable) {
        const res = await apiCall(`/api/governance/tickets/${encodeURIComponent(code)}/verify`, 'PATCH', {
          boqItems: editingBoqItems, technicalNotes: notes, actorName: t.assignedSectionHead
        });
        appState = res.state;
        budgetReport = res.budget;
      } else {
        const recalc = Engine.recalculateBoqTotal(editingBoqItems);
        t.boqItems = recalc.boqItems;
        t.verifiedCost = recalc.totalCost;
        t.technicalNotes = notes;
        t.stage = 'TECH_VERIFIED';
        appendLocalAudit({
          ticketCode: code, actorRole: 'SECTION_HEAD', actorName: t.assignedSectionHead,
          action: 'BOQ_VERIFIED_FORWARDED', fromStage: 'SUBMITTED', toStage: 'TECH_VERIFIED',
          budgetDelta: t.verifiedCost - t.aiEstimatedCost, note: `Verified ${fmtINR(t.verifiedCost)}. ${notes}`
        });
      }
      recomputeAndRenderAll();
      showToast(`${code} BOQ verified & forwarded to Municipal Council!`, 'success');
    } catch (err) {
      showToast('Verification failed: ' + err.message, 'error');
    }
  };

  // --------------------------------------------------------------------------
  // PANEL 5: MUNICIPAL COUNCIL & COMMISSIONER DASHBOARD
  // --------------------------------------------------------------------------
  window.renderCouncilDashboard = function () {
    const b = budgetReport || Engine.reconcileBudget(appState.tickets, appState.yoyBudgets);
    const highPrioCount = appState.tickets.filter((t) => t.stage !== 'EXECUTION_CLOSED' && t.priorityScore >= 80).length;

    // 1. KPI Strip
    document.getElementById('councilKpiStrip').innerHTML = `
      <div class="p-3.5 rounded-xl bg-slate-900 border border-slate-800 gov-card">
        <div class="text-[11px] text-slate-400">${esc(tr('kpiBudget'))}</div>
        <div class="text-xl font-black text-cyan-400 mt-0.5">${fmtCr(b.totals.allocated)}</div>
        <div class="text-[10px] text-slate-400">FY 2026–27</div>
      </div>
      <div class="p-3.5 rounded-xl bg-slate-900 border border-slate-800 gov-card">
        <div class="text-[11px] text-slate-400">${esc(tr('kpiCommitted'))}</div>
        <div class="text-xl font-black text-emerald-400 mt-0.5">${fmtCr(b.totals.totalCommitted)}</div>
        <div class="text-[10px] text-emerald-300">${b.totals.utilizationPct}%</div>
      </div>
      <div class="p-3.5 rounded-xl bg-slate-900 border border-slate-800 gov-card">
        <div class="text-[11px] text-slate-400">${esc(tr('kpiProposed'))}</div>
        <div class="text-xl font-black text-amber-400 mt-0.5">${fmtLakhs(b.totals.proposedPipeline)}</div>
        <div class="text-[10px] text-slate-400">Stage 1 + 2</div>
      </div>
      <div class="p-3.5 rounded-xl bg-slate-900 border border-emerald-500/35 gov-card">
        <div class="text-[11px] text-emerald-300 font-bold">${esc(tr('kpiRemaining'))}</div>
        <div class="text-xl font-black text-white gov-heading mt-0.5">${fmtCr(b.totals.remainingBudget)}</div>
        <div class="text-[10px] text-slate-400">Net: ${fmtCr(b.totals.projectedAfterProposed)}</div>
      </div>
      <div class="p-3.5 rounded-xl bg-slate-900 border border-rose-500/35 gov-card col-span-2 lg:col-span-1">
        <div class="text-[11px] text-rose-300 font-bold">${esc(tr('kpiCritical'))}</div>
        <div class="text-xl font-black text-rose-400 mt-0.5">${highPrioCount}</div>
        <div class="text-[10px] text-slate-400">52 Wards</div>
      </div>
    `;

    // 2. Budget Advisor & Dept Bars
    document.getElementById('budgetAdvisorBox').innerHTML = b.recommendations.map((r) => `
      <div class="p-2.5 rounded-xl border ${r.type === 'REALLOCATION_NEEDED' ? 'bg-rose-500/15 border-rose-400/40 text-rose-200' : 'bg-emerald-500/10 border-emerald-500/30 text-emerald-200'}">
        <strong>🤖 Agent 4 Reconciler:</strong> ${esc(r.message)}
      </div>
    `).join('');

    document.getElementById('deptBudgetBars').innerHTML = Object.keys(b.byDept).map((d) => {
      const info = b.byDept[d];
      const meta = Engine.DEPARTMENTS[d];
      return `
        <div class="p-2 rounded-lg bg-slate-950/70 border border-slate-800 text-[10px] gov-subcard">
          <div class="font-bold text-white gov-heading truncate">${meta.icon} ${meta.name.split(' ')[0]}</div>
          <div class="text-slate-400 mt-0.5">${fmtCr(info.totalCommitted)} / ${fmtCr(info.allocated)}</div>
          <div class="w-full h-1.5 bg-slate-800 rounded-full mt-1 overflow-hidden">
            <div class="h-full rounded-full" style="width:${Math.min(100, info.utilizationPct)}%;background:${meta.color}"></div>
          </div>
          <div class="mt-0.5 font-bold" style="color:${meta.color}">${info.utilizationPct}% • Left ${fmtCr(info.remainingAvailable)}</div>
        </div>
      `;
    }).join('');

    // 3. Council Approval Queue (Stage 2 -> 3)
    const verifiedList = appState.tickets.filter((t) => t.stage === 'TECH_VERIFIED').sort((a, b) => b.priorityScore - a.priorityScore);
    document.getElementById('councilApprovalQueue').innerHTML = verifiedList.length
      ? verifiedList.map((t) => {
          const cost = t.verifiedCost || t.aiEstimatedCost;
          const deptRem = b.byDept[t.department].remainingAvailable;
          const postBal = deptRem - cost;
          return `
            <div class="p-3.5 rounded-xl bg-slate-950/70 border border-amber-500/30 space-y-2 gov-subcard">
              <div class="flex items-center justify-between gap-2">
                <span class="font-mono text-xs font-black text-cyan-300">${esc(t.ticketCode)} • Ward ${t.wardNo}</span>
                ${priorityBadge(t.priorityScore)}
              </div>
              <div class="text-xs font-bold text-white gov-heading">${esc(t.title)}</div>
              <div class="text-[11px] text-slate-300 gov-muted">Verified BOQ: <strong class="text-amber-300">${fmtINR(cost)}</strong> • Dept Head Available: <strong class="${postBal < 0 ? 'text-rose-400' : 'text-emerald-300'}">${fmtCr(deptRem)} → ${fmtCr(postBal)}</strong></div>
              <button onclick="approveByCouncil('${esc(t.ticketCode)}')" class="w-full py-2 rounded-lg bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-black text-xs shadow transition">
                ${esc(tr('btnCouncilApprove'))}
              </button>
            </div>
          `;
        }).join('')
      : '<div class="p-4 rounded-xl bg-slate-950/60 border border-slate-800 text-xs text-slate-400">No proposals waiting for Council Approval. Verify a Stage 1 ticket in the Section Heads tab to see it here.</div>';

    // 4. Work Order Queue (Stage 3 -> 4 + View Issued Work Orders)
    const approvedList = appState.tickets.filter((t) => t.stage === 'COUNCIL_APPROVED');
    const issuedList = appState.tickets.filter((t) => t.stage === 'WORK_ORDER_ISSUED' || t.stage === 'EXECUTION_CLOSED');
    document.getElementById('workOrderIssueQueue').innerHTML =
      (approvedList.length
        ? approvedList.map((t) => {
            const contractors = (Engine.DEPARTMENTS[t.department] || Engine.DEPARTMENTS.ROADS).contractors;
            return `
              <div class="p-3.5 rounded-xl bg-slate-950/70 border border-emerald-500/35 space-y-2 gov-subcard">
                <div class="flex items-center justify-between">
                  <span class="font-mono text-xs font-black text-emerald-300">${esc(t.ticketCode)} • Ward ${t.wardNo}</span>
                  <span class="font-bold text-xs text-amber-300">${fmtINR(t.verifiedCost || t.aiEstimatedCost)}</span>
                </div>
                <div class="text-xs font-bold text-white gov-heading">${esc(t.title)}</div>
                <div class="flex flex-wrap items-center gap-2">
                  <select id="contractor-${esc(t.ticketCode)}" class="flex-1 gov-input bg-slate-900 border border-slate-700 rounded-lg px-2 py-1.5 text-[11px] text-white">
                    ${contractors.map((c) => `<option value="${esc(c)}">${esc(c)}</option>`).join('')}
                  </select>
                  <button onclick="issueWorkOrder('${esc(t.ticketCode)}')" class="px-3 py-1.5 rounded-lg bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-black text-xs shadow transition">
                    ${esc(tr('btnIssueWo'))}
                  </button>
                </div>
              </div>
            `;
          }).join('')
        : '<div class="p-3 rounded-xl bg-slate-950/60 border border-slate-800 text-xs text-slate-400">No Council-approved works pending Work Order issuance.</div>') +
      `<div class="text-[11px] font-bold text-slate-400 pt-2">Issued Digital Work Orders (${issuedList.length})</div>` +
      issuedList.slice(0, 4).map((t) => `
        <div class="p-2.5 rounded-xl bg-slate-950/60 border border-slate-800 flex items-center justify-between gap-2 text-xs gov-subcard">
          <div>
            <span class="font-mono font-bold text-cyan-300">${esc(t.workOrderNo)}</span>
            <span class="text-slate-400 ml-1">(${esc(t.ticketCode)} • ${t.completionPct || 0}%)</span>
            <div class="text-[10px] text-slate-400">${esc(t.contractorName)}</div>
          </div>
          <button onclick="viewWorkOrderCert('${esc(t.ticketCode)}')" class="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-cyan-300 text-[10px] font-bold border border-cyan-500/30">📄 Certificate</button>
        </div>
      `).join('');

    // 5. Audit Log Table
    const logs = appState.auditLogs || [];
    document.getElementById('auditCountBadge').textContent = `${logs.length} immutable entries`;
    document.getElementById('auditLogTableBody').innerHTML = logs.slice(0, 20).map((a) => `
      <tr class="hover:bg-slate-800/40">
        <td class="py-2 pr-3 font-mono text-[10px] text-slate-400 whitespace-nowrap">${new Date(a.timestamp).toLocaleString('en-IN')}</td>
        <td class="py-2 pr-3 font-mono font-bold text-cyan-300 whitespace-nowrap">${esc(a.ticketCode || '-')}</td>
        <td class="py-2 pr-3"><span class="font-semibold text-white gov-heading">${esc(a.actorName)}</span><span class="block text-[10px] text-slate-400">${esc(a.actorRole)}</span></td>
        <td class="py-2 pr-3"><span class="px-2 py-0.5 rounded bg-slate-800 text-[10px] font-bold text-violet-300">${esc(a.action)}</span></td>
        <td class="py-2 pr-3 font-mono text-[11px] ${a.budgetDelta > 0 ? 'text-amber-300' : 'text-slate-400'}">${a.budgetDelta ? fmtINR(a.budgetDelta) : '—'}</td>
        <td class="py-2 text-[11px] text-slate-300 gov-muted">${esc(a.note)}</td>
      </tr>
    `).join('');

    renderCouncilCharts();
  };

  window.renderCouncilCharts = function () {
    if (typeof Chart === 'undefined') return;
    const b = budgetReport || Engine.reconcileBudget(appState.tickets, appState.yoyBudgets);
    const isLight = document.documentElement.classList.contains('light');
    const tickColor = isLight ? '#334155' : '#94a3b8';
    const gridColor = isLight ? '#e2e8f0' : 'rgba(148,163,184,0.12)';

    // Chart 1: Live Budget Matcher Doughnut Gauge
    const gCtx = document.getElementById('budgetGaugeChart');
    if (gCtx) {
      if (budgetGaugeChart) budgetGaugeChart.destroy();
      budgetGaugeChart = new Chart(gCtx, {
        type: 'doughnut',
        data: {
          labels: [tr('chartCommitted'), tr('chartProposed'), tr('chartRemaining')],
          datasets: [{
            data: [
              Number((b.totals.totalCommitted / 10000000).toFixed(2)),
              Number((b.totals.proposedPipeline / 10000000).toFixed(2)),
              Math.max(0, Number((b.totals.projectedAfterProposed / 10000000).toFixed(2)))
            ],
            backgroundColor: ['#10b981', '#f59e0b', '#334155'],
            borderWidth: 0
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          cutout: '66%',
          plugins: {
            legend: { position: 'bottom', labels: { color: tickColor, font: { size: 11 } } }
          }
        }
      });
    }

    // Chart 2: YoY Budget vs. Actual Spending
    const yCtx = document.getElementById('yoyBudgetChart');
    if (yCtx) {
      if (yoyBudgetChart) yoyBudgetChart.destroy();
      const deptSel = document.getElementById('yoyDeptSelector')?.value || 'ALL';
      const labels = b.yoySeries.map((y) => 'FY ' + y.fy);
      const sumDept = (obj) => deptSel === 'ALL'
        ? Object.values(obj).reduce((s, v) => s + v, 0)
        : (obj[deptSel] || 0);

      const allocData = b.yoySeries.map((y) => Number((sumDept(y.allocated) / 10000000).toFixed(2)));
      const actualData = b.yoySeries.map((y, idx) => {
        let base = sumDept(y.actual);
        if (idx === b.yoySeries.length - 1) {
          base += deptSel === 'ALL' ? b.totals.committedPipeline : (b.byDept[deptSel]?.committedPipeline || 0);
        }
        return Number((base / 10000000).toFixed(2));
      });

      yoyBudgetChart = new Chart(yCtx, {
        type: 'bar',
        data: {
          labels,
          datasets: [
            { label: tr('chartAlloc'), data: allocData, backgroundColor: 'rgba(56, 189, 248, 0.75)', borderRadius: 6 },
            { label: tr('chartActual'), data: actualData, backgroundColor: 'rgba(16, 185, 129, 0.85)', borderRadius: 6 }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          scales: {
            x: { ticks: { color: tickColor }, grid: { display: false } },
            y: { ticks: { color: tickColor, callback: (v) => '₹' + v + ' Cr' }, grid: { color: gridColor } }
          },
          plugins: {
            legend: { position: 'top', labels: { color: tickColor, font: { size: 11 } } }
          }
        }
      });
    }
  };

  window.approveByCouncil = async function (code) {
    try {
      if (apiAvailable) {
        const res = await apiCall(`/api/governance/tickets/${encodeURIComponent(code)}/approve`, 'PATCH', {});
        appState = res.state;
        budgetReport = res.budget;
      } else {
        const t = appState.tickets.find((x) => x.ticketCode === code);
        if (!t) return;
        const cost = t.verifiedCost || t.aiEstimatedCost;
        t.stage = 'COUNCIL_APPROVED';
        t.councilResolutionNo = 'CR-2026/' + Math.floor(100 + Math.random() * 899);
        appendLocalAudit({
          ticketCode: code, actorRole: 'COUNCIL_COMMISSIONER', actorName: 'Municipal Council & Commissioner',
          action: 'COUNCIL_BUDGET_APPROVED', fromStage: 'TECH_VERIFIED', toStage: 'COUNCIL_APPROVED',
          budgetDelta: cost, note: `Resolution ${t.councilResolutionNo} passed. ${fmtINR(cost)} committed.`
        });
      }
      recomputeAndRenderAll();
      showToast(`Municipal Council approved ${code} & earmarked budget! Ready for Work Order.`, 'success');
    } catch (err) {
      showToast('Approval failed: ' + err.message, 'error');
    }
  };

  window.issueWorkOrder = async function (code) {
    const sel = document.getElementById('contractor-' + code);
    const contractorName = sel ? sel.value : 'Emppaneled Municipal Contractor';
    try {
      if (apiAvailable) {
        const res = await apiCall(`/api/governance/tickets/${encodeURIComponent(code)}/work-order`, 'POST', { contractorName });
        appState = res.state;
        budgetReport = res.budget;
      } else {
        const t = appState.tickets.find((x) => x.ticketCode === code);
        if (!t) return;
        t.stage = 'WORK_ORDER_ISSUED';
        t.workOrderNo = 'WO/BVRM/2026-27/' + Math.floor(1000 + Math.random() * 8999);
        t.contractorName = contractorName;
        t.workOrderIssuedAt = new Date().toISOString();
        appendLocalAudit({
          ticketCode: code, actorRole: 'COUNCIL_COMMISSIONER', actorName: 'Municipal Commissioner',
          action: 'WORK_ORDER_ISSUED', fromStage: 'COUNCIL_APPROVED', toStage: 'WORK_ORDER_ISSUED',
          budgetDelta: 0, note: `Work Order ${t.workOrderNo} assigned to ${contractorName}.`
        });
      }
      recomputeAndRenderAll();
      viewWorkOrderCert(code);
      showToast(`Official Work Order generated for ${code}!`, 'success');
    } catch (err) {
      showToast('Work Order failed: ' + err.message, 'error');
    }
  };

  window.viewWorkOrderCert = function (code) {
    const t = appState.tickets.find((x) => x.ticketCode === code);
    if (!t) return;
    const cost = t.verifiedCost || t.aiEstimatedCost;
    document.getElementById('workOrderCertBody').innerHTML = `
      <div class="grid grid-cols-2 gap-3 p-3 bg-slate-100 rounded-xl">
        <div><span class="text-slate-500 block">Official Work Order ID</span><strong class="font-mono text-sm">${esc(t.workOrderNo)}</strong></div>
        <div><span class="text-slate-500 block">Issue Date</span><strong>${new Date(t.workOrderIssuedAt || t.updatedAt).toLocaleDateString('en-IN')}</strong></div>
        <div><span class="text-slate-500 block">Civic Ticket &amp; Ward</span><strong>${esc(t.ticketCode)} • Ward ${t.wardNo} (${esc(t.wardNameEn)})</strong></div>
        <div><span class="text-slate-500 block">Sanctioned Amount (AP SSR)</span><strong class="text-emerald-700 text-sm">${fmtINR(cost)}</strong></div>
      </div>
      <div><span class="text-slate-500 font-bold">Work Description:</span> <p class="mt-0.5 font-semibold">${esc(t.title)} — ${esc(t.description)}</p></div>
      <div><span class="text-slate-500 font-bold">Assigned Contractor:</span> <strong>${esc(t.contractorName)}</strong></div>
      <div><span class="text-slate-500 font-bold">Supervising Section Head:</span> <strong>${esc(t.assignedSectionHead)}</strong></div>
      <div class="border-t border-slate-200 pt-2">
        <div class="font-bold mb-1">Approved Bill of Quantities (BOQ):</div>
        <table class="w-full text-[11px] border">
          <thead class="bg-slate-100"><tr><th class="p-1.5 text-left">SSR Code</th><th class="p-1.5 text-left">Item</th><th class="p-1.5 text-right">Qty</th><th class="p-1.5 text-right">Amount</th></tr></thead>
          <tbody>
            ${(t.boqItems || []).map((it) => `<tr class="border-t"><td class="p-1.5 font-mono">${esc(it.code)}</td><td class="p-1.5">${esc(it.desc)}</td><td class="p-1.5 text-right">${it.qty} ${esc(it.unit)}</td><td class="p-1.5 text-right font-bold">${fmtINR(it.amount)}</td></tr>`).join('')}
          </tbody>
        </table>
      </div>
      <div class="flex justify-between items-end pt-4 text-[11px]">
        <div>Digitally Signed via Bhimavaram Governance AI Portal<br/><span class="font-mono text-slate-500">Hash: SHA256-${esc(t.ticketCode)}-${t.wardNo}</span></div>
        <div class="text-right font-bold">Municipal Commissioner<br/>Bhimavaram Municipality (ULB 88)</div>
      </div>
    `;
    document.getElementById('workOrderModal').classList.remove('hidden');
  };

  window.closeWorkOrderModal = function () {
    document.getElementById('workOrderModal').classList.add('hidden');
  };

  // --------------------------------------------------------------------------
  // SLA NUDGE SCAN, ARCHITECTURE MODAL & RESET
  // --------------------------------------------------------------------------
  window.triggerSlaNudgeScan = async function () {
    try {
      let count = 0;
      if (apiAvailable) {
        const res = await apiCall('/api/governance/sla-nudge', 'POST', {});
        appState = res.state;
        count = res.dispatched;
      } else {
        const nudges = Engine.scanAndGenerateSlaNudges(appState.tickets);
        count = nudges.length;
        if (count > 0) {
          appState.slaNudges = [...nudges, ...(appState.slaNudges || [])].slice(0, 50);
        }
      }
      recomputeAndRenderAll();
      showToast(count > 0 ? `Routing Agent dispatched ${count} automated SLA escalation nudge(s)!` : 'Routing Agent scan complete — all active SLAs within threshold.', count > 0 ? 'warn' : 'info');
    } catch (err) {
      showToast('SLA scan error: ' + err.message, 'error');
    }
  };

  window.resetDemoState = async function () {
    if (!confirm('Reset all tickets, work orders, and audit logs to the clean Bhimavaram demo dataset?')) return;
    if (apiAvailable) {
      const res = await apiCall('/api/governance/reset', 'POST', {});
      appState = res.state;
      budgetReport = res.budget;
    } else {
      appState = Engine.createSeedState();
    }
    editingBoqTicketCode = null;
    recomputeAndRenderAll();
    showToast('Governance portal reset to clean seeded dataset.', 'info');
  };

  window.openArchModal = async function () {
    document.getElementById('archModal').classList.remove('hidden');
    const pre = document.getElementById('sqlSchemaPreview');
    try {
      const res = await fetch('assets/civic_governance_schema.sql');
      if (res.ok) pre.textContent = await res.text();
    } catch (e) {
      pre.textContent = '-- See assets/civic_governance_schema.sql for full PostgreSQL + PostGIS DDL.';
    }
  };

  window.closeArchModal = function () {
    document.getElementById('archModal').classList.add('hidden');
  };

  // Re-render charts on Light/Dark theme switch
  window.addEventListener('themechanged', () => {
    if (activeRole === 'COUNCIL_COMMISSIONER') renderCouncilCharts();
  });

  // Live language switch handler (Telugu <-> English)
  window.addEventListener('govlangchanged', () => {
    updateApiBadge(apiAvailable);
    document.getElementById('activeRoleBadge').textContent = tN('roles', activeRole) || activeRole.replace(/_/g, ' ');
    requestAnimationFrame(() => recomputeAndRenderAll());
  });

  // Global Portal Refresh Hook (triggered when డేటా రిఫ్రెష్ is clicked anywhere in the app)
  window.onGlobalSiteSync = async function () {
    await initState();
    recomputeAndRenderAll();
  };

  // --------------------------------------------------------------------------
  // BOOTSTRAP
  // --------------------------------------------------------------------------
  document.addEventListener('DOMContentLoaded', async () => {
    I18n.applyStaticTranslations();
    await initState();
    initCitizenMap();
    switchRole('CITIZEN');
    recomputeAndRenderAll();
  });
})();
