/**
 * ============================================================================
 * Bhimavaram Municipal Electricity Demand, Supply & Green Energy Platform
 * Interactive 15-Module SPA Controller (Charts, 14-Layer GIS, AI Chat, Reports)
 * ============================================================================
 */
(function () {
  'use strict';

  const E = window.BhimavaramEnergyEngine;
  const WARDS_GEO = Array.isArray(window.BHIMAVARAM_52_WARDS_DATA) ? window.BHIMAVARAM_52_WARDS_DATA : [];
  const STORAGE_KEY = 'bvrm_energy_platform_v1';

  let state = {
    selectedFy: '2025-26',
    role: 'COMMISSIONER',
    historical: JSON.parse(JSON.stringify(E.HISTORICAL_YEARS)),
    properties: JSON.parse(JSON.stringify(E.MUNICIPAL_PROPERTIES)),
    wards: E.buildWardDomesticDataset(WARDS_GEO),
    auditLogs: [
      {
        ts: new Date().toISOString(),
        role: 'SYSTEM (Agent 1)',
        action: 'DATASET_INITIALIZED',
        provenance: 'ESTIMATED_MODEL',
        details: 'Loaded Bhimavaram ULB 88 demographics (45,667 HH, 52 Wards), CEA v20 emission factor (0.716 tCO2e/MWh) & 8-year APEPDCL calibration model.'
      }
    ]
  };

  // Restore any user-imported bills from localStorage
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
    if (saved && Array.isArray(saved.properties) && saved.properties.length) {
      state.properties = saved.properties;
      if (Array.isArray(saved.auditLogs)) state.auditLogs = saved.auditLogs;
    }
  } catch (e) {}

  function saveState() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify({ properties: state.properties, auditLogs: state.auditLogs })); } catch (e) {}
  }

  const charts = {};
  let gisMap = null;
  let gisLayers = {};

  // --------------------------------------------------------------------------
  // UTILITIES
  // --------------------------------------------------------------------------
  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function fmtInr(n) { return '₹' + Math.round(Number(n) || 0).toLocaleString('en-IN'); }
  function fmtCr(n) { return '₹' + ((Number(n) || 0) / 1e7).toFixed(2) + ' Cr'; }
  function fmtL(n) { return '₹' + ((Number(n) || 0) / 1e5).toFixed(2) + ' L'; }
  function provBadge(code) {
    const p = E.PROVENANCE[code] || E.PROVENANCE.ESTIMATED_MODEL;
    return `<span class="px-1.5 py-0.5 rounded-full text-[9px] font-bold border ${p.badgeClass}">${esc(p.label)}</span>`;
  }
  function makeChart(canvasId, config) {
    const el = document.getElementById(canvasId);
    if (!el || typeof Chart === 'undefined') return;
    if (charts[canvasId]) charts[canvasId].destroy();
    charts[canvasId] = new Chart(el, config);
  }
  function getSelectedFyRow() {
    return state.historical.find((r) => r.fy === state.selectedFy) || state.historical[state.historical.length - 1];
  }
  function addAudit(action, provenance, details) {
    state.auditLogs.unshift({ ts: new Date().toISOString(), role: state.role, action, provenance, details });
    saveState();
  }

  // --------------------------------------------------------------------------
  // NAVIGATION & HEADER CONTROLS
  // --------------------------------------------------------------------------
  let activeSection = 'executive';

  window.toggleMobileSidebar = function () {
    document.getElementById('energySidebar').classList.toggle('-translate-x-full');
    document.getElementById('mobileBackdrop').classList.toggle('hidden');
  };

  window.onFyChange = function () {
    state.selectedFy = document.getElementById('fySelector').value;
    renderSection(activeSection);
  };

  window.onAdminRoleChange = function () {
    state.role = document.getElementById('adminRoleSelect').value;
    addAudit('RBAC_ROLE_SWITCHED', 'VERIFIED_OFFICIAL', `Switched active governance view to ${state.role}.`);
  };

  window.navigateSection = function (sec) {
    activeSection = sec;
    document.querySelectorAll('.energy-section').forEach((s) => s.classList.add('hidden'));
    const el = document.getElementById('sec-' + sec);
    if (el) el.classList.remove('hidden');

    document.querySelectorAll('.nav-btn').forEach((b) => {
      if (b.dataset.sec === sec) b.classList.add('nav-item-active');
      else b.classList.remove('nav-item-active');
    });

    // Close mobile drawer if open
    const sb = document.getElementById('energySidebar');
    if (sb && !sb.classList.contains('-translate-x-full') && window.innerWidth < 1024) {
      toggleMobileSidebar();
    }

    renderSection(sec);
  };

  function renderSection(sec) {
    if (sec === 'executive') renderExecutive();
    else if (sec === 'supply') renderSupply();
    else if (sec === 'consumption') renderConsumption10Charts();
    else if (sec === 'municipal') renderMunicipalProperties();
    else if (sec === 'domestic') renderDomesticSection();
    else if (sec === 'industrial') renderIndustrialSection();
    else if (sec === 'commercial') renderCommercialSection();
    else if (sec === 'gismap') renderGisMap();
    else if (sec === 'forecast') renderForecastSection();
    else if (sec === 'audit') renderGreenAudit();
    else if (sec === 'solar') renderSolarSection();
    else if (sec === 'financial') renderFinancialSection();
    else if (sec === 'recommendations') renderRecommendations();
    else if (sec === 'reports') renderReportsSection();
    else if (sec === 'datamanagement') renderDataManagement();
  }

  // --------------------------------------------------------------------------
  // 1. EXECUTIVE DASHBOARD (14 KPI CARDS + 4 CORE CHARTS)
  // --------------------------------------------------------------------------
  function renderExecutive() {
    const fy = getSelectedFyRow();
    const audit = E.buildGreenAuditProjects(state.properties);
    const totalSavingsPotential = audit.projects.reduce((s, p) => s + p.netAnnualSavingsInr, 0);
    const liveMunicipalExp = state.properties.reduce((s, p) => s + p.annualBillInr, 0);

    const kpis = [
      { label: 'Total Supplied (APEPDCL)', val: `${fy.suppliedMU} MU`, sub: `FY ${fy.fy} Area Input`, border: 'border-sky-300', color: 'text-sky-700', prov: fy.provenance },
      { label: 'Total Billed Consumption', val: `${fy.billedTotalMU} MU`, sub: 'All 4 Consumer Sectors', border: 'border-sky-200', color: 'text-sky-800', prov: fy.provenance },
      { label: 'Municipal Dept Consumption', val: `${fy.municipalMU} MU`, sub: '12 Municipal Categories', border: 'border-emerald-300', color: 'text-emerald-800', prov: fy.provenance },
      { label: 'Domestic Consumption', val: `${fy.domesticMU} MU`, sub: `${fy.households.toLocaleString('en-IN')} Households`, border: 'border-emerald-200', color: 'text-emerald-700', prov: fy.provenance },
      { label: 'Industrial Consumption', val: `${fy.industrialMU} MU`, sub: 'HT & LT Industrial', border: 'border-amber-200', color: 'text-amber-700', prov: fy.provenance },
      { label: 'Commercial & Institutional', val: `${fy.commercialMU} MU`, sub: 'Colleges, Hospitals, Retail', border: 'border-amber-200', color: 'text-amber-800', prov: fy.provenance },
      { label: 'Peak Electricity Demand', val: `${fy.peakDemandMW} MW`, sub: 'Summer Evening Peak', border: 'border-orange-300', color: 'text-orange-600', prov: fy.provenance },
      { label: 'Average Daily Demand', val: `${fy.avgDailyDemandMW} MW`, sub: '24-Hour Town Mean', border: 'border-sky-200', color: 'text-sky-700', prov: fy.provenance },
      { label: 'Annual Municipal Expenditure', val: fmtCr(liveMunicipalExp), sub: `Avg ₹${E.CONSTANTS.avgMunicipalTariff}/kWh`, border: 'border-orange-300', color: 'text-orange-700', prov: 'ESTIMATED_MODEL' },
      { label: 'Est. Distribution Losses', val: `${fy.distLossPct}%`, sub: 'Technical + Commercial', border: 'border-red-300', color: 'text-red-600', prov: fy.provenance },
      { label: 'Renewable Contribution', val: `${fy.renewablePct}%`, sub: 'Solar Share of Billed', border: 'border-green-300', color: 'text-green-700', prov: fy.provenance },
      { label: 'Solar Energy Generation', val: `${(fy.solarGenMU * 1e6).toLocaleString('en-IN')} kWh`, sub: `${fy.solarGenMU} MU Clean Gen`, border: 'border-green-300', color: 'text-green-700', prov: fy.provenance },
      { label: 'Carbon Emissions (CO₂e)', val: `${fy.carbonTonnes.toLocaleString('en-IN')} t`, sub: 'CEA 0.716 t/MWh', border: 'border-slate-300', color: 'text-slate-800', prov: 'VERIFIED_OFFICIAL' },
      { label: 'Annual Savings Potential', val: fmtCr(totalSavingsPotential), sub: '6 Ranked Green Projects', border: 'border-green-400', color: 'text-green-700', prov: 'AI_PROJECTION' }
    ];

    document.getElementById('execKpiGrid').innerHTML = kpis.map((k) => `
      <div class="energy-card rounded-xl p-3 border-l-4 ${k.border} flex flex-col justify-between">
        <div class="text-[10px] font-bold text-slate-500 leading-snug">${esc(k.label)}</div>
        <div class="text-base sm:text-lg font-black ${k.color} mt-1 truncate">${esc(k.val)}</div>
        <div class="flex items-center justify-between gap-1 mt-1.5">
          <span class="text-[9px] text-slate-500 truncate">${esc(k.sub)}</span>
          ${provBadge(k.prov)}
        </div>
      </div>
    `).join('');

    const labels = state.historical.map((r) => 'FY ' + r.fy);
    makeChart('execTrendChart', {
      type: 'line',
      data: {
        labels,
        datasets: [
          { label: 'APEPDCL Supplied (MU)', data: state.historical.map((r) => r.suppliedMU), borderColor: '#0284c7', backgroundColor: 'rgba(2,132,199,0.1)', fill: true, tension: 0.3, borderWidth: 2.5 },
          { label: 'Domestic (MU)', data: state.historical.map((r) => r.domesticMU), borderColor: '#16a34a', tension: 0.3, borderWidth: 2 },
          { label: 'Industrial (MU)', data: state.historical.map((r) => r.industrialMU), borderColor: '#ea580c', tension: 0.3, borderWidth: 2 },
          { label: 'Municipal Dept (MU)', data: state.historical.map((r) => r.municipalMU), borderColor: '#064e3b', borderDash: [5, 3], tension: 0.3, borderWidth: 2 }
        ]
      },
      options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'bottom', labels: { font: { size: 10 } } } } }
    });

    makeChart('execDailyLoadChart', {
      type: 'line',
      data: {
        labels: E.DAILY_LOAD_CURVE.map((d) => d.hr),
        datasets: [
          { label: 'Summer Peak (MW)', data: E.DAILY_LOAD_CURVE.map((d) => d.summerMW), borderColor: '#ea580c', backgroundColor: 'rgba(234,88,12,0.12)', fill: true, tension: 0.35 },
          { label: 'Winter Normal (MW)', data: E.DAILY_LOAD_CURVE.map((d) => d.winterMW), borderColor: '#0284c7', tension: 0.35 },
          { label: 'Safe Feeder Cap (MW)', data: E.DAILY_LOAD_CURVE.map((d) => d.supplyCapMW), borderColor: '#dc2626', borderDash: [6, 4], pointRadius: 0 }
        ]
      },
      options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'bottom', labels: { font: { size: 10 } } } } }
    });

    makeChart('execMonthlyChart', {
      type: 'bar',
      data: {
        labels: E.MONTHLY_PROFILE.map((m) => m.month),
        datasets: [
          { label: 'Town Supply (MU)', data: E.MONTHLY_PROFILE.map((m) => m.suppliedMU), backgroundColor: '#0284c7', borderRadius: 5 },
          { label: 'Domestic (MU)', data: E.MONTHLY_PROFILE.map((m) => m.domesticMU), backgroundColor: '#16a34a', borderRadius: 5 },
          { label: 'Solar Gen (MU)', data: E.MONTHLY_PROFILE.map((m) => m.solarMU), backgroundColor: '#eab308', borderRadius: 5 }
        ]
      },
      options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'bottom', labels: { font: { size: 10 } } } } }
    });

    makeChart('execSectorMixChart', {
      type: 'doughnut',
      data: {
        labels: ['Domestic', 'Industrial', 'Commercial & Inst.', 'Municipal Properties'],
        datasets: [{
          data: [fy.domesticMU, fy.industrialMU, fy.commercialMU, fy.municipalMU],
          backgroundColor: ['#16a34a', '#ea580c', '#0284c7', '#064e3b'],
          borderWidth: 2, borderColor: '#ffffff'
        }]
      },
      options: { responsive: true, maintainAspectRatio: false, cutout: '60%', plugins: { legend: { position: 'bottom', labels: { font: { size: 10 } } } } }
    });
  }

  // --------------------------------------------------------------------------
  // 2. ELECTRICITY SUPPLY (APEPDCL)
  // --------------------------------------------------------------------------
  function renderSupply() {
    makeChart('supplyBalanceChart', {
      type: 'bar',
      data: {
        labels: state.historical.map((r) => 'FY ' + r.fy),
        datasets: [
          { label: 'APEPDCL Supplied (MU)', data: state.historical.map((r) => r.suppliedMU), backgroundColor: '#0284c7', borderRadius: 5 },
          { label: 'Consumer Billed (MU)', data: state.historical.map((r) => r.billedTotalMU), backgroundColor: '#16a34a', borderRadius: 5 },
          { label: 'Dist. Losses (MU)', data: state.historical.map((r) => Number((r.suppliedMU - r.billedTotalMU).toFixed(1))), backgroundColor: '#dc2626', borderRadius: 5 }
        ]
      },
      options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'bottom', labels: { font: { size: 10 } } } } }
    });

    document.getElementById('dtrHotspotList').innerHTML = E.DTR_HOTSPOTS.map((d) => `
      <div class="p-2.5 rounded-xl border ${d.status === 'CRITICAL' ? 'bg-red-50 border-red-300' : 'bg-orange-50 border-orange-300'}">
        <div class="flex items-center justify-between font-bold">
          <span class="text-slate-900">${esc(d.id)} • ${esc(d.location)}</span>
          <span class="px-2 py-0.5 rounded-full text-[10px] font-black ${d.status === 'CRITICAL' ? 'bg-red-600 text-white' : 'bg-orange-500 text-white'}">${d.loadPct}% Load</span>
        </div>
        <div class="text-[11px] text-slate-600 mt-0.5">Rating: ${d.ratingKva} kVA | Peak: ${d.peakKva} kVA • <b>Action:</b> ${esc(d.action)}</div>
      </div>
    `).join('');

    document.getElementById('substationTableBody').innerHTML = E.APEPDCL_SUBSTATIONS.map((s) => `
      <tr class="hover:bg-emerald-50/50">
        <td class="py-2 pr-2 font-bold text-slate-900">${esc(s.name)}<span class="block text-[10px] font-normal text-slate-500">${esc(s.notes)}</span></td>
        <td class="py-2 pr-2">${s.capacityMva} MVA</td>
        <td class="py-2 pr-2 font-bold">${s.peakLoadMva} MVA</td>
        <td class="py-2 pr-2 font-black ${s.loadingPct >= 88 ? 'text-red-600' : 'text-emerald-700'}">${s.loadingPct}%</td>
        <td class="py-2"><span class="px-2 py-0.5 rounded-full text-[10px] font-bold ${s.status === 'OVERLOAD_ALERT' ? 'bg-red-100 text-red-700' : s.status === 'WATCH' ? 'bg-orange-100 text-orange-700' : 'bg-green-100 text-green-700'}">${esc(s.status)}</span></td>
      </tr>
    `).join('');

    document.getElementById('feederTableBody').innerHTML = E.APEPDCL_FEEDERS.map((f) => `
      <tr class="hover:bg-emerald-50/50">
        <td class="py-2 pr-2 font-bold text-slate-900">${esc(f.name)}<span class="block text-[10px] font-normal text-slate-500">${esc(f.substation)} • Wards ${f.wards.join(', ')}</span></td>
        <td class="py-2 pr-2 font-black ${f.loadingPct >= 88 ? 'text-orange-600' : 'text-emerald-700'}">${f.loadingPct}%</td>
        <td class="py-2 pr-2">${f.outagesYr}</td>
        <td class="py-2 pr-2">${esc(f.voltageStatus)}</td>
        <td class="py-2"><span class="px-2 py-0.5 rounded text-[10px] font-bold ${f.issueType === 'NORMAL' ? 'bg-green-100 text-green-800' : 'bg-orange-100 text-orange-800'}">${f.issueType === 'NORMAL' ? 'Healthy' : 'Local Dist. Constraint'}</span></td>
      </tr>
    `).join('');
  }

  // --------------------------------------------------------------------------
  // 3. YEAR-WISE COMPARATIVE ANALYTICS (10 CHARTS + COMPARE ANY 2 FYs)
  // --------------------------------------------------------------------------
  function renderConsumption10Charts() {
    const selA = document.getElementById('cmpFyA');
    const selB = document.getElementById('cmpFyB');
    if (selA && selA.options.length === 0) {
      state.historical.forEach((r, idx) => {
        selA.add(new Option('FY ' + r.fy, r.fy, idx === 0, idx === 0));
        selB.add(new Option('FY ' + r.fy, r.fy, idx === state.historical.length - 1, idx === state.historical.length - 1));
      });
    }
    renderFyComparison();

    const labels = state.historical.map((r) => r.fy);
    const bar = (id, label, data, color, type) => makeChart(id, {
      type: type || 'bar',
      data: { labels, datasets: [{ label, data, backgroundColor: color, borderColor: color, borderRadius: 4, tension: 0.3, fill: false }] },
      options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } } }
    });

    bar('yrChart1', 'Municipal MU', state.historical.map((r) => r.municipalMU), '#064e3b');
    bar('yrChart2', 'Domestic MU', state.historical.map((r) => r.domesticMU), '#16a34a');
    bar('yrChart3', 'Industrial MU', state.historical.map((r) => r.industrialMU), '#ea580c');
    bar('yrChart4', 'Commercial MU', state.historical.map((r) => r.commercialMU), '#0284c7');
    bar('yrChart5', 'APEPDCL Supplied MU', state.historical.map((r) => r.suppliedMU), '#0369a1', 'line');
    bar('yrChart6', 'Peak MW', state.historical.map((r) => r.peakDemandMW), '#ea580c', 'line');
    bar('yrChart7', 'Municipal Exp ₹ Cr', state.historical.map((r) => r.municipalExpCr), '#047857');
    bar('yrChart8', 'Solar Gen MU', state.historical.map((r) => r.solarGenMU), '#22c55e');
    bar('yrChart9', 'Dist. Losses %', state.historical.map((r) => r.distLossPct), '#dc2626', 'line');
    bar('yrChart10', 'Carbon tCO2e', state.historical.map((r) => r.carbonTonnes), '#475569');
  }

  window.renderFyComparison = function () {
    const fyA = state.historical.find((r) => r.fy === document.getElementById('cmpFyA').value) || state.historical[0];
    const fyB = state.historical.find((r) => r.fy === document.getElementById('cmpFyB').value) || state.historical[state.historical.length - 1];
    const idxA = state.historical.indexOf(fyA);
    const idxB = state.historical.indexOf(fyB);
    const yrs = Math.max(1, Math.abs(idxB - idxA));
    const pct = (a, b) => (((b - a) / Math.max(0.01, a)) * 100).toFixed(1);

    const cards = [
      { k: 'APEPDCL Supply Growth', v: `+${pct(fyA.suppliedMU, fyB.suppliedMU)}%`, sub: `CAGR: ${E.computeCagr(fyA.suppliedMU, fyB.suppliedMU, yrs)}%` },
      { k: 'Municipal Spend Growth', v: `+${pct(fyA.municipalExpCr, fyB.municipalExpCr)}%`, sub: `₹${fyA.municipalExpCr} → ₹${fyB.municipalExpCr} Cr` },
      { k: 'Peak Demand Growth', v: `+${pct(fyA.peakDemandMW, fyB.peakDemandMW)}%`, sub: `${fyA.peakDemandMW} → ${fyB.peakDemandMW} MW` },
      { k: 'Consumption / Household', v: `${Math.round((fyB.domesticMU * 1e6) / fyB.households)} kWh/yr`, sub: `vs ${Math.round((fyA.domesticMU * 1e6) / fyA.households)} in ${fyA.fy}` },
      { k: 'Solar Generation Surge', v: `+${pct(fyA.solarGenMU, fyB.solarGenMU)}%`, sub: `${fyA.solarGenMU} → ${fyB.solarGenMU} MU` },
      { k: 'Loss Reduction', v: `${(fyB.distLossPct - fyA.distLossPct).toFixed(1)} pp`, sub: `${fyA.distLossPct}% → ${fyB.distLossPct}%` }
    ];

    document.getElementById('fyCompareStrip').innerHTML = cards.map((c) => `
      <div class="energy-card rounded-xl p-3">
        <div class="text-[10px] font-bold text-slate-500">${esc(c.k)}</div>
        <div class="text-lg font-black text-emerald-900 mt-0.5">${esc(c.v)}</div>
        <div class="text-[10px] text-slate-500">${esc(c.sub)}</div>
      </div>
    `).join('');
  };

  // --------------------------------------------------------------------------
  // 4. MUNICIPAL PROPERTIES & INFRASTRUCTURE
  // --------------------------------------------------------------------------
  window.renderMunicipalProperties = function () {
    const q = (document.getElementById('propSearchInput')?.value || '').toLowerCase();
    const sorted = [...state.properties]
      .sort((a, b) => b.annualBillInr - a.annualBillInr)
      .filter((p) => !q || p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q) || p.serviceNo.toLowerCase().includes(q));

    const totKwh = state.properties.reduce((s, p) => s + p.annualKwh, 0);
    const totBill = state.properties.reduce((s, p) => s + p.annualBillInr, 0);
    const totSolar = state.properties.reduce((s, p) => s + p.solarPotentialKwp, 0);
    const lowPf = state.properties.filter((p) => p.powerFactor < 0.90).length;

    document.getElementById('municipalPropSummary').innerHTML = `
      <div class="energy-card rounded-xl p-3"><div class="text-[10px] text-slate-500 font-bold">Total Municipal Consumption</div><div class="text-lg font-black text-emerald-900">${(totKwh / 1e6).toFixed(2)} MU/yr</div></div>
      <div class="energy-card rounded-xl p-3"><div class="text-[10px] text-slate-500 font-bold">Total Annual Municipal Bill</div><div class="text-lg font-black text-orange-700">${fmtCr(totBill)}</div></div>
      <div class="energy-card rounded-xl p-3"><div class="text-[10px] text-slate-500 font-bold">Total Rooftop Solar Potential</div><div class="text-lg font-black text-green-700">${totSolar.toLocaleString('en-IN')} kWp</div></div>
      <div class="energy-card rounded-xl p-3"><div class="text-[10px] text-slate-500 font-bold">Low Power Factor Alerts (&lt;0.90)</div><div class="text-lg font-black text-red-600">${lowPf} Facilities</div></div>
    `;

    document.getElementById('municipalPropsTableBody').innerHTML = sorted.map((p, i) => `
      <tr class="hover:bg-emerald-50/70">
        <td class="py-2 pr-2 font-black text-emerald-900">#${i + 1}</td>
        <td class="py-2 pr-2">
          <div class="font-bold text-slate-900">${esc(p.name)}</div>
          <div class="text-[10px] text-slate-500">${esc(p.category)} • ${provBadge(p.provenance)}</div>
        </td>
        <td class="py-2 pr-2 font-mono text-[10px] text-sky-800">${esc(p.serviceNo)}</td>
        <td class="py-2 pr-2 text-right">${p.connectedLoadKw} kW / ${p.contractDemandKva} kVA</td>
        <td class="py-2 pr-2 text-right font-bold">${p.annualKwh.toLocaleString('en-IN')}</td>
        <td class="py-2 pr-2 text-right font-black text-orange-700">${fmtInr(p.annualBillInr)}</td>
        <td class="py-2 pr-2 text-right">₹${p.unitCost.toFixed(2)}</td>
        <td class="py-2 pr-2 text-center">
          <span class="font-bold ${p.powerFactor < 0.90 ? 'text-red-600' : 'text-emerald-700'}">${p.powerFactor}</span>
          <span class="ml-1 px-1.5 py-0.5 rounded text-[10px] font-black ${p.efficiencyRating === 'D' ? 'bg-red-100 text-red-700' : p.efficiencyRating === 'C' ? 'bg-amber-100 text-amber-800' : 'bg-green-100 text-green-800'}">${p.efficiencyRating}</span>
        </td>
        <td class="py-2 pr-2 text-right font-bold text-green-700">${p.solarPotentialKwp} kWp</td>
        <td class="py-2"><button onclick="openPropertyModal('${esc(p.id)}')" class="px-2 py-1 rounded bg-emerald-100 hover:bg-emerald-200 text-emerald-900 font-bold text-[10px]">Inspect</button></td>
      </tr>
    `).join('');
  };

  window.openPropertyModal = function (id) {
    const p = state.properties.find((x) => x.id === id);
    if (!p) return;
    document.getElementById('propModalTitle').textContent = p.name;
    document.getElementById('propModalBody').innerHTML = `
      <div class="grid grid-cols-2 gap-2 p-3 rounded-xl bg-emerald-50 border border-emerald-200">
        <div><span class="text-slate-500 block">Category &amp; Ward</span><b>${esc(p.category)} (Ward ${p.wardNo})</b></div>
        <div><span class="text-slate-500 block">APEPDCL Service No.</span><b class="font-mono">${esc(p.serviceNo)}</b></div>
        <div><span class="text-slate-500 block">Monthly Consumption &amp; Bill</span><b>${p.monthlyKwh.toLocaleString('en-IN')} kWh • ${fmtInr(p.monthlyBillInr)}</b></div>
        <div><span class="text-slate-500 block">Annual Consumption &amp; Bill</span><b class="text-orange-700">${p.annualKwh.toLocaleString('en-IN')} kWh • ${fmtInr(p.annualBillInr)}</b></div>
        <div><span class="text-slate-500 block">Max Demand &amp; Power Factor</span><b>${p.maxDemandKva} kVA • PF ${p.powerFactor} (Grade ${p.efficiencyRating})</b></div>
        <div><span class="text-slate-500 block">Rooftop Solar Potential</span><b class="text-green-700">${p.solarPotentialKwp} kWp (~${Math.round(p.solarPotentialKwp * E.CONSTANTS.solarYieldKwhPerKwpYr).toLocaleString('en-IN')} kWh/yr)</b></div>
      </div>
      <div class="p-3 rounded-xl bg-green-50 border border-green-200">
        <div class="font-bold text-green-900">🤖 Agent 2 Recommended Energy-Saving Measures:</div>
        <p class="mt-1 text-slate-700">${esc(p.measure)}</p>
      </div>
    `;
    document.getElementById('propModal').classList.remove('hidden');
  };

  window.exportPropertiesCsv = function () {
    const header = 'ID,Category,Property,ServiceNo,ConnectedLoad_kW,ContractDemand_kVA,Monthly_kWh,Annual_kWh,AnnualBill_INR,UnitCost,PF,Rating,SolarPotential_kWp,Provenance\n';
    const rows = state.properties.map((p) =>
      [p.id, `"${p.category}"`, `"${p.name}"`, p.serviceNo, p.connectedLoadKw, p.contractDemandKva, p.monthlyKwh, p.annualKwh, p.annualBillInr, p.unitCost, p.powerFactor, p.efficiencyRating, p.solarPotentialKwp, p.provenance].join(',')
    ).join('\n');
    downloadTextFile('bhimavaram_municipal_properties_energy.csv', header + rows, 'text/csv');
  };

  // --------------------------------------------------------------------------
  // 5. DOMESTIC CONSUMERS (ANONYMIZED 52 WARDS)
  // --------------------------------------------------------------------------
  window.renderDomesticSection = function () {
    const flt = document.getElementById('domIntensityFilter')?.value || 'ALL';
    const rows = state.wards.filter((w) => flt === 'ALL' || w.intensityLevel === flt);
    const totalConns = state.wards.reduce((s, w) => s + w.domesticConnections, 0);
    const totalSolarUnits = state.wards.reduce((s, w) => s + w.rooftopSolarInstallations, 0);
    const totalSolarPot = state.wards.reduce((s, w) => s + w.solarPotentialKwp, 0);
    const avgKwh = Math.round(state.wards.reduce((s, w) => s + w.avgMonthlyKwhPerHH, 0) / 52);

    document.getElementById('domesticKpis').innerHTML = `
      <div class="energy-card rounded-xl p-3"><div class="text-[10px] text-slate-500 font-bold">Domestic Service Connections</div><div class="text-lg font-black text-emerald-900">${totalConns.toLocaleString('en-IN')}</div></div>
      <div class="energy-card rounded-xl p-3"><div class="text-[10px] text-slate-500 font-bold">Avg Consumption / Household</div><div class="text-lg font-black text-sky-700">${avgKwh} kWh/mo</div></div>
      <div class="energy-card rounded-xl p-3"><div class="text-[10px] text-slate-500 font-bold">Peak Household Demand</div><div class="text-lg font-black text-orange-600">19:00–22:30</div></div>
      <div class="energy-card rounded-xl p-3"><div class="text-[10px] text-slate-500 font-bold">Active Rooftop Solar Homes</div><div class="text-lg font-black text-green-700">${totalSolarUnits} Units</div></div>
      <div class="energy-card rounded-xl p-3"><div class="text-[10px] text-slate-500 font-bold">Est. Household Solar Potential</div><div class="text-lg font-black text-green-800">${(totalSolarPot / 1000).toFixed(1)} MWp</div></div>
    `;

    const top15 = [...state.wards].sort((a, b) => b.annualMWh - a.annualMWh).slice(0, 15);
    makeChart('domWardBarChart', {
      type: 'bar',
      data: {
        labels: top15.map((w) => 'W' + w.wardNo),
        datasets: [{ label: 'Annual MWh', data: top15.map((w) => w.annualMWh), backgroundColor: '#16a34a', borderRadius: 4 }]
      },
      options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } } }
    });

    makeChart('domSlabChart', {
      type: 'doughnut',
      data: {
        labels: ['Low Slab (0–100 kWh/mo)', 'Medium Slab (101–250 kWh/mo)', 'High Slab (>250 kWh/mo)'],
        datasets: [{ data: [34, 47, 19], backgroundColor: ['#22c55e', '#0284c7', '#ea580c'] }]
      },
      options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'bottom', labels: { font: { size: 10 } } } } }
    });

    document.getElementById('domWardTableBody').innerHTML = rows.map((w) => `
      <tr class="hover:bg-emerald-50/60">
        <td class="py-1.5 px-2 font-black text-emerald-900">Ward ${w.wardNo}</td>
        <td class="py-1.5 px-2">${esc(w.nameEn)}</td>
        <td class="py-1.5 px-2 text-right">${w.households.toLocaleString('en-IN')}</td>
        <td class="py-1.5 px-2 text-right font-bold">${w.avgMonthlyKwhPerHH}</td>
        <td class="py-1.5 px-2 text-right font-black text-sky-800">${w.annualMWh.toLocaleString('en-IN')}</td>
        <td class="py-1.5 px-2 text-right">${w.rooftopSolarInstallations}</td>
        <td class="py-1.5 px-2 text-right font-bold text-green-700">${w.solarPotentialKwp}</td>
        <td class="py-1.5 px-2 text-center"><span class="px-2 py-0.5 rounded-full text-[10px] font-bold ${w.intensityLevel === 'HIGH' ? 'bg-orange-100 text-orange-800' : w.intensityLevel === 'MEDIUM' ? 'bg-sky-100 text-sky-800' : 'bg-green-100 text-green-800'}">${w.intensityLevel}</span></td>
      </tr>
    `).join('');
  };

  // --------------------------------------------------------------------------
  // 6. INDUSTRIAL & 7. COMMERCIAL SECTIONS
  // --------------------------------------------------------------------------
  function renderIndustrialSection() {
    document.getElementById('industrialCards').innerHTML = E.INDUSTRIAL_CATEGORIES.map((c) => `
      <div class="energy-card rounded-2xl p-4 space-y-2">
        <div class="flex items-start justify-between gap-2">
          <div>
            <h3 class="text-sm font-black text-emerald-950">${esc(c.category)}</h3>
            <div class="text-[11px] text-slate-500">${esc(c.supplyType)} • ${c.connections} Service Connections</div>
          </div>
          <span class="px-2 py-0.5 rounded-full text-[10px] font-black bg-orange-100 text-orange-800">${c.annualMU} MU/yr</span>
        </div>
        <div class="grid grid-cols-3 gap-2 text-[11px] p-2 rounded-xl bg-emerald-50/70">
          <div><span class="text-slate-500 block">Contract / Max</span><b>${c.contractDemandKva} / ${c.maxDemandKva} kVA</b></div>
          <div><span class="text-slate-500 block">Expenditure &amp; PF</span><b>₹${c.annualExpCr} Cr • PF ${c.avgPf}</b></div>
          <div><span class="text-slate-500 block">Solar Installed / Pot.</span><b class="text-green-700">${c.solarInstalledMw} / ${c.solarPotentialMw} MW</b></div>
        </div>
        <div class="text-[11px] text-slate-700"><b>🤖 Agent 4 DSM Strategy:</b> ${esc(c.dsmRecommendation)}</div>
      </div>
    `).join('');

    makeChart('industrialChart', {
      type: 'bar',
      data: {
        labels: E.INDUSTRIAL_CATEGORIES.map((c) => c.category.split(' ')[0] + ' ' + c.category.split(' ')[1]),
        datasets: [
          { label: 'Annual Consumption (MU)', data: E.INDUSTRIAL_CATEGORIES.map((c) => c.annualMU), backgroundColor: '#ea580c', borderRadius: 5 },
          { label: 'Solar Potential (MWp)', data: E.INDUSTRIAL_CATEGORIES.map((c) => c.solarPotentialMw), backgroundColor: '#16a34a', borderRadius: 5 }
        ]
      },
      options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'bottom' } } }
    });
  }

  function renderCommercialSection() {
    document.getElementById('commercialCards').innerHTML = E.COMMERCIAL_CATEGORIES.map((c) => `
      <div class="energy-card rounded-2xl p-4 space-y-2">
        <div class="flex items-start justify-between gap-2">
          <div>
            <h3 class="text-sm font-black text-emerald-950">${esc(c.category)}</h3>
            <div class="text-[11px] text-slate-500">Tariff: ${esc(c.tariff)} • ${c.connections.toLocaleString('en-IN')} Connections</div>
          </div>
          <span class="px-2 py-0.5 rounded-full text-[10px] font-black bg-sky-100 text-sky-800">${c.annualMU} MU • ₹${c.annualExpCr} Cr</span>
        </div>
        <div class="text-[11px] text-slate-600">Peak Hours: <b>${esc(c.peakPeriod)}</b> • Solar Installed: <b>${c.solarInstalledMw} MW</b> (Potential: <b class="text-green-700">${c.solarPotentialMw} MW</b>)</div>
        <div class="text-[11px] text-emerald-900 bg-emerald-50 p-2 rounded-lg"><b>💡 Efficiency Opportunity:</b> ${esc(c.savingsOpportunity)}</div>
      </div>
    `).join('');

    makeChart('commercialChart', {
      type: 'bar',
      data: {
        labels: E.COMMERCIAL_CATEGORIES.map((c) => c.category.split(' ')[0]),
        datasets: [
          { label: 'Annual Consumption (MU)', data: E.COMMERCIAL_CATEGORIES.map((c) => c.annualMU), backgroundColor: '#0284c7', borderRadius: 5 },
          { label: 'Annual Expenditure (₹ Cr)', data: E.COMMERCIAL_CATEGORIES.map((c) => c.annualExpCr), backgroundColor: '#059669', borderRadius: 5 }
        ]
      },
      options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'bottom' } } }
    });
  }

  // --------------------------------------------------------------------------
  // 8. 14-LAYER BHIMAVARAM GIS ENERGY MAP
  // --------------------------------------------------------------------------
  function pinIcon(emoji, bg) {
    return L.divIcon({
      className: '',
      html: `<div style="width:26px;height:26px;border-radius:9999px;background:${bg};border:2px solid #fff;box-shadow:0 2px 8px rgba(0,0,0,0.4);display:flex;align-items:center;justify-content:center;font-size:12px;">${emoji}</div>`,
      iconSize: [26, 26], iconAnchor: [13, 13]
    });
  }

  function renderGisMap() {
    if (gisMap) {
      setTimeout(() => gisMap.invalidateSize(), 150);
      return;
    }
    if (typeof L === 'undefined') return;
    gisMap = L.map('energyGisMap').setView([16.5449, 81.5212], 13);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19, attribution: '&copy; OSM | Bhimavaram Energy GIS' }).addTo(gisMap);

    const layerDefs = [
      { id: 'wards', label: '1. Municipal Ward Boundaries (52)', color: '#064e3b', on: true },
      { id: 'properties', label: '2. Municipal Properties', color: '#059669', on: true },
      { id: 'streetlights', label: '3. Streetlight CCMS Corridors', color: '#eab308', on: false },
      { id: 'wps', label: '4. Water Pumping Stations', color: '#0284c7', on: true },
      { id: 'wtp', label: '5. Water Treatment Plant (34 MLD)', color: '#0369a1', on: true },
      { id: 'stp', label: '6. Sewage Treatment Plant (STP)', color: '#6366f1', on: true },
      { id: 'substations', label: '7. APEPDCL Substations (5)', color: '#2563eb', on: true },
      { id: 'feeders', label: '8. 11 kV Distribution Feeders', color: '#0ea5e9', on: true },
      { id: 'dtrs', label: '9. Overloaded DTR Transformers', color: '#dc2626', on: true },
      { id: 'domesticHeat', label: '10. Domestic Intensity Heatmap', color: '#ea580c', on: true },
      { id: 'industrial', label: '11. Industrial Consumption Belt', color: '#b45309', on: false },
      { id: 'solar', label: '12. Solar Installation Potential', color: '#16a34a', on: false },
      { id: 'highDemand', label: '13. High-Demand Alert Zones', color: '#f97316', on: false },
      { id: 'deficiency', label: '14. Infrastructure Deficiencies', color: '#ef4444', on: true }
    ];

    layerDefs.forEach((d) => { gisLayers[d.id] = L.layerGroup(); });

    // 1. Ward Boundaries & 10. Domestic Intensity Heatmap & 12. Solar Potential & 13. High Demand
    state.wards.forEach((w) => {
      if (w.polygon) {
        const fill = w.intensityLevel === 'HIGH' ? '#ea580c' : w.intensityLevel === 'MEDIUM' ? '#38bdf8' : '#22c55e';
        L.polygon(w.polygon, { color: '#065f46', weight: 1.2, fillColor: '#10b981', fillOpacity: 0.06 })
          .bindPopup(`<b>Ward ${w.wardNo}: ${esc(w.nameEn)}</b><br/>Households: ${w.households}<br/>Annual Domestic: <b>${w.annualMWh} MWh</b> (${w.avgMonthlyKwhPerHH} kWh/HH/mo)<br/>Solar Potential: <b style="color:#15803d">${w.solarPotentialKwp} kWp</b>`)
          .addTo(gisLayers.wards);
        L.polygon(w.polygon, { color: fill, weight: 0.8, fillColor: fill, fillOpacity: w.intensityLevel === 'HIGH' ? 0.32 : 0.14 })
          .bindTooltip(`Ward ${w.wardNo}: ${w.annualMWh} MWh/yr (${w.intensityLevel})`)
          .addTo(gisLayers.domesticHeat);
      }
      if (w.center && w.intensityLevel === 'HIGH') {
        L.circle(w.center, { radius: 220, color: '#f97316', fillColor: '#f97316', fillOpacity: 0.22, weight: 1.5 }).addTo(gisLayers.highDemand);
      }
      if (w.center && w.solarPotentialKwp > 550) {
        L.circleMarker(w.center, { radius: 6, color: '#fff', fillColor: '#16a34a', fillOpacity: 0.85, weight: 1 })
          .bindPopup(`<b>Ward ${w.wardNo} Solar Cluster</b><br/>Est. Rooftop Potential: ${w.solarPotentialKwp} kWp`)
          .addTo(gisLayers.solar);
      }
    });

    // 2-6. Municipal Properties, Streetlights, WPS, WTP, STP
    state.properties.forEach((p) => {
      const m = L.marker([p.lat, p.lng], { icon: pinIcon('🏛️', '#059669') })
        .bindPopup(`<b>${esc(p.name)}</b><br/>Annual: ${p.annualKwh.toLocaleString('en-IN')} kWh (${fmtInr(p.annualBillInr)})<br/>Solar Potential: ${p.solarPotentialKwp} kWp`);
      m.addTo(gisLayers.properties);
      if (p.category.includes('Streetlights')) L.circle([p.lat, p.lng], { radius: 450, color: '#eab308', fillOpacity: 0.12 }).addTo(gisLayers.streetlights);
      if (p.category.includes('Water Pumping')) L.marker([p.lat, p.lng], { icon: pinIcon('💧', '#0284c7') }).bindPopup(`<b>${esc(p.name)}</b>`).addTo(gisLayers.wps);
      if (p.category.includes('Water Treatment')) L.marker([p.lat, p.lng], { icon: pinIcon('🚰', '#0369a1') }).bindPopup(`<b>${esc(p.name)}</b>`).addTo(gisLayers.wtp);
      if (p.category.includes('Sewage')) L.marker([p.lat, p.lng], { icon: pinIcon('♻️', '#6366f1') }).bindPopup(`<b>${esc(p.name)}</b>`).addTo(gisLayers.stp);
    });

    // 7. Substations & 8. Feeders
    E.APEPDCL_SUBSTATIONS.forEach((s) => {
      L.marker([s.lat, s.lng], { icon: pinIcon('⚡', s.status === 'OVERLOAD_ALERT' ? '#dc2626' : '#2563eb') })
        .bindPopup(`<b>${esc(s.name)}</b><br/>Capacity: ${s.capacityMva} MVA • Peak: ${s.peakLoadMva} MVA (<b>${s.loadingPct}%</b>)<br/>${esc(s.notes)}`)
        .addTo(gisLayers.substations);
      if (s.id !== 'SS-01') {
        L.polyline([[E.APEPDCL_SUBSTATIONS[0].lat, E.APEPDCL_SUBSTATIONS[0].lng], [s.lat, s.lng]], { color: '#0284c7', weight: 2.5, dashArray: '6,4' }).addTo(gisLayers.feeders);
      }
    });

    // 9. DTRs & 14. Infrastructure Deficiencies
    E.DTR_HOTSPOTS.forEach((d) => {
      L.marker([d.lat, d.lng], { icon: pinIcon('🚨', '#dc2626') })
        .bindPopup(`<b>${esc(d.id)} — ${esc(d.location)}</b><br/>Load: <b style="color:#dc2626">${d.loadPct}%</b> (${d.peakKva}/${d.ratingKva} kVA)<br/>Action: ${esc(d.action)}`)
        .addTo(gisLayers.dtrs);
      L.circle([d.lat, d.lng], { radius: 180, color: '#ef4444', fillColor: '#ef4444', fillOpacity: 0.2, dashArray: '4,4' }).addTo(gisLayers.deficiency);
    });

    // 11. Industrial Belt
    L.circle([16.5549, 81.5075], { radius: 600, color: '#b45309', fillColor: '#d97706', fillOpacity: 0.2 })
      .bindPopup('<b>Rayalam / Bypass Industrial Belt</b><br/>Aqua-processing, Rice Mills & Cold Storages (41.0 MU/yr)')
      .addTo(gisLayers.industrial);

    // Render layer checkboxes
    document.getElementById('gisLayerToggles').innerHTML = layerDefs.map((d) => {
      if (d.on) gisLayers[d.id].addTo(gisMap);
      return `
        <label class="flex items-center gap-2 p-1.5 rounded-lg hover:bg-emerald-50 cursor-pointer">
          <input type="checkbox" ${d.on ? 'checked' : ''} onchange="toggleGisLayer('${d.id}', this.checked)" class="accent-emerald-700" />
          <span class="w-2.5 h-2.5 rounded-full shrink-0" style="background:${d.color}"></span>
          <span class="text-slate-800 font-semibold">${esc(d.label)}</span>
        </label>
      `;
    }).join('');
  }

  window.toggleGisLayer = function (id, on) {
    if (!gisMap || !gisLayers[id]) return;
    if (on) gisLayers[id].addTo(gisMap);
    else gisMap.removeLayer(gisLayers[id]);
  };

  // --------------------------------------------------------------------------
  // 9. DEMAND FORECASTING (AGENT 5: 1, 3, 5, 10 YEARS)
  // --------------------------------------------------------------------------
  window.renderForecastSection = function () {
    const scenario = document.getElementById('forecastScenario')?.value || 'baseline';
    const boost = document.getElementById('solarBoostSlider')?.value || 5;
    const series = E.generateForecasts(scenario, boost);
    const pick = [series[0], series[2], series[4], series[9]]; // 1, 3, 5, 10 yr

    document.getElementById('forecastHorizonCards').innerHTML = pick.map((f) => `
      <div class="energy-card rounded-2xl p-4 border-t-4 border-violet-500 space-y-1">
        <div class="flex items-center justify-between"><span class="text-xs font-black text-violet-900">+${f.horizonYr} Year (FY ${f.fy})</span>${provBadge('AI_PROJECTION')}</div>
        <div class="text-xl font-black text-sky-800">${f.suppliedMU} MU</div>
        <div class="text-xs text-orange-700 font-bold">Peak Demand: ${f.peakMW} MW</div>
        <div class="text-[11px] text-green-700 font-semibold">Solar: ${f.solarMU} MU (${f.renewablePct}%)</div>
        <div class="text-[10px] text-slate-500">CO₂e: ${f.carbonTonnes.toLocaleString('en-IN')} tonnes</div>
      </div>
    `).join('');

    makeChart('forecastChart', {
      type: 'line',
      data: {
        labels: series.map((f) => 'FY ' + f.fy),
        datasets: [
          { label: 'Projected Town Supply (MU)', data: series.map((f) => f.suppliedMU), borderColor: '#0284c7', backgroundColor: 'rgba(2,132,199,0.1)', fill: true, tension: 0.3, borderWidth: 2.5 },
          { label: 'Projected Solar Gen (MU)', data: series.map((f) => f.solarMU), borderColor: '#16a34a', backgroundColor: 'rgba(22,163,74,0.15)', fill: true, tension: 0.3, borderWidth: 2 },
          { label: 'Projected Peak Demand (MW)', data: series.map((f) => f.peakMW), borderColor: '#ea580c', borderDash: [5, 3], tension: 0.3, borderWidth: 2 }
        ]
      },
      options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'bottom' } } }
    });
  };

  // --------------------------------------------------------------------------
  // 10. GREEN ENERGY AUDIT & 11. SOLAR POTENTIAL
  // --------------------------------------------------------------------------
  function renderGreenAudit() {
    const audit = E.buildGreenAuditProjects(state.properties);
    const totCapex = audit.projects.reduce((s, p) => s + p.capexInr, 0);
    const totSave = audit.projects.reduce((s, p) => s + p.netAnnualSavingsInr, 0);
    const totNpv = audit.projects.reduce((s, p) => s + p.npvInr, 0);
    const totCo2 = audit.projects.reduce((s, p) => s + p.co2TonnesYr, 0);

    document.getElementById('auditSummaryKpis').innerHTML = `
      <div class="energy-card rounded-xl p-3.5"><div class="text-[10px] font-bold text-slate-500">Total Green CapEx Portfolio</div><div class="text-xl font-black text-emerald-950">${fmtCr(totCapex)}</div></div>
      <div class="energy-card rounded-xl p-3.5"><div class="text-[10px] font-bold text-slate-500">Net Annual Bill Savings</div><div class="text-xl font-black text-green-700">${fmtCr(totSave)}/yr</div></div>
      <div class="energy-card rounded-xl p-3.5"><div class="text-[10px] font-bold text-slate-500">Combined 25-Yr NPV (@8%)</div><div class="text-xl font-black text-sky-700">${fmtCr(totNpv)}</div></div>
      <div class="energy-card rounded-xl p-3.5"><div class="text-[10px] font-bold text-slate-500">Annual CO₂ Abatement</div><div class="text-xl font-black text-emerald-700">${totCo2.toLocaleString('en-IN')} t/yr</div></div>
    `;

    document.getElementById('greenAuditTableBody').innerHTML = audit.projects.map((p, idx) => `
      <tr class="hover:bg-emerald-50/70">
        <td class="py-2.5 pr-2 font-black text-emerald-900">#${idx + 1}</td>
        <td class="py-2.5 pr-2"><div class="font-bold text-slate-900">${esc(p.title)}</div><div class="text-[10px] text-slate-500">${esc(p.category)} • ${esc(p.dept)} (${p.lifeYears} yr life)</div></td>
        <td class="py-2.5 pr-2 text-right font-semibold">${fmtCr(p.capexInr)}</td>
        <td class="py-2.5 pr-2 text-right">${p.annualKwhSaved.toLocaleString('en-IN')}</td>
        <td class="py-2.5 pr-2 text-right font-black text-green-700">${fmtL(p.netAnnualSavingsInr)}</td>
        <td class="py-2.5 pr-2 text-right font-bold text-sky-800">${p.paybackYears} yrs</td>
        <td class="py-2.5 pr-2 text-right font-bold text-emerald-800">${fmtCr(p.npvInr)}</td>
        <td class="py-2.5 pr-2 text-right font-black text-green-700">${p.irrPct}%</td>
        <td class="py-2.5 text-right font-semibold">${p.co2TonnesYr} t</td>
      </tr>
    `).join('');
  }

  function renderSolarSection() {
    runSolarSimulator();
    const sorted = [...state.properties].filter((p) => p.solarPotentialKwp > 0).sort((a, b) => b.solarPotentialKwp - a.solarPotentialKwp);
    makeChart('solarPropertyChart', {
      type: 'bar',
      data: {
        labels: sorted.map((p) => p.category.split(' ')[0] + ' ' + (p.category.split(' ')[1] || '')),
        datasets: [{ label: 'Feasible Solar (kWp)', data: sorted.map((p) => p.solarPotentialKwp), backgroundColor: '#16a34a', borderRadius: 5 }]
      },
      options: { indexAxis: 'y', responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } } }
    });
  }

  window.runSolarSimulator = function () {
    const kwp = Number(document.getElementById('simKwp')?.value || 500);
    const tariff = Number(document.getElementById('simTariff')?.value || 8.15);
    document.getElementById('simKwpVal').textContent = `${kwp} kWp`;
    document.getElementById('simTariffVal').textContent = `₹${tariff.toFixed(2)}`;

    const capex = kwp * E.CONSTANTS.rooftopSolarCapexPerKwp;
    const genKwh = kwp * E.CONSTANTS.solarYieldKwhPerKwpYr;
    const netSave = Math.round(genKwh * tariff - kwp * E.CONSTANTS.solarOmPerKwpYr);
    const payback = (capex / Math.max(1, netSave)).toFixed(2);
    const npv = E.calcNpv(capex, netSave, 25, 0.08);
    const irr = E.calcIrr(capex, netSave, 25);
    const co2 = Math.round((genKwh / 1000) * E.CONSTANTS.ceaGridEmissionFactor);

    document.getElementById('solarSimOutput').innerHTML = `
      <div class="p-2.5 rounded-xl bg-emerald-50 border border-emerald-200"><div class="text-[10px] text-slate-500">Est. CapEx</div><div class="text-sm font-black text-emerald-950">${fmtCr(capex)}</div></div>
      <div class="p-2.5 rounded-xl bg-green-50 border border-green-200"><div class="text-[10px] text-slate-500">Annual Generation</div><div class="text-sm font-black text-green-700">${(genKwh / 1e6).toFixed(2)} MU/yr</div></div>
      <div class="p-2.5 rounded-xl bg-green-50 border border-green-200"><div class="text-[10px] text-slate-500">Net Savings / Yr</div><div class="text-sm font-black text-green-800">${fmtL(netSave)}</div></div>
      <div class="p-2.5 rounded-xl bg-sky-50 border border-sky-200"><div class="text-[10px] text-slate-500">Payback &amp; IRR</div><div class="text-sm font-black text-sky-800">${payback} yrs • ${irr}%</div></div>
      <div class="p-2.5 rounded-xl bg-emerald-50 border border-emerald-200"><div class="text-[10px] text-slate-500">25-Yr NPV (@8%)</div><div class="text-sm font-black text-emerald-800">${fmtCr(npv)}</div></div>
      <div class="p-2.5 rounded-xl bg-emerald-50 border border-emerald-200"><div class="text-[10px] text-slate-500">CO₂e Abated / Yr</div><div class="text-sm font-black text-emerald-900">${co2} tonnes</div></div>
    `;
  };

  // --------------------------------------------------------------------------
  // 12. FINANCIAL ANALYSIS
  // --------------------------------------------------------------------------
  function renderFinancialSection() {
    const baseExp = state.properties.reduce((s, p) => s + p.annualBillInr, 0) / 1e7; // Cr
    const audit = E.buildGreenAuditProjects(state.properties);
    const annualGreenSaveCr = audit.projects.reduce((s, p) => s + p.netAnnualSavingsInr, 0) / 1e7;
    const totalGreenBudgetCr = audit.projects.reduce((s, p) => s + p.capexInr, 0) / 1e7;

    document.getElementById('financialKpis').innerHTML = `
      <div class="energy-card rounded-xl p-3.5"><div class="text-[10px] text-slate-500 font-bold">Current Annual Municipal Spend</div><div class="text-xl font-black text-orange-700">₹${baseExp.toFixed(2)} Cr</div></div>
      <div class="energy-card rounded-xl p-3.5"><div class="text-[10px] text-slate-500 font-bold">5-Yr Cumulative BAU Spend</div><div class="text-xl font-black text-red-700">₹${(baseExp * 5.75).toFixed(2)} Cr</div></div>
      <div class="energy-card rounded-xl p-3.5"><div class="text-[10px] text-slate-500 font-bold">Recommended Green Budget</div><div class="text-xl font-black text-emerald-900">₹${totalGreenBudgetCr.toFixed(2)} Cr</div></div>
      <div class="energy-card rounded-xl p-3.5"><div class="text-[10px] text-slate-500 font-bold">Recurring Annual Savings</div><div class="text-xl font-black text-green-700">₹${annualGreenSaveCr.toFixed(2)} Cr/yr</div></div>
    `;

    const yrs = ['FY 26-27', 'FY 27-28', 'FY 28-29', 'FY 29-30', 'FY 30-31'];
    const bau = yrs.map((_, i) => Number((baseExp * Math.pow(1.06, i + 1)).toFixed(2)));
    const green = yrs.map((_, i) => Number(Math.max(4.5, bau[i] - annualGreenSaveCr * Math.min(1, (i + 1) * 0.28)).toFixed(2)));

    makeChart('financialProjectionChart', {
      type: 'line',
      data: {
        labels: yrs,
        datasets: [
          { label: 'Business-as-Usual Expenditure (₹ Cr)', data: bau, borderColor: '#dc2626', backgroundColor: 'rgba(220,38,38,0.08)', fill: true, tension: 0.3 },
          { label: 'With Green Energy Plan (₹ Cr)', data: green, borderColor: '#16a34a', backgroundColor: 'rgba(22,163,74,0.14)', fill: true, tension: 0.3 }
        ]
      },
      options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'bottom' } } }
    });

    const top8 = [...state.properties].sort((a, b) => b.annualBillInr - a.annualBillInr).slice(0, 8);
    makeChart('deptSpendChart', {
      type: 'bar',
      data: {
        labels: top8.map((p) => p.category.split(' ')[0]),
        datasets: [{ label: 'Annual Spend (₹ Lakhs)', data: top8.map((p) => Number((p.annualBillInr / 1e5).toFixed(1))), backgroundColor: '#059669', borderRadius: 4 }]
      },
      options: { indexAxis: 'y', responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } } }
    });
  }

  // --------------------------------------------------------------------------
  // 13. AI RECOMMENDATIONS & 10 AGENTS
  // --------------------------------------------------------------------------
  function renderRecommendations() {
    document.getElementById('tenAgentsGrid').innerHTML = E.AI_AGENTS.map((a) => `
      <div class="energy-card rounded-xl p-3 space-y-1">
        <div class="flex items-center justify-between"><span class="text-[10px] font-black text-emerald-800">AGENT ${a.id}</span><span class="px-1.5 py-0.5 rounded-full text-[9px] font-bold bg-green-100 text-green-800">● ${a.status}</span></div>
        <div class="text-xs font-extrabold text-slate-900 leading-snug">${esc(a.name)}</div>
        <div class="text-[10px] text-slate-600">${esc(a.role)}</div>
      </div>
    `).join('');

    document.getElementById('recommendationsList').innerHTML = E.ADMIN_RECOMMENDATIONS.map((r) => `
      <div class="energy-card rounded-2xl p-4 space-y-2 border-l-4 ${r.priority === 'CRITICAL' ? 'border-red-500' : r.priority === 'HIGH' ? 'border-orange-500' : 'border-emerald-600'}">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div class="flex items-center gap-2">
            <span class="px-2.5 py-0.5 rounded-full text-[10px] font-black bg-emerald-900 text-white">${esc(r.horizon)}</span>
            <span class="px-2 py-0.5 rounded-full text-[10px] font-black ${r.priority === 'CRITICAL' ? 'bg-red-100 text-red-700' : r.priority === 'HIGH' ? 'bg-orange-100 text-orange-800' : 'bg-green-100 text-green-800'}">${esc(r.priority)}</span>
            <span class="text-xs font-bold text-slate-600">${esc(r.dept)} • Timeline: ${esc(r.timeline)}</span>
          </div>
          <div class="text-xs font-black text-green-700">Budget: ${fmtCr(r.budgetInr)} • Savings: ${fmtL(r.savingsInrYr)}/yr</div>
        </div>
        <div class="text-xs"><b>Identified Problem:</b> ${esc(r.problem)} <span class="text-slate-500">(${esc(r.data)})</span></div>
        <div class="text-xs text-emerald-950 bg-emerald-50 p-2 rounded-lg"><b>Proposed Solution:</b> ${esc(r.solution)}</div>
        <div class="text-[11px] text-sky-800 font-semibold">🎯 KPI: ${esc(r.kpi)}</div>
      </div>
    `).join('');
  }

  // --------------------------------------------------------------------------
  // 14. REPORTS & DOWNLOADS (ALL 10 MUNICIPAL REPORTS: PDF, EXCEL/CSV, PPTX-OUTLINE)
  // --------------------------------------------------------------------------
  const TEN_REPORTS = [
    '1. Annual Bhimavaram Electricity Demand and Supply Report',
    '2. Municipal Properties Electricity Consumption Report',
    '3. Domestic and Industrial Electricity Consumption Report',
    '4. Ward-wise Energy Consumption Report (52 Wards Anonymized)',
    '5. Electricity Demand Forecast Report (1, 3, 5 & 10 Years)',
    '6. Municipal Green Energy Audit Report (NPV / IRR)',
    '7. Rooftop Solar Feasibility Report',
    '8. Municipal Electricity Expenditure and Savings Report',
    '9. Carbon Emission Reduction Report (CEA v20)',
    '10. Five-Year Municipal Energy Development Plan'
  ];

  function renderReportsSection() {
    document.getElementById('reportsGrid').innerHTML = TEN_REPORTS.map((title, idx) => `
      <div class="energy-card rounded-2xl p-4 flex flex-col justify-between gap-3">
        <div>
          <div class="flex items-center justify-between gap-2">
            <h3 class="text-sm font-black text-emerald-950">${esc(title)}</h3>
            ${provBadge(idx === 4 || idx === 9 ? 'AI_PROJECTION' : 'ESTIMATED_MODEL')}
          </div>
          <p class="text-[11px] text-slate-600 mt-1">Includes executive summary, APEPDCL/municipal separation, provenance metadata, financial projections &amp; action roadmap.</p>
        </div>
        <div class="flex flex-wrap gap-2 text-xs">
          <button onclick="generatePrintReport(${idx})" class="px-3 py-1.5 rounded-lg bg-red-600 hover:bg-red-500 text-white font-bold">📄 PDF / Print</button>
          <button onclick="downloadReportCsv(${idx})" class="px-3 py-1.5 rounded-lg bg-emerald-700 hover:bg-emerald-600 text-white font-bold">📊 Excel / CSV</button>
          <button onclick="downloadReportDeck(${idx})" class="px-3 py-1.5 rounded-lg bg-orange-600 hover:bg-orange-500 text-white font-bold">📽️ Presentation Deck</button>
        </div>
      </div>
    `).join('');
  }

  function downloadTextFile(filename, content, mime) {
    const blob = new Blob([content], { type: mime || 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = filename; a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  window.generatePrintReport = function (idx) {
    const fy = getSelectedFyRow();
    const audit = E.buildGreenAuditProjects(state.properties);
    const w = window.open('', '_blank', 'width=960,height=720');
    if (!w) { window.print(); return; }
    w.document.write(`<html><head><title>${esc(TEN_REPORTS[idx])}</title><style>body{font-family:Inter,sans-serif;padding:28px;color:#0f172a}h1{color:#064e3b;border-bottom:2px solid #064e3b;padding-bottom:8px}table{width:100%;border-collapse:collapse;margin-top:14px;font-size:12px}th,td{border:1px solid #cbd5e1;padding:6px;text-align:left}th{background:#ecfdf5}</style></head><body>
      <h1>${esc(TEN_REPORTS[idx])}</h1>
      <p><b>ULB:</b> Bhimavaram Municipality (ULB 88) • <b>DISCOM:</b> APEPDCL • <b>Reporting Period:</b> FY ${fy.fy} • <b>Generated:</b> ${new Date().toLocaleDateString('en-IN')}</p>
      <p><b>Data Governance Notice:</b> Combines Verified Official AP CDMA/CEA/APERC benchmarks with calibrated Engineering Estimates and AI Projections. No APEPDCL billing figures are fabricated.</p>
      <h3>Executive Summary</h3>
      <ul>
        <li>APEPDCL Area Supply: <b>${fy.suppliedMU} MU</b> | Billed Total: <b>${fy.billedTotalMU} MU</b> | Distribution Losses: <b>${fy.distLossPct}%</b></li>
        <li>Municipal Department Consumption: <b>${fy.municipalMU} MU</b> | Estimated Annual Spend: <b>₹${fy.municipalExpCr} Cr</b></li>
        <li>Identified Green Energy Savings Potential: <b>${fmtCr(audit.projects.reduce((s, p) => s + p.netAnnualSavingsInr, 0))}/yr</b> across 6 ranked projects.</li>
      </ul>
      <h3>Ranked Green Energy Projects (NPV @ 8%)</h3>
      <table><tr><th>Project</th><th>CapEx</th><th>Net Savings/Yr</th><th>Payback</th><th>IRR</th><th>CO₂ Abated/Yr</th></tr>
      ${audit.projects.map((p) => `<tr><td>${esc(p.title)}</td><td>${fmtCr(p.capexInr)}</td><td>${fmtL(p.netAnnualSavingsInr)}</td><td>${p.paybackYears} yrs</td><td>${p.irrPct}%</td><td>${p.co2TonnesYr} t</td></tr>`).join('')}
      </table>
      <script>setTimeout(()=>window.print(),300)</script></body></html>`);
    w.document.close();
    addAudit('REPORT_PDF_GENERATED', 'VERIFIED_OFFICIAL', `Generated print-ready PDF report: ${TEN_REPORTS[idx]}`);
  };

  window.downloadReportCsv = function (idx) {
    if (idx === 1 || idx === 7) return exportPropertiesCsv();
    const header = 'FY,Supplied_MU,Billed_MU,Municipal_MU,Domestic_MU,Industrial_MU,Commercial_MU,Peak_MW,MunicipalExp_Cr,Solar_MU,Loss_Pct,Carbon_tCO2e,Provenance\n';
    const body = state.historical.map((r) => [r.fy, r.suppliedMU, r.billedTotalMU, r.municipalMU, r.domesticMU, r.industrialMU, r.commercialMU, r.peakDemandMW, r.municipalExpCr, r.solarGenMU, r.distLossPct, r.carbonTonnes, r.provenance].join(',')).join('\n');
    downloadTextFile(`bhimavaram_energy_report_${idx + 1}.csv`, header + body, 'text/csv');
    addAudit('REPORT_CSV_EXPORTED', 'ESTIMATED_MODEL', `Exported Excel/CSV dataset for ${TEN_REPORTS[idx]}`);
  };

  window.downloadReportDeck = function (idx) {
    const fy = getSelectedFyRow();
    const html = `<!DOCTYPE html><html><head><meta charset="utf-8"><title>${esc(TEN_REPORTS[idx])}</title><style>body{font-family:Inter,sans-serif;background:#022c22;color:#fff;margin:0}section{min-height:92vh;padding:48px;border-bottom:4px solid #16a34a;display:flex;flex-direction:column;justify-content:center}h1{font-size:36px;color:#86efac}h2{font-size:28px;color:#38bdf8}li{font-size:20px;margin:10px 0}</style></head><body>
      <section><h1>${esc(TEN_REPORTS[idx])}</h1><p style="font-size:20px">Bhimavaram Municipality (ULB 88) • APEPDCL Supply &amp; Green Energy Intelligence • FY ${fy.fy}</p></section>
      <section><h2>Key Energy Metrics (FY ${fy.fy})</h2><ul><li>Total APEPDCL Supply: ${fy.suppliedMU} MU (Peak ${fy.peakDemandMW} MW)</li><li>Municipal Department Consumption: ${fy.municipalMU} MU (₹${fy.municipalExpCr} Cr/yr)</li><li>Renewable Solar Generation: ${fy.solarGenMU} MU (${fy.renewablePct}%)</li><li>Carbon Emissions: ${fy.carbonTonnes.toLocaleString('en-IN')} tCO₂e (CEA 0.716 t/MWh)</li></ul></section>
      <section><h2>5-Year Green Energy Roadmap</h2><ul><li>0–3 Months: APFC Capacitor Banks at WTP/Pumping (PF ≥ 0.98)</li><li>3–12 Months: 100% Smart LED + CCMS + AMR Smart Meters</li><li>1–3 Years: 1.90 MWp Municipal Rooftop Solar + APEPDCL DTR Augmentation</li></ul></section>
    </body></html>`;
    downloadTextFile(`bhimavaram_energy_slides_${idx + 1}.html`, html, 'text/html');
    addAudit('REPORT_DECK_EXPORTED', 'AI_PROJECTION', `Exported presentation slide deck for ${TEN_REPORTS[idx]}`);
  };

  // --------------------------------------------------------------------------
  // 15. DATA MANAGEMENT, MANUAL BILL INGESTION & BULK CSV/JSON IMPORTER
  // --------------------------------------------------------------------------
  function renderDataManagement() {
    const sel = document.getElementById('manualPropSelect');
    if (sel && sel.options.length === 0) {
      state.properties.forEach((p) => sel.add(new Option(`${p.name} (${p.serviceNo})`, p.id)));
    }
    document.getElementById('energyAuditTableBody').innerHTML = state.auditLogs.slice(0, 25).map((a) => `
      <tr class="hover:bg-emerald-50/50">
        <td class="py-2 pr-2 font-mono text-[10px] text-slate-500">${new Date(a.ts).toLocaleString('en-IN')}</td>
        <td class="py-2 pr-2 font-bold text-emerald-900">${esc(a.role)}</td>
        <td class="py-2 pr-2 font-mono text-[10px] font-bold text-sky-800">${esc(a.action)}</td>
        <td class="py-2 pr-2">${provBadge(a.provenance)}</td>
        <td class="py-2 text-slate-700">${esc(a.details)}</td>
      </tr>
    `).join('');
  }

  window.submitManualBill = function (ev) {
    ev.preventDefault();
    const id = document.getElementById('manualPropSelect').value;
    const kwh = Number(document.getElementById('manualKwh').value);
    const bill = Number(document.getElementById('manualBill').value);
    const pf = Number(document.getElementById('manualPf').value);
    const period = document.getElementById('manualPeriod').value;
    const prop = state.properties.find((p) => p.id === id);
    if (!prop) return;

    prop.monthlyKwh = kwh;
    prop.annualKwh = kwh * 12;
    prop.monthlyBillInr = bill;
    prop.annualBillInr = bill * 12;
    prop.unitCost = Number((bill / Math.max(1, kwh)).toFixed(2));
    prop.powerFactor = pf;
    prop.efficiencyRating = pf >= 0.96 ? 'A' : pf >= 0.92 ? 'B' : pf >= 0.89 ? 'C' : 'D';
    prop.provenance = 'IMPORTED_HISTORICAL';

    addAudit('MANUAL_BILL_INGESTED', 'IMPORTED_HISTORICAL', `Updated ${prop.name} (${period}): ${kwh.toLocaleString('en-IN')} kWh/mo, ${fmtInr(bill)}/mo, PF ${pf}.`);
    renderDataManagement();
    document.getElementById('importStatusBox').innerHTML = `✅ <b>Verified Bill Saved!</b> ${esc(prop.name)} upgraded to <b>Imported Historical</b>. Executive KPIs &amp; Financial charts updated.`;
  };

  window.downloadCsvTemplate = function () {
    const csv = 'id,monthlyKwh,monthlyBillInr,powerFactor\nMP-02,272000,2195000,0.92\nMP-06,35000,301000,0.95\n';
    downloadTextFile('apepdcl_municipal_bills_template.csv', csv, 'text/csv');
  };

  window.handleBulkImport = function (ev) {
    const file = ev.target.files && ev.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        let updated = 0;
        const text = String(reader.result || '');
        if (file.name.endsWith('.json')) {
          const arr = JSON.parse(text);
          (Array.isArray(arr) ? arr : []).forEach((row) => {
            const p = state.properties.find((x) => x.id === row.id || x.serviceNo === row.serviceNo);
            if (p && row.monthlyKwh) {
              p.monthlyKwh = Number(row.monthlyKwh); p.annualKwh = p.monthlyKwh * 12;
              if (row.monthlyBillInr) { p.monthlyBillInr = Number(row.monthlyBillInr); p.annualBillInr = p.monthlyBillInr * 12; }
              if (row.powerFactor) p.powerFactor = Number(row.powerFactor);
              p.provenance = 'IMPORTED_HISTORICAL'; updated++;
            }
          });
        } else {
          const lines = text.trim().split(/\r?\n/).slice(1);
          lines.forEach((ln) => {
            const [id, kwh, bill, pf] = ln.split(',').map((s) => s.trim());
            const p = state.properties.find((x) => x.id === id);
            if (p && Number(kwh) > 0) {
              p.monthlyKwh = Number(kwh); p.annualKwh = p.monthlyKwh * 12;
              if (Number(bill) > 0) { p.monthlyBillInr = Number(bill); p.annualBillInr = p.monthlyBillInr * 12; }
              if (Number(pf) > 0) p.powerFactor = Number(pf);
              p.provenance = 'IMPORTED_HISTORICAL'; updated++;
            }
          });
        }
        addAudit('BULK_FILE_IMPORT', 'IMPORTED_HISTORICAL', `Imported ${file.name} (${updated} municipal records updated).`);
        renderDataManagement();
        document.getElementById('importStatusBox').innerHTML = `✅ Imported <b>${esc(file.name)}</b> — updated <b>${updated}</b> municipal property record(s) to <b>Imported Historical</b>.`;
      } catch (err) {
        document.getElementById('importStatusBox').innerHTML = `❌ Import parse error: ${esc(err.message)}`;
      }
    };
    reader.readAsText(file);
  };

  // --------------------------------------------------------------------------
  // CONVERSATIONAL AI ENERGY ASSISTANT
  // --------------------------------------------------------------------------
  window.toggleAiChat = function () {
    const box = document.getElementById('aiChatDrawer');
    box.classList.toggle('hidden');
    if (!box.classList.contains('hidden') && document.getElementById('aiChatMessages').children.length === 0) {
      appendChat('ai', {
        title: 'Welcome, Municipal Administrator!',
        provenance: 'VERIFIED_OFFICIAL',
        summary: 'Ask me about Bhimavaram APEPDCL supply, municipal electricity expenditure, highest-consuming properties, 52-ward hotspots, 2030/2035 demand forecasts, LED savings, or a 5-year Green Energy Action Plan.',
        assumptions: 'Powered by 10 Autonomous Energy Agents with strict data provenance transparency.'
      });
    }
  };

  function appendChat(who, payload) {
    const box = document.getElementById('aiChatMessages');
    const div = document.createElement('div');
    if (who === 'user') {
      div.className = 'ml-8 p-2.5 rounded-xl bg-emerald-700 text-white font-semibold';
      div.textContent = payload;
    } else {
      div.className = 'mr-4 p-3 rounded-xl bg-white border border-emerald-200 shadow-sm space-y-1.5';
      const formatted = esc(payload.summary).replace(/\*\*(.*?)\*\*/g, '<b>$1</b>').replace(/\n/g, '<br/>');
      div.innerHTML = `
        <div class="flex items-center justify-between gap-1"><span class="font-black text-emerald-950">${esc(payload.title)}</span>${provBadge(payload.provenance)}</div>
        <div class="text-slate-700 leading-relaxed">${formatted}</div>
        <div class="text-[10px] text-slate-500 border-t border-emerald-100 pt-1"><i>Assumptions: ${esc(payload.assumptions)}</i></div>
      `;
    }
    box.appendChild(div);
    box.scrollTop = box.scrollHeight;
  }

  window.askQuickPrompt = function (q) {
    if (document.getElementById('aiChatDrawer').classList.contains('hidden')) toggleAiChat();
    appendChat('user', q);
    const ans = E.answerAdminQuestion(q, state);
    appendChat('ai', ans);
  };

  window.submitAiChat = function (ev) {
    ev.preventDefault();
    const inp = document.getElementById('aiChatInput');
    const q = inp.value.trim();
    if (!q) return;
    inp.value = '';
    askQuickPrompt(q);
  };

  // Global Portal Refresh Hook (triggered when డేటా రిఫ్రెష్ is clicked anywhere in the app)
  window.onGlobalSiteSync = function (syncData) {
    const tempInfo = syncData && syncData.weather ? ` • Live Temp ${syncData.weather.tempC}°C` : '';
    addAudit('GLOBAL_PORTAL_SYNC', 'VERIFIED_OFFICIAL', `All 10 Energy AI Agents refreshed via Global Data Refresh (${syncData && syncData.updatedAtIst ? syncData.updatedAtIst : 'Live'}${tempInfo}).`);
    renderSection(activeSection);
  };

  // --------------------------------------------------------------------------
  // BOOTSTRAP
  // --------------------------------------------------------------------------
  document.addEventListener('DOMContentLoaded', () => {
    navigateSection('executive');
  });
})();
