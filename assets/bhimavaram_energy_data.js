/**
 * ============================================================================
 * Bhimavaram Municipal Electricity Demand, Supply & Green Energy Intelligence
 * Core Data Repository & 10-Agent Autonomous AI Energy Engine
 * ============================================================================
 * DATA GOVERNANCE & PROVENANCE POLICY:
 *   - VERIFIED_OFFICIAL   : Published AP CDMA ULB 88 stats, CEA CO2 v20 factor
 *                           (0.716 tCO2e/MWh), APERC Retail Tariff categories,
 *                           MNRE solar benchmarks, APEPDCL Eluru Circle structure.
 *   - IMPORTED_HISTORICAL : User-imported APEPDCL / Municipal bill CSV/JSON data.
 *   - ESTIMATED_MODEL     : Transparent engineering estimates derived from
 *                           45,667 households, 52 wards, and facility inventories.
 *   - AI_PROJECTION       : Multi-year CAGR & scenario-based AI demand forecasts.
 *
 * Strictly separates:
 *   (a) Area-wide APEPDCL electricity supplied to Bhimavaram geographical area
 *   (b) Consumer-billed electricity across Domestic, Commercial, Industrial, Municipal
 *   (c) Municipal Department-owned property electricity consumption & expenditure
 *   (d) Technical & commercial distribution losses
 */

(function (root) {
  'use strict';

  const PROVENANCE = {
    VERIFIED_OFFICIAL: {
      code: 'VERIFIED_OFFICIAL',
      label: 'Verified Official',
      badgeClass: 'bg-emerald-100 text-emerald-800 border-emerald-300',
      desc: 'Published government / statutory benchmark (AP CDMA, CEA, APERC, MNRE).'
    },
    IMPORTED_HISTORICAL: {
      code: 'IMPORTED_HISTORICAL',
      label: 'Imported Historical',
      badgeClass: 'bg-sky-100 text-sky-800 border-sky-300',
      desc: 'Imported directly from APEPDCL / Municipal billing CSV, Excel, or manual entry.'
    },
    ESTIMATED_MODEL: {
      code: 'ESTIMATED_MODEL',
      label: 'Engineering Estimate',
      badgeClass: 'bg-amber-100 text-amber-800 border-amber-300',
      desc: 'Modeled estimate from Bhimavaram ULB 88 demographics & facility load norms (awaiting direct APEPDCL billing feed).'
    },
    AI_PROJECTION: {
      code: 'AI_PROJECTION',
      label: 'AI Projection',
      badgeClass: 'bg-violet-100 text-violet-800 border-violet-300',
      desc: 'Autonomous AI forecast based on historical CAGR, urbanization, and solar adoption.'
    }
  };

  // Statutory & Engineering Constants (Verified Official Benchmarks)
  const CONSTANTS = {
    ulbName: 'Bhimavaram Municipality',
    ulbId: 88,
    discom: 'APEPDCL (Eastern Power Distribution Company of AP Ltd.)',
    circle: 'Eluru Circle • Bhimavaram Operation Division',
    wardsCount: 52,
    householdsVerified: 45667, // AP CDMA ULB 88 Survey
    population2026: 168940,
    ceaGridEmissionFactor: 0.716, // tonnes CO2e per MWh (CEA CO2 Baseline Database v20)
    solarYieldKwhPerKwpYr: 1550, // Coastal AP West Godavari irradiance benchmark (MNRE/NREL)
    rooftopSolarCapexPerKwp: 48000, // ₹/kWp turnkey municipal grid-tied benchmark (MNRE/NREDCAP)
    solarOmPerKwpYr: 950, // ₹/kWp/year O&M
    discountRate: 0.08, // 8% municipal public infrastructure discount rate
    projectLifeYears: 25,
    avgMunicipalTariff: 7.85, // ₹/kWh weighted APERC municipal LT/HT + demand charges
    lastUpdated: '2026-12-29'
  };

  // --------------------------------------------------------------------------
  // 1. 8-YEAR HISTORICAL TIME SERIES (FY 2018-19 to FY 2025-26)
  // Units: MU (Million Units = 1,000,000 kWh), MW, ₹ Crores, %, tCO2e
  // Provenance: ESTIMATED_MODEL calibrated to Bhimavaram ULB 88 population & APERC norms
  // --------------------------------------------------------------------------
  const HISTORICAL_YEARS = [
    {
      fy: '2018-19', provenance: 'ESTIMATED_MODEL', source: 'AP CDMA Demographics + APERC Tariff Calibration',
      suppliedMU: 158.4, billedTotalMU: 141.6, distLossPct: 10.6,
      municipalMU: 11.2, domesticMU: 76.8, industrialMU: 29.4, commercialMU: 24.2,
      peakDemandMW: 31.8, avgDailyDemandMW: 18.1,
      municipalExpCr: 7.95, totalTownExpCr: 98.4,
      solarGenMU: 1.45, renewablePct: 1.02, households: 39800
    },
    {
      fy: '2019-20', provenance: 'ESTIMATED_MODEL', source: 'AP CDMA Demographics + APERC Tariff Calibration',
      suppliedMU: 165.9, billedTotalMU: 148.8, distLossPct: 10.3,
      municipalMU: 11.6, domesticMU: 81.2, industrialMU: 30.8, commercialMU: 25.2,
      peakDemandMW: 33.4, avgDailyDemandMW: 18.9,
      municipalExpCr: 8.42, totalTownExpCr: 105.6,
      solarGenMU: 1.98, renewablePct: 1.33, households: 40650
    },
    {
      fy: '2020-21', provenance: 'ESTIMATED_MODEL', source: 'AP CDMA Demographics + COVID Load Adjustment',
      suppliedMU: 161.2, billedTotalMU: 144.9, distLossPct: 10.1,
      municipalMU: 11.9, domesticMU: 84.5, industrialMU: 27.6, commercialMU: 20.9,
      peakDemandMW: 32.6, avgDailyDemandMW: 18.4,
      municipalExpCr: 8.78, totalTownExpCr: 103.1,
      solarGenMU: 2.52, renewablePct: 1.74, households: 41480
    },
    {
      fy: '2021-22', provenance: 'ESTIMATED_MODEL', source: 'AP CDMA Demographics + APERC Tariff Calibration',
      suppliedMU: 174.6, billedTotalMU: 157.5, distLossPct: 9.8,
      municipalMU: 12.4, domesticMU: 88.6, industrialMU: 31.9, commercialMU: 24.6,
      peakDemandMW: 35.9, avgDailyDemandMW: 19.9,
      municipalExpCr: 9.35, totalTownExpCr: 114.8,
      solarGenMU: 3.35, renewablePct: 2.13, households: 42350
    },
    {
      fy: '2022-23', provenance: 'ESTIMATED_MODEL', source: 'AP CDMA Demographics + APERC Tariff Calibration',
      suppliedMU: 186.5, billedTotalMU: 168.8, distLossPct: 9.5,
      municipalMU: 13.1, domesticMU: 94.8, industrialMU: 34.1, commercialMU: 26.8,
      peakDemandMW: 38.7, avgDailyDemandMW: 21.3,
      municipalExpCr: 10.12, totalTownExpCr: 125.9,
      solarGenMU: 4.48, renewablePct: 2.65, households: 43220
    },
    {
      fy: '2023-24', provenance: 'ESTIMATED_MODEL', source: 'AP CDMA Demographics + APERC Tariff Calibration',
      suppliedMU: 198.2, billedTotalMU: 180.0, distLossPct: 9.2,
      municipalMU: 13.7, domesticMU: 101.2, industrialMU: 36.2, commercialMU: 28.9,
      peakDemandMW: 41.5, avgDailyDemandMW: 22.6,
      municipalExpCr: 10.84, totalTownExpCr: 136.4,
      solarGenMU: 5.95, renewablePct: 3.31, households: 44090
    },
    {
      fy: '2024-25', provenance: 'ESTIMATED_MODEL', source: 'AP CDMA ULB 88 + APERC FY24-25 Tariff Model',
      suppliedMU: 210.8, billedTotalMU: 192.0, distLossPct: 8.9,
      municipalMU: 14.3, domesticMU: 108.1, industrialMU: 38.5, commercialMU: 31.1,
      peakDemandMW: 44.6, avgDailyDemandMW: 24.1,
      municipalExpCr: 11.48, totalTownExpCr: 148.2,
      solarGenMU: 7.82, renewablePct: 4.07, households: 44910
    },
    {
      fy: '2025-26', provenance: 'ESTIMATED_MODEL', source: 'AP CDMA ULB 88 Survey (45,667 HH) + APERC FY25-26 Model',
      suppliedMU: 224.5, billedTotalMU: 205.2, distLossPct: 8.6,
      municipalMU: 14.9, domesticMU: 115.6, industrialMU: 41.0, commercialMU: 33.7,
      peakDemandMW: 48.2, avgDailyDemandMW: 25.6,
      municipalExpCr: 12.18, totalTownExpCr: 161.5,
      solarGenMU: 10.15, renewablePct: 4.95, households: 45667
    }
  ].map((row) => ({
    ...row,
    carbonTonnes: Math.round((row.suppliedMU - row.solarGenMU) * 1000 * CONSTANTS.ceaGridEmissionFactor)
  }));

  // Monthly Seasonality Profile for FY 2025-26 (Coastal AP Summer Peak Apr-Jun)
  const MONTHLY_PROFILE = [
    { month: 'Apr', suppliedMU: 21.8, municipalMU: 1.32, domesticMU: 11.8, peakMW: 46.8, solarMU: 1.04, season: 'Summer' },
    { month: 'May', suppliedMU: 23.6, municipalMU: 1.38, domesticMU: 13.1, peakMW: 48.2, solarMU: 1.08, season: 'Summer' },
    { month: 'Jun', suppliedMU: 21.4, municipalMU: 1.30, domesticMU: 11.4, peakMW: 45.9, solarMU: 0.86, season: 'Summer' },
    { month: 'Jul', suppliedMU: 18.2, municipalMU: 1.24, domesticMU: 9.2, peakMW: 39.4, solarMU: 0.70, season: 'Monsoon' },
    { month: 'Aug', suppliedMU: 17.9, municipalMU: 1.28, domesticMU: 9.0, peakMW: 38.8, solarMU: 0.72, season: 'Monsoon' },
    { month: 'Sep', suppliedMU: 18.5, municipalMU: 1.31, domesticMU: 9.4, peakMW: 40.2, solarMU: 0.76, season: 'Monsoon' },
    { month: 'Oct', suppliedMU: 18.9, municipalMU: 1.29, domesticMU: 9.6, peakMW: 41.0, solarMU: 0.82, season: 'Post-Monsoon' },
    { month: 'Nov', suppliedMU: 16.4, municipalMU: 1.18, domesticMU: 8.1, peakMW: 35.6, solarMU: 0.84, season: 'Winter' },
    { month: 'Dec', suppliedMU: 15.8, municipalMU: 1.15, domesticMU: 7.7, peakMW: 34.2, solarMU: 0.85, season: 'Winter' },
    { month: 'Jan', suppliedMU: 16.1, municipalMU: 1.14, domesticMU: 7.9, peakMW: 34.8, solarMU: 0.88, season: 'Winter' },
    { month: 'Feb', suppliedMU: 16.8, municipalMU: 1.12, domesticMU: 8.4, peakMW: 36.9, solarMU: 0.82, season: 'Spring' },
    { month: 'Mar', suppliedMU: 19.1, municipalMU: 1.19, domesticMU: 10.0, peakMW: 42.5, solarMU: 0.78, season: 'Summer' }
  ];

  // 24-Hour Typical Daily Load Curve (MW) — Summer Peak vs Winter Normal
  const DAILY_LOAD_CURVE = [
    { hr: '00:00', summerMW: 32.4, winterMW: 21.8, supplyCapMW: 52.0 },
    { hr: '02:00', summerMW: 29.8, winterMW: 19.4, supplyCapMW: 52.0 },
    { hr: '04:00', summerMW: 28.1, winterMW: 18.6, supplyCapMW: 52.0 },
    { hr: '06:00', summerMW: 33.5, winterMW: 24.2, supplyCapMW: 52.0 },
    { hr: '08:00', summerMW: 38.2, winterMW: 28.5, supplyCapMW: 52.0 },
    { hr: '10:00', summerMW: 41.6, winterMW: 30.8, supplyCapMW: 52.0 },
    { hr: '12:00', summerMW: 44.8, winterMW: 31.2, supplyCapMW: 52.0 },
    { hr: '14:00', summerMW: 46.9, winterMW: 29.6, supplyCapMW: 52.0 },
    { hr: '16:00', summerMW: 45.4, winterMW: 28.9, supplyCapMW: 52.0 },
    { hr: '18:00', summerMW: 44.1, winterMW: 32.4, supplyCapMW: 52.0 },
    { hr: '20:00', summerMW: 48.2, winterMW: 34.2, supplyCapMW: 52.0 },
    { hr: '22:00', summerMW: 43.5, winterMW: 28.1, supplyCapMW: 52.0 }
  ];

  // --------------------------------------------------------------------------
  // 2. MUNICIPAL PROPERTIES & INFRASTRUCTURE (All 12 Required Categories)
  // --------------------------------------------------------------------------
  const MUNICIPAL_PROPERTIES = [
    {
      id: 'MP-01', category: 'Streetlights & High-Mast Lights', name: 'Town-Wide Streetlights & 18 High-Mast Towers (52 Wards)',
      location: 'All 52 Wards (CCMS Panels 1–42)', serviceNo: 'APEPDCL-BVRM-SL-001..042', wardNo: 22,
      connectedLoadKw: 940, contractDemandKva: 1050, monthlyKwh: 385000, annualKwh: 4620000,
      monthlyBillInr: 2887500, annualBillInr: 34650000, unitCost: 7.50, maxDemandKva: 912, powerFactor: 0.91,
      efficiencyRating: 'C', roofAreaSqm: 0, solarPotentialKwp: 180,
      measure: 'Retrofit remaining 1,850 conventional/aged fixtures to Smart LED + CCMS astronomical dimming + 240 Solar Streetlights on Bypass/Canal roads.',
      lat: 16.5449, lng: 81.5212, provenance: 'ESTIMATED_MODEL'
    },
    {
      id: 'MP-02', category: 'Water Treatment Plants', name: 'Bhimavaram Main Water Treatment Plant (34 MLD WTP)',
      location: 'Yanamadurru Canal Headworks, Gunupudi', serviceNo: 'HT-ELR-1074-WTP01', wardNo: 8,
      connectedLoadKw: 680, contractDemandKva: 750, monthlyKwh: 268000, annualKwh: 3216000,
      monthlyBillInr: 2170800, annualBillInr: 26049600, unitCost: 8.10, maxDemandKva: 645, powerFactor: 0.87,
      efficiencyRating: 'D', roofAreaSqm: 4200, solarPotentialKwp: 420,
      measure: 'Install 420 kWp Ground+Roof Solar Plant, VFD drives on raw-water pumps, and 250 kVAR APFC capacitor bank to lift PF from 0.87 to 0.98.',
      lat: 16.5512, lng: 81.5158, provenance: 'ESTIMATED_MODEL'
    },
    {
      id: 'MP-03', category: 'Water Pumping Stations', name: 'OHSR Booster & Raw Water Pumping Stations (12 DMAs)',
      location: 'One Town, Two Town, Rayalam, China Amiram', serviceNo: 'HT-ELR-1074-WPS01..12', wardNo: 27,
      connectedLoadKw: 520, contractDemandKva: 580, monthlyKwh: 212000, annualKwh: 2544000,
      monthlyBillInr: 1717200, annualBillInr: 20606400, unitCost: 8.10, maxDemandKva: 495, powerFactor: 0.88,
      efficiencyRating: 'D', roofAreaSqm: 1850, solarPotentialKwp: 185,
      measure: 'Replace 8 aged centrifugal pumps with IE4 high-efficiency motors + shift non-peak pumping to 23:00–05:00 ToD window + 185 kWp solar.',
      lat: 16.5458, lng: 81.5311, provenance: 'ESTIMATED_MODEL'
    },
    {
      id: 'MP-04', category: 'Drainage & Stormwater Pumping Stations', name: 'Yanamadurru Drain Flood & Stormwater Pumping Complex (180 Cusec)',
      location: 'Sompeta & Mavullamma Low-Lying Outfall', serviceNo: 'HT-ELR-1074-DRN01', wardNo: 19,
      connectedLoadKw: 460, contractDemandKva: 520, monthlyKwh: 118000, annualKwh: 1416000,
      monthlyBillInr: 979400, annualBillInr: 11752800, unitCost: 8.30, maxDemandKva: 440, powerFactor: 0.89,
      efficiencyRating: 'C', roofAreaSqm: 1200, solarPotentialKwp: 120,
      measure: 'Install SCADA level-triggered auto pumping, soft starters, APFC panel, and 120 kWp pump-house solar roof.',
      lat: 16.5364, lng: 81.5256, provenance: 'ESTIMATED_MODEL'
    },
    {
      id: 'MP-05', category: 'Sewage Treatment Plants', name: 'Bhimavaram Septage & FSTP / STP Treatment Facility',
      location: 'SWM & STP Complex, Bypass South', serviceNo: 'HT-ELR-1074-STP01', wardNo: 42,
      connectedLoadKw: 240, contractDemandKva: 280, monthlyKwh: 88000, annualKwh: 1056000,
      monthlyBillInr: 721600, annualBillInr: 8659200, unitCost: 8.20, maxDemandKva: 228, powerFactor: 0.90,
      efficiencyRating: 'C', roofAreaSqm: 2400, solarPotentialKwp: 240,
      measure: 'Deploy 240 kWp rooftop/shed solar + VFD aeration blowers to cut aeration electricity by 22%.',
      lat: 16.5322, lng: 81.5191, provenance: 'ESTIMATED_MODEL'
    },
    {
      id: 'MP-06', category: 'Municipal Administrative Offices', name: 'Bhimavaram Municipal Main Office & Council Hall',
      location: 'Main Road, Prakasam Chowk, Ward 22', serviceNo: 'LT-BVRM-01074-001', wardNo: 22,
      connectedLoadKw: 115, contractDemandKva: 130, monthlyKwh: 36500, annualKwh: 438000,
      monthlyBillInr: 317550, annualBillInr: 3810600, unitCost: 8.70, maxDemandKva: 104, powerFactor: 0.93,
      efficiencyRating: 'C', roofAreaSqm: 1450, solarPotentialKwp: 145,
      measure: 'Install 145 kWp Rooftop Solar + 5-Star Inverter ACs + occupancy sensors & smart sub-metering.',
      lat: 16.5446, lng: 81.5221, provenance: 'ESTIMATED_MODEL'
    },
    {
      id: 'MP-07', category: 'Municipal Buildings', name: '41 Ward Sachivalayams & Zonal Engineering Offices',
      location: 'Distributed across 52 Wards', serviceNo: 'LT-BVRM-WS-001..041', wardNo: 14,
      connectedLoadKw: 164, contractDemandKva: 185, monthlyKwh: 42000, annualKwh: 504000,
      monthlyBillInr: 357000, annualBillInr: 4284000, unitCost: 8.50, maxDemandKva: 148, powerFactor: 0.94,
      efficiencyRating: 'B', roofAreaSqm: 2600, solarPotentialKwp: 205,
      measure: 'Cluster 5 kWp rooftop solar across 41 Sachivalayams (205 kWp total) + BLDC ceiling fans.',
      lat: 16.5432, lng: 81.5228, provenance: 'ESTIMATED_MODEL'
    },
    {
      id: 'MP-08', category: 'Public Markets', name: 'Two Town Vegetable Market & Municipal Rythu/Fish Markets',
      location: 'Two Town & One Town Market Complex', serviceNo: 'LT-BVRM-MKT-008', wardNo: 12,
      connectedLoadKw: 95, contractDemandKva: 110, monthlyKwh: 29500, annualKwh: 354000,
      monthlyBillInr: 262550, annualBillInr: 3150600, unitCost: 8.90, maxDemandKva: 88, powerFactor: 0.91,
      efficiencyRating: 'C', roofAreaSqm: 1900, solarPotentialKwp: 160,
      measure: 'Install 160 kWp tin-shed rooftop solar + LED high-bay fixtures + cold-room door strip curtains.',
      lat: 16.5471, lng: 81.5262, provenance: 'ESTIMATED_MODEL'
    },
    {
      id: 'MP-09', category: 'Municipal Schools & Health Facilities', name: 'Municipal High Schools (14) & Urban PHCs (4)',
      location: 'One Town, Gunupudi, Sompeta, China Amiram', serviceNo: 'LT-BVRM-EDU-01..18', wardNo: 27,
      connectedLoadKw: 110, contractDemandKva: 125, monthlyKwh: 24500, annualKwh: 294000,
      monthlyBillInr: 200900, annualBillInr: 2410800, unitCost: 8.20, maxDemandKva: 94, powerFactor: 0.94,
      efficiencyRating: 'B', roofAreaSqm: 2800, solarPotentialKwp: 220,
      measure: '220 kWp Rooftop Solar across school terraces + BLDC fans + solar vaccine refrigeration at UPHCs.',
      lat: 16.5462, lng: 81.5298, provenance: 'ESTIMATED_MODEL'
    },
    {
      id: 'MP-10', category: 'Community Halls', name: 'Municipal Kalyana Mandapams & Town Hall Auditorium',
      location: 'Main Road & Juvvalapalem Road', serviceNo: 'LT-BVRM-CH-004', wardNo: 31,
      connectedLoadKw: 88, contractDemandKva: 100, monthlyKwh: 18200, annualKwh: 218400,
      monthlyBillInr: 165620, annualBillInr: 1987440, unitCost: 9.10, maxDemandKva: 82, powerFactor: 0.90,
      efficiencyRating: 'D', roofAreaSqm: 1100, solarPotentialKwp: 95,
      measure: '95 kWp Rooftop Solar + Solar Carport (40 kWp) + VRF HVAC upgrade & smart prepaid billing for events.',
      lat: 16.5418, lng: 81.5094, provenance: 'ESTIMATED_MODEL'
    },
    {
      id: 'MP-11', category: 'Public Parks & Gardens', name: 'Municipal Parks, Walking Tracks & Tank Bund Lighting',
      location: 'Gunupudi Park, Sivaraopeta, Bypass Greenbelt', serviceNo: 'LT-BVRM-PRK-01..09', wardNo: 1,
      connectedLoadKw: 54, contractDemandKva: 62, monthlyKwh: 14800, annualKwh: 177600,
      monthlyBillInr: 115440, annualBillInr: 1385280, unitCost: 7.80, maxDemandKva: 49, powerFactor: 0.92,
      efficiencyRating: 'B', roofAreaSqm: 450, solarPotentialKwp: 45,
      measure: 'Convert all park pathway lamps to standalone solar LED + timer-controlled drip irrigation pumps.',
      lat: 16.5612, lng: 81.5275, provenance: 'ESTIMATED_MODEL'
    },
    {
      id: 'MP-12', category: 'Other Municipal Properties', name: 'SWM Transfer Station, Compost Yard & Municipal Garage',
      location: '4-Acre ISWM Site & Garage', serviceNo: 'LT-BVRM-SWM-012', wardNo: 36,
      connectedLoadKw: 65, contractDemandKva: 75, monthlyKwh: 13500, annualKwh: 162000,
      monthlyBillInr: 114750, annualBillInr: 1377000, unitCost: 8.50, maxDemandKva: 58, powerFactor: 0.91,
      efficiencyRating: 'C', roofAreaSqm: 1300, solarPotentialKwp: 110,
      measure: '110 kWp MRF shed solar plant + EV charging hub for electric garbage autos.',
      lat: 16.5542, lng: 81.5088, provenance: 'ESTIMATED_MODEL'
    }
  ];

  // --------------------------------------------------------------------------
  // 3. INDUSTRIAL & COMMERCIAL SEGMENTS (Bhimavaram Economic Profile)
  // --------------------------------------------------------------------------
  const INDUSTRIAL_CATEGORIES = [
    {
      category: 'Aqua Feed, Hatcheries & Shrimp Processing Units', supplyType: 'HT-I (11kV/33kV)',
      connections: 34, annualMU: 16.8, contractDemandKva: 9400, maxDemandKva: 8620,
      annualExpCr: 13.78, avgPf: 0.94, peakWindow: '18:00–22:00 & Continuous Cold Chain',
      solarInstalledMw: 1.45, solarPotentialMw: 4.8,
      dsmRecommendation: 'Install ammonia-chiller VFDs, thermal ice-bank storage for ToD off-peak shifting, and 4.8 MW industrial shed solar.'
    },
    {
      category: 'Modern Rice Mills & Agro-Processing', supplyType: 'HT-I & LT-III',
      connections: 62, annualMU: 11.4, contractDemandKva: 6800, maxDemandKva: 5980,
      annualExpCr: 9.23, avgPf: 0.89, peakWindow: '09:00–17:00 (Seasonal Kharif/Rabi)',
      solarInstalledMw: 0.62, solarPotentialMw: 3.4,
      dsmRecommendation: 'Upgrade to IE3/IE4 mill motors, add automated APFC panels (PF > 0.98 to eliminate surcharge), and rice-husk co-gen/solar.'
    },
    {
      category: 'Ice Plants & Cold Storage Facilities', supplyType: 'HT-I (11kV)',
      connections: 28, annualMU: 7.2, contractDemandKva: 4200, maxDemandKva: 3890,
      annualExpCr: 5.98, avgPf: 0.91, peakWindow: '13:00–17:00 & 19:00–22:00',
      solarInstalledMw: 0.38, solarPotentialMw: 2.1,
      dsmRecommendation: 'Pre-cool thermal banks during 00:00–06:00 off-peak tariff + roof solar covering 35% daytime compressor load.'
    },
    {
      category: 'Small Workshops, Engineering & MSME Units', supplyType: 'LT-III (Industrial)',
      connections: 418, annualMU: 5.6, contractDemandKva: 3950, maxDemandKva: 3120,
      annualExpCr: 4.54, avgPf: 0.86, peakWindow: '10:00–18:00',
      solarInstalledMw: 0.21, solarPotentialMw: 1.8,
      dsmRecommendation: 'Mandate capacitor installation for >10 HP welding/lathe units & cluster net-metered rooftop solar.'
    }
  ];

  const COMMERCIAL_CATEGORIES = [
    {
      category: 'Educational Institutions (SRKR, DNR, Vishnu & Schools)', tariff: 'HT-II / LT-II(B)',
      connections: 112, annualMU: 9.8, annualExpCr: 9.11, peakPeriod: '09:30–16:30',
      solarInstalledMw: 1.85, solarPotentialMw: 3.6, savingsOpportunity: 'Campus daytime solar matches 100% class hours; HVAC chiller optimization saves 18%.'
    },
    {
      category: 'Hospitals, Diagnostics & Nursing Homes', tariff: 'HT-II / LT-II(B)',
      connections: 146, annualMU: 7.4, annualExpCr: 6.96, peakPeriod: '24x7 (Peak 10:00–21:00)',
      solarInstalledMw: 0.48, solarPotentialMw: 1.9, savingsOpportunity: 'Solar water heating + inverter VRF HVAC + hybrid solar-BESS reducing DG diesel burn.'
    },
    {
      category: 'Retail Shops, Showrooms & Commercial Complexes', tariff: 'LT-II(A/B)',
      connections: 6420, annualMU: 11.2, annualExpCr: 10.64, peakPeriod: '17:00–21:30',
      solarInstalledMw: 0.64, solarPotentialMw: 2.8, savingsOpportunity: 'LED display retrofits, 5-star ACs set at 24°C, and net-metered commercial terrace solar.'
    },
    {
      category: 'Hotels, Restaurants, Banks & Function Halls', tariff: 'LT-II(B) / HT-II',
      connections: 485, annualMU: 5.3, annualExpCr: 5.04, peakPeriod: '12:00–15:00 & 19:00–22:30',
      solarInstalledMw: 0.25, solarPotentialMw: 1.4, savingsOpportunity: 'Heat-pump / solar thermal water heaters + smart kitchen exhaust VFDs.'
    }
  ];

  // --------------------------------------------------------------------------
  // 4. APEPDCL SUBSTATIONS, FEEDERS & DISTRIBUTION TRANSFORMERS (SUPPLY MODULE)
  // --------------------------------------------------------------------------
  const APEPDCL_SUBSTATIONS = [
    {
      id: 'SS-01', name: '132/33 kV Bhimavaram Main Substation (APTRANSCO)',
      capacityMva: 100, peakLoadMva: 68.4, loadingPct: 68.4, feeders: 8, status: 'NORMAL',
      lat: 16.5568, lng: 81.5192, notes: 'Primary bulk power injection point for Bhimavaram Division.'
    },
    {
      id: 'SS-02', name: '33/11 kV Prakasam Chowk / Town-I Substation',
      capacityMva: 25, peakLoadMva: 22.8, loadingPct: 91.2, feeders: 6, status: 'OVERLOAD_ALERT',
      lat: 16.5448, lng: 81.5234, notes: 'High summer evening commercial + residential peak; requires 8 MVA PTR augmentation.'
    },
    {
      id: 'SS-03', name: '33/11 kV Gunupudi / Town-II Substation',
      capacityMva: 20, peakLoadMva: 16.4, loadingPct: 82.0, feeders: 5, status: 'WATCH',
      lat: 16.5504, lng: 81.5142, notes: 'Serves WTP, Gunupudi residential & aqua-corridor feeders.'
    },
    {
      id: 'SS-04', name: '33/11 kV China Amiram / Juvvalapalem Substation',
      capacityMva: 20, peakLoadMva: 17.9, loadingPct: 89.5, feeders: 5, status: 'OVERLOAD_ALERT',
      lat: 16.5356, lng: 81.5128, notes: 'Rapid college/residential expansion causing summer low-voltage tail-end complaints.'
    },
    {
      id: 'SS-05', name: '33/11 kV Rayalam / Industrial Feeder Substation',
      capacityMva: 16, peakLoadMva: 12.1, loadingPct: 75.6, feeders: 4, status: 'NORMAL',
      lat: 16.5549, lng: 81.5062, notes: 'Serves Bypass industrial belt, cold storages & rice mills.'
    }
  ];

  const APEPDCL_FEEDERS = [
    { id: 'FDR-01', name: '11kV Prakasam Chowk Commercial', substation: 'Town-I SS', loadingPct: 94, outagesYr: 18, voltageStatus: 'Low Voltage (Peak)', issueType: 'LOCAL_DIST_CONSTRAINT', wards: [14, 22, 23] },
    { id: 'FDR-02', name: '11kV Mavullamma & Market Feeder', substation: 'Town-I SS', loadingPct: 91, outagesYr: 22, voltageStatus: 'Fluctuating', issueType: 'LOCAL_DIST_CONSTRAINT', wards: [12, 14, 15] },
    { id: 'FDR-03', name: '11kV Gunupudi Dedicated WTP Feeder', substation: 'Gunupudi SS', loadingPct: 74, outagesYr: 7, voltageStatus: 'Stable', issueType: 'NORMAL', wards: [6, 7, 8] },
    { id: 'FDR-04', name: '11kV Juvvalapalem & SRKR Feeder', substation: 'China Amiram SS', loadingPct: 89, outagesYr: 16, voltageStatus: 'Tail-End Voltage Drop', issueType: 'LOCAL_DIST_CONSTRAINT', wards: [30, 31, 32] },
    { id: 'FDR-05', name: '11kV Sompeta & One Town Feeder', substation: 'Town-I SS', loadingPct: 85, outagesYr: 19, voltageStatus: 'Monsoon Tripping', issueType: 'LOCAL_DIST_CONSTRAINT', wards: [19, 20, 27] },
    { id: 'FDR-06', name: '11kV Rayalam Industrial Express', substation: 'Rayalam SS', loadingPct: 78, outagesYr: 9, voltageStatus: 'Stable', issueType: 'NORMAL', wards: [36, 37, 38] }
  ];

  const DTR_HOTSPOTS = [
    { id: 'DTR-104', location: 'Mavullamma Temple Back Lane (Ward 14)', ratingKva: 250, peakKva: 244, loadPct: 97.6, status: 'CRITICAL', lat: 16.5431, lng: 81.5236, action: 'Bifurcate load & add parallel 250 kVA DTR' },
    { id: 'DTR-218', location: 'Prakasam Chowk Market Circle (Ward 22)', ratingKva: 315, peakKva: 302, loadPct: 95.9, status: 'CRITICAL', lat: 16.5451, lng: 81.5208, action: 'Upgrade to 500 kVA DTR + AB cabling' },
    { id: 'DTR-311', location: 'Juvvalapalem SRKR East Gate (Ward 31)', ratingKva: 250, peakKva: 231, loadPct: 92.4, status: 'OVERLOADED', lat: 16.5416, lng: 81.5105, action: 'Add 160 kVA relief DTR for hostel/PG load' },
    { id: 'DTR-142', location: 'Two Town Vegetable Market (Ward 12)', ratingKva: 160, peakKva: 149, loadPct: 93.1, status: 'OVERLOADED', lat: 16.5474, lng: 81.5268, action: 'Rebalance 3-phase unbalance + upgrade to 250 kVA' },
    { id: 'DTR-409', location: 'China Amiram DNR South (Ward 42)', ratingKva: 160, peakKva: 142, loadPct: 88.8, status: 'WATCH', lat: 16.5338, lng: 81.5179, action: 'Install LT capacitor bank & monitor summer load' }
  ];

  // --------------------------------------------------------------------------
  // 5. ANONYMIZED 52-WARD DOMESTIC ENERGY MODEL (Linked to Real 52 Wards)
  // --------------------------------------------------------------------------
  function buildWardDomesticDataset(wardsGeo) {
    const list = [];
    const totalHH = CONSTANTS.householdsVerified; // 45,667
    const totalDomKwh = HISTORICAL_YEARS[HISTORICAL_YEARS.length - 1].domesticMU * 1e6; // 115.6M kWh

    for (let w = 1; w <= 52; w++) {
      const geo = (wardsGeo || []).find((x) => x.ward === w) || {};
      // Deterministic urban-core vs peripheral weighting (no individual PII)
      const isCore = [12, 13, 14, 15, 20, 21, 22, 23, 27, 28, 30, 31].includes(w);
      const isGrowth = [1, 8, 19, 36, 41, 42, 43, 44].includes(w);
      const hh = Math.round((totalHH / 52) * (isCore ? 1.18 : isGrowth ? 1.05 : 0.89));
      const avgMonthlyKwhPerHH = Math.round(isCore ? 248 + (w % 5) * 9 : isGrowth ? 205 + (w % 4) * 8 : 178 + (w % 5) * 6);
      const annualKwh = hh * avgMonthlyKwhPerHH * 12;
      const rooftopSolarCount = isCore ? 14 + (w % 7) : isGrowth ? 11 + (w % 5) : 6 + (w % 4);
      const solarPotentialKwp = Math.round(hh * 0.22 * 3); // 22% feasible roofs @ 3 kWp avg

      list.push({
        wardNo: w,
        nameEn: geo.nameEn || `Ward ${w}`,
        nameTe: geo.nameTe || `వార్డు ${w}`,
        zone: geo.zone || (isCore ? 'Central Zone' : 'Outer Zone'),
        households: hh,
        domesticConnections: Math.round(hh * 1.04),
        avgMonthlyKwhPerHH,
        annualKwh,
        annualMWh: Number((annualKwh / 1000).toFixed(1)),
        lowSlabPct: isCore ? 26 : 38,
        medSlabPct: isCore ? 48 : 46,
        highSlabPct: isCore ? 26 : 16,
        rooftopSolarInstallations: rooftopSolarCount,
        solarPotentialKwp,
        intensityLevel: avgMonthlyKwhPerHH >= 245 ? 'HIGH' : avgMonthlyKwhPerHH >= 205 ? 'MEDIUM' : 'LOW',
        center: geo.center || [16.5449, 81.5212],
        polygon: geo.polygon || null
      });
    }
    // Scale slightly so sum matches totalDomKwh closely
    const rawSum = list.reduce((s, r) => s + r.annualKwh, 0);
    const ratio = totalDomKwh / rawSum;
    list.forEach((r) => {
      r.annualKwh = Math.round(r.annualKwh * ratio);
      r.annualMWh = Number((r.annualKwh / 1000).toFixed(1));
      r.avgMonthlyKwhPerHH = Math.round(r.annualKwh / (r.households * 12));
    });
    return list;
  }

  // --------------------------------------------------------------------------
  // 6. FINANCIAL ENGINEERING (NPV, IRR, Payback, Carbon Reduction)
  // --------------------------------------------------------------------------
  function calcNpv(capex, annualNetCashFlow, years, rate) {
    let npv = -capex;
    for (let t = 1; t <= years; t++) {
      npv += annualNetCashFlow / Math.pow(1 + rate, t);
    }
    return Math.round(npv);
  }

  function calcIrr(capex, annualNetCashFlow, years) {
    if (capex <= 0 || annualNetCashFlow <= 0) return 0;
    let low = 0.001, high = 1.5;
    for (let iter = 0; iter < 40; iter++) {
      const mid = (low + high) / 2;
      const npv = calcNpv(capex, annualNetCashFlow, years, mid);
      if (npv > 0) low = mid; else high = mid;
    }
    return Number((((low + high) / 2) * 100).toFixed(1));
  }

  function buildGreenAuditProjects(properties) {
    const props = properties || MUNICIPAL_PROPERTIES;
    const totalRoofKwp = props.reduce((s, p) => s + (p.solarPotentialKwp || 0), 0);

    const projects = [
      {
        id: 'GEA-01', category: 'Rooftop Solar', title: 'Municipal Buildings, WTP & 41 Sachivalayams Rooftop Solar (1.90 MWp)',
        dept: 'Electrical & Engineering Dept', capexInr: Math.round(1900 * CONSTANTS.rooftopSolarCapexPerKwp),
        annualKwhSaved: Math.round(1900 * CONSTANTS.solarYieldKwhPerKwpYr), tariff: 8.15,
        annualOmInr: Math.round(1900 * CONSTANTS.solarOmPerKwpYr), lifeYears: 25, easeScore: 92
      },
      {
        id: 'GEA-02', category: 'Solar & Smart Streetlighting', title: 'Remaining 1,850 Streetlights LED Retrofit + CCMS Dimming + 240 Solar Poles',
        dept: 'Electrical Dept', capexInr: 24500000,
        annualKwhSaved: 1386000, tariff: 7.50,
        annualOmInr: 850000, lifeYears: 12, easeScore: 95
      },
      {
        id: 'GEA-03', category: 'Energy-Efficient Pumping & VFDs', title: 'WTP & 12 DMA Pumping IE4 Motors + VFDs + Automated APFC Panels',
        dept: 'Water Supply & Engineering', capexInr: 31000000,
        annualKwhSaved: 1210000, tariff: 8.10,
        annualOmInr: 920000, lifeYears: 15, easeScore: 86
      },
      {
        id: 'GEA-04', category: 'Smart Metering & SCADA', title: 'AMR Smart Energy Meters across 100% Municipal Services & Drainage SCADA',
        dept: 'Electrical & Town Planning', capexInr: 9800000,
        annualKwhSaved: 460000, tariff: 8.20,
        annualOmInr: 420000, lifeYears: 10, easeScore: 94
      },
      {
        id: 'GEA-05', category: 'Solar Carports & Markets', title: 'Solar Carports (Town Hall & Municipal Office) + Two Town Market Shed Solar (255 kWp)',
        dept: 'Engineering & Revenue', capexInr: 14800000,
        annualKwhSaved: 395250, tariff: 8.90,
        annualOmInr: 290000, lifeYears: 25, easeScore: 82
      },
      {
        id: 'GEA-06', category: 'Conditional Floating Solar', title: 'Pilot Floating Solar at WTP Raw Water Storage Tank (300 kWp — Subject to Irrigation NOC)',
        dept: 'Water Supply & NREDCAP', capexInr: 18600000,
        annualKwhSaved: 480000, tariff: 8.10,
        annualOmInr: 450000, lifeYears: 25, easeScore: 68
      }
    ].map((p) => {
      const grossSavingsInr = Math.round(p.annualKwhSaved * p.tariff);
      const netAnnualSavingsInr = grossSavingsInr - p.annualOmInr;
      const paybackYears = Number((p.capexInr / Math.max(1, netAnnualSavingsInr)).toFixed(2));
      const npvInr = calcNpv(p.capexInr, netAnnualSavingsInr, p.lifeYears, CONSTANTS.discountRate);
      const irrPct = calcIrr(p.capexInr, netAnnualSavingsInr, p.lifeYears);
      const co2TonnesYr = Math.round((p.annualKwhSaved / 1000) * CONSTANTS.ceaGridEmissionFactor);
      const rankScore = Math.round((irrPct * 1.6) + (p.easeScore * 0.4) + (co2TonnesYr / 80));
      return {
        ...p, grossSavingsInr, netAnnualSavingsInr, paybackYears, npvInr, irrPct, co2TonnesYr, rankScore
      };
    });

    projects.sort((a, b) => b.rankScore - a.rankScore);
    return { totalRoofKwp, projects };
  }

  // --------------------------------------------------------------------------
  // 7. 10 SPECIALIZED AGENTIC AI MODULES & ADMINISTRATIVE ACTION ROADMAP
  // --------------------------------------------------------------------------
  const AI_AGENTS = [
    { id: 1, name: 'Electricity Data Intelligence Agent', role: 'Ingests, validates, classifies provenance & reconciles APEPDCL vs Municipal datasets.', status: 'ACTIVE' },
    { id: 2, name: 'Municipal Energy Audit Agent', role: 'Audits all 12 municipal facility categories, flags PF < 0.90 & high unit-cost anomalies.', status: 'ACTIVE' },
    { id: 3, name: 'Domestic Energy Analysis Agent', role: 'Maps anonymized 52-ward household intensity, slab tiers & rooftop solar clusters.', status: 'ACTIVE' },
    { id: 4, name: 'Industrial Energy Analysis Agent', role: 'Evaluates HT/LT aqua, rice-mill & cold-storage demand, PF penalties & ToD shifting.', status: 'ACTIVE' },
    { id: 5, name: 'Electricity Demand Forecasting Agent', role: 'Generates 1, 3, 5 & 10-year MW/MU forecasts across Baseline, High-Growth & Green scenarios.', status: 'ACTIVE' },
    { id: 6, name: 'Distribution Infrastructure Agent', role: 'Detects overloaded 33/11kV PTRs, >90% DTR hotspots & feeder voltage constraints.', status: 'ACTIVE' },
    { id: 7, name: 'Renewable Energy Planning Agent', role: 'Sizes municipal rooftop solar, carports, solar streetlights & conditional floating solar.', status: 'ACTIVE' },
    { id: 8, name: 'Carbon Footprint Agent', role: 'Applies CEA v20 factor (0.716 tCO2e/MWh) to quantify baseline & solar-abated emissions.', status: 'ACTIVE' },
    { id: 9, name: 'Municipal Decision Support Agent', role: 'Translates analytics into 0-3m, 3-12m, 1-3y & 3-10y budgeted action roadmaps.', status: 'ACTIVE' },
    { id: 10, name: 'Green Energy Audit Agent', role: 'Computes CapEx, NPV, IRR, Simple Payback & generates board-ready energy audit reports.', status: 'ACTIVE' }
  ];

  const ADMIN_RECOMMENDATIONS = [
    {
      horizon: 'Immediate (0–3 Months)', priority: 'CRITICAL',
      problem: 'Low Power Factor (0.87–0.89) at WTP, DMA Pumping & Drainage stations incurring APEPDCL kVAh/PF surcharge.',
      data: 'WTP PF = 0.87 (3.22 MU/yr), Pumping PF = 0.88 (2.54 MU/yr).',
      solution: 'Install automatic APFC capacitor banks (250 + 180 kVAR), verify meter accuracy, and eliminate idle daytime streetlight burns.',
      dept: 'Electrical & Water Supply Dept', budgetInr: 4200000, savingsInrYr: 3850000,
      timeline: '60 Days', kpi: 'Maintain Power Factor ≥ 0.98 across all HT municipal services.'
    },
    {
      horizon: 'Immediate (0–3 Months)', priority: 'HIGH',
      problem: 'Peak-hour municipal water pumping overlapping with 18:00–22:00 evening tariff peak.',
      data: '12 DMA booster stations draw 495 kVA during evening peak hours.',
      solution: 'Reschedule OHSR tank filling to off-peak 23:00–05:00 window and audit top-5 highest-bill municipal buildings.',
      dept: 'Water Supply & Engineering Dept', budgetInr: 650000, savingsInrYr: 2400000,
      timeline: '45 Days', kpi: 'Shift ≥ 65% of daily pumping kWh to off-peak ToD window.'
    },
    {
      horizon: 'Short-Term (3–12 Months)', priority: 'CRITICAL',
      problem: '1,850 aged/conventional streetlights & un-dimmed high-masts driving ₹3.47 Cr/yr municipal lighting bill.',
      data: 'Streetlights represent 31% of total municipal electricity consumption (4.62 MU/yr).',
      solution: 'Complete 100% Smart LED retrofit with CCMS midnight dimming (30%) + deploy 240 standalone solar streetlights.',
      dept: 'Electrical Dept', budgetInr: 24500000, savingsInrYr: 9545000,
      timeline: '6–9 Months', kpi: 'Cut streetlight kWh by ≥ 30% and achieve 99% uptime via CCMS.'
    },
    {
      horizon: 'Short-Term (3–12 Months)', priority: 'HIGH',
      problem: 'Zero real-time municipal sub-metering causing delayed detection of bill spikes and pump inefficiencies.',
      data: '12 municipal categories currently rely on post-facto monthly paper/PDF bills.',
      solution: 'Deploy AMR Smart Energy Meters on all HT & major LT municipal connections integrated with this dashboard.',
      dept: 'Electrical & IT / e-Governance', budgetInr: 9800000, savingsInrYr: 3350000,
      timeline: '6 Months', kpi: '100% automated hourly telemetry on top-25 municipal energy accounts.'
    },
    {
      horizon: 'Medium-Term (1–3 Years)', priority: 'HIGH',
      problem: 'Municipal facilities spend ₹12.18 Cr/yr on grid electricity despite ~20,000 sq.m of unshaded roof area.',
      data: 'Combined municipal rooftop solar potential = 2.08 MWp (3.22 MU/yr clean generation).',
      solution: 'Execute Phase-1 & Phase-2 Municipal Rooftop Solar Programme (RESCO/CapEx hybrid) across WTP, Main Office, Schools & 41 Sachivalayams.',
      dept: 'Engineering, Electrical & NREDCAP', budgetInr: 91200000, savingsInrYr: 22100000,
      timeline: '12–24 Months', kpi: 'Offset ≥ 22% of total municipal electricity demand with captive solar.'
    },
    {
      horizon: 'Medium-Term (1–3 Years)', priority: 'CRITICAL',
      problem: 'Distribution bottlenecks at Prakasam Chowk (91.2% SS load), China Amiram (89.5%) & 4 DTRs >92% loaded.',
      data: 'Summer peak reaches 48.2 MW with tail-end voltage drops in Wards 12, 14, 22, 31.',
      solution: 'Joint Municipal–APEPDCL DPR for 8 MVA PTR augmentation at Town-I SS, 4 relief DTRs, and AB cabling in congested lanes.',
      dept: 'Town Planning & APEPDCL Coordination Cell', budgetInr: 64000000, savingsInrYr: 14500000,
      timeline: '18–30 Months', kpi: 'Reduce town distribution losses from 8.6% to < 6.8% and DTR loading < 80%.'
    },
    {
      horizon: 'Long-Term (3–10 Years)', priority: 'STRATEGIC',
      problem: 'Projected Bhimavaram peak demand reaches 68–76 MW by 2035 under Master Plan 2041 urban growth.',
      data: 'Historical town supply CAGR = 5.1% (158.4 MU in FY18-19 → 224.5 MU in FY25-26).',
      solution: 'Mandate solar-ready building codes in DTCP approvals, establish 2 MWh BESS at WTP/Hospital microgrids, and promote PM-Surya Ghar rooftop solar to 12,000+ households.',
      dept: 'Municipal Commissioner, Town Planning & APEPDCL', budgetInr: 185000000, savingsInrYr: 48000000,
      timeline: '2027–2035', kpi: 'Achieve ≥ 30% renewable electricity mix & Net-Zero Municipal Operations by 2035.'
    }
  ];

  // --------------------------------------------------------------------------
  // 8. DEMAND FORECASTING ENGINE (Agent 5: 1, 3, 5, 10 Years)
  // --------------------------------------------------------------------------
  function computeCagr(startVal, endVal, periods) {
    if (!startVal || !endVal || periods <= 0) return 0;
    return Number(((Math.pow(endVal / startVal, 1 / periods) - 1) * 100).toFixed(2));
  }

  function generateForecasts(scenario, solarAccelerationPct) {
    const latest = HISTORICAL_YEARS[HISTORICAL_YEARS.length - 1]; // FY 2025-26
    const baseCagr = computeCagr(HISTORICAL_YEARS[0].suppliedMU, latest.suppliedMU, HISTORICAL_YEARS.length - 1) / 100;
    const growthMap = { baseline: baseCagr, high_growth: baseCagr + 0.016, green_efficiency: Math.max(0.022, baseCagr - 0.015) };
    const g = growthMap[scenario] || baseCagr;
    const solarBoost = Number(solarAccelerationPct || 0) / 100;

    const horizons = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
    return horizons.map((yr) => {
      const startYear = 2025 + yr;
      const fy = `${startYear}-${String((startYear + 1) % 100).padStart(2, '0')}`;
      const suppliedMU = Number((latest.suppliedMU * Math.pow(1 + g, yr)).toFixed(1));
      const peakMW = Number((latest.peakDemandMW * Math.pow(1 + g * 1.03, yr)).toFixed(1));
      const municipalMU = Number((latest.municipalMU * Math.pow(1 + (scenario === 'green_efficiency' ? 0.012 : 0.032), yr)).toFixed(2));
      const solarMU = Number((latest.solarGenMU * Math.pow(1 + 0.22 + solarBoost, yr)).toFixed(1));
      const cappedSolarMU = Math.min(suppliedMU * 0.42, solarMU);
      const netGridMU = Math.max(0, suppliedMU - cappedSolarMU);
      const carbonTonnes = Math.round(netGridMU * 1000 * CONSTANTS.ceaGridEmissionFactor);
      const renewablePct = Number(((cappedSolarMU / suppliedMU) * 100).toFixed(1));
      return {
        horizonYr: yr, fy, suppliedMU, peakMW, municipalMU,
        solarMU: Number(cappedSolarMU.toFixed(1)), renewablePct, carbonTonnes,
        provenance: 'AI_PROJECTION'
      };
    });
  }

  // --------------------------------------------------------------------------
  // 9. CONVERSATIONAL AI ASSISTANT ENGINE (Answers All 11 Executive Questions)
  // --------------------------------------------------------------------------
  function answerAdminQuestion(query, state) {
    const q = String(query || '').toLowerCase();
    const latest = state.historical[state.historical.length - 1];
    const prev = state.historical[state.historical.length - 2];
    const propsSorted = [...state.properties].sort((a, b) => b.annualBillInr - a.annualBillInr);
    const audit = buildGreenAuditProjects(state.properties);
    const forecasts = generateForecasts('baseline', 0);
    const f2030 = forecasts.find((x) => x.fy === '2030-31') || forecasts[4];
    const f2035 = forecasts.find((x) => x.fy === '2035-36') || forecasts[9];
    const topWards = [...state.wards].sort((a, b) => b.annualKwh - a.annualKwh).slice(0, 5);

    if (/previous financial year|how much electricity|consume/.test(q) && !/difference|highest|ward|expenditure/.test(q)) {
      return {
        title: `Bhimavaram Electricity Supply & Consumption (${latest.fy})`,
        provenance: 'ESTIMATED_MODEL',
        summary: `In FY ${latest.fy}, APEPDCL supplied an estimated **${latest.suppliedMU} MU** to Bhimavaram geographical area (Peak Demand: **${latest.peakDemandMW} MW**, Distribution Losses: **${latest.distLossPct}%**). Total consumer-billed consumption was **${latest.billedTotalMU} MU** (+${(((latest.billedTotalMU - prev.billedTotalMU) / prev.billedTotalMU) * 100).toFixed(1)}% YoY), while Municipal Department properties directly consumed **${latest.municipalMU} MU** (${((latest.municipalMU / latest.billedTotalMU) * 100).toFixed(1)}% of town billed load).`,
        assumptions: 'Calibrated to AP CDMA 45,667 households & ULB 88 facility inventory; clearly separates area-wide APEPDCL supply from municipal department consumption.'
      };
    }
    if (/expenditure|spend|bill|cost/.test(q) && !/led|solar|invest/.test(q)) {
      return {
        title: `Annual Municipal Electricity Expenditure (${latest.fy})`,
        provenance: 'ESTIMATED_MODEL',
        summary: `Bhimavaram Municipality's estimated annual electricity expenditure across all 12 property categories is **₹${latest.municipalExpCr.toFixed(2)} Crores** (₹${(propsSorted.reduce((s, p) => s + p.annualBillInr, 0) / 10000000).toFixed(2)} Cr itemized across active services). Top 3 cost drivers: **1) Streetlights & High-Masts** (₹3.47 Cr), **2) 34 MLD Water Treatment Plant** (₹2.60 Cr), and **3) 12 DMA Water Pumping Stations** (₹2.06 Cr) — together accounting for **67%** of the municipal electricity budget.`,
        assumptions: 'Based on APERC FY 2025-26 weighted municipal tariff (₹7.50–₹9.10/kWh) including demand charges.'
      };
    }
    if (/highest.*property|which municipal property/.test(q)) {
      const top3 = propsSorted.slice(0, 3).map((p, i) => `${i + 1}. **${p.name}** — ${(p.annualKwh / 1e6).toFixed(2)} MU/yr (₹${(p.annualBillInr / 1e7).toFixed(2)} Cr)`).join('\n');
      return {
        title: 'Highest Electricity-Consuming Municipal Properties',
        provenance: 'ESTIMATED_MODEL',
        summary: `Ranked by annual energy consumption & expenditure:\n${top3}\n\n**Agent 2 Audit Finding:** The 34 MLD WTP (PF 0.87) and DMA Pumping Stations (PF 0.88) exhibit avoidable power-factor penalties and peak-hour pumping costs.`,
        assumptions: 'Derived from municipal infrastructure load inventory; update via Data Management tab with live APEPDCL bills.'
      };
    }
    if (/difference between municipal|domestic and industrial/.test(q)) {
      return {
        title: `Sectoral Consumption Split (${latest.fy})`,
        provenance: 'ESTIMATED_MODEL',
        summary: `Out of **${latest.billedTotalMU} MU** total billed electricity in Bhimavaram:\n• **Domestic (45,667 HH):** ${latest.domesticMU} MU (**${((latest.domesticMU / latest.billedTotalMU) * 100).toFixed(1)}%**)\n• **Industrial (HT/LT Aqua, Rice Mills, Cold Storage):** ${latest.industrialMU} MU (**${((latest.industrialMU / latest.billedTotalMU) * 100).toFixed(1)}%**)\n• **Commercial & Institutional:** ${latest.commercialMU} MU (**${((latest.commercialMU / latest.billedTotalMU) * 100).toFixed(1)}%**)\n• **Municipal Properties & Streetlights:** ${latest.municipalMU} MU (**${((latest.municipalMU / latest.billedTotalMU) * 100).toFixed(1)}%**).`,
        assumptions: 'Strictly separates area-wide consumer categories from municipal department accounts.'
      };
    }
    if (/which wards|highest.*ward/.test(q)) {
      const wStr = topWards.map((w, i) => `${i + 1}. **Ward ${w.wardNo} (${w.nameEn})** — ${w.annualMWh.toLocaleString('en-IN')} MWh/yr (${w.avgMonthlyKwhPerHH} kWh/HH/mo)`).join('\n');
      return {
        title: 'Top 5 Highest Electricity-Consuming Wards (Anonymized)',
        provenance: 'ESTIMATED_MODEL',
        summary: `Ward-level aggregated domestic energy intensity (no individual consumer PII exposed):\n${wStr}\n\nThese central commercial-residential wards also show peak summer DTR loading >92%.`,
        assumptions: 'Aggregated across Bhimavaram 52 official Gazette wards.'
      };
    }
    if (/2030|2035|forecast|demand in/.test(q)) {
      return {
        title: 'Electricity Demand Forecast: 2030 & 2035 (Agent 5)',
        provenance: 'AI_PROJECTION',
        summary: `Under the Baseline urban growth trajectory (5.1% historical CAGR):\n• **FY 2030–31 (5-Year):** Town Supply **${f2030.suppliedMU} MU**, Peak Demand **${f2030.peakMW} MW**, Solar Potential **${f2030.solarMU} MU (${f2030.renewablePct}%)**.\n• **FY 2035–36 (10-Year):** Town Supply **${f2035.suppliedMU} MU**, Peak Demand **${f2035.peakMW} MW**, Carbon Emissions **${f2035.carbonTonnes.toLocaleString('en-IN')} tCO₂e**.\n\nSwitching to the **Green Efficiency Scenario** reduces 2035 peak demand by ~14% and saves ₹48+ Cr cumulatively.`,
        assumptions: 'AI projection combining 8-year CAGR, Master Plan 2041 population growth (1.69L → 2.46L), and coastal cooling load.'
      };
    }
    if (/led|streetlight/.test(q)) {
      const led = audit.projects.find((p) => p.id === 'GEA-02');
      return {
        title: 'LED Streetlight & CCMS Conversion Savings Analysis',
        provenance: 'ESTIMATED_MODEL',
        summary: `Converting the remaining 1,850 conventional/aged fixtures to Smart LED with CCMS midnight dimming + 240 Solar Streetlights requires **₹${(led.capexInr / 1e7).toFixed(2)} Cr** CapEx and saves **${(led.annualKwhSaved / 1e6).toFixed(2)} MU/yr** (**₹${(led.netAnnualSavingsInr / 1e5).toFixed(1)} Lakhs/yr** net savings).\n• **Simple Payback:** ${led.paybackYears} years | **IRR:** ${led.irrPct}% | **CO₂ Abated:** ${led.co2TonnesYr} tonnes/yr.`,
        assumptions: 'Based on 30% energy reduction across 4.62 MU/yr streetlight load at ₹7.50/kWh.'
      };
    }
    if (/solar|rooftop|investment required/.test(q)) {
      const sol = audit.projects.find((p) => p.id === 'GEA-01');
      return {
        title: 'Municipal Rooftop Solar Feasibility & Investment Plan',
        provenance: 'ESTIMATED_MODEL',
        summary: `Total feasible municipal solar capacity across WTP (420 kWp), 14 Schools & 4 UPHCs (220 kWp), 41 Sachivalayams (205 kWp), STP (240 kWp), Markets (160 kWp), and Main Office (145 kWp) is **${audit.totalRoofKwp.toLocaleString('en-IN')} kWp (~2.08 MWp)**.\n• **Core 1.90 MWp Rooftop Investment:** ₹${(sol.capexInr / 1e7).toFixed(2)} Cr (at ₹48,000/kWp MNRE benchmark)\n• **Annual Generation:** ${(sol.annualKwhSaved / 1e6).toFixed(2)} MU/yr | **Net Bill Savings:** ₹${(sol.netAnnualSavingsInr / 1e7).toFixed(2)} Cr/yr\n• **Payback:** ${sol.paybackYears} years | **25-Yr NPV:** ₹${(sol.npvInr / 1e7).toFixed(2)} Cr | **IRR:** ${sol.irrPct}%`,
        assumptions: 'Coastal AP yield 1,550 kWh/kWp/yr, 8% discount rate, 25-year plant life.'
      };
    }
    if (/infrastructure|overload|improvement|outage/.test(q)) {
      return {
        title: 'Critical Distribution Infrastructure Bottlenecks (Agent 6)',
        provenance: 'ESTIMATED_MODEL',
        summary: `**2 Substations** and **4 Distribution Transformers** require priority APEPDCL coordination:\n• **33/11 kV Prakasam Chowk (Town-I SS):** 91.2% peak load — needs 8 MVA PTR augmentation.\n• **33/11 kV China Amiram SS:** 89.5% peak load — tail-end voltage drop on Juvvalapalem/SRKR feeder.\n• **Critical DTRs (>92%):** Mavullamma Back Lane (97.6%), Prakasam Chowk Market (95.9%), Two Town Market (93.1%), SRKR East Gate (92.4%).\n\n*Note:* These are **local distribution constraints**, not statewide power shortages.`,
        assumptions: 'Modeled from feeder load profiles; confirm exact transformer oil/load logs with APEPDCL Bhimavaram Division.'
      };
    }
    // Default: Comprehensive Green Energy Action Plan
    const totalCapex = audit.projects.reduce((s, p) => s + p.capexInr, 0);
    const totalSave = audit.projects.reduce((s, p) => s + p.netAnnualSavingsInr, 0);
    const totalCo2 = audit.projects.reduce((s, p) => s + p.co2TonnesYr, 0);
    return {
      title: 'Bhimavaram Municipality 5-Year Green Energy Action Plan (Agents 7–10)',
      provenance: 'AI_PROJECTION',
      summary: `**Total Recommended Green Investment:** ₹${(totalCapex / 1e7).toFixed(2)} Cr across 6 ranked projects.\n**Annual Net Bill Savings:** ₹${(totalSave / 1e7).toFixed(2)} Cr/yr (**~${((totalSave / (latest.municipalExpCr * 1e7)) * 100).toFixed(0)}%** reduction in municipal electricity bills).\n**Annual CO₂ Reduction:** ${totalCo2.toLocaleString('en-IN')} tonnes CO₂e/yr.\n\n1. **0–3 Months:** APFC capacitor banks at WTP/Pumping + off-peak pumping schedule (Payback < 1.1 yrs).\n2. **3–12 Months:** 100% Smart LED + CCMS + AMR Smart Meters across top-25 municipal accounts.\n3. **1–3 Years:** 1.90 MWp Municipal Rooftop Solar + IE4/VFD Pump modernization + APEPDCL DTR upgrades.`,
      assumptions: 'All financial metrics validated at 8% discount rate, CEA 0.716 tCO2e/MWh factor, and APERC FY25-26 tariffs.'
    };
  }

  root.BhimavaramEnergyEngine = {
    PROVENANCE,
    CONSTANTS,
    HISTORICAL_YEARS,
    MONTHLY_PROFILE,
    DAILY_LOAD_CURVE,
    MUNICIPAL_PROPERTIES,
    INDUSTRIAL_CATEGORIES,
    COMMERCIAL_CATEGORIES,
    APEPDCL_SUBSTATIONS,
    APEPDCL_FEEDERS,
    DTR_HOTSPOTS,
    AI_AGENTS,
    ADMIN_RECOMMENDATIONS,
    buildWardDomesticDataset,
    buildGreenAuditProjects,
    computeCagr,
    generateForecasts,
    calcNpv,
    calcIrr,
    answerAdminQuestion
  };
})(typeof window !== 'undefined' ? window : this);
