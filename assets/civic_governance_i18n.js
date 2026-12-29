/**
 * ============================================================================
 * Bhimavaram Multi-Agent Ward Governance Portal — Bilingual i18n (EN / TE)
 * ============================================================================
 */
(function (root) {
  'use strict';

  const DICT = {
    en: {
      appTitle: 'Bhimavaram Multi-Agent Ward Governance & Civic AI Portal',
      appSubtitle: 'Bhimavaram Municipality — 4-Agent Civic AI Triage, AP SSR Costing, 5-Stage RBAC Approval & Budget Matcher (FY 2026–27)',
      wardsBadge: '52 Wards • ULB 88',
      liveApi: '● Live Node.js API',
      localSync: '● Edge Local Sync',
      mainPortal: 'Main Portal',
      archSqlBtn: 'AI Architecture & SQL',
      slaNudgeBtn: 'SLA Nudge Scan',
      resetBtn: 'Reset',
      langToggleBtn: 'తెలుగులో చూడండి',

      // 4-Agent Strip
      agent1Title: 'Agent 1: Intake & Triage',
      agent2Title: 'Agent 2: Cost & Priority',
      agent3Title: 'Agent 3: Routing & SLA',
      agent4Title: 'Agent 4: Budget Reconciler',

      // RBAC Tabs
      tabCitizen: '👤 Citizen Portal',
      tabRi: '📋 Revenue Inspector (RI)',
      tabCouncillor: '🏛️ Ward Councillor (52 Wards)',
      tabSectionHead: '🛠️ Section Heads (BOQ & Tech)',
      tabCouncil: '⚖️ Council & Commissioner',
      activeTierLabel: 'Active RBAC Tier:',

      // 5-Stage Strip
      s1Title: 'Stage 1 • Submitted',
      s1Sub: 'AI Triaged & Priced',
      s2Title: 'Stage 2 • Tech Verified',
      s2Sub: 'Section Head BOQ Signed',
      s3Title: 'Stage 3 • Council Approved',
      s3Sub: 'Budget Earmarked',
      s4Title: 'Stage 4 • Work Order',
      s4Sub: 'Contractor Executing',
      s5Title: 'Stage 5 • Closed & Paid',
      s5Sub: 'RI Verified 100%',

      // Citizen Portal
      intakeHeading: 'Multimodal Civic Issue Intake (AI Agent 1)',
      intakeSub: 'Submit complaints via live Telugu or English voice recording or text',
      speakIssue: 'Speak Issue',
      stopRecording: 'Stop Recording',
      quickAiTest: 'Quick AI Test:',
      demoDrainTe: '🌊 Telugu Drain Flood',
      demoRoadEn: '🛣️ Pothole Accident Risk',
      demoWaterEn: '💧 Water Pipe Burst',
      idVerifyTitle: '🔐 Citizen Identity Verification',
      idPending: 'Pending Input',
      idVerified: '✅ Verified',
      idFailed: '❌ Validation Failed',
      lblIssueTitle: 'Issue Title',
      phIssueTitle: 'Short summary of civic issue',
      lblCategory: 'Category (Auto-Detect by AI or Select)',
      optAutoDept: '🤖 Auto-Categorize via AI Agent 1',
      lblDesc: 'Detailed Description / Live Voice Transcript',
      phDesc: 'Describe severity, safety hazard, landmarks... or click Speak Issue for live voice transcription.',
      lblAddress: 'Street Address / Landmark',
      phAddress: 'Auto-filled from map pin or enter street',
      lblPhoto: 'Attach Field Photo (Optional)',
      pinLocation: '📍 Pin Location:',
      autoGps: '🛰️ Auto-GPS',
      submitBtn: '🚀 Submit Complaint & Run 4-Agent AI Pipeline',
      mapHeading: '🗺️ Interactive 52-Ward Pin-Dropper & 250m Duplicate Radar',
      mapSub: 'Click anywhere inside Bhimavaram to auto-detect Ward boundary & nearby open tickets',
      traceHeading: 'Latest Multi-Agent Pipeline Execution Trace (JSON)',
      trackerHeading: '📢 Public Transparency Board & Live Ticket Tracker',
      trackerSub: 'Track every ward grievance from submission through BOQ verification, Council approval, Work Order, and completion',
      phSearch: 'Search ticket ID, ward, street...',
      allStages: 'All Stages',

      // RI Dashboard
      riHeading: '📋 Revenue Inspector (RI) Ground Verification & Ward Revenue Context',
      riSub: 'Live AP CDMA Property Tax & Revenue Ward context paired with geo-tagged Before/During/After field inspections',
      riQueueHeading: '🚧 Active Work Orders Requiring Ground Inspection (Stage 4 → 5)',
      riFormHeading: '📸 Log Geo-Tagged Field Inspection',
      lblSelectWo: 'Select Active Work Order Ticket',
      lblPhase: 'Inspection Phase',
      lblCompletion: 'Completion %',
      lblGeoPhoto: 'Geo-Tagged Evidence Photo',
      lblRemarks: 'Field Verification Remarks',
      phRemarks: 'Verify measurement book (MB), material quality, and site progress. Setting 100% closes ticket and releases payment.',
      btnSubmitInsp: '✅ Submit Geo-Tagged Inspection & Update Progress',
      riCardInspector: 'Revenue Inspector & Circle',
      riCardDemand: 'Ward Property Tax Demand',
      riCardColl: 'Cumulative Collection',
      riCardYoy: 'YoY Revenue Growth',
      riNoActive: 'All issued work orders have been completed! Issue a new Work Order from the Council & Commissioner tab.',

      // Councillor Dashboard
      lblSelectWard: 'Select Ward (1–52):',
      councillorMapHeading: '🔥 Ward Grievance Heatmap & Gazette Boundary',
      councillorQueueHeading: '📑 Ward Grievance Queue & Priority Overrides',
      councillorAuditHint: 'Overrides logged to Audit Trail',
      btnBoost10: '⬆️ Recommend +10 Priority',
      btnBoost15: '🚨 Urgent Safety +15',

      // Section Head Dashboard
      shHeading: '🛠️ Section Heads Technical Verification & AP SSR BOQ Workbench',
      shSub: 'Review AI cost estimates, edit Bill of Quantities (BOQ), verify technical feasibility, and forward to Municipal Council',
      shQueueHeading: '📥 Department Ticket Queue (Ranked by AI Priority)',
      boqHeading: '📐 Interactive AP SSR 2026–27 BOQ & Feasibility Editor',
      boqHint: 'Select any Stage 1 (Submitted) ticket from the queue to review or edit BOQ',
      addBoqRow: '+ Add SSR Item',
      btnVerifyForward: '✅ Sign Off Technical Verification & Forward to Municipal Council (Stage 1 → 2)',
      allDepts: 'All Depts',

      // Council & Commissioner Dashboard
      budgetMatcherHeading: '⚖️ Live Budget Matcher (FY 2026–27)',
      budgetMatcherSub: 'Real-time gauge comparing Base Spent + Committed + Proposed Works vs. ₹68.50 Cr Allocation',
      yoyHeading: '📊 Year-over-Year (YoY) Budget vs. Actual Spending Analytics',
      yoySub: 'Multi-year municipal fiscal discipline (FY 2022–23 to FY 2026–27, in ₹ Crores)',
      allDeptsCombined: 'All Departments Combined',
      approvalQueueHeading: '🏛️ Council Approval Queue (Stage 2 → 3)',
      approvalQueueSub: 'Verified BOQ + Live Budget Check',
      woQueueHeading: '📜 One-Click Work Order Issuance (Stage 3 → 4)',
      woQueueSub: 'Auto-Generates Official WO ID',
      auditHeading: '🧾 Immutable Governance & Budget Audit Log',
      auditSub: 'Every state transition, BOQ edit, priority override, and budget commitment recorded chronologically',
      btnCouncilApprove: '🏛️ Grant Municipal Council Approval & Earmark Funds (Stage 2 → 3)',
      btnIssueWo: '📜 Issue Work Order',
      btnCert: '📄 Certificate',

      // KPIs & Charts
      kpiBudget: 'FY 2026–27 Total Budget',
      kpiCommitted: 'Total Committed & Spent',
      kpiProposed: 'Proposed Pipeline (Pending)',
      kpiRemaining: 'Available Remaining Budget',
      kpiCritical: 'Critical Priority Works (≥80)',
      chartCommitted: 'Base Spent + Committed (Cr)',
      chartProposed: 'Proposed Pending Approval (Cr)',
      chartRemaining: 'Available Remaining (Cr)',
      chartAlloc: 'Allocated Budget (₹ Cr)',
      chartActual: 'Actual / Committed Spend (₹ Cr)',

      // Stages & Departments
      stages: {
        SUBMITTED: 'Submitted (AI Triaged)',
        TECH_VERIFIED: 'Technical Verification',
        COUNCIL_APPROVED: 'Council Approved',
        WORK_ORDER_ISSUED: 'Work Order Issued',
        EXECUTION_CLOSED: 'Executed & Closed'
      },
      depts: {
        ROADS: 'Roads & Buildings',
        WATER_SUPPLY: 'Water Supply',
        SANITATION: 'Sanitation',
        STREETLIGHTS: 'Streetlights',
        DRAINAGE: 'Drainage'
      },
      roles: {
        CITIZEN: 'CITIZEN',
        REVENUE_INSPECTOR: 'REVENUE INSPECTOR',
        WARD_COUNCILLOR: 'WARD COUNCILLOR',
        SECTION_HEAD: 'SECTION HEAD',
        COUNCIL_COMMISSIONER: 'COUNCIL & COMMISSIONER'
      }
    },

    te: {
      appTitle: 'భీమవరం మల్టీ-ఏజెంట్ వార్డు గవర్నెన్స్ & పౌర ఫిర్యాదుల AI పోర్టల్',
      appSubtitle: 'భీమవరం పురపాలక సంఘం — 4-ఏజెంట్ AI ఫిర్యాదుల నిర్వహణ, AP SSR అంచనా, 5-దశల ఆమోద ప్రక్రియ & బడ్జెట్ సమన్వయ వేదిక (FY 2026–27)',
      wardsBadge: '52 వార్డులు • ULB 88',
      liveApi: '● లైవ్ Node.js API',
      localSync: '● లోకల్ సింక్',
      mainPortal: 'ప్రధాన పోర్టల్',
      archSqlBtn: 'AI ఆర్కిటెక్చర్ & SQL',
      slaNudgeBtn: 'SLA రిమైండర్ స్కాన్',
      resetBtn: 'రీసెట్',
      langToggleBtn: 'Switch to English',

      // 4-Agent Strip
      agent1Title: 'ఏజెంట్ 1: ఫిర్యాదు స్వీకరణ & విభజన',
      agent2Title: 'ఏజెంట్ 2: వ్యయ అంచనా & ప్రాధాన్యత',
      agent3Title: 'ఏజెంట్ 3: శాఖా రూటింగ్ & SLA',
      agent4Title: 'ఏజెంట్ 4: బడ్జెట్ సమన్వయం',

      // RBAC Tabs
      tabCitizen: '👤 పౌర పోర్టల్ (Citizen)',
      tabRi: '📋 రెవెన్యూ ఇన్‌స్పెక్టర్ (RI)',
      tabCouncillor: '🏛️ వార్డు కౌన్సిలర్ (52 వార్డులు)',
      tabSectionHead: '🛠️ విభాగాధిపతులు (BOQ & టెక్)',
      tabCouncil: '⚖️ మున్సిపల్ కౌన్సిల్ & కమిషనర్',
      activeTierLabel: 'ప్రస్తుత అధికారి స్థాయి:',

      // 5-Stage Strip
      s1Title: 'దశ 1 • నమోదు (Submitted)',
      s1Sub: 'AI విశ్లేషణ & వ్యయ అంచనా',
      s2Title: 'దశ 2 • సాంకేతిక ధృవీకరణ',
      s2Sub: 'విభాగాధిపతి BOQ ఆమోదం',
      s3Title: 'దశ 3 • కౌన్సిల్ ఆమోదం',
      s3Sub: 'బడ్జెట్ కేటాయింపు పూర్తి',
      s4Title: 'దశ 4 • వర్క్ ఆర్డర్ జారీ',
      s4Sub: 'కాంట్రాక్టర్ పనులు అమలు',
      s5Title: 'దశ 5 • పూర్తి & చెల్లింపు',
      s5Sub: 'RI 100% ధృవీకరణ',

      // Citizen Portal
      intakeHeading: 'మల్టీమోడల్ పౌర ఫిర్యాదు నమోదు (AI ఏజెంట్ 1)',
      intakeSub: 'తెలుగు లేదా ఇంగ్లీషులో వాయిస్ రికార్డింగ్ లేదా టెక్స్ట్ ద్వారా ఫిర్యాదు నమోదు చేయండి',
      speakIssue: 'మాట్లాడి నమోదు చేయండి',
      stopRecording: 'రికార్డింగ్ ఆపండి',
      quickAiTest: 'త్వరిత AI పరీక్ష:',
      demoDrainTe: '🌊 తెలుగు డ్రైనేజీ వరద',
      demoRoadEn: '🛣️ రోడ్డు గుంతల ప్రమాదం',
      demoWaterEn: '💧 మంచినీటి పైపు లీకేజీ',
      idVerifyTitle: '🔐 పౌర గుర్తింపు ధృవీకరణ (Identity Verification)',
      idPending: 'వివరాలు నమోదు చేయండి',
      idVerified: '✅ ధృవీకరించబడింది',
      idFailed: '❌ ధృవీకరణ విఫలమైంది',
      lblIssueTitle: 'ఫిర్యాదు శీర్షిక (Issue Title)',
      phIssueTitle: 'సమస్య సంక్షిప్త వివరణ నమోదు చేయండి',
      lblCategory: 'విభాగం (AI స్వయంచాలక గుర్తింపు లేదా ఎంచుకోండి)',
      optAutoDept: '🤖 AI ఏజెంట్ 1 ద్వారా స్వయంచాలకంగా గుర్తించండి',
      lblDesc: 'పూర్తి వివరణ / లైవ్ వాయిస్ ట్రాన్స్‌క్రిప్ట్',
      phDesc: 'సమస్య తీవ్రత, ప్రదేశం, ప్రమాదం వివరించండి... లేదా మైక్ నొక్కి తెలుగులో మాట్లాడండి.',
      lblAddress: 'వీధి చిరునామా / ల్యాండ్‌మార్క్',
      phAddress: 'మ్యాప్ పిన్ నుండి స్వయంచాలకంగా వస్తుంది లేదా చిరునామా రాయండి',
      lblPhoto: 'క్షేత్రస్థాయి ఫోటో జతచేయండి (ఐచ్ఛికం)',
      pinLocation: '📍 ఎంచుకున్న ప్రదేశం:',
      autoGps: '🛰️ ఆటో-GPS',
      submitBtn: '🚀 ఫిర్యాదు నమోదు చేసి 4-ఏజెంట్ AI పైప్‌లైన్ నడపండి',
      mapHeading: '🗺️ 52 వార్డుల ఇంటరాక్టివ్ మ్యాప్ పిన్ & 250మీ డూప్లికేట్ రాడార్',
      mapSub: 'భీమవరం మ్యాప్‌పై ఎక్కడైనా క్లిక్ చేసి వార్డు సరిహద్దు & సమీప ఫిర్యాదులను గుర్తించండి',
      traceHeading: 'తాజా 4-ఏజెంట్ AI పైప్‌లైన్ ఫలితాలు (JSON)',
      trackerHeading: '📢 ప్రజా పారదర్శకత బోర్డు & లైవ్ ఫిర్యాదు ట్రాకర్',
      trackerSub: 'ఫిర్యాదు నమోదు నుండి BOQ ధృవీకరణ, కౌన్సిల్ ఆమోదం, వర్క్ ఆర్డర్ మరియు పూర్తి వరకు ప్రత్యక్ష స్థితిని చూడండి',
      phSearch: 'టికెట్ నంబర్, వార్డు, వీధి వెతకండి...',
      allStages: 'అన్ని దశలు',

      // RI Dashboard
      riHeading: '📋 రెవెన్యూ ఇన్‌స్పెక్టర్ (RI) క్షేత్రస్థాయి తనిఖీ & వార్డు రెవెన్యూ సమాచారం',
      riSub: 'AP CDMA ఆస్తి పన్ను వసూళ్ల వివరాలతో పాటు పనులకు ముందు/మధ్యలో/తర్వాత జియో-ట్యాగ్ ఫోటో తనిఖీలు',
      riQueueHeading: '🚧 క్షేత్రస్థాయి తనిఖీ అవసరమైన యాక్టివ్ వర్క్ ఆర్డర్లు (దశ 4 → 5)',
      riFormHeading: '📸 జియో-ట్యాగ్ క్షేత్రస్థాయి తనిఖీ నమోదు',
      lblSelectWo: 'యాక్టివ్ వర్క్ ఆర్డర్ టికెట్ ఎంచుకోండి',
      lblPhase: 'తనిఖీ దశ (Phase)',
      lblCompletion: 'పని పూర్తయిన శాతం',
      lblGeoPhoto: 'జియో-ట్యాగ్ ఆధార ఫోటో',
      lblRemarks: 'క్షేత్రస్థాయి తనిఖీ నివేదిక',
      phRemarks: 'మెజర్‌మెంట్ బుక్ (MB), నాణ్యత మరియు పురోగతిని నమోదు చేయండి. 100% సెట్ చేస్తే పని పూర్తయి చెల్లింపు విడుదలవుతుంది.',
      btnSubmitInsp: '✅ జియో-ట్యాగ్ తనిఖీ నమోదు & పురోగతి అప్‌డేట్ చేయండి',
      riCardInspector: 'రెవెన్యూ ఇన్‌స్పెక్టర్ & సర్కిల్',
      riCardDemand: 'వార్డు ఆస్తి పన్ను డిమాండ్',
      riCardColl: 'మొత్తం వసూళ్లు (Collection)',
      riCardYoy: 'వార్షిక రెవెన్యూ వృద్ధి (YoY)',
      riNoActive: 'జారీ చేసిన అన్ని వర్క్ ఆర్డర్లు పూర్తయ్యాయి! కౌన్సిల్ ట్యాబ్ నుండి కొత్త వర్క్ ఆర్డర్ జారీ చేయండి.',

      // Councillor Dashboard
      lblSelectWard: 'వార్డు ఎంచుకోండి (1–52):',
      councillorMapHeading: '🔥 వార్డు ఫిర్యాదుల హీట్‌మ్యాప్ & గెజిట్ సరిహద్దు',
      councillorQueueHeading: '📑 వార్డు ఫిర్యాదుల జాబితా & ప్రాధాన్యత సిఫార్సులు',
      councillorAuditHint: 'అన్ని మార్పులు ఆడిట్ లాగ్‌లో నమోదవుతాయి',
      btnBoost10: '⬆️ +10 ప్రాధాన్యత సిఫార్సు',
      btnBoost15: '🚨 అత్యవసర భద్రత +15',

      // Section Head Dashboard
      shHeading: '🛠️ విభాగాధిపతుల సాంకేతిక ధృవీకరణ & AP SSR BOQ ఎడిటర్',
      shSub: 'AI వ్యయ అంచనాలను పరిశీలించి, BOQ పరిమాణాలు సవరించి, సాంకేతిక ఆమోదంతో మున్సిపల్ కౌన్సిల్‌కు పంపండి',
      shQueueHeading: '📥 విభాగపు ఫిర్యాదుల జాబితా (AI ప్రాధాన్యత క్రమంలో)',
      boqHeading: '📐 ఇంటరాక్టివ్ AP SSR 2026–27 BOQ & సాంకేతిక ఎడిటర్',
      boqHint: 'BOQ పరిశీలించడానికి లేదా సవరించడానికి ఎడమ జాబితా నుండి దశ 1 టికెట్ ఎంచుకోండి',
      addBoqRow: '+ కొత్త SSR అంశం చేర్చండి',
      btnVerifyForward: '✅ సాంకేతిక ధృవీకరణ పూర్తి చేసి కౌన్సిల్‌కు పంపండి (దశ 1 → 2)',
      allDepts: 'అన్ని విభాగాలు',

      // Council & Commissioner Dashboard
      budgetMatcherHeading: '⚖️ లైవ్ బడ్జెట్ మ్యాచర్ (FY 2026–27)',
      budgetMatcherSub: 'మొత్తం ₹68.50 కోట్ల బడ్జెట్‌తో ఖర్చు + ఆమోదించిన పనులు + ప్రతిపాదిత పనుల ప్రత్యక్ష పోలిక',
      yoyHeading: '📊 సంవత్సరాల వారీగా (YoY) బడ్జెట్ vs. వాస్తవ వ్యయ విశ్లేషణ',
      yoySub: 'బహుళ-సంవత్సరాల పురపాలక ఆర్థిక గణాంకాలు (FY 2022–23 నుండి FY 2026–27, ₹ కోట్లలో)',
      allDeptsCombined: 'అన్ని విభాగాలు కలిపి',
      approvalQueueHeading: '🏛️ మున్సిపల్ కౌన్సిల్ ఆమోద జాబితా (దశ 2 → 3)',
      approvalQueueSub: 'ధృవీకరించిన BOQ + లైవ్ బడ్జెట్ పరిశీలన',
      woQueueHeading: '📜 ఒకే క్లిక్ వర్క్ ఆర్డర్ జారీ (దశ 3 → 4)',
      woQueueSub: 'అధికారిక డిజిటల్ వర్క్ ఆర్డర్ ID రూపొందిస్తుంది',
      auditHeading: '🧾 మార్పులేని పరిపాలనా & బడ్జెట్ ఆడిట్ లాగ్',
      auditSub: 'ప్రతి దశ మార్పు, BOQ సవరణ, ప్రాధాన్యత సిఫార్సు మరియు బడ్జెట్ కేటాయింపు పూర్తి రికార్డు',
      btnCouncilApprove: '🏛️ కౌన్సిల్ ఆమోదం తెలిపి నిధులు కేటాయించండి (దశ 2 → 3)',
      btnIssueWo: '📜 వర్క్ ఆర్డర్ జారీ',
      btnCert: '📄 సర్టిఫికేట్',

      // KPIs & Charts
      kpiBudget: 'FY 2026–27 మొత్తం బడ్జెట్',
      kpiCommitted: 'మొత్తం ఖర్చు & కేటాయింపు',
      kpiProposed: 'ప్రతిపాదిత పనులు (పెండింగ్)',
      kpiRemaining: 'అందుబాటులో ఉన్న బడ్జెట్',
      kpiCritical: 'అత్యవసర పనులు (ప్రాధాన్యత ≥80)',
      chartCommitted: 'ఖర్చు & ఆమోదించినవి (కోట్లు)',
      chartProposed: 'ప్రతిపాదిత పెండింగ్ (కోట్లు)',
      chartRemaining: 'అందుబాటులో ఉన్న నిధులు (కోట్లు)',
      chartAlloc: 'కేటాయించిన బడ్జెట్ (₹ కోట్లు)',
      chartActual: 'వాస్తవ / కేటాయించిన వ్యయం (₹ కోట్లు)',

      // Stages & Departments
      stages: {
        SUBMITTED: 'నమోదు (AI విశ్లేషణ)',
        TECH_VERIFIED: 'సాంకేతిక ధృవీకరణ',
        COUNCIL_APPROVED: 'కౌన్సిల్ ఆమోదం',
        WORK_ORDER_ISSUED: 'వర్క్ ఆర్డర్ జారీ',
        EXECUTION_CLOSED: 'పూర్తయింది & చెల్లింపు'
      },
      depts: {
        ROADS: 'రోడ్లు & భవనాలు',
        WATER_SUPPLY: 'మంచినీటి సరఫరా',
        SANITATION: 'పారిశుధ్యం',
        STREETLIGHTS: 'వీధి దీపాలు',
        DRAINAGE: 'డ్రైనేజీ'
      },
      roles: {
        CITIZEN: 'పౌరులు (CITIZEN)',
        REVENUE_INSPECTOR: 'రెవెన్యూ ఇన్‌స్పెక్టర్ (RI)',
        WARD_COUNCILLOR: 'వార్డు కౌన్సిలర్',
        SECTION_HEAD: 'విభాగాధిపతి (SECTION HEAD)',
        COUNCIL_COMMISSIONER: 'కౌన్సిల్ & కమిషనర్'
      }
    }
  };

  let currentLang = 'te'; // Default bilingual toggle supports instant switch; restored from localStorage
  try {
    const saved = localStorage.getItem('bvrm_gov_lang');
    if (saved === 'en' || saved === 'te') currentLang = saved;
  } catch (e) {}

  function t(key) {
    const langObj = DICT[currentLang] || DICT.en;
    return langObj[key] !== undefined ? langObj[key] : (DICT.en[key] !== undefined ? DICT.en[key] : key);
  }

  function tNested(group, subkey) {
    const langObj = DICT[currentLang] || DICT.en;
    if (langObj[group] && langObj[group][subkey]) return langObj[group][subkey];
    if (DICT.en[group] && DICT.en[group][subkey]) return DICT.en[group][subkey];
    return subkey;
  }

  function applyStaticTranslations() {
    document.documentElement.lang = currentLang;
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (key) el.textContent = t(key);
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (key) el.setAttribute('placeholder', t(key));
    });
    const voiceSel = document.getElementById('voiceLangSelect');
    if (voiceSel) voiceSel.value = currentLang === 'te' ? 'te-IN' : 'en-IN';
  }

  function setLang(lang) {
    currentLang = lang === 'te' ? 'te' : 'en';
    try { localStorage.setItem('bvrm_gov_lang', currentLang); } catch (e) {}
    applyStaticTranslations();
    window.dispatchEvent(new CustomEvent('govlangchanged', { detail: { lang: currentLang } }));
  }

  function toggleLang() {
    setLang(currentLang === 'te' ? 'en' : 'te');
  }

  root.CivicI18n = {
    getLang: () => currentLang,
    setLang,
    toggleLang,
    t,
    tNested,
    applyStaticTranslations
  };
})(typeof window !== 'undefined' ? window : this);
