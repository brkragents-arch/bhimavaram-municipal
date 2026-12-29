/**
 * ============================================================================
 * Bhimavaram Municipality — Multi-Agent Civic Governance & Issue AI Engine
 * ============================================================================
 * Implements the 4-Agent Orchestrated Workflow + 5-Stage RBAC State Machine:
 *   Agent 1: Intake & Triage Agent (NLP Categorization, Identity Validation,
 *            PostGIS-style Point-in-Polygon 52-Ward Detection, 250m Duplicate Check)
 *   Agent 2: Cost Estimation & Prioritization Agent (AP SSR 2026-27 BOQ Builder
 *            & Dynamic 1-100 Relative Priority Scorer across all pending issues)
 *   Agent 3: Routing & Verification Agent (Department Section Head Routing,
 *            SLA Countdown Tracking & Automated Escalation Nudges)
 *   Agent 4: Budget & Financial Reconciliation Agent (FY 2026-27 Live Budget
 *            Matcher, Deficit/Reallocation Advisor, YoY FY22-27 Analytics)
 *
 * Works both in Browser (window.CivicAgentsEngine) and Node.js (module.exports).
 */

(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.CivicAgentsEngine = factory();
  }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  // --------------------------------------------------------------------------
  // 1. CONSTANTS, RBAC PERMISSIONS & AP SSR 2026-27 CATALOG
  // --------------------------------------------------------------------------
  const STAGES = {
    SUBMITTED: { id: 'SUBMITTED', step: 1, label: 'Submitted (AI Triaged)', labelTe: 'నమోదు (AI విశ్లేషణ)', color: '#38bdf8' },
    TECH_VERIFIED: { id: 'TECH_VERIFIED', step: 2, label: 'Technical Verification', labelTe: 'సాంకేతిక ధృవీకరణ', color: '#a78bfa' },
    COUNCIL_APPROVED: { id: 'COUNCIL_APPROVED', step: 3, label: 'Council Approved', labelTe: 'కౌన్సిల్ ఆమోదం', color: '#f59e0b' },
    WORK_ORDER_ISSUED: { id: 'WORK_ORDER_ISSUED', step: 4, label: 'Work Order Issued', labelTe: 'వర్క్ ఆర్డర్ జారీ', color: '#10b981' },
    EXECUTION_CLOSED: { id: 'EXECUTION_CLOSED', step: 5, label: 'Executed & Closed', labelTe: 'పూర్తయింది & చెల్లింపు', color: '#22c55e' }
  };

  const DEPARTMENTS = {
    ROADS: {
      id: 'ROADS',
      name: 'Roads & Buildings (Engineering)',
      nameTe: 'రోడ్లు & భవనాలు (ఇంజనీరింగ్)',
      sectionHead: 'Sri K. Srinivasa Rao, Executive Engineer (Roads)',
      slaHours: 48,
      color: '#f97316',
      icon: '🛣️',
      contractors: [
        'Sri Sai Infra & BT Works (Class-I)',
        'Godavari Civil Contractors Pvt. Ltd.',
        'Bhimavaram Urban Roads Co-op Society'
      ]
    },
    WATER_SUPPLY: {
      id: 'WATER_SUPPLY',
      name: 'Water Supply & AMRUT',
      nameTe: 'మంచినీటి సరఫరా & అమృత్',
      sectionHead: 'Smt. P. Lakshmi Narayana, Asst. Engineer (Water Supply)',
      slaHours: 24,
      color: '#0ea5e9',
      icon: '💧',
      contractors: [
        'Delta Hydro Pipeline Engineers',
        'AP Urban Waterworks Consortium',
        'Vamsi Borewell & Valve Services'
      ]
    },
    SANITATION: {
      id: 'SANITATION',
      name: 'Public Health & Sanitation',
      nameTe: 'పారిశుధ్యం & ప్రజారోగ్యం',
      sectionHead: 'Dr. M. Venkata Ramana, Municipal Health Officer (MHO)',
      slaHours: 24,
      color: '#10b981',
      icon: '🧹',
      contractors: [
        'Swachh Bhimavaram Green Fleet Services',
        'West Godavari Waste Management LLP',
        'CleanCity Mechanical Sweeping Corp.'
      ]
    },
    STREETLIGHTS: {
      id: 'STREETLIGHTS',
      name: 'Electrical & Streetlights',
      nameTe: 'వీధి దీపాలు & విద్యుత్',
      sectionHead: 'Sri R. Satyanarayana, Asst. Engineer (Electrical)',
      slaHours: 24,
      color: '#eab308',
      icon: '💡',
      contractors: [
        'EESL Authorized LED Maintenance Partner',
        'Surya Electricals & Smart Poles',
        'Bhimavaram Grid Services'
      ]
    },
    DRAINAGE: {
      id: 'DRAINAGE',
      name: 'Stormwater Drainage & Town Planning',
      nameTe: 'డ్రైనేజీ & టౌన్ ప్లానింగ్',
      sectionHead: 'Sri B. Nageswara Rao, Dy. Executive Engineer (Drainage & TP)',
      slaHours: 36,
      color: '#6366f1',
      icon: '🌊',
      contractors: [
        'Yanamadurru Hydraulic Works Pvt. Ltd.',
        'Sri Venkata Durga RCC Culverts & Drains',
        'Coastal Urban Drainage Builders'
      ]
    }
  };

  // Authentic Andhra Pradesh Standard Schedule of Rates (AP SSR 2026-27)
  const AP_SSR_RATES = {
    ROADS: [
      { code: 'SSR-RD-101', desc: 'Pothole patching & WMM sub-base compaction (200mm)', unit: 'Sq.m', rate: 1450, defaultQty: 45 },
      { code: 'SSR-RD-104', desc: 'Bituminous Macadam & Semi-Dense Bituminous Concrete (SDBC 40mm)', unit: 'Sq.m', rate: 2150, defaultQty: 60 },
      { code: 'SSR-RD-109', desc: 'M30 Grade CC Road relaying with expansion joints', unit: 'Cu.m', rate: 7850, defaultQty: 18 },
      { code: 'SSR-RD-115', desc: 'Thermoplastic road markings & safety barricading', unit: 'LS', rate: 28000, defaultQty: 1 }
    ],
    WATER_SUPPLY: [
      { code: 'SSR-WS-201', desc: 'DI / HDPE 150mm potable water main leak excavation & collar repair', unit: 'Joint', rate: 18500, defaultQty: 2 },
      { code: 'SSR-WS-206', desc: 'Replacement of 150mm CI Sluice Valve with chamber', unit: 'Nos', rate: 34200, defaultQty: 1 },
      { code: 'SSR-WS-212', desc: 'Chlorination, pressure testing & road restoration', unit: 'LS', rate: 24000, defaultQty: 1 }
    ],
    SANITATION: [
      { code: 'SSR-SN-301', desc: 'Mechanized JCB/Tipper legacy garbage hotspot clearance & transport', unit: 'Trips', rate: 4800, defaultQty: 12 },
      { code: 'SSR-SN-305', desc: 'Anti-larval fogging, bleaching powder & bio-sanitization spray', unit: 'Ward-Unit', rate: 12500, defaultQty: 2 },
      { code: 'SSR-SN-311', desc: 'Installation of 1100L twin segregated smart community bins', unit: 'Pairs', rate: 29500, defaultQty: 2 }
    ],
    STREETLIGHTS: [
      { code: 'SSR-EL-401', desc: '90W Smart IP66 LED Streetlight fixture with surge protection', unit: 'Nos', rate: 8400, defaultQty: 10 },
      { code: 'SSR-EL-406', desc: '9m Galvanized Octagonal Pole erection with foundation', unit: 'Nos', rate: 19500, defaultQty: 3 },
      { code: 'SSR-EL-410', desc: '4-Core 16 sq.mm Armoured UG Cable & CCMS timer box', unit: 'Mtr', rate: 620, defaultQty: 80 }
    ],
    DRAINAGE: [
      { code: 'SSR-DR-501', desc: 'Mechanized silt & sludge desilting (Super Sucker / Excavator)', unit: 'Rmt', rate: 980, defaultQty: 120 },
      { code: 'SSR-DR-507', desc: 'Precast RCC Drain Cover Slabs (M30 Heavy Duty) supply & laying', unit: 'Nos', rate: 6400, defaultQty: 24 },
      { code: 'SSR-DR-514', desc: 'Side-wall RCC M25 retaining masonry & box culvert repair', unit: 'Cu.m', rate: 8600, defaultQty: 15 }
    ]
  };

  // Multi-Year Municipal Budget (in ₹ Lakhs -> stored in exact ₹ for precision)
  // FY 2026-27 Total Capital & Civic Works Budget: ₹68.50 Cr (₹6,850 Lakhs)
  const INITIAL_BUDGETS_YOY = [
    {
      fy: '2022-23',
      allocated: { ROADS: 185000000, WATER_SUPPLY: 95000000, SANITATION: 72000000, STREETLIGHTS: 41000000, DRAINAGE: 112000000 },
      actual:    { ROADS: 171000000, WATER_SUPPLY: 88000000, SANITATION: 69500000, STREETLIGHTS: 38500000, DRAINAGE: 104000000 }
    },
    {
      fy: '2023-24',
      allocated: { ROADS: 205000000, WATER_SUPPLY: 108000000, SANITATION: 78000000, STREETLIGHTS: 46000000, DRAINAGE: 128000000 },
      actual:    { ROADS: 194000000, WATER_SUPPLY: 101000000, SANITATION: 75200000, STREETLIGHTS: 44100000, DRAINAGE: 121500000 }
    },
    {
      fy: '2024-25',
      allocated: { ROADS: 225000000, WATER_SUPPLY: 118000000, SANITATION: 84000000, STREETLIGHTS: 52000000, DRAINAGE: 142000000 },
      actual:    { ROADS: 218000000, WATER_SUPPLY: 112500000, SANITATION: 81800000, STREETLIGHTS: 49800000, DRAINAGE: 136000000 }
    },
    {
      fy: '2025-26',
      allocated: { ROADS: 242000000, WATER_SUPPLY: 128000000, SANITATION: 91000000, STREETLIGHTS: 56000000, DRAINAGE: 155000000 },
      actual:    { ROADS: 231000000, WATER_SUPPLY: 121000000, SANITATION: 87400000, STREETLIGHTS: 53200000, DRAINAGE: 147000000 }
    },
    {
      fy: '2026-27',
      // Active Current Financial Year (₹68.50 Cr Total; base spent YTD before active portal pipeline)
      allocated: { ROADS: 250000000, WATER_SUPPLY: 135000000, SANITATION: 95000000, STREETLIGHTS: 60000000, DRAINAGE: 145000000 },
      actual:    { ROADS: 158000000, WATER_SUPPLY: 84000000, SANITATION: 61000000, STREETLIGHTS: 37500000, DRAINAGE: 96000000 }
    }
  ];

  // --------------------------------------------------------------------------
  // 2. SPATIAL UTILITIES (Haversine + Point-in-Polygon over 52 Wards)
  // --------------------------------------------------------------------------
  function haversineMeters(lat1, lng1, lat2, lng2) {
    const R = 6371000;
    const toRad = (d) => (d * Math.PI) / 180;
    const dLat = toRad(lat2 - lat1);
    const dLng = toRad(lng2 - lng1);
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
    return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  }

  function pointInPolygon(lat, lng, polygon) {
    if (!Array.isArray(polygon) || polygon.length < 3) return false;
    let inside = false;
    for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
      const xi = polygon[i][0], yi = polygon[i][1];
      const xj = polygon[j][0], yj = polygon[j][1];
      const intersect = ((yi > lng) !== (yj > lng)) &&
        (lat < ((xj - xi) * (lng - yi)) / (yj - yi + 1e-12) + xi);
      if (intersect) inside = !inside;
    }
    return inside;
  }

  function detectWardFromCoords(lat, lng, wardsData) {
    if (!Array.isArray(wardsData) || wardsData.length === 0) {
      return { wardNo: 14, nameEn: 'Prakasam Chowk Central', nameTe: 'ప్రకాశం చౌక్ సెంట్రల్', zone: 'Central Zone', method: 'FALLBACK' };
    }
    // 1. Exact Point-in-Polygon check
    for (let i = 0; i < wardsData.length; i++) {
      const w = wardsData[i];
      if (w.polygon && pointInPolygon(lat, lng, w.polygon)) {
        return {
          wardNo: w.ward,
          nameEn: w.nameEn,
          nameTe: w.nameTe,
          zone: w.zone || 'Central Zone',
          landmarks: w.landmarks || [],
          method: 'POSTGIS_PIP_EXACT'
        };
      }
    }
    // 2. Nearest Ward Centroid fallback
    let best = wardsData[0];
    let bestDist = Infinity;
    for (let i = 0; i < wardsData.length; i++) {
      const w = wardsData[i];
      if (!w.center) continue;
      const d = haversineMeters(lat, lng, w.center[0], w.center[1]);
      if (d < bestDist) {
        bestDist = d;
        best = w;
      }
    }
    return {
      wardNo: best.ward,
      nameEn: best.nameEn,
      nameTe: best.nameTe,
      zone: best.zone || 'Central Zone',
      landmarks: best.landmarks || [],
      method: 'NEAREST_CENTROID'
    };
  }

  // --------------------------------------------------------------------------
  // 3. AGENT 1: INTAKE & TRIAGE AGENT
  // --------------------------------------------------------------------------
  function validateCitizenIdentity(citizen) {
    const errors = [];
    const name = String(citizen?.name || '').trim();
    const phone = String(citizen?.phone || '').replace(/\D/g, '');
    const idType = citizen?.idType === 'VOTER_ID' ? 'VOTER_ID' : 'AADHAAR';
    const rawId = String(citizen?.idNumber || '').trim().toUpperCase();

    if (name.length < 3) errors.push('Citizen full name must be at least 3 characters.');
    if (!/^[6-9]\d{9}$/.test(phone)) errors.push('Phone must be a valid 10-digit Indian mobile number.');

    let maskedId = '';
    if (idType === 'AADHAAR') {
      const digits = rawId.replace(/\D/g, '');
      if (!/^\d{12}$/.test(digits)) {
        errors.push('Aadhaar number must be 12 digits (e.g. 4218 9034 7125).');
      } else {
        maskedId = 'XXXX-XXXX-' + digits.slice(-4);
      }
    } else {
      if (!/^[A-Z]{3}\d{7}$/.test(rawId)) {
        errors.push('Voter ID (EPIC) must match format ABC1234567.');
      } else {
        maskedId = rawId.slice(0, 3) + '****' + rawId.slice(-3);
      }
    }

    return {
      valid: errors.length === 0,
      errors,
      normalized: {
        name,
        phone,
        idType,
        maskedId: maskedId || 'VERIFIED-ID',
        verifiedAt: new Date().toISOString()
      }
    };
  }

  function classifyIssueNLP(text, forcedDept) {
    if (forcedDept && DEPARTMENTS[forcedDept]) {
      return { department: forcedDept, confidence: 0.99, matchedKeywords: ['User/Form Selected'] };
    }
    const lower = String(text || '').toLowerCase();
    const rules = [
      {
        dept: 'DRAINAGE',
        keywords: ['drain', 'drainage', 'flood', 'waterlogging', 'sewer', 'culvert', 'overflow', 'stagnant', 'silt', 'canal', 'yanamadurru', 'డ్రెయిన్', 'వరద', 'మురుగు', 'నీరు నిలిచి', 'కాలువ']
      },
      {
        dept: 'WATER_SUPPLY',
        keywords: ['water', 'pipe', 'pipeline', 'tap', 'leak', 'drinking', 'borewell', 'valve', 'tank', 'pressure', 'నీరు', 'మంచినీరు', 'పైపు', 'లీకేజీ', 'కుళాయి']
      },
      {
        dept: 'STREETLIGHTS',
        keywords: ['light', 'streetlight', 'lamp', 'pole', 'led', 'dark', 'electric', 'wire', 'transformer', 'దీపం', 'వీధి దీపాలు', 'లైట్', 'కరెంట్', 'చీకటి']
      },
      {
        dept: 'SANITATION',
        keywords: ['garbage', 'trash', 'waste', 'dump', 'bin', 'sweep', 'clean', 'mosquito', 'fogging', 'smell', 'sanitation', 'చెత్త', 'పారిశుధ్యం', 'దోమలు', 'శుభ్రత']
      },
      {
        dept: 'ROADS',
        keywords: ['road', 'pothole', 'asphalt', 'bt road', 'cc road', 'crack', 'bridge', 'footpath', 'junction', 'accident', 'రోడ్డు', 'గుంతలు', 'రహదారి', 'వంతెన']
      }
    ];

    let bestDept = 'ROADS';
    let bestHits = [];
    for (const r of rules) {
      const hits = r.keywords.filter((kw) => lower.includes(kw));
      if (hits.length > bestHits.length) {
        bestHits = hits;
        bestDept = r.dept;
      }
    }
    const confidence = bestHits.length === 0 ? 0.72 : Math.min(0.98, 0.78 + bestHits.length * 0.06);
    return {
      department: bestDept,
      confidence: Number(confidence.toFixed(2)),
      matchedKeywords: bestHits.length ? bestHits : ['general-civic-infrastructure']
    };
  }

  function detectDuplicateTickets(lat, lng, department, existingTickets, radiusMeters) {
    const radius = radiusMeters || 250;
    const matches = [];
    for (const t of existingTickets || []) {
      if (t.stage === 'EXECUTION_CLOSED') continue;
      if (t.department !== department) continue;
      if (typeof t.lat !== 'number' || typeof t.lng !== 'number') continue;
      const dist = haversineMeters(lat, lng, t.lat, t.lng);
      if (dist <= radius) {
        matches.push({ ticketCode: t.ticketCode, title: t.title, distanceMeters: Math.round(dist), stage: t.stage });
      }
    }
    matches.sort((a, b) => a.distanceMeters - b.distanceMeters);
    return {
      isDuplicate: matches.length > 0,
      radiusMeters: radius,
      nearbyMatches: matches
    };
  }

  // --------------------------------------------------------------------------
  // 4. AGENT 2: COST ESTIMATION (AP SSR) & DYNAMIC PRIORITY SCORING (1-100)
  // --------------------------------------------------------------------------
  function estimateCostFromSSR(department, description, hasPhoto) {
    const catalog = AP_SSR_RATES[department] || AP_SSR_RATES.ROADS;
    const text = String(description || '').toLowerCase();

    // Scale factor based on severity/extent cues in description
    let scale = 1.0;
    if (/major|severe|collapse|entire|main road|highway|flood|100m|200m|పెద్ద|తీవ్ర|పూర్తి/.test(text)) scale = 1.65;
    else if (/urgent|broken|burst|dangerous|hazard|school|hospital|ప్రమాదం|అత్యవసరం/.test(text)) scale = 1.3;
    else if (/minor|small|single|one|చిన్న/.test(text)) scale = 0.65;

    const boqItems = catalog.map((item) => {
      const qty = Math.max(1, Math.round(item.defaultQty * scale));
      const amount = Math.round(qty * item.rate);
      return {
        code: item.code,
        desc: item.desc,
        unit: item.unit,
        qty,
        rate: item.rate,
        amount
      };
    });

    const baseCost = boqItems.reduce((s, it) => s + it.amount, 0);
    const gst = Math.round(baseCost * 0.12);
    const contingency = Math.round(baseCost * 0.05);
    const totalCost = baseCost + gst + contingency;

    return {
      ssrSchedule: 'AP SSR 2026-27 (West Godavari Circle)',
      scaleFactor: scale,
      photoVerified: Boolean(hasPhoto),
      boqItems,
      baseCost,
      gst,
      contingency,
      totalCost
    };
  }

  function recalculateBoqTotal(boqItems) {
    const clean = (boqItems || []).map((it) => {
      const qty = Math.max(0, Number(it.qty) || 0);
      const rate = Math.max(0, Number(it.rate) || 0);
      return {
        code: it.code || 'SSR-CUSTOM',
        desc: it.desc || 'Custom Civil Item',
        unit: it.unit || 'LS',
        qty,
        rate,
        amount: Math.round(qty * rate)
      };
    });
    const baseCost = clean.reduce((s, it) => s + it.amount, 0);
    const gst = Math.round(baseCost * 0.12);
    const contingency = Math.round(baseCost * 0.05);
    return { boqItems: clean, baseCost, gst, contingency, totalCost: baseCost + gst + contingency };
  }

  function scoreSingleTicket(ticket, allPendingCount) {
    const text = (String(ticket.title || '') + ' ' + String(ticket.description || '')).toLowerCase();

    // 1. Safety Hazard (0-35)
    let safety = 14;
    if (/accident|collapse|electric|shock|open drain|flood|burst|sinkhole|hospital|school|ప్రమాదం|వరద|కరెంట్/.test(text)) safety = 33;
    else if (/leak|overflow|dark|broken|pothole|sewer|గుంత|లీకేజీ|చీకటి/.test(text)) safety = 24;
    if (ticket.department === 'DRAINAGE' || ticket.department === 'WATER_SUPPLY') safety = Math.min(35, safety + 3);

    // 2. Population & Ward Impact (0-25)
    const pop = Number(ticket.wardPopulation) || 3250;
    let popImpact = Math.min(25, Math.round(10 + ((pop - 1800) / 3500) * 15));
    if (/main road|chowk|junction|market|temple|bus stand|railway|మెయిన్ రోడ్డు|చౌక్/.test(text)) {
      popImpact = Math.min(25, popImpact + 4);
    }

    // 3. Urgency & SLA Age (0-20)
    const createdMs = ticket.createdAt ? new Date(ticket.createdAt).getTime() : Date.now();
    const ageHours = Math.max(0, (Date.now() - createdMs) / 3600000);
    let urgency = Math.min(20, Math.round(8 + (ageHours / 48) * 10));
    if (/urgent|emergency|immediate|24 hours|అత్యవసరం/.test(text)) urgency = Math.min(20, urgency + 5);

    // 4. Complaint Volume / Duplicate Cluster (0-20)
    const dupCount = Math.max(1, Number(ticket.duplicateCount) || 1);
    const volume = Math.min(20, 6 + (dupCount - 1) * 5);

    // 5. Councillor Override Boost (-10 to +15)
    const override = Number(ticket.councillorOverrideBoost) || 0;

    const rawTotal = safety + popImpact + urgency + volume + override;
    const score = Math.max(1, Math.min(100, Math.round(rawTotal)));

    return {
      score,
      breakdown: { safety, popImpact, urgency, volume, override, activePoolSize: allPendingCount }
    };
  }

  function reprioritizeAllTickets(tickets) {
    const pending = tickets.filter((t) => t.stage !== 'EXECUTION_CLOSED');
    const poolSize = pending.length;
    tickets.forEach((t) => {
      const res = scoreSingleTicket(t, poolSize);
      t.priorityScore = res.score;
      t.priorityBreakdown = res.breakdown;
    });
    // Assign relative rank among open tickets (1 = highest priority)
    const sortedOpen = [...pending].sort((a, b) => b.priorityScore - a.priorityScore);
    sortedOpen.forEach((t, idx) => {
      t.priorityRank = idx + 1;
    });
    tickets.forEach((t) => {
      if (t.stage === 'EXECUTION_CLOSED') t.priorityRank = null;
    });
    return tickets;
  }

  // --------------------------------------------------------------------------
  // 5. AGENT 3: ROUTING & VERIFICATION AGENT (SLA & Nudges)
  // --------------------------------------------------------------------------
  function routeAndComputeSLA(department, createdAtIso) {
    const deptMeta = DEPARTMENTS[department] || DEPARTMENTS.ROADS;
    const createdMs = createdAtIso ? new Date(createdAtIso).getTime() : Date.now();
    const deadlineMs = createdMs + deptMeta.slaHours * 3600000;
    const remainingHours = Math.round((deadlineMs - Date.now()) / 3600000);
    return {
      assignedSectionHead: deptMeta.sectionHead,
      slaHours: deptMeta.slaHours,
      slaDeadline: new Date(deadlineMs).toISOString(),
      remainingHours,
      isOverdue: remainingHours < 0
    };
  }

  function scanAndGenerateSlaNudges(tickets) {
    const nudges = [];
    const now = Date.now();
    tickets.forEach((t) => {
      if (t.stage === 'SUBMITTED' || t.stage === 'TECH_VERIFIED') {
        const deadlineMs = new Date(t.slaDeadline).getTime();
        const hoursLeft = (deadlineMs - now) / 3600000;
        if (hoursLeft <= 6) {
          t.slaNudgeCount = (t.slaNudgeCount || 0) + 1;
          t.lastNudgeAt = new Date().toISOString();
          nudges.push({
            id: 'NUDGE-' + Date.now() + '-' + t.ticketCode,
            ticketCode: t.ticketCode,
            department: t.department,
            recipient: t.stage === 'SUBMITTED' ? t.assignedSectionHead : 'Municipal Council Secretariat',
            severity: hoursLeft < 0 ? 'BREACHED' : 'WARNING',
            message: hoursLeft < 0
              ? `SLA BREACHED by ${Math.abs(Math.round(hoursLeft))}h on ${t.ticketCode} (Ward ${t.wardNo}, Priority ${t.priorityScore}/100). Immediate verification required.`
              : `SLA expiring in ${Math.max(1, Math.round(hoursLeft))}h for ${t.ticketCode} (Ward ${t.wardNo}). Automated reminder dispatched.`,
            timestamp: new Date().toISOString()
          });
        }
      }
    });
    return nudges;
  }

  // --------------------------------------------------------------------------
  // 6. AGENT 4: BUDGET & FINANCIAL RECONCILIATION AGENT
  // --------------------------------------------------------------------------
  function reconcileBudget(tickets, yoyBudgets) {
    const budgets = yoyBudgets || INITIAL_BUDGETS_YOY;
    const currentFY = budgets[budgets.length - 1]; // 2026-27
    const deptKeys = Object.keys(DEPARTMENTS);

    const byDept = {};
    let totalAllocated = 0;
    let totalBaseSpent = 0;
    let totalCommittedPipeline = 0; // Approved + Work Order + Executed in portal
    let totalProposedPipeline = 0;  // Submitted + Verified (pending council)

    deptKeys.forEach((d) => {
      const alloc = currentFY.allocated[d] || 0;
      const baseSpent = currentFY.actual[d] || 0;
      let committed = 0;
      let proposed = 0;
      let executedInPortal = 0;

      tickets.forEach((t) => {
        if (t.department !== d) return;
        const cost = Number(t.verifiedCost != null ? t.verifiedCost : t.aiEstimatedCost) || 0;
        if (t.stage === 'EXECUTION_CLOSED') {
          executedInPortal += cost;
          committed += cost;
        } else if (t.stage === 'COUNCIL_APPROVED' || t.stage === 'WORK_ORDER_ISSUED') {
          committed += cost;
        } else {
          proposed += cost;
        }
      });

      const totalCommittedWithBase = baseSpent + committed;
      const remainingAfterCommitted = alloc - totalCommittedWithBase;
      const projectedBalanceIfAllApproved = alloc - (totalCommittedWithBase + proposed);
      const utilizationPct = alloc > 0 ? Number(((totalCommittedWithBase / alloc) * 100).toFixed(1)) : 0;

      byDept[d] = {
        department: d,
        label: DEPARTMENTS[d].name,
        allocated: alloc,
        baseSpent,
        committedPipeline: committed,
        executedInPortal,
        proposedPipeline: proposed,
        totalCommitted: totalCommittedWithBase,
        remainingAvailable: remainingAfterCommitted,
        projectedBalance: projectedBalanceIfAllApproved,
        utilizationPct,
        status: projectedBalanceIfAllApproved < 0 ? 'DEFICIT_RISK' : (utilizationPct > 85 ? 'TIGHT' : 'HEALTHY')
      };

      totalAllocated += alloc;
      totalBaseSpent += baseSpent;
      totalCommittedPipeline += committed;
      totalProposedPipeline += proposed;
    });

    const totalCommittedAll = totalBaseSpent + totalCommittedPipeline;
    const remainingBudget = totalAllocated - totalCommittedAll;
    const projectedAfterProposed = remainingBudget - totalProposedPipeline;

    // Generate smart AI reallocation recommendations
    const recommendations = [];
    const surplusDepts = deptKeys.filter((d) => byDept[d].remainingAvailable > 15000000);
    deptKeys.forEach((d) => {
      if (byDept[d].projectedBalance < 0) {
        const deficit = Math.abs(byDept[d].projectedBalance);
        const donor = surplusDepts[0] || 'STREETLIGHTS';
        recommendations.push({
          type: 'REALLOCATION_NEEDED',
          department: d,
          message: `${DEPARTMENTS[d].name} projects a deficit of ₹${(deficit / 100000).toFixed(2)} Lakhs if all proposed works pass. Recommend Council reappropriation from ${DEPARTMENTS[donor].name} surplus.`
        });
      } else if (byDept[d].utilizationPct > 80) {
        recommendations.push({
          type: 'HIGH_UTILIZATION',
          department: d,
          message: `${DEPARTMENTS[d].name} is at ${byDept[d].utilizationPct}% FY 2026-27 utilization. Prioritize tickets with AI Priority Score ≥ 75.`
        });
      }
    });
    if (recommendations.length === 0) {
      recommendations.push({
        type: 'HEALTHY',
        department: 'ALL',
        message: `FY 2026-27 Municipal Budget is healthy (${((totalCommittedAll / totalAllocated) * 100).toFixed(1)}% utilized). ₹${(remainingBudget / 10000000).toFixed(2)} Cr available to fund all pending verified proposals.`
      });
    }

    return {
      fiscalYear: currentFY.fy,
      totals: {
        allocated: totalAllocated,
        baseSpent: totalBaseSpent,
        committedPipeline: totalCommittedPipeline,
        totalCommitted: totalCommittedAll,
        proposedPipeline: totalProposedPipeline,
        remainingBudget,
        projectedAfterProposed,
        utilizationPct: Number(((totalCommittedAll / totalAllocated) * 100).toFixed(1)),
        projectedUtilizationPct: Number((((totalCommittedAll + totalProposedPipeline) / totalAllocated) * 100).toFixed(1))
      },
      byDept,
      recommendations,
      yoySeries: budgets
    };
  }

  // --------------------------------------------------------------------------
  // 7. FULL 4-AGENT PIPELINE ORCHESTRATOR (ON NEW CITIZEN SUBMISSION)
  // --------------------------------------------------------------------------
  function runFullIntakePipeline(input, existingTickets, wardsData, yoyBudgets) {
    const idCheck = validateCitizenIdentity(input.citizen);
    if (!idCheck.valid) {
      return { ok: false, errors: idCheck.errors };
    }

    const lat = Number(input.lat) || 16.5449;
    const lng = Number(input.lng) || 81.5212;
    const wardInfo = detectWardFromCoords(lat, lng, wardsData);
    const wardNo = Number(input.wardNo) || wardInfo.wardNo;

    // Agent 1: Categorize + Duplicate Check
    const nlp = classifyIssueNLP((input.title || '') + ' ' + (input.description || ''), input.department);
    const dupCheck = detectDuplicateTickets(lat, lng, nlp.department, existingTickets, 250);

    // Agent 2: SSR Cost Estimate
    const costEst = estimateCostFromSSR(nlp.department, input.description, Boolean(input.photoDataUrl));

    // Agent 3: Routing & SLA
    const nowIso = new Date().toISOString();
    const routing = routeAndComputeSLA(nlp.department, nowIso);

    const nextSeq = (existingTickets ? existingTickets.length : 0) + 1;
    const ticketCode = 'BVRM-2026-' + String(nextSeq).padStart(4, '0');

    const newTicket = {
      id: 'tkt-' + Date.now() + '-' + nextSeq,
      ticketCode,
      citizen: idCheck.normalized,
      wardNo,
      wardNameEn: wardInfo.nameEn,
      wardNameTe: wardInfo.nameTe,
      wardPopulation: 3400,
      department: nlp.department,
      title: String(input.title || '').trim() || `${DEPARTMENTS[nlp.department].name} Issue in Ward ${wardNo}`,
      description: String(input.description || '').trim(),
      inputMode: input.inputMode || 'TEXT',
      language: input.language || 'en-IN',
      voiceTranscript: input.voiceTranscript || null,
      streetAddress: String(input.streetAddress || '').trim() || `Near ${wardInfo.landmarks?.[0] || wardInfo.nameEn}, Ward ${wardNo}, Bhimavaram`,
      lat,
      lng,
      photoDataUrl: input.photoDataUrl || null,
      stage: 'SUBMITTED',
      duplicateCluster: dupCheck.isDuplicate ? dupCheck.nearbyMatches[0].ticketCode : null,
      duplicateCount: dupCheck.isDuplicate ? dupCheck.nearbyMatches.length + 1 : 1,
      nearbyDuplicates: dupCheck.nearbyMatches,
      aiEstimatedCost: costEst.totalCost,
      verifiedCost: null,
      boqItems: costEst.boqItems,
      boqSummary: { baseCost: costEst.baseCost, gst: costEst.gst, contingency: costEst.contingency },
      priorityScore: 50,
      priorityRank: 1,
      priorityBreakdown: {},
      councillorOverrideBoost: 0,
      councillorNote: '',
      assignedSectionHead: routing.assignedSectionHead,
      slaHours: routing.slaHours,
      slaDeadline: routing.slaDeadline,
      slaNudgeCount: 0,
      workOrderNo: null,
      contractorName: null,
      completionPct: 0,
      paymentReleased: false,
      inspections: [],
      createdAt: nowIso,
      updatedAt: nowIso
    };

    const allTickets = [newTicket, ...(existingTickets || [])];
    reprioritizeAllTickets(allTickets);
    const budgetImpact = reconcileBudget(allTickets, yoyBudgets);

    const agentTrace = {
      agent1_intakeTriage: {
        status: 'COMPLETED',
        identityVerified: true,
        wardDetected: `Ward ${wardNo} (${wardInfo.nameEn}) via ${wardInfo.method}`,
        department: nlp.department,
        confidence: nlp.confidence,
        matchedKeywords: nlp.matchedKeywords,
        duplicateFound: dupCheck.isDuplicate,
        nearbyDuplicatesCount: dupCheck.nearbyMatches.length
      },
      agent2_costPriority: {
        status: 'COMPLETED',
        ssrSchedule: costEst.ssrSchedule,
        boqLineItems: costEst.boqItems.length,
        estimatedCostINR: costEst.totalCost,
        priorityScore: newTicket.priorityScore,
        relativeRank: `#${newTicket.priorityRank} of ${allTickets.filter((t) => t.stage !== 'EXECUTION_CLOSED').length} open`,
        breakdown: newTicket.priorityBreakdown
      },
      agent3_routingSla: {
        status: 'COMPLETED',
        routedTo: routing.assignedSectionHead,
        slaHours: routing.slaHours,
        slaDeadline: routing.slaDeadline
      },
      agent4_budgetReconciliation: {
        status: 'COMPLETED',
        departmentRemainingINR: budgetImpact.byDept[nlp.department].remainingAvailable,
        departmentStatus: budgetImpact.byDept[nlp.department].status,
        overallUtilizationPct: budgetImpact.totals.utilizationPct
      }
    };

    return { ok: true, ticket: newTicket, agentTrace, budgetImpact };
  }

  // --------------------------------------------------------------------------
  // 8. REALISTIC SEED DATASET (12 BHIMAVARAM CIVIC TICKETS ACROSS ALL 5 STAGES)
  // --------------------------------------------------------------------------
  function createSeedState() {
    const hoursAgo = (h) => new Date(Date.now() - h * 3600000).toISOString();
    const rawSeeds = [
      {
        ticketCode: 'BVRM-2026-0001',
        wardNo: 14, wardNameEn: 'Mavullamma Temple & Main Market', wardNameTe: 'మావుళ్ళమ్మ ఆలయం & మెయిన్ మార్కెట్', wardPopulation: 4280,
        department: 'DRAINAGE',
        title: 'మావుళ్ళమ్మ ఆలయం సమీపంలో తీవ్రమైన డ్రైనేజీ అడ్డుపడటం & మురుగు పొంగిపొర్లడం',
        description: 'ఆలయ ప్రవేశ ద్వారం మరియు మెయిన్ మార్కెట్ రోడ్డు వద్ద డ్రైనేజీ పొంగి 1.2 మీటర్ల వరకు నీరు నిలిచిపోతోంది. ప్రజారోగ్య ప్రమాదాన్ని నివారించడానికి వెంటనే సిల్ట్ తొలగింపు మరియు RCC స్లాబుల మార్పిడి అవసరం.',
        streetAddress: 'మావుళ్ళమ్మ ఆలయం మెయిన్ రోడ్డు, వార్డు 14, భీమవరం',
        lat: 16.5432, lng: 81.5228, inputMode: 'VOICE', language: 'te-IN',
        voiceTranscript: 'మావుళ్ళమ్మ ఆలయం దగ్గర డ్రైనేజీ పొంగి రోడ్డుపై నీరు నిలిచిపోతోంది, వెంటనే సిల్ట్ తీసి స్లాబులు వేయాలి.',
        citizen: { name: 'కె. వెంకట సుబ్బారావు', phone: '9848123456', idType: 'AADHAAR', maskedId: 'XXXX-XXXX-4821' },
        stage: 'SUBMITTED', createdAt: hoursAgo(42), duplicateCount: 4, councillorOverrideBoost: 8,
        councillorNote: 'భక్తుల రద్దీ ఎక్కువగా ఉండే ఆలయ కారిడార్ — వర్షాలకు ముందే అత్యవసరంగా ప్రాధాన్యత ఇవ్వండి.'
      },
      {
        ticketCode: 'BVRM-2026-0002',
        wardNo: 22, wardNameEn: 'Prakasam Chowk & Bus Stand Area', wardNameTe: 'ప్రకాశం చౌక్ & బస్టాండ్ ప్రాంతం', wardPopulation: 4610,
        department: 'ROADS',
        title: 'ప్రకాశం చౌక్ కూడలి వద్ద లోతైన గుంతలు & BT రోడ్డు తీవ్రంగా దెబ్బతినడం',
        description: 'ప్రకాశం చౌక్ జంక్షన్ వద్ద రోడ్డు తీవ్రంగా దెబ్బతిని పెద్ద గుంతలు ఏర్పడటంతో ప్రతిరోజూ ద్విచక్ర వాహన ప్రమాదాలు జరుగుతున్నాయి. వెంటనే WMM సబ్-బేస్ మరియు 40mm SDBC తారు రోడ్డు పునరుద్ధరణ అవసరం.',
        streetAddress: 'ప్రకాశం చౌక్ సర్కిల్, వార్డు 22, భీమవరం',
        lat: 16.5449, lng: 81.5212, inputMode: 'MULTIMODAL', language: 'te-IN',
        citizen: { name: 'ఎస్. పద్మావతి', phone: '9440234567', idType: 'VOTER_ID', maskedId: 'APW****891' },
        stage: 'TECH_VERIFIED', createdAt: hoursAgo(38), duplicateCount: 5, councillorOverrideBoost: 5,
        councillorNote: 'నగర ప్రధాన కూడలి — వార్డు సచివాలయంతో క్షేత్రస్థాయి పరిశీలన పూర్తయింది.'
      },
      {
        ticketCode: 'BVRM-2026-0003',
        wardNo: 8, wardNameEn: 'Railway Underpass & Gunupudi East', wardNameTe: 'రైల్వే అండర్‌పాస్ & గుణుపూడి ఈస్ట్', wardPopulation: 3890,
        department: 'WATER_SUPPLY',
        title: 'గుణుపూడి సమీపంలో 150mm DI మంచినీటి ప్రధాన పైప్‌లైన్ పగిలిపోవడం',
        description: 'గుణుపూడి ఈస్ట్ ప్రాంతంలో ప్రధాన మంచినీటి పైప్‌లైన్ పగిలి తాగునీరు వృథా అవుతోంది మరియు సుమారు 400 గృహాలకు కుళాయి నీటి పీడనం తగ్గిపోయింది. అత్యవసర మరమ్మతు అవసరం.',
        streetAddress: 'గుణుపూడి మెయిన్ కెనాల్ రోడ్డు, వార్డు 8, భీమవరం',
        lat: 16.5498, lng: 81.5165, inputMode: 'VOICE', language: 'te-IN',
        voiceTranscript: 'గుణుపూడి మెయిన్ రోడ్డులో మంచినీటి పైపు పగిలి నీరు వృథా అవుతోంది.',
        citizen: { name: 'ఎం. రమేష్ బాబు', phone: '9989345678', idType: 'AADHAAR', maskedId: 'XXXX-XXXX-9102' },
        stage: 'TECH_VERIFIED', createdAt: hoursAgo(26), duplicateCount: 3
      },
      {
        ticketCode: 'BVRM-2026-0004',
        wardNo: 31, wardNameEn: 'Juvvalapalem Road & SRKR Colony', wardNameTe: 'జువ్వలపాలెం రోడ్డు & SRKR కాలనీ', wardPopulation: 4120,
        department: 'STREETLIGHTS',
        title: 'SRKR కాలేజీ కారిడార్‌లో 14 LED వీధి దీపాలు పనిచేయకపోవడం',
        description: 'జువ్వలపాలెం రోడ్డులోని SRKR ఇంజనీరింగ్ కాలేజీ పరిసరాల్లో వీధి దీపాలు వెలగక పూర్తి చీకటిగా మారింది. సాయంత్రం ప్రయాణికులు మరియు విద్యార్థుల భద్రతకు తీవ్ర ప్రమాదంగా ఉంది.',
        streetAddress: 'జువ్వలపాలెం రోడ్డు, వార్డు 31, భీమవరం',
        lat: 16.5418, lng: 81.5094, inputMode: 'TEXT', language: 'te-IN',
        citizen: { name: 'డి. సాయి కిరణ్', phone: '9010456789', idType: 'VOTER_ID', maskedId: 'APW****342' },
        stage: 'COUNCIL_APPROVED', createdAt: hoursAgo(64), duplicateCount: 3
      },
      {
        ticketCode: 'BVRM-2026-0005',
        wardNo: 19, wardNameEn: 'Sompeta & Yanamadurru Bank', wardNameTe: 'సోంపేట & యలమదుర్రు గట్టు', wardPopulation: 3740,
        department: 'SANITATION',
        title: 'సోంపేట కాలువ గట్టు వద్ద పేరుకుపోయిన చెత్త తొలగింపు & ఫాగింగ్',
        description: 'సోంపేట కాలువ గట్టు వద్ద చెత్త భారీగా పేరుకుపోయి దుర్వాసన మరియు దోమల బెడద పెరుగుతోంది. జేసీబీ/టిప్పర్లతో శుభ్రం చేసి, రెండు కమ్యూనిటీ చెత్తబుట్టలు ఏర్పాటు చేయాలి.',
        streetAddress: 'సోంపేట కాలువ గట్టు, వార్డు 19, భీమవరం',
        lat: 16.5364, lng: 81.5256, inputMode: 'VOICE', language: 'te-IN',
        voiceTranscript: 'సోంపేట కాలువ గట్టు దగ్గర చెత్త పేరుకుపోయి దోమలు పెరుగుతున్నాయి.',
        citizen: { name: 'జి. లక్ష్మీదేవి', phone: '9701567890', idType: 'AADHAAR', maskedId: 'XXXX-XXXX-3319' },
        stage: 'WORK_ORDER_ISSUED', createdAt: hoursAgo(92), duplicateCount: 2,
        workOrderNo: 'WO/BVRM/2026-27/0105', contractorName: 'Swachh Bhimavaram Green Fleet Services', completionPct: 65,
        inspections: [
          {
            id: 'INSP-101', phase: 'BEFORE', completionPct: 0, inspectorName: 'ఎం. రవి (రెవెన్యూ ఇన్‌స్పెక్టర్)',
            inspectorRole: 'REVENUE_INSPECTOR', lat: 16.5364, lng: 81.5256,
            remarks: 'జియో-ట్యాగ్‌తో క్షేత్రస్థాయి తనిఖీ పూర్తి. 60 మీటర్ల గట్టు వెంబడి సుమారు 38 టన్నుల చెత్త గుర్తించబడింది.',
            inspectedAt: hoursAgo(48)
          },
          {
            id: 'INSP-102', phase: 'DURING', completionPct: 65, inspectorName: 'ఎం. రవి (రెవెన్యూ ఇన్‌స్పెక్టర్)',
            inspectorRole: 'REVENUE_INSPECTOR', lat: 16.5364, lng: 81.5256,
            remarks: '8 టిప్పర్ల చెత్త తొలగించి బ్లీచింగ్ పౌడర్ చల్లడం జరిగింది. 1100L జంట చెత్తబుట్టల ఏర్పాటు మిగిలి ఉంది.',
            inspectedAt: hoursAgo(12)
          }
        ]
      },
      {
        ticketCode: 'BVRM-2026-0006',
        wardNo: 1, wardNameEn: 'Govindarao Nagar & Yanamadurru Drain North', wardNameTe: 'గోవిందరావు నగర్ & యలమదుర్రు డ్రెయిన్ నార్త్', wardPopulation: 3650,
        department: 'ROADS',
        title: 'సీపీఎం ఆఫీస్ వెనుక వీధిలో సిమెంట్ (CC) రోడ్డు పునరుద్ధరణ',
        description: 'డోర్ నం. 5-8-34 సమీపంలోని అంతర్గత సిమెంట్ రోడ్డు పూర్తిగా పగిలి ఇనుప కడ్డీలు బయటకు వచ్చి నీరు నిలిచిపోతోంది. కొత్త M30 గ్రేడ్ CC రోడ్డు వేయాలి.',
        streetAddress: 'సీపీఎం ఆఫీస్ వెనుక రోడ్డు, వార్డు 1, భీమవరం',
        lat: 16.5621, lng: 81.5284, inputMode: 'TEXT', language: 'te-IN',
        citizen: { name: 'పి. సతీష్ కుమార్', phone: '9866678901', idType: 'AADHAAR', maskedId: 'XXXX-XXXX-7740' },
        stage: 'WORK_ORDER_ISSUED', createdAt: hoursAgo(120), duplicateCount: 2,
        workOrderNo: 'WO/BVRM/2026-27/0106', contractorName: 'Sri Sai Infra & BT Works (Class-I)', completionPct: 40,
        inspections: [
          {
            id: 'INSP-103', phase: 'BEFORE', completionPct: 0, inspectorName: 'ఎం. రవి (రెవెన్యూ ఇన్‌స్పెక్టర్)',
            inspectorRole: 'REVENUE_INSPECTOR', lat: 16.5621, lng: 81.5284,
            remarks: '180 మీటర్ల పొడవు గల రోడ్డుకు పనికి ముందు మెజర్‌మెంట్ బుక్ (MB) ధృవీకరించబడింది.',
            inspectedAt: hoursAgo(60)
          }
        ]
      },
      {
        ticketCode: 'BVRM-2026-0007',
        wardNo: 42, wardNameEn: 'China Amiram & DNR College South', wardNameTe: 'చిన అమిరం & DNR కాలేజ్ సౌత్', wardPopulation: 3980,
        department: 'DRAINAGE',
        title: 'చిన అమిరం వద్ద బాక్స్ కల్వర్ట్ & సైడ్-వాల్ RCC పునరుద్ధరణ',
        description: 'DNR కాలేజీ సౌత్ గేట్ సమీపంలో వర్షపు నీటి బాక్స్ కల్వర్ట్ స్లాబ్ కూలిపోయి డ్రైనేజీ ప్రవాహానికి అడ్డంకిగా మారింది.',
        streetAddress: 'DNR కాలేజీ సౌత్ రోడ్డు, వార్డు 42, భీమవరం',
        lat: 16.5335, lng: 81.5182, inputMode: 'MULTIMODAL', language: 'te-IN',
        citizen: { name: 'ఎన్. శ్రీనివాస్', phone: '9490789012', idType: 'VOTER_ID', maskedId: 'APW****619' },
        stage: 'COUNCIL_APPROVED', createdAt: hoursAgo(52), duplicateCount: 2
      },
      {
        ticketCode: 'BVRM-2026-0008',
        wardNo: 12, wardNameEn: 'Two Town & Vegetable Market', wardNameTe: 'టూ టౌన్ & కూరగాయల మార్కెట్', wardPopulation: 4450,
        department: 'SANITATION',
        title: 'టూ టౌన్ కూరగాయల మార్కెట్ తడి చెత్త నిర్వహణ & డ్రెయిన్ శుభ్రత',
        description: 'కూరగాయల మార్కెట్‌లో చెత్త డబ్బాలు నిండిపోయి బయటకు పడుతున్నాయి. వెంటనే కొత్త డబ్బాలు ఏర్పాటు చేసి ప్రతిరోజూ సాయంత్రం ఫాగింగ్ నిర్వహించాలి.',
        streetAddress: 'టూ టౌన్ కూరగాయల మార్కెట్, వార్డు 12, భీమవరం',
        lat: 16.5471, lng: 81.5262, inputMode: 'TEXT', language: 'te-IN',
        citizen: { name: 'వి. నరసింహారావు', phone: '9849890123', idType: 'AADHAAR', maskedId: 'XXXX-XXXX-2285' },
        stage: 'SUBMITTED', createdAt: hoursAgo(22), duplicateCount: 2
      },
      {
        ticketCode: 'BVRM-2026-0009',
        wardNo: 27, wardNameEn: 'Bhimavaram One Town & Hospital Road', wardNameTe: 'వన్ టౌన్ & హాస్పిటల్ రోడ్డు', wardPopulation: 4190,
        department: 'WATER_SUPPLY',
        title: 'హాస్పిటల్ రోడ్డులో తక్కువ నీటి పీడనం & స్లూయిస్ వాల్వ్ మార్పిడి',
        description: 'ఏరియా హాస్పిటల్ రోడ్డు వద్ద 150mm CI స్లూయిస్ వాల్వ్ తుప్పుపట్టి పోవడంతో మంచినీటి సరఫరా తక్కువ పీడనంతో వస్తోంది.',
        streetAddress: 'ఏరియా హాస్పిటల్ రోడ్డు, వార్డు 27, భీమవరం',
        lat: 16.5458, lng: 81.5311, inputMode: 'TEXT', language: 'te-IN',
        citizen: { name: 'ఆర్. అనిత', phone: '9652901234', idType: 'AADHAAR', maskedId: 'XXXX-XXXX-6651' },
        stage: 'EXECUTION_CLOSED', createdAt: hoursAgo(180), duplicateCount: 2,
        workOrderNo: 'WO/BVRM/2026-27/0094', contractorName: 'Delta Hydro Pipeline Engineers', completionPct: 100, paymentReleased: true,
        inspections: [
          {
            id: 'INSP-094A', phase: 'BEFORE', completionPct: 0, inspectorName: 'కె. సురేష్ (రెవెన్యూ ఇన్‌స్పెక్టర్)',
            inspectorRole: 'REVENUE_INSPECTOR', lat: 16.5458, lng: 81.5311,
            remarks: 'వాల్వ్ ఛాంబర్ నీటితో నిండిపోయింది; వాల్వ్ స్పిండిల్ విరిగిపోయినట్లు నిర్ధారించబడింది.',
            inspectedAt: hoursAgo(140)
          },
          {
            id: 'INSP-094B', phase: 'AFTER', completionPct: 100, inspectorName: 'కె. సురేష్ (రెవెన్యూ ఇన్‌స్పెక్టర్)',
            inspectorRole: 'REVENUE_INSPECTOR', lat: 16.5458, lng: 81.5311,
            remarks: 'కొత్త 150mm CI వాల్వ్ అమర్చి 2.4 బార్ పీడనంతో పరీక్షించబడింది. పూర్తి స్థాయి నీటి సరఫరా పునరుద్ధరించబడింది. తుది బిల్లు ఆమోదించబడింది.',
            inspectedAt: hoursAgo(30)
          }
        ]
      },
      {
        ticketCode: 'BVRM-2026-0010',
        wardNo: 36, wardNameEn: 'Rayalam & Bypass Road West', wardNameTe: 'రాయలం & బైపాస్ రోడ్డు వెస్ట్', wardPopulation: 3510,
        department: 'STREETLIGHTS',
        title: 'రాయలం బైపాస్ జంక్షన్ వద్ద హై-మాస్ట్ LED పోల్స్ ఏర్పాటు',
        description: 'ప్రమాదకరంగా ఉన్న రాయలం బైపాస్ చీకటి కూడలి వద్ద 3 గాల్వనైజ్డ్ స్తంభాలు మరియు 90W LED వీధి దీపాల ఏర్పాటు అవసరం.',
        streetAddress: 'రాయలం బైపాస్ జంక్షన్, వార్డు 36, భీమవరం',
        lat: 16.5542, lng: 81.5088, inputMode: 'TEXT', language: 'te-IN',
        citizen: { name: 'టి. భాస్కర్', phone: '9391012345', idType: 'VOTER_ID', maskedId: 'APW****118' },
        stage: 'EXECUTION_CLOSED', createdAt: hoursAgo(210), duplicateCount: 1,
        workOrderNo: 'WO/BVRM/2026-27/0091', contractorName: 'EESL Authorized LED Maintenance Partner', completionPct: 100, paymentReleased: true,
        inspections: [
          {
            id: 'INSP-091', phase: 'AFTER', completionPct: 100, inspectorName: 'ఎస్. ప్రసాద్ (రెవెన్యూ ఇన్‌స్పెక్టర్)',
            inspectorRole: 'REVENUE_INSPECTOR', lat: 16.5542, lng: 81.5088,
            remarks: 'అన్ని 3 పోల్స్ మరియు 10 LED దీపాలు CCMS టైమర్‌తో రాత్రి 8:00 గంటలకు సరిగ్గా వెలుగుతున్నట్లు ధృవీకరించబడింది.',
            inspectedAt: hoursAgo(40)
          }
        ]
      }
    ];

    const tickets = rawSeeds.map((s, idx) => {
      const est = estimateCostFromSSR(s.department, s.description, true);
      const routing = routeAndComputeSLA(s.department, s.createdAt);
      const isVerifiedOrBeyond = s.stage !== 'SUBMITTED';
      return {
        id: 'seed-' + (idx + 1),
        ticketCode: s.ticketCode,
        citizen: s.citizen,
        wardNo: s.wardNo,
        wardNameEn: s.wardNameEn,
        wardNameTe: s.wardNameTe,
        wardPopulation: s.wardPopulation,
        department: s.department,
        title: s.title,
        description: s.description,
        inputMode: s.inputMode,
        language: s.language,
        voiceTranscript: s.voiceTranscript || null,
        streetAddress: s.streetAddress,
        lat: s.lat,
        lng: s.lng,
        photoDataUrl: null,
        stage: s.stage,
        duplicateCluster: null,
        duplicateCount: s.duplicateCount || 1,
        nearbyDuplicates: [],
        aiEstimatedCost: est.totalCost,
        verifiedCost: isVerifiedOrBeyond ? est.totalCost : null,
        boqItems: est.boqItems,
        boqSummary: { baseCost: est.baseCost, gst: est.gst, contingency: est.contingency },
        priorityScore: 50,
        priorityRank: idx + 1,
        priorityBreakdown: {},
        councillorOverrideBoost: s.councillorOverrideBoost || 0,
        councillorNote: s.councillorNote || '',
        assignedSectionHead: routing.assignedSectionHead,
        slaHours: routing.slaHours,
        slaDeadline: routing.slaDeadline,
        slaNudgeCount: s.stage === 'SUBMITTED' && idx === 0 ? 1 : 0,
        workOrderNo: s.workOrderNo || null,
        contractorName: s.contractorName || null,
        completionPct: s.completionPct || 0,
        paymentReleased: Boolean(s.paymentReleased),
        inspections: s.inspections || [],
        createdAt: s.createdAt,
        updatedAt: hoursAgo(Math.max(1, idx * 2))
      };
    });

    reprioritizeAllTickets(tickets);

    const auditLogs = [
      {
        id: 'AUD-1001',
        ticketCode: 'BVRM-2026-0001',
        actorRole: 'CITIZEN',
        actorName: 'K. Venkata Subba Rao (AI Intake Agent)',
        action: 'TICKET_SUBMITTED_AI_TRIAGED',
        fromStage: null,
        toStage: 'SUBMITTED',
        budgetDelta: 0,
        note: 'Multimodal Telugu voice intake -> Classified DRAINAGE, AP SSR Estimate generated, routed to Dy. EE Drainage.',
        timestamp: hoursAgo(42)
      },
      {
        id: 'AUD-1002',
        ticketCode: 'BVRM-2026-0002',
        actorRole: 'SECTION_HEAD',
        actorName: 'Sri K. Srinivasa Rao, EE (Roads)',
        action: 'BOQ_VERIFIED_FORWARDED',
        fromStage: 'SUBMITTED',
        toStage: 'TECH_VERIFIED',
        budgetDelta: 0,
        note: 'AP SSR 2026-27 BOQ verified on site. Forwarded to Municipal Council.',
        timestamp: hoursAgo(20)
      },
      {
        id: 'AUD-1003',
        ticketCode: 'BVRM-2026-0004',
        actorRole: 'COUNCIL_COMMISSIONER',
        actorName: 'Municipal Council & Commissioner',
        action: 'COUNCIL_BUDGET_APPROVED',
        fromStage: 'TECH_VERIFIED',
        toStage: 'COUNCIL_APPROVED',
        budgetDelta: tickets[3].aiEstimatedCost,
        note: 'Council Resolution #CR-2026/44 passed. Funds earmarked from FY 2026-27 Streetlights Head.',
        timestamp: hoursAgo(18)
      },
      {
        id: 'AUD-1004',
        ticketCode: 'BVRM-2026-0005',
        actorRole: 'COUNCIL_COMMISSIONER',
        actorName: 'Municipal Commissioner, Bhimavaram',
        action: 'WORK_ORDER_ISSUED',
        fromStage: 'COUNCIL_APPROVED',
        toStage: 'WORK_ORDER_ISSUED',
        budgetDelta: 0,
        note: 'Digital Work Order WO/BVRM/2026-27/0105 issued to Swachh Bhimavaram Green Fleet Services.',
        timestamp: hoursAgo(50)
      },
      {
        id: 'AUD-1005',
        ticketCode: 'BVRM-2026-0009',
        actorRole: 'REVENUE_INSPECTOR',
        actorName: 'K. Suresh (Revenue Inspector)',
        action: 'EXECUTION_SIGNED_OFF_CLOSED',
        fromStage: 'WORK_ORDER_ISSUED',
        toStage: 'EXECUTION_CLOSED',
        budgetDelta: 0,
        note: '100% completion verified with geo-tagged AFTER photo. Final payment released.',
        timestamp: hoursAgo(30)
      }
    ];

    const slaNudges = [
      {
        id: 'NUDGE-SEED-1',
        ticketCode: 'BVRM-2026-0001',
        department: 'DRAINAGE',
        recipient: 'Sri B. Nageswara Rao, Dy. Executive Engineer (Drainage & TP)',
        severity: 'BREACHED',
        message: 'SLA BREACHED by 6h on BVRM-2026-0001 (Ward 14, Priority 94/100). Automated escalation sent to Dy. EE Drainage.',
        timestamp: hoursAgo(2)
      }
    ];

    return {
      version: '2026.12.29',
      ulb: { name: 'Bhimavaram Municipality', ulbId: 88, erpCode: 1074, wardsCount: 52, fiscalYear: '2026-27' },
      tickets,
      yoyBudgets: JSON.parse(JSON.stringify(INITIAL_BUDGETS_YOY)),
      auditLogs,
      slaNudges
    };
  }

  return {
    STAGES,
    DEPARTMENTS,
    AP_SSR_RATES,
    INITIAL_BUDGETS_YOY,
    haversineMeters,
    pointInPolygon,
    detectWardFromCoords,
    validateCitizenIdentity,
    classifyIssueNLP,
    detectDuplicateTickets,
    estimateCostFromSSR,
    recalculateBoqTotal,
    reprioritizeAllTickets,
    routeAndComputeSLA,
    scanAndGenerateSlaNudges,
    reconcileBudget,
    runFullIntakePipeline,
    createSeedState
  };
});
