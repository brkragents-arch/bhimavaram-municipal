// ============================================================================
// APWRIMS (Andhra Pradesh Water Resources Information & Management System)
// Verified Official Dataset Snapshot: December 15, 2026 (Water Year 2026-27)
// Source: https://apwrims.ap.gov.in/
// Scope: West Godavari District (Cumulative), Bhimavaram (Mandal & Urban),
//        Bhimavaram (Rural), Chinamiram (Rural), and Rayalam (Rural)
// ============================================================================

window.APWRIMS_DATA = {
  meta: {
    sourceName: "APWRIMS – Andhra Pradesh Water Resources Information & Management System",
    sourceNameTe: "APWRIMS – ఆంధ్రప్రదేశ్ జలవనరుల సమాచార & నిర్వహణ వ్యవస్థ",
    sourceUrl: "https://apwrims.ap.gov.in/",
    snapshotDate: "2026-12-15",
    snapshotDisplay: "15 Dec 2026",
    snapshotDisplayTe: "15 డిసెంబర్ 2026",
    waterYear: "2026–27 (Jun 01 – Dec 15, 2026)",
    waterAuditPeriod: "Jun 01, 2026 – Dec 13, 2026",
    gwAvailabilityDate: "Dec 01, 2026"
  },

  // --------------------------------------------------------------------------
  // 1. WEST GODAVARI DISTRICT (CUMULATIVE)
  // --------------------------------------------------------------------------
  district: {
    id: "west_godavari",
    nameEn: "West Godavari District (Cumulative)",
    nameTe: "పశ్చిమ గోదావరి జిల్లా (సమగ్రం)",
    rainfall: {
      aws: {
        source: "DES / AWS",
        normal: 1099.92,
        actual: 989.28,
        deviationPct: -10.06,
        status: "Normal",
        statusTe: "సాధారణం",
        rainyDays: 45,
        monthly: [
          { month: "Oct-26", monthTe: "అక్టో-26", normal: 201.41, actual: 169.99 },
          { month: "Nov-26", monthTe: "నవం-26", normal: 92.47, actual: 255.23 },
          { month: "Dec 01–15", monthTe: "డిసెం 01–15", normal: 14.19, actual: 0.02 }
        ]
      },
      imd: {
        source: "IMD GRID",
        normal: 1096.92,
        actual: 1262.23,
        deviationPct: 15.07,
        status: "Normal",
        statusTe: "సాధారణం",
        rainyDays: 58,
        monthly: [
          { month: "Oct-26", monthTe: "అక్టో-26", normal: 201.41, actual: 258.41 },
          { month: "Nov-26", monthTe: "నవం-26", normal: 92.47, actual: 309.67 },
          { month: "Dec 01–15", monthTe: "డిసెం 01–15", normal: 11.21, actual: 0.00 }
        ]
      }
    },
    groundwater: {
      totalStations: 46,
      activeStations: 42,
      inactiveStations: 4,
      swanTotal: 24,
      swanActive: 21,
      encardioTotal: 22,
      encardioActive: 21,
      todayDepthM: 6.22,
      lastYearDepthM: 7.75,
      yoyChangeM: 1.53,          // positive = water level rose (shallower depth)
      preMonsoonMay26M: 8.23,
      preMonsoonChangeM: 2.01,
      postMonsoonNov26M: 6.14,
      postMonsoonChangeM: -0.09,
      availableGwTmc: 18.64
    },
    soilMoisture: [
      { depthCm: 5, label: "5 cm", labelTe: "5 సెం.మీ", tmc: 0.03, pctWhc: 9.70 },
      { depthCm: 30, label: "30 cm", labelTe: "30 సెం.మీ", tmc: 1.83, pctWhc: 59.04 },
      { depthCm: 100, label: "100 cm", labelTe: "100 సెం.మీ", tmc: 8.64, pctWhc: 81.14 },
      { depthCm: 150, label: "150 cm", labelTe: "150 సెం.మీ", tmc: 14.03, pctWhc: 87.46 }
    ],
    waterAudit: {
      inflowTotalTmc: 73.13,
      inflowRainfallTmc: 73.13,
      inflowRainfallMm: 920.68,
      inflowOtherStatesTmc: 0.00,
      outflowTotalTmc: 58.20,
      evapoTranspirationTmc: 37.07,
      outflowToSeaTmc: 12.56,
      outflowToSeaRiverTmc: 0.00,
      outflowToSeaMicroBasinTmc: 12.56,
      consumptionTotalTmc: 3.45,
      consumptionGwTmc: 1.56,
      consumptionIrrigationTmc: 0.00,
      consumptionIndustryTmc: 0.13,
      consumptionDomesticTmc: 1.77,
      surfaceSubsurfaceOutflowTmc: 5.12,
      storageChangeTotalTmc: 14.93,
      storageChangeGwTmc: 14.03,
      storageChangeSoilMoistureTmc: 0.72,
      storageChangeReservoirTmc: 0.00,
      storageChangeMiTanksTmc: 0.17
    },
    miTanks: {
      count: 55,
      locationNote: "All 55 MI Tanks are in Tadepalligudem Mandal (0 in Bhimavaram)",
      locationNoteTe: "మొత్తం 55 MI చెరువులు తాడేపల్లిగూడెం మండలంలో ఉన్నాయి (భీమవరంలో 0)",
      capacityMcft: 617.82,
      capacityTmc: 0.62,
      currentStorageMcft: 297.05,
      currentStorageTmc: 0.30,
      fillPct: 48.08,
      lastYearStorageMcft: 472.60,
      lastYearStorageTmc: 0.47,
      yoyChangeMcft: -175.54,
      distribution: [
        { bucket: "Full (100%)", bucketTe: "పూర్తి (100%)", count: 36, color: "#10b981" },
        { bucket: "75% Fill", bucketTe: "75% నిల్వ", count: 2, color: "#06b6d4" },
        { bucket: "50% Fill", bucketTe: "50% నిల్వ", count: 6, color: "#3b82f6" },
        { bucket: "25% Fill", bucketTe: "25% నిల్వ", count: 5, color: "#f59e0b" },
        { bucket: "0% (Dry)", bucketTe: "0% (ఖాళీ)", count: 6, color: "#ef4444" }
      ]
    },
    wcStructures: {
      totalCount: 49983,
      capacityMcft: 21.40,
      storageMcft: 10.80,
      breakdown: [
        { type: "Farm Ponds", typeTe: "పంట కుంటలు", count: 448, capacityMcft: 3.18, storageMcft: 1.89 },
        { type: "Check Dams (E)", typeTe: "చెక్ డ్యామ్‌లు", count: 1, capacityMcft: 0.35, storageMcft: 0.27 },
        { type: "Percolation Tanks", typeTe: "ఇంకుడు చెరువులు", count: 0, capacityMcft: 0.00, storageMcft: 0.00 },
        { type: "Others", typeTe: "ఇతర నిర్మాణాలు", count: 49534, capacityMcft: 17.87, storageMcft: 8.63 }
      ]
    },
    liftIrrigation: {
      totalSchemes: 13,
      totalAyacutAcres: 21547,
      categories: [
        { status: "Functioning", statusTe: "పనిచేస్తున్నవి", schemes: 1, ayacutAcres: 1000, color: "#10b981" },
        { status: "Partially Functioning", statusTe: "పాక్షికంగా పనిచేస్తున్నవి", schemes: 9, ayacutAcres: 10725, color: "#f59e0b" },
        { status: "Non-Functioning", statusTe: "పనిచేయనివి", schemes: 1, ayacutAcres: 2088, color: "#f97316" },
        { status: "Abandoned", statusTe: "నిరుపయోగమైనవి", schemes: 2, ayacutAcres: 7734, color: "#ef4444" }
      ]
    }
  },

  // --------------------------------------------------------------------------
  // 2. BHIMAVARAM MANDAL (AGGREGATE)
  // --------------------------------------------------------------------------
  bhimavaramMandal: {
    id: "bhimavaram_mandal",
    nameEn: "Bhimavaram Mandal",
    nameTe: "భీమవరం మండలం",
    rainfall: {
      aws: {
        source: "DES / AWS",
        normal: 1057.50,
        actual: 1013.90,
        deviationPct: -4.12,
        status: "Normal",
        statusTe: "సాధారణం",
        rainyDays: 38,
        monthly: [
          { month: "Oct-26", monthTe: "అక్టో-26", normal: 177.30, actual: 152.80 },
          { month: "Nov-26", monthTe: "నవం-26", normal: 94.70, actual: 279.50 },
          { month: "Dec 01–15", monthTe: "డిసెం 01–15", normal: 12.70, actual: 0.00 }
        ]
      },
      imd: {
        source: "IMD GRID",
        normal: 1054.20,
        actual: 1242.29,
        deviationPct: 17.84,
        status: "Normal",
        statusTe: "సాధారణం",
        rainyDays: 54,
        monthly: [
          { month: "Oct-26", monthTe: "అక్టో-26", normal: 177.30, actual: 226.53 },
          { month: "Nov-26", monthTe: "నవం-26", normal: 94.70, actual: 371.22 },
          { month: "Dec 01–15", monthTe: "డిసెం 01–15", normal: 9.40, actual: 0.00 }
        ]
      }
    },
    groundwater: {
      totalStations: 2,
      activeStations: 2,
      inactiveStations: 0,
      swanTotal: 1,
      encardioTotal: 1,
      todayDepthM: 9.23,
      lastYearDepthM: 9.14,
      yoyChangeM: -0.09,
      preMonsoonMay26M: 9.90,
      preMonsoonChangeM: 0.67,
      postMonsoonNov26M: 9.17,
      postMonsoonChangeM: -0.06
    },
    soilMoisture: [
      { depthCm: 5, label: "5 cm", labelTe: "5 సెం.మీ", tmc: 0.00, pctWhc: 5.15 },
      { depthCm: 30, label: "30 cm", labelTe: "30 సెం.మీ", tmc: 0.21, pctWhc: 77.60 },
      { depthCm: 100, label: "100 cm", labelTe: "100 సెం.మీ", tmc: 0.87, pctWhc: 91.08 },
      { depthCm: 150, label: "150 cm", labelTe: "150 సెం.మీ", tmc: 1.36, pctWhc: 94.08 }
    ],
    waterAudit: {
      rainfallMm: 964.69,
      rainfallTmc: 7.09,
      evapoTranspirationTmc: 3.11,
      microBasinSeaOutflowTmc: 1.53,
      gwConsumptionTmc: 0.00,
      dynamicGwChangeTmc: 0.03,
      dynamicGwDepthChangeM: 0.20,
      soilMoistureChangeTmc: 0.08,
      soilMoistureChangePct: 5.12,
      miTanksCount: 0,
      miTanksTmc: 0.00
    },
    wcStructures: {
      totalCount: 2974,
      capacityMcft: 0.78,
      storageMcft: 0.48,
      farmPonds: 0,
      checkDams: 0,
      percolationTanks: 0,
      others: 2974
    }
  },

  // --------------------------------------------------------------------------
  // 3. SPECIFIC LOCAL UNITS: BHIMAVARAM (M), BHIMAVARAM (RURAL),
  //    CHINAMIRAM (RURAL), AND RAYALAM (RURAL)
  // --------------------------------------------------------------------------
  localUnits: [
    {
      id: "bhimavaram_urban",
      nameEn: "Bhimavaram (M) / Urban",
      nameTe: "భీమవరం (మున్సిపాలిటీ / పట్టణం)",
      shortTe: "భీమవరం (M)",
      badge: "Urban ULB",
      badgeTe: "పట్టణ ప్రాంతం",
      color: "#06b6d4",
      wcStructures: 2,
      wcCapacityMcft: 0.00,
      wcStorageMcft: 0.00,
      hasPiezometer: false,
      stationName: "No dedicated urban piezometer (Mandal avg: 9.23 m Bgl)",
      stationNameTe: "ప్రత్యేక పట్టణ పీజోమీటర్ లేదు (మండల సగటు: 9.23 మీ.)",
      gwTodayM: null,
      gwLastYearM: null,
      gwYoyChangeM: null,
      gwMaker: "—",
      gwTimestamp: "—",
      rainfallScopeTe: "భీమవరం మండలం: AWS 1,013.90 mm (-4.12%) | IMD 1,242.29 mm (+17.84%)",
      soilMoistureScopeTe: "భీమవరం మండలం (150 సెం.మీ): 94.08% (1.36 TMC)",
      notesTe: "APWRIMS పోర్టల్‌లో వర్షపాతం, నేల తేమ మరియు జల ఆడిట్ మండల స్థాయిలో (భీమవరం) నమోదవుతాయి. WC నిర్మాణాల విభాగంలో Bhimavaram (M) కింద 2 'Others' నిర్మాణాలు ఉన్నాయి."
    },
    {
      id: "bhimavaram_rural",
      nameEn: "Bhimavaram (Rural)",
      nameTe: "భీమవరం (రూరల్)",
      shortTe: "భీమవరం రూరల్",
      badge: "Active GW Station",
      badgeTe: "క్రియాశీల భూగర్భజల కేంద్రం",
      color: "#10b981",
      wcStructures: 6,
      wcCapacityMcft: 0.00,
      wcStorageMcft: 0.00,
      hasPiezometer: true,
      stationName: "Bhimavaram (Rural)(GW)",
      stationNameTe: "భీమవరం (రూరల్)(GW)",
      gwTodayM: 7.20,
      gwLastYearM: 7.99,
      gwYoyChangeM: 0.79, // Rose by 0.79 m (shallower than last year)
      gwMaker: "SWAN (Active)",
      gwTimestamp: "15/12/2026 06:00 AM",
      rainfallScopeTe: "భీమవరం మండలం: AWS 1,013.90 mm (-4.12%) | IMD 1,242.29 mm (+17.84%)",
      soilMoistureScopeTe: "భీమవరం మండలం (150 సెం.మీ): 94.08% (1.36 TMC)",
      notesTe: "SWAN డిజిటల్ పీజోమీటర్ ప్రకారం గత ఏడాది (7.99 మీ.) కంటే ఈ ఏడాది భూగర్భజల మట్టం +0.79 మీ. పైకి పెరిగి 7.20 మీ. Bgl వద్ద ఉంది. గ్రామంలో 6 WC నిర్మాణాలు నమోదయ్యాయి."
    },
    {
      id: "chinamiram_rural",
      nameEn: "Chinamiram (Rural)",
      nameTe: "చినఅమిరం (రూరల్)",
      shortTe: "చినఅమిరం రూరల్",
      badge: "181 WC Structures",
      badgeTe: "181 నీటి సంరక్షణ నిర్మాణాలు",
      color: "#f59e0b",
      wcStructures: 181,
      wcCapacityMcft: 0.00,
      wcStorageMcft: 0.00,
      hasPiezometer: false,
      stationName: "No village piezometer (Nearest: Bhimavaram Rural 7.20 m & Rayalam 11.25 m)",
      stationNameTe: "ప్రత్యేక పీజోమీటర్ లేదు (సమీప కేంద్రాలు: భీమవరం రూరల్ 7.20 మీ., రాయలం 11.25 మీ.)",
      gwTodayM: null,
      gwLastYearM: null,
      gwYoyChangeM: null,
      gwMaker: "—",
      gwTimestamp: "—",
      rainfallScopeTe: "భీమవరం మండలం: AWS 1,013.90 mm (-4.12%) | IMD 1,242.29 mm (+17.84%)",
      soilMoistureScopeTe: "భీమవరం మండలం (150 సెం.మీ): 94.08% (1.36 TMC)",
      notesTe: "ఈ నాలుగు ప్రాంతాలలో అత్యధికంగా 181 నీటి సంరక్షణ (WC - Others) నిర్మాణాలు చినఅమిరం (రూరల్) లో నమోదయ్యాయి. వర్షపాతం, నేల తేమ & జల ఆడిట్ భీమవరం మండల గణాంకాలకు అనుసంధానమై ఉంటాయి."
    },
    {
      id: "rayalam_rural",
      nameEn: "Rayalam (Rural)",
      nameTe: "రాయలం (రూరల్)",
      shortTe: "రాయలం రూరల్",
      badge: "Active GW Station",
      badgeTe: "క్రియాశీల భూగర్భజల కేంద్రం",
      color: "#a855f7",
      wcStructures: 105,
      wcCapacityMcft: 0.00,
      wcStorageMcft: 0.00,
      hasPiezometer: true,
      stationName: "Rayalam_gw / Rayalam (Rural)(GW)",
      stationNameTe: "రాయలం (రూరల్)(GW)",
      gwTodayM: 11.25,
      gwLastYearM: 10.29,
      gwYoyChangeM: -0.96, // Fell by 0.96 m (deeper than last year)
      gwPrevMonthDevM: 0.84,
      gwPreMonsoonDevM: 0.88,
      gwMaker: "Encardio (Active)",
      gwTimestamp: "14/12/2026 09:00 PM",
      rainfallScopeTe: "భీమవరం మండలం: AWS 1,013.90 mm (-4.12%) | IMD 1,242.29 mm (+17.84%)",
      soilMoistureScopeTe: "భీమవరం మండలం (150 సెం.మీ): 94.08% (1.36 TMC)",
      notesTe: "Encardio పీజోమీటర్ (Rayalam_gw) ప్రకారం భూగర్భజల మట్టం 11.25 మీ. Bgl వద్ద ఉంది (గత ఏడాది 10.29 మీ. తో పోలిస్తే -0.96 మీ. లోతుకు వెళ్ళింది; ప్రీ-మాన్సూన్ వ్యత్యాసం 0.88 మీ.). గ్రామంలో 105 WC నిర్మాణాలు ఉన్నాయి."
    }
  ],

  // --------------------------------------------------------------------------
  // 4. NEARBY GODAVARI / ELURU BASIN RESERVOIRS & LOCAL DRAIN GAUGES
  // --------------------------------------------------------------------------
  nearbyReservoirs: [
    { name: "Sir Arthur Cotton Barrage", nameTe: "సర్ ఆర్థర్ కాటన్ బ్యారేజ్ (ధవళేశ్వరం)", basin: "Godavari (Konaseema)", capacityTmc: 2.930, storageTmc: 2.930, fillPct: 100.00, inflowCusecs: 9700, outflowCusecs: 9700 },
    { name: "Yerrakalva Reservoir", nameTe: "ఎర్రకాల్వ రిజర్వాయర్ (ఏలూరు)", basin: "Yerrakalva (Eluru)", capacityTmc: 4.430, storageTmc: 3.761, fillPct: 84.90, inflowCusecs: null, outflowCusecs: null },
    { name: "Jalleru Reservoir", nameTe: "జల్లేరు రిజర్వాయర్ (ఏలూరు)", basin: "Eluru Basin", capacityTmc: 0.540, storageTmc: 0.468, fillPct: 86.67, inflowCusecs: null, outflowCusecs: null },
    { name: "Gonelavagu Reservoir", nameTe: "గోనెలవాగు రిజర్వాయర్", basin: "Eluru Basin", capacityTmc: 1.770, storageTmc: 0.901, fillPct: 50.90, inflowCusecs: null, outflowCusecs: null },
    { name: "Tammileru Reservoir", nameTe: "తమ్మిలేరు రిజర్వాయర్", basin: "Tammileru (Eluru)", capacityTmc: 1.230, storageTmc: 0.529, fillPct: 43.01, inflowCusecs: null, outflowCusecs: null }
  ],

  riverGauges: [
    { station: "Yenamadurru Drain at Gollalakoderu-sw", stationTe: "యనమదుర్రు డ్రెయిన్ – గొల్లలకోడేరు", stream: "Yenamadurru Drain", agency: "NHP_AWLR", levelMsl: 4.75, timestamp: "14 Dec 2026, 05:00 PM", relevance: "Direct Bhimavaram Drainage" },
    { station: "Errakalva / Yenamaduru Drain-sw", stationTe: "ఎర్రకాల్వ / యనమదుర్రు డ్రెయిన్", stream: "Errakalva", agency: "NHP_AWLR", levelMsl: 23.70, timestamp: "15 Dec 2026, 08:00 AM", relevance: "Upstream Catchment" },
    { station: "Dowlaiswaram (State Govt Site)_APRG", stationTe: "ధవళేశ్వరం – గోదావరి (CWC)", stream: "Godavari River", agency: "CWC", levelMsl: 13.99, timestamp: "14 Dec 2026, 06:00 PM", relevance: "Delta Canal Headworks (Depth 3.32 m, Steady)" },
    { station: "Other Drainage @ Kalipatnam-sw", stationTe: "కలిపట్నం డ్రెయినేజ్", stream: "Upputeru / Budimeru", agency: "NHP_AWLR", levelMsl: 3.75, timestamp: "12 Nov 2026, 02:00 PM", relevance: "Coastal Outfall Zone" },
    { station: "Gonteru Drain at Veeravasaram-sw", stationTe: "గొంటేరు డ్రెయిన్ – వీరవాసరం", stream: "Gonteru Drain", agency: "NHP_AWLR", levelMsl: 2.40, timestamp: "31 Aug 2026, 08:00 AM", relevance: "Adjacent Bhimavaram Division" },
    { station: "Upputeru @ Akividu-sw", stationTe: "ఉప్పుటేరు – ఆకివీడు", stream: "Upputeru / Budimeru", agency: "NHP_AWLR", levelMsl: 1.04, timestamp: "12 May 2026, 08:00 AM", relevance: "Kolleru Outfall Channel" }
  ]
};
