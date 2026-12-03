// West Godavari District — DSR-2018 (DMG GoAP / APSAC) Extracted Thematic GIS Maps & Interactive Vector Layers
// Source: District Survey Report - 2018, West Godavari District, Andhra Pradesh (108 Pages, 26 APSAC/GSI/NRSC Maps)

(function () {
  // Exact geographic reference corners for Erstwhile West Godavari District polygon (48 mandals, 8,506 sq km)
  // Used to linearly geo-reference APSAC thematic map frames onto Leaflet WGS84 coordinates
  var LNG_MIN = 80.865, LNG_MAX = 81.855;
  var LAT_MIN = 16.314, LAT_MAX = 17.648;

  function calcBounds(uL, uR, vT, vB) {
    var dLng = (LNG_MAX - LNG_MIN) / (uR - uL);
    var west = +(LNG_MIN - uL * dLng).toFixed(4);
    var east = +(LNG_MAX + (1 - uR) * dLng).toFixed(4);
    var dLat = (LAT_MAX - LAT_MIN) / (vB - vT);
    var north = +(LAT_MAX + vT * dLat).toFixed(4);
    var south = +(LAT_MIN - (1 - vB) * dLat).toFixed(4);
    return [[south, west], [north, east]];
  }

  var DELTA_VIEW = [[16.32, 81.28], [16.93, 81.87]];
  var ERSTWHILE_VIEW = [[16.30, 80.82], [17.66, 81.90]];
  var COASTAL_VIEW = [[16.30, 81.52], [16.48, 81.76]];

  window.WG_DSR_CATEGORIES = [
    { id: 'all',     labelTe: 'అన్నీ (25 మ్యాప్‌లు)',        labelEn: 'All Maps (25)' },
    { id: 'water',   labelTe: '💧 జలవనరులు & డ్రైనేజ్',     labelEn: 'Water & Drainage' },
    { id: 'climate', labelTe: '🌧️ వాతావరణం & తీరం',         labelEn: 'Climate & Coast' },
    { id: 'agri',    labelTe: '🌾 వ్యవసాయం & ఆక్వా',         labelEn: 'Agriculture & Aqua' },
    { id: 'geo',     labelTe: '🪨 భూగర్భశాస్త్రం & భూగర్భజలం', labelEn: 'Geology & Groundwater' },
    { id: 'admin',   labelTe: '🏛️ పరిపాలన, రవాణా & పర్యాటకం', labelEn: 'Admin, Transport & Tourism' }
  ];

  window.WG_DSR_THEMATIC_MAPS = [
    {
      id: 'fig01_admin',
      figNo: 'Fig. 1',
      pageNo: 3,
      category: 'admin',
      titleTe: 'పరిపాలనా సరిహద్దుల పటం (Administrative Map)',
      titleEn: 'Administrative Boundaries of West Godavari District',
      source: 'APSAC — DSR-2018 (Page 3)',
      image: 'assets/dsr_maps/fig01_admin_boundaries.jpg',
      bounds: calcBounds(0.148, 0.848, 0.055, 0.945),
      fitBounds: ERSTWHILE_VIEW,
      overlayable: true,
      summaryTe: 'ఉమ్మడి పశ్చిమ గోదావరి జిల్లా 48 మండలాల సరిహద్దులు, రైల్వే లైన్లు, జాతీయ & రాష్ట్ర రహదారులు.',
      stats: ['8,506 చ.కి.మీ (ఉమ్మడి)', '48 మండలాలు (2018)', '20 ప్రస్తుత డెల్టా మండలాలు'],
      relatedMode: 'divisions'
    },
    {
      id: 'fig02_drainage',
      figNo: 'Fig. 2',
      pageNo: 6,
      category: 'water',
      titleTe: 'డ్రైనేజ్ & ఉపరితల జలవనరుల పటం',
      titleEn: 'Drainage and Surface Waterbodies Map',
      source: 'APSAC — DSR-2018 (Page 6)',
      image: 'assets/dsr_maps/fig02_drainage_waterbodies.jpg',
      bounds: calcBounds(0.030, 0.985, 0.018, 0.942),
      fitBounds: DELTA_VIEW,
      overlayable: true,
      summaryTe: 'గోదావరి, యెర్రకాలువ, తమ్మిలేరు, కొల్లేరు సరస్సు, పోలవరం కుడి కాలువ, ఏలూరు కాలువ & డెల్టా కాలువల నెట్‌వర్క్.',
      stats: ['5 ప్రధాన రిజర్వాయర్లు', 'కొల్లేరు సరస్సు', 'గోదావరి పశ్చిమ డెల్టా కాలువలు'],
      relatedMode: 'basins'
    },
    {
      id: 'fig03_aws',
      figNo: 'Fig. 3',
      pageNo: 8,
      category: 'climate',
      titleTe: 'ఆటోమేటిక్ వెదర్ స్టేషన్లు (AWS) పటం',
      titleEn: 'Distribution of Automatic Weather Stations (AWS)',
      source: 'APSDPS / APSAC — DSR-2018 (Page 8)',
      image: 'assets/dsr_maps/fig03_aws_weather_stations.jpg',
      bounds: calcBounds(0.265, 0.735, 0.060, 0.935),
      fitBounds: DELTA_VIEW,
      overlayable: true,
      summaryTe: 'జిల్లా అంతటా APSDPS ఏర్పాటు చేసిన ఆటోమేటిక్ వెదర్ స్టేషన్ల (AWS) భౌగోళిక విస్తరణ.',
      stats: ['APSDPS నెట్‌వర్క్', 'రియల్-టైమ్ వర్షపాతం', 'ఉష్ణోగ్రత & తేమ పర్యవేక్షణ'],
      relatedMode: 'rainfall'
    },
    {
      id: 'fig04_rainfall',
      figNo: 'Fig. 4',
      pageNo: 12,
      category: 'climate',
      titleTe: 'వర్షపాత ఐసోహైట్స్ (Isohytes) GIS పటం',
      titleEn: 'Isohytes / Rainfall Distribution Map (867–1,933 mm)',
      source: 'APSAC — DSR-2018 (Page 12 & Table 1)',
      image: 'assets/dsr_maps/fig04_rainfall_isohytes.jpg',
      bounds: calcBounds(0.035, 0.945, 0.050, 0.930),
      fitBounds: DELTA_VIEW,
      overlayable: true,
      summaryTe: 'మండలాల వారీగా వార్షిక సగటు వర్షపాత సమరేఖలు (867 నుండి 1,933 మి.మీ). నరసాపురం 1,163.5 మి.మీ, పాలకొల్లు 1,152 మి.మీ.',
      stats: ['867–1,933 మి.మీ పరిధి', 'నరసాపురం అత్యధికం (1,163.5 మి.మీ)', 'భీమవరం 1,066.0 మి.మీ'],
      relatedMode: 'rainfall'
    },
    {
      id: 'fig05_transport',
      figNo: 'Fig. 5',
      pageNo: 14,
      category: 'admin',
      titleTe: 'రవాణా నెట్‌వర్క్ (రోడ్లు, రైల్వే & పోర్ట్) పటం',
      titleEn: 'Transport Network Map (NH, SH, R&B, PR, Rail, Seaport)',
      source: 'APSAC — DSR-2018 (Page 14)',
      image: 'assets/dsr_maps/fig05_transport_network.jpg',
      bounds: calcBounds(0.025, 0.972, 0.024, 0.942),
      fitBounds: DELTA_VIEW,
      overlayable: true,
      summaryTe: 'NH-16, NH-165, NH-216 జాతీయ రహదారులు, రాష్ట్ర రహదారులు, భీమవరం–నరసాపురం–నిడదవోలు రైల్వే లైన్లు & నరసాపురం సీపోర్ట్.',
      stats: ['NH-165 & NH-216', 'భీమవరం రైల్వే జంక్షన్', 'నరసాపురం మైనర్ పోర్ట్'],
      relatedMode: 'divisions'
    },
    {
      id: 'fig06_sc_hostels',
      figNo: 'Fig. 6',
      pageNo: 16,
      category: 'admin',
      titleTe: 'SC జనాభా & హాస్టళ్ళు / గురుకుల పాఠశాలల పటం',
      titleEn: 'Mandal-wise SC Population, Hostels & Residential Schools',
      source: 'APSAC — DSR-2018 (Page 16)',
      image: 'assets/dsr_maps/fig06_sc_population_hostels.jpg',
      bounds: calcBounds(0.025, 0.960, 0.050, 0.950),
      fitBounds: DELTA_VIEW,
      overlayable: true,
      summaryTe: 'అసెంబ్లీ & మండలాల వారీగా SC జనాభా శాతం (1%–40%) మరియు బాలుర/బాలికల సంక్షేమ హాస్టళ్ళు, గురుకుల విద్యాలయాల మ్యాప్.',
      stats: ['SC జనాభా 1–40%', 'మండలాల వారీ హాస్టళ్ళు', 'గురుకుల జూనియర్ కళాశాలలు'],
      relatedMode: 'divisions'
    },
    {
      id: 'fig07_tourist',
      figNo: 'Fig. 7',
      pageNo: 21,
      category: 'admin',
      titleTe: 'పర్యాటక ప్రదేశాల పటం (Tourist Map)',
      titleEn: 'Tourist Map of West Godavari District',
      source: 'APSAC — DSR-2018 (Page 21)',
      image: 'assets/dsr_maps/fig07_tourist_map.jpg',
      bounds: calcBounds(0.265, 0.735, 0.060, 0.935),
      fitBounds: DELTA_VIEW,
      overlayable: true,
      summaryTe: 'పంచారామ క్షేత్రాలు (సోమారామం-భీమవరం, క్షీరారామం-పాలకొల్లు), ద్వారకా తిరుమల, కొల్లేరు పక్షుల అభయారణ్యం, పేరుపాలెం బీచ్.',
      stats: ['2 పంచారామ క్షేత్రాలు', 'కొల్లేరు పక్షుల కేంద్రం', 'పేరుపాలెం సముద్ర తీరం'],
      relatedMode: 'divisions'
    },
    {
      id: 'fig08_lulc',
      figNo: 'Fig. 8',
      pageNo: 24,
      category: 'agri',
      titleTe: 'భూ వినియోగం / భూ కవర్ (LULC 2015–16) పటం',
      titleEn: 'Land Use / Land Cover (LULC) Map 2015–16',
      source: 'APSAC / NRSC — DSR-2018 (Page 24 & Table 2.1)',
      image: 'assets/dsr_maps/fig08_lulc_2015_16.jpg',
      bounds: calcBounds(0.326, 0.980, 0.018, 0.986),
      fitBounds: DELTA_VIEW,
      overlayable: true,
      summaryTe: 'వ్యవసాయ భూమి 6,166.56 చ.కి.మీ, అటవీ 1,354.41 చ.కి.మీ, నివాస ప్రాంతాలు 533.43 చ.కి.మీ, జలాశయాలు 310.75 చ.కి.మీ, చిత్తడి నేలలు 251.43 చ.కి.మీ.',
      stats: ['వ్యవసాయం 6,166.6 చ.కి.మీ', 'అడవులు 1,354.4 చ.కి.మీ', 'నివాస ప్రాంతం 533.4 చ.కి.మీ'],
      relatedMode: 'aquaculture'
    },
    {
      id: 'fig09_slope',
      figNo: 'Fig. 9',
      pageNo: 39,
      category: 'geo',
      titleTe: 'భూ వాలు (General Slope) GIS పటం',
      titleEn: 'General Slope Map (7 Classes — Carto DEM)',
      source: 'APSAC — DSR-2018 (Page 39)',
      image: 'assets/dsr_maps/fig09_general_slope.jpg',
      bounds: calcBounds(0.264, 0.736, 0.060, 0.935),
      fitBounds: ERSTWHILE_VIEW,
      overlayable: true,
      summaryTe: 'Carto DEM ఆధారంగా 7 భూ వాలు తరగతులు: డెల్టా ప్రాంతం మొత్తం సమతలంగా (Class 1: Nearly Level) ఉండగా, ఉత్తర ఏజెన్సీలో ఏటవాలు కొండలు.',
      stats: ['7 వాలు తరగతులు', 'డెల్టా: సమతల భూమి', 'Carto DEM ఉపగ్రహ డేటా'],
      relatedMode: 'soils'
    },
    {
      id: 'fig10_dem',
      figNo: 'Fig. 10',
      pageNo: 40,
      category: 'geo',
      titleTe: 'డిజిటల్ ఎలివేషన్ మోడల్ (DEM + LISS-IV) పటం',
      titleEn: 'Digital Elevation Model (DEM + IRS-P6 LISS IV Merged)',
      source: 'APSAC — DSR-2018 (Page 40)',
      image: 'assets/dsr_maps/fig10_dem_elevation.jpg',
      bounds: calcBounds(0.055, 0.942, 0.068, 0.930),
      fitBounds: ERSTWHILE_VIEW,
      overlayable: true,
      summaryTe: 'IRS-P6 LISS-IV & Carto DEM (2015-16) విలీన ఉపగ్రహ ఎత్తుపల్లాల చిత్రం — పచ్చని డెల్టా మైదానం మరియు ఉత్తర తూర్పు కనుమల స్పష్టత.',
      stats: ['IRS-P6 LISS-IV', 'Carto DEM 2015–16', '3D ఎత్తుపల్లాల ఉపగ్రహ చిత్రం'],
      relatedMode: 'soils'
    },
    {
      id: 'fig11_forest',
      figNo: 'Fig. 11',
      pageNo: 41,
      category: 'agri',
      titleTe: 'అటవీ విస్తీర్ణం (Forest Cover 2015–16) పటం',
      titleEn: 'Forest Cover Map 2015–16 (IRS R2 LISS III)',
      source: 'APSAC — DSR-2018 (Page 41 & Table 2.2)',
      image: 'assets/dsr_maps/fig11_forest_cover.jpg',
      bounds: calcBounds(0.025, 0.840, 0.024, 0.985),
      fitBounds: ERSTWHILE_VIEW,
      overlayable: true,
      summaryTe: 'మొత్తం అటవీ విస్తీర్ణం 1,375.11 చ.కి.మీ (16.17%). దట్టమైన అడవులు, ఓపెన్ ఫారెస్ట్ మరియు తీరప్రాంత మడ అడవులు (Mangroves).',
      stats: ['1,375.11 చ.కి.మీ (16.17%)', 'తీర మడ అడవులు', 'IRS R2 LISS-III డేటా'],
      relatedMode: 'soils'
    },
    {
      id: 'fig12_kharif_multi',
      figNo: 'Fig. 12',
      pageNo: 44,
      category: 'agri',
      titleTe: 'ఖరీఫ్ 2017 వరి నాట్ల తేదీల ఉపగ్రహ తులనాత్మక పటం',
      titleEn: 'Multi-Temporal RGB, Kharif 2017 Rice Area & Transplantation Dates',
      source: 'APSAC — DSR-2018 (Page 44)',
      image: 'assets/dsr_maps/fig12_kharif_rice_transplantation.jpg',
      bounds: ERSTWHILE_VIEW,
      fitBounds: ERSTWHILE_VIEW,
      overlayable: false,
      summaryTe: 'జూన్ 29 నుండి సెప్టెంబర్ 9, 2017 వరకు వరి నాట్ల తేదీల వారీగా బహుళ-కాలిక ఉపగ్రహ విశ్లేషణ (3-ప్యానెల్ పోలిక).',
      stats: ['3-ప్యానెల్ ఉపగ్రహ చిత్రం', 'జూన్–సెప్టెంబర్ నాట్లు', 'ఖరీఫ్ 2017 విశ్లేషణ'],
      relatedMode: 'aquaculture'
    },
    {
      id: 'fig13_kharif_paddy',
      figNo: 'Fig. 13',
      pageNo: 45,
      category: 'agri',
      titleTe: 'ఖరీఫ్ 2016–17 వరి సాగు విస్తీర్ణం పటం',
      titleEn: 'Paddy Cropped Area — Kharif 2016–17 (SAR & Optical)',
      source: 'APSAC — DSR-2018 (Page 45)',
      image: 'assets/dsr_maps/fig13_kharif_paddy_2016_17.jpg',
      bounds: calcBounds(0.260, 0.762, 0.080, 0.962),
      fitBounds: DELTA_VIEW,
      overlayable: true,
      summaryTe: 'Sentinel-1A SAR ఉపగ్రహ అంచనా ప్రకారం 2,29,136 హెక్టార్లు (ఆప్టికల్ 2,18,836 హెక్టార్లు) ఖరీఫ్ వరి సాగు ప్రాంతం.',
      stats: ['2,29,136 హెక్టార్లు (SAR)', '2,18,836 హెక్టార్లు (Optical)', 'డెల్టా ధాన్యాగారం'],
      relatedMode: 'aquaculture'
    },
    {
      id: 'fig14_rabi_rice',
      figNo: 'Fig. 14',
      pageNo: 46,
      category: 'agri',
      titleTe: 'రబీ 2016–17 వరి సాగు విస్తీర్ణం పటం',
      titleEn: 'Rabi Rice Acreage Estimation (as on 06 Feb 2017)',
      source: 'APSAC — DSR-2018 (Page 46)',
      image: 'assets/dsr_maps/fig14_rabi_rice_2016_17.jpg',
      bounds: calcBounds(0.316, 0.942, 0.056, 0.972),
      fitBounds: DELTA_VIEW,
      overlayable: true,
      summaryTe: 'ఫిబ్రవరి 2017 ఉపగ్రహ డేటా ప్రకారం గోదావరి డెల్టాలో 1,78,021 హెక్టార్లలో విస్తరించిన రబీ వరి సాగు పటం.',
      stats: ['1,78,021 హెక్టార్లు', 'డెల్టాలో 100% సాగునీరు', 'రిమోట్ సెన్సింగ్ డేటా'],
      relatedMode: 'aquaculture'
    },
    {
      id: 'fig15_soils',
      figNo: 'Fig. 15',
      pageNo: 48,
      category: 'geo',
      titleTe: 'నేల వనరుల (Soil Resources) GIS పటం',
      titleEn: 'Soil Resource Map of West Godavari District',
      source: 'APSAC — DSR-2018 (Page 48 & Table 3.1)',
      image: 'assets/dsr_maps/fig15_soil_resources.jpg',
      bounds: calcBounds(0.092, 0.566, 0.035, 0.968),
      fitBounds: DELTA_VIEW,
      overlayable: true,
      summaryTe: 'సారవంతమైన నల్లరేగడి (Deep Black Clayey), గోదావరి డెల్టా ఒండ్రు నేలలు (26.5%), తీరప్రాంత ఇసుక నేలలు (3.14%), ఎర్ర నేలలు (35.05%).',
      stats: ['నల్లరేగడి & ఒండ్రు నేలలు', 'డెల్టా అత్యంత సారవంతం', 'తీర ఇసుక నేలలు 3.14%'],
      relatedMode: 'soils'
    },
    {
      id: 'fig16_aquaculture',
      figNo: 'Fig. 16',
      pageNo: 55,
      category: 'agri',
      titleTe: 'ఆక్వాకల్చర్ (చేపలు & రొయ్యల చెరువుల) GIS పటం',
      titleEn: 'Aquaculture Distribution Map (52,841 ha Active + 15,482 ha Abandoned)',
      source: 'APSAC — DSR-2018 (Page 55 & Table 4.1)',
      image: 'assets/dsr_maps/fig16_aquaculture_distribution.jpg',
      bounds: [[16.275, 80.965], [16.960, 81.862]],
      fitBounds: DELTA_VIEW,
      overlayable: true,
      summaryTe: 'భీమవరం (12,129 హె.), ఆకివీడు (6,339 హె.), మొగల్తూరు (4,677 హె.), నరసాపురం (4,566 హె.), కాళ్ళ (2,602 హె.) ఆక్వా జోన్ల పూర్తి మ్యాపింగ్.',
      stats: ['52,841 హె. యాక్టివ్ ఆక్వా', 'భీమవరం #1 (12,129 హె.)', '15,482 హె. పాత/పొటెన్షియల్'],
      relatedMode: 'aquaculture'
    },
    {
      id: 'fig17_shoreline',
      figNo: 'Fig. 17',
      pageNo: 59,
      category: 'climate',
      titleTe: 'సముద్ర తీర కోత & పెరుగుదల (Shoreline Erosion/Accretion) పటం',
      titleEn: 'Shoreline Change Erosion / Accretion Map (22.81 km Coast)',
      source: 'APSAC Coastal Studies — DSR-2018 (Page 59 & Table 4.2)',
      image: 'assets/dsr_maps/fig17_shoreline_erosion_accretion.jpg',
      bounds: [[16.287, 81.530], [16.486, 81.756]],
      fitBounds: COASTAL_VIEW,
      overlayable: true,
      summaryTe: 'మొగల్తూరు–నరసాపురం 22.81 కి.మీ తీరప్రాంత ఉపగ్రహ అధ్యయనం: అధిక కోత 7.09 కి.మీ (31.1%), అధిక పెరుగుదల 7.10 కి.మీ (31.1%), స్థిర తీరం 1.90 కి.మీ.',
      stats: ['22.81 కి.మీ తీరరేఖ', 'అధిక కోత 7.09 కి.మీ', 'అధిక పెరుగుదల 7.10 కి.మీ'],
      relatedMode: 'shoreline'
    },
    {
      id: 'fig18_basins',
      figNo: 'Fig. 18',
      pageNo: 61,
      category: 'water',
      titleTe: 'నదీ పరివాహక ప్రాంతాల (River Basins) GIS పటం',
      titleEn: 'River Basins Map (9 Hydrological Sub-Basins)',
      source: 'APSAC — DSR-2018 (Page 61)',
      image: 'assets/dsr_maps/fig18_river_basins.jpg',
      bounds: calcBounds(0.028, 0.982, 0.018, 0.940),
      fitBounds: DELTA_VIEW,
      overlayable: true,
      summaryTe: '9 ఉప-పరివాహక ప్రాంతాలు: గోదావరి డెల్టా డ్రైనేజ్, నేరుగా సముద్రంలో కలిసే కాలువలు, దిగువ గోదావరి, కొల్లేరు డ్రైనేజ్, యెర్రకాలువ & తమ్మిలేరు.',
      stats: ['9 నదీ ఉప-బేసిన్లు', 'గోదావరి డెల్టా బేసిన్', 'కొల్లేరు & సముద్ర డ్రైనేజ్'],
      relatedMode: 'basins'
    },
    {
      id: 'fig19_irrigation',
      figNo: 'Fig. 19',
      pageNo: 64,
      category: 'water',
      titleTe: 'భారీ & మధ్యతరహా సాగునీటి ప్రాజెక్టుల పటం',
      titleEn: 'Major & Medium Irrigation Projects Map (7.66 Lakh Acres Ayacut)',
      source: 'APSAC — DSR-2018 (Page 64)',
      image: 'assets/dsr_maps/fig19_irrigation_projects.jpg',
      bounds: calcBounds(0.010, 0.808, 0.030, 0.953),
      fitBounds: DELTA_VIEW,
      overlayable: true,
      summaryTe: 'గోదావరి పశ్చిమ డెల్టా (5,29,962 ఎకరాలు), పోలవరం కుడి కాలువ (2,58,000 ఎ.), తాడిపూడి ఎత్తిపోతల (2,06,600 ఎ.), యెర్రకాలువ & తమ్మిలేరు ప్రాజెక్టులు.',
      stats: ['7,66,397 ఎకరాల పూర్తి ఆయకట్టు', 'గోదావరి డెల్టా 5.30 లక్షల ఎ.', '5.71 లక్షల ఎ. నూతన ఆయకట్టు'],
      relatedMode: 'basins'
    },
    {
      id: 'fig20_geology',
      figNo: 'Fig. 20',
      pageNo: 68,
      category: 'geo',
      titleTe: 'భూగర్భశాస్త్ర (Geology & Minerals) GIS పటం',
      titleEn: 'Geology Map of West Godavari District (GSI 2000)',
      source: 'GSI / APSAC — DSR-2018 (Pages 68–69)',
      image: 'assets/dsr_maps/fig20_geology_map.jpg',
      legendImage: 'assets/dsr_maps/fig20b_geology_legend.jpg',
      bounds: calcBounds(0.052, 0.950, 0.072, 0.938),
      fitBounds: DELTA_VIEW,
      overlayable: true,
      summaryTe: 'డెల్టా అంతా క్వాటర్నరీ ఫ్లూవియల్/మెరైన్ ఒండ్రు నిక్షేపాలు (Black Silty Clay, Beach Ridges, Palaeo Channels); ఉత్తరాన రాజమండ్రి ఇసుకరాయి, గోండ్వానా & ఆర్కియన్ శిలలు.',
      stats: ['క్వాటర్నరీ డెల్టా నిక్షేపాలు', 'GSI అధికారిక శిలా లెజెండ్', 'మినరల్ & స్ట్రక్చరల్ ఇండెక్స్'],
      relatedMode: 'soils'
    },
    {
      id: 'fig22_geomorphology',
      figNo: 'Fig. 22',
      pageNo: 79,
      category: 'geo',
      titleTe: 'భూస్వరూప శాస్త్రం (Geomorphology) GIS పటం',
      titleEn: 'Geomorphology Map (Flood Plain, Beach Ridge, Pediplain, Hills)',
      source: 'APSAC — DSR-2018 (Page 79)',
      image: 'assets/dsr_maps/fig22_geomorphology.jpg',
      bounds: calcBounds(0.135, 0.903, 0.052, 0.940),
      fitBounds: DELTA_VIEW,
      overlayable: true,
      summaryTe: 'వరద మైదానం (Flood Plain), తీరపు బీచ్ రిడ్జ్ (Beach Ridge), ఛానల్ బార్, పెడిప్లెయిన్ మరియు తూర్పు కనుమల స్ట్రక్చరల్ హిల్స్ వర్గీకరణ.',
      stats: ['వరద మైదానం (FP)', 'బీచ్ రిడ్జ్ & ఛానల్ బార్', '1:50,000 స్కేల్ మ్యాపింగ్'],
      relatedMode: 'soils'
    },
    {
      id: 'fig23_structural',
      figNo: 'Fig. 23',
      pageNo: 90,
      category: 'geo',
      titleTe: 'భూగర్భ పగుళ్ళు & ఫాల్ట్ లైన్ల (Structural) పటం',
      titleEn: 'Structural Map (Faults, Dykes, Lineaments, Axial Traces)',
      source: 'APSAC — DSR-2018 (Page 90)',
      image: 'assets/dsr_maps/fig23_structural_lineaments.jpg',
      bounds: calcBounds(0.135, 0.903, 0.052, 0.940),
      fitBounds: DELTA_VIEW,
      overlayable: true,
      summaryTe: 'భూగర్భ లీనియమెంట్లు, డైక్స్, డ్రైనేజ్ పారలెల్స్ మరియు తీరప్రాంతంలోని నరసాపురం–యానాం ఫాల్ట్ లైన్ (Fault) గుర్తింపు.',
      stats: ['నరసాపురం తీర ఫాల్ట్ లైన్', 'డ్రైనేజ్ లీనియమెంట్లు', '1:50,000 స్ట్రక్చరల్ GIS'],
      relatedMode: 'groundwater'
    },
    {
      id: 'fig24_gw_prospects',
      figNo: 'Fig. 24',
      pageNo: 92,
      category: 'geo',
      titleTe: 'భూగర్భజల లభ్యత (Groundwater Prospects) GIS పటం',
      titleEn: 'Ground Water Prospects Map (RGNDWM / NRSC)',
      source: 'NRSC / APSAC — DSR-2018 (Page 92)',
      image: 'assets/dsr_maps/fig24_groundwater_prospects.jpg',
      bounds: calcBounds(0.135, 0.903, 0.052, 0.940),
      fitBounds: DELTA_VIEW,
      overlayable: true,
      summaryTe: 'రాజీవ్ గాంధీ జాతీయ తాగునీటి మిషన్ (NRSC): డెల్టా వరద మైదానంలో అత్యుత్తమ (Very Good) భూగర్భజల లభ్యత, ఎగువ ప్రాంతాల్లో మధ్యస్థం.',
      stats: ['డెల్టా: అత్యుత్తమ లభ్యత', 'RGNDWM / NRSC ప్రాజెక్ట్', '5 జల లభ్యత జోన్లు'],
      relatedMode: 'groundwater'
    },
    {
      id: 'fig25_piezometer',
      figNo: 'Fig. 25',
      pageNo: 94,
      category: 'geo',
      titleTe: 'పీజోమీటర్ భూగర్భజల పరిశీలన బావుల పటం',
      titleEn: 'Piezometer Observation Wells Network Map',
      source: 'Groundwater Dept / APSAC — DSR-2018 (Page 94)',
      image: 'assets/dsr_maps/fig25_piezometer_wells.jpg',
      bounds: calcBounds(0.265, 0.735, 0.060, 0.935),
      fitBounds: DELTA_VIEW,
      overlayable: true,
      summaryTe: 'భూగర్భజల శాఖ ఏర్పాటు చేసిన పీజోమీటర్ పరిశీలన బావుల నెట్‌వర్క్ — భీమవరం, పాలకొల్లు, నరసాపురం, తణుకు, తాడేపల్లిగూడెం ప్రాంతాల్లో నిరంతర పర్యవేక్షణ.',
      stats: ['భూగర్భజల శాఖ నెట్‌వర్క్', 'వర్షాకాలం ముందు/తర్వాత', 'నీటి మట్టాల పర్యవేక్షణ'],
      relatedMode: 'groundwater'
    },
    {
      id: 'fig26_gw_quality',
      figNo: 'Fig. 26',
      pageNo: 95,
      category: 'geo',
      titleTe: 'భూగర్భజల నాణ్యత (Groundwater Quality — BIS 10500) పటం',
      titleEn: 'Ground Water Quality Map (75% Potable, 5% Non-Potable)',
      source: 'NRSC / RWSS / APSAC — DSR-2018 (Page 95)',
      image: 'assets/dsr_maps/fig26_groundwater_quality.jpg',
      bounds: calcBounds(0.155, 0.502, 0.135, 0.965),
      fitBounds: DELTA_VIEW,
      overlayable: true,
      summaryTe: 'BIS 10500-2015 ప్రమాణాల ప్రకారం 75% తాగునీటికి అనుకూలం (15% Desirable + 60% Permissible), తీర & కొల్లేరు అంచుల్లో 5% ఉప్పు/కఠిన నీరు.',
      stats: ['75% తాగునీటికి యోగ్యం', '5% తీర ఉప్పునీటి ప్రాంతం', 'BIS 10500 ప్రమాణాలు'],
      relatedMode: 'groundwater'
    }
  ];

  // Exact quantitative DSR-2018 attributes for all 20 Current West Godavari Mandals
  // Rainfall: Table 1 (pp. 9-10) & Fig. 4; Aquaculture: Table 4.1 (pp. 56-57); Soils: Fig. 15; Basins: Fig. 18; GW: Fig. 24/26
  window.WG_DSR_MANDAL_DATA = {
    1:  { rainfallMm: 1066.02, aquaHa: 12129, aquaActiveHa: 10185, soilTe: 'నల్లరేగడి & డెల్టా ఒండ్రు', soilEn: 'Deep Black Clayey / Deltaic Alluvial', soilColor: '#84cc16', basinTe: 'గోదావరి డెల్టా డ్రైనేజ్', basinEn: 'Godavari Delta Drainages', basinColor: '#10b981', gwTe: 'అత్యుత్తమం (వరద మైదానం)', gwQualTe: 'అనుకూలం (దక్షిణ అంచుల్లో కొంత ఉప్పు)', gwColor: '#3b82f6', geoTe: 'క్వాటర్నరీ మెరైన్/ఫ్లూవియల్', hostels: 1 },
    2:  { rainfallMm: 1003.32, aquaHa: 6339,  aquaActiveHa: 5112,  soilTe: 'నల్లరేగడి & కొల్లేరు చిత్తడి', soilEn: 'Black Clayey & Kolleru Alluvial', soilColor: '#65a30d', basinTe: 'గోదావరి డెల్టా / కొల్లేరు', basinEn: 'Godavari Delta / Kolleru', basinColor: '#06b6d4', gwTe: 'అత్యుత్తమం (కొల్లేరు అంచు)', gwQualTe: 'అనుకూలం (పశ్చిమ అంచుల్లో ఉప్పు)', gwColor: '#0ea5e9', geoTe: 'క్వాటర్నరీ ఫ్లూవియల్ బేసిన్', hostels: 2 },
    3:  { rainfallMm: 1060.83, aquaHa: 2602,  aquaActiveHa: 2110,  soilTe: 'నల్లరేగడి & తేమ బంకమన్ను', soilEn: 'Deep Black Clayey Soils', soilColor: '#84cc16', basinTe: 'గోదావరి డెల్టా డ్రైనేజ్', basinEn: 'Godavari Delta Drainages', basinColor: '#10b981', gwTe: 'అత్యుత్తమం (డెల్టా)', gwQualTe: 'అనుకూలం (తీర అంచుల్లో ఉప్పు)', gwColor: '#3b82f6', geoTe: 'క్వాటర్నరీ ఫ్లూవియల్ / టైడల్', hostels: 1 },
    4:  { rainfallMm: 1103.75, aquaHa: 1257,  aquaActiveHa: 1030,  soilTe: 'లోతైన నల్లరేగడి & ఒండ్రు', soilEn: 'Deep Black Clayey & Alluvial', soilColor: '#a3e635', basinTe: 'గోదావరి డెల్టా డ్రైనేజ్', basinEn: 'Godavari Delta Drainages', basinColor: '#10b981', gwTe: 'అత్యుత్తమం (వరద మైదానం)', gwQualTe: 'తాగునీటికి అనుకూలం (Permissible)', gwColor: '#2563eb', geoTe: 'క్వాటర్నరీ ఫ్లూవియల్ ప్లెయిన్', hostels: 1 },
    5:  { rainfallMm: 1112.93, aquaHa: 532,   aquaActiveHa: 438,   soilTe: 'నల్లరేగడి (Deep Black Clay)', soilEn: 'Deep Black Clayey Soils', soilColor: '#84cc16', basinTe: 'గోదావరి డెల్టా డ్రైనేజ్', basinEn: 'Godavari Delta Drainages', basinColor: '#10b981', gwTe: 'అత్యుత్తమం (వరద మైదానం)', gwQualTe: 'తాగునీటికి యోగ్యం (Desirable)', gwColor: '#2563eb', geoTe: 'క్వాటర్నరీ ఫ్లూవియల్ / పాలియో ఛానల్', hostels: 1 },
    6:  { rainfallMm: 1096.64, aquaHa: 1201,  aquaActiveHa: 990,   soilTe: 'నల్లరేగడి & డెల్టా ఒండ్రు', soilEn: 'Deep Black Clayey Soils', soilColor: '#84cc16', basinTe: 'సముద్రంలో కలిసే డ్రైనేజ్', basinEn: 'Direct-to-Sea Drainages', basinColor: '#8b5cf6', gwTe: 'అత్యుత్తమం (వరద మైదానం)', gwQualTe: 'తాగునీటికి అనుకూలం', gwColor: '#2563eb', geoTe: 'క్వాటర్నరీ ఫ్లూవియల్ / మెరైన్', hostels: 4 },
    7:  { rainfallMm: 1035.94, aquaHa: 597,   aquaActiveHa: 485,   soilTe: 'నల్లరేగడి & కాల్కేరియస్ బంక', soilEn: 'Deep Black Clayey Soils', soilColor: '#84cc16', basinTe: 'గోదావరి డెల్టా డ్రైనేజ్', basinEn: 'Godavari Delta Drainages', basinColor: '#10b981', gwTe: 'అత్యుత్తమం (వరద మైదానం)', gwQualTe: 'తాగునీటికి యోగ్యం (Desirable)', gwColor: '#2563eb', geoTe: 'క్వాటర్నరీ ఫ్లూవియల్ ఫ్లడ్ ప్లెయిన్', hostels: 2 },
    8:  { rainfallMm: 1163.52, aquaHa: 4566,  aquaActiveHa: 3780,  soilTe: 'తీర ఇసుక & ఒండ్రు నేలలు', soilEn: 'Coastal Sandy & Silty Loams', soilColor: '#f59e0b', basinTe: 'సముద్రంలో కలిసే డ్రైనేజ్', basinEn: 'Direct-to-Sea Drainages', basinColor: '#8b5cf6', gwTe: 'మంచి నుండి అత్యుత్తమం (తీర రిడ్జ్)', gwQualTe: 'తీరంలో కొంత ఉప్పునీరు (Brackish)', gwColor: '#0284c7', geoTe: 'మెరైన్ బీచ్ రిడ్జ్ & టైడల్ ఫ్లాట్', hostels: 1 },
    9:  { rainfallMm: 1112.11, aquaHa: 4677,  aquaActiveHa: 3890,  soilTe: 'తీర ఇసుక & తడి సిల్ట్ నేలలు', soilEn: 'Coastal Sandy & Wet Silty Soils', soilColor: '#fb923c', basinTe: 'సముద్రంలో కలిసే డ్రైనేజ్', basinEn: 'Direct-to-Sea Drainages', basinColor: '#8b5cf6', gwTe: 'మంచి నుండి మధ్యస్థం (తీర ప్రాంతం)', gwQualTe: 'తీరంలో ఉప్పునీటి ప్రభావం (Non-Potable)', gwColor: '#ef4444', geoTe: 'మెరైన్ యాక్టివ్ టైడల్ ఫ్లాట్', hostels: 1 },
    10: { rainfallMm: 1152.06, aquaHa: 948,   aquaActiveHa: 775,   soilTe: 'సారవంతమైన డెల్టా ఒండ్రు', soilEn: 'Deep Black Clayey & Deltaic Alluvial', soilColor: '#84cc16', basinTe: 'దిగువ గోదావరి / సముద్ర డ్రైనేజ్', basinEn: 'Lower Godavari / Direct-to-Sea', basinColor: '#6366f1', gwTe: 'అత్యుత్తమం (వరద మైదానం)', gwQualTe: 'తాగునీటికి అనుకూలం', gwColor: '#2563eb', geoTe: 'క్వాటర్నరీ ఫ్లూవియల్ / బీచ్ రిడ్జ్', hostels: 3 },
    11: { rainfallMm: 1147.45, aquaHa: 776,   aquaActiveHa: 640,   soilTe: 'నల్లరేగడి & గోదావరి ఒండ్రు', soilEn: 'Deep Black Clayey & Alluvial', soilColor: '#a3e635', basinTe: 'సముద్రంలో కలిసే డ్రైనేజ్', basinEn: 'Direct-to-Sea Drainages', basinColor: '#8b5cf6', gwTe: 'అత్యుత్తమం (వరద మైదానం)', gwQualTe: 'తాగునీటికి యోగ్యం', gwColor: '#2563eb', geoTe: 'క్వాటర్నరీ ఫ్లూవియల్ ప్లెయిన్', hostels: 2 },
    12: { rainfallMm: 1037.66, aquaHa: 1138,  aquaActiveHa: 940,   soilTe: 'గోదావరి లంక & ఒండ్రు నేలలు', soilEn: 'Riverine Alluvial & Sandy Loams', soilColor: '#eab308', basinTe: 'దిగువ గోదావరి బేసిన్', basinEn: 'Lower Godavari Basin', basinColor: '#0ea5e9', gwTe: 'అత్యుత్తమం (వశిష్ఠ గోదావరి తీరం)', gwQualTe: 'తాగునీటికి అనుకూలం', gwColor: '#2563eb', geoTe: 'క్వాటర్నరీ ఫ్లూవియల్ లెవీ & రిడ్జ్', hostels: 1 },
    13: { rainfallMm: 1107.91, aquaHa: 207,   aquaActiveHa: 170,   soilTe: 'వశిష్ఠ గోదావరి ఒండ్రు నేలలు', soilEn: 'Deltaic & Riverine Alluvial Soils', soilColor: '#eab308', basinTe: 'దిగువ గోదావరి బేసిన్', basinEn: 'Lower Godavari Basin', basinColor: '#0ea5e9', gwTe: 'అత్యుత్తమం (నదీ తీర మైదానం)', gwQualTe: 'తాగునీటికి యోగ్యం (Desirable)', gwColor: '#1d4ed8', geoTe: 'క్వాటర్నరీ ఫ్లూవియల్ లెవీ (Levee)', hostels: 2 },
    14: { rainfallMm: 1012.55, aquaHa: 42,    aquaActiveHa: 35,    soilTe: 'గోదావరి ఒండ్రు & నల్లరేగడి', soilEn: 'Deep Black Clayey & Riverine Alluvial', soilColor: '#84cc16', basinTe: 'దిగువ గోదావరి బేసిన్', basinEn: 'Lower Godavari Basin', basinColor: '#0ea5e9', gwTe: 'అత్యుత్తమం (వరద మైదానం)', gwQualTe: 'తాగునీటికి యోగ్యం (Desirable)', gwColor: '#1d4ed8', geoTe: 'క్వాటర్నరీ ఫ్లూవియల్ ఫ్లడ్ ప్లెయిన్', hostels: 2 },
    15: { rainfallMm: 1072.99, aquaHa: 606,   aquaActiveHa: 500,   soilTe: 'లోతైన నల్లరేగడి (Black Clay)', soilEn: 'Deep Black Clayey Soils', soilColor: '#84cc16', basinTe: 'సముద్రంలో కలిసే డ్రైనేజ్', basinEn: 'Direct-to-Sea Drainages', basinColor: '#8b5cf6', gwTe: 'అత్యుత్తమం (వరద మైదానం)', gwQualTe: 'తాగునీటికి యోగ్యం', gwColor: '#2563eb', geoTe: 'క్వాటర్నరీ ఫ్లూవియల్ / పాలియో ఛానల్', hostels: 3 },
    16: { rainfallMm: 1049.14, aquaHa: 10,    aquaActiveHa: 8,     soilTe: 'ముదురు గోధుమ & నల్లరేగడి', soilEn: 'Dark Brown Clayey & Black Soils', soilColor: '#14b8a6', basinTe: 'గోదావరి డెల్టా / యెర్రకాలువ', basinEn: 'Godavari Delta / Yerrakalva', basinColor: '#10b981', gwTe: 'మంచి నుండి అత్యుత్తమం', gwQualTe: 'తాగునీటికి యోగ్యం (Desirable)', gwColor: '#1d4ed8', geoTe: 'రాజమండ్రి ఇసుకరాయి & ఫ్లూవియల్', hostels: 2 },
    17: { rainfallMm: 1048.25, aquaHa: 59,    aquaActiveHa: 48,    soilTe: 'లోతైన నల్లరేగడి నేలలు', soilEn: 'Deep Black Clayey Soils', soilColor: '#84cc16', basinTe: 'గోదావరి డెల్టా డ్రైనేజ్', basinEn: 'Godavari Delta Drainages', basinColor: '#10b981', gwTe: 'అత్యుత్తమం (వరద మైదానం)', gwQualTe: 'తాగునీటికి యోగ్యం (Desirable)', gwColor: '#1d4ed8', geoTe: 'క్వాటర్నరీ ఫ్లూవియల్ / పాలియో ఛానల్', hostels: 3 },
    18: { rainfallMm: 1072.63, aquaHa: 7,     aquaActiveHa: 6,     soilTe: 'సారవంతమైన నల్లరేగడి & ఒండ్రు', soilEn: 'Deep Black Clayey & Alluvial', soilColor: '#84cc16', basinTe: 'గోదావరి డెల్టా డ్రైనేజ్', basinEn: 'Godavari Delta Drainages', basinColor: '#10b981', gwTe: 'అత్యుత్తమం (వరద మైదానం)', gwQualTe: 'తాగునీటికి యోగ్యం (Desirable)', gwColor: '#1d4ed8', geoTe: 'క్వాటర్నరీ ఫ్లూవియల్ లెవీ & ఫ్లడ్ ప్లెయిన్', hostels: 3 },
    19: { rainfallMm: 1089.96, aquaHa: 505,   aquaActiveHa: 415,   soilTe: 'నల్లరేగడి నేలలు (Black Clay)', soilEn: 'Deep Black Clayey Soils', soilColor: '#84cc16', basinTe: 'గోదావరి డెల్టా డ్రైనేజ్', basinEn: 'Godavari Delta Drainages', basinColor: '#10b981', gwTe: 'అత్యుత్తమం (వరద మైదానం)', gwQualTe: 'తాగునీటికి యోగ్యం', gwColor: '#2563eb', geoTe: 'క్వాటర్నరీ ఫ్లూవియల్ ఫ్లడ్ ప్లెయిన్', hostels: 3 },
    20: { rainfallMm: 968.20,  aquaHa: 39,    aquaActiveHa: 32,    soilTe: 'నల్లరేగడి & గోదావరి ఒండ్రు', soilEn: 'Deep Black Clayey Soils', soilColor: '#84cc16', basinTe: 'సముద్రంలో కలిసే డ్రైనేజ్', basinEn: 'Direct-to-Sea Drainages', basinColor: '#8b5cf6', gwTe: 'అత్యుత్తమం (వరద మైదానం)', gwQualTe: 'తాగునీటికి యోగ్యం (Desirable)', gwColor: '#1d4ed8', geoTe: 'క్వాటర్నరీ ఫ్లూవియల్ ఫ్లడ్ ప్లెయిన్', hostels: 1 }
  };

  // Interactive GIS Polyline Segments — Shoreline Change Erosion/Accretion (22.81 km Mogalthur-Narsapuram Coast, Fig. 17 & Table 4.2)
  window.WG_DSR_SHORELINE_SEGMENTS = [
    {
      nameTe: 'కృత్తివెన్ను సరిహద్దు — ఉప్పుటేరు ముఖద్వారం (అధిక పెరుగుదల)',
      nameEn: 'Kruthivennu Border — Upputeru Mouth (High Accretion)',
      statusTe: 'అధిక తీర పెరుగుదల (+5 మీ/సం. కంటే ఎక్కువ)',
      statusEn: 'High Accretion (> +5 m/yr)',
      lengthKm: 1.95,
      color: '#16a34a',
      coords: [[16.378, 81.535], [16.373, 81.552], [16.369, 81.564]]
    },
    {
      nameTe: 'మొగల్తూరు పశ్చిమ తీరం — మొల్లపర్రుపాలెం (స్థిర తీరం)',
      nameEn: 'Mogalthur West — Mollaparrupalem (Stable Coast)',
      statusTe: 'స్థిర తీరం (-0.5 నుండి +0.5 మీ/సం.)',
      statusEn: 'Stable Coast (-0.5 to +0.5 m/yr)',
      lengthKm: 1.90,
      color: '#c084fc',
      coords: [[16.369, 81.564], [16.366, 81.578], [16.363, 81.592]]
    },
    {
      nameTe: 'పేరుపాలెం బీచ్ తీరం (మధ్యస్థ & తక్కువ పెరుగుదల)',
      nameEn: 'Perupalem Beach Stretch (Medium & Low Accretion)',
      statusTe: 'మధ్యస్థ / తక్కువ పెరుగుదల (+0.5 నుండి +5 మీ/సం.)',
      statusEn: 'Medium / Low Accretion (+0.5 to +5 m/yr)',
      lengthKm: 4.23,
      color: '#84cc16',
      coords: [[16.363, 81.592], [16.360, 81.610], [16.358, 81.628], [16.356, 81.644]]
    },
    {
      nameTe: 'అల్లంవారిమెరక — బండారువారిపేట (మధ్యస్థ/తక్కువ కోత)',
      nameEn: 'Allamvarimeraka — Bandaruvaripeta (Low/Medium Erosion)',
      statusTe: 'మధ్యస్థ / తక్కువ కోత (-0.5 నుండి -5 మీ/సం.)',
      statusEn: 'Low / Medium Erosion (-0.5 to -5 m/yr)',
      lengthKm: 2.48,
      color: '#f97316',
      coords: [[16.356, 81.644], [16.353, 81.662], [16.351, 81.678]]
    },
    {
      nameTe: 'నరసాపురం — చిన్నమైనవానిలంక తీరం (అధిక తీర కోత)',
      nameEn: 'Narsapuram — Chinamynavanilanka Coast (High Erosion)',
      statusTe: 'అధిక తీర కోత (-5 మీ/సం. కంటే ఎక్కువ • 7.09 కి.మీ)',
      statusEn: 'High Erosion (< -5 m/yr • 7.09 km total)',
      lengthKm: 7.09,
      color: '#dc2626',
      coords: [[16.351, 81.678], [16.348, 81.696], [16.343, 81.714], [16.336, 81.726]]
    },
    {
      nameTe: 'బియ్యపుతిప్ప — వశిష్ఠ గోదావరి ముఖద్వారం (అధిక పెరుగుదల / ఇసుక తిన్నె)',
      nameEn: 'Biyyaputippa — Vasishta Godavari Mouth (High Accretion Spit)',
      statusTe: 'అధిక పెరుగుదల & నదీ ముఖద్వార ఇసుక తిన్నె (+5 మీ/సం. పైగా)',
      statusEn: 'High Accretion Spit (> +5 m/yr • 7.10 km total)',
      lengthKm: 5.15,
      color: '#15803d',
      coords: [[16.336, 81.726], [16.322, 81.729], [16.314, 81.734], [16.324, 81.744], [16.337, 81.747]]
    }
  ];

  // Interactive GIS Vector Layer — AWS Weather Stations (Fig. 3), Piezometer Wells (Fig. 25), Structural Fault (Fig. 23)
  window.WG_DSR_AWS_STATIONS = [
    { nameTe: 'భీమవరం AWS', nameEn: 'Bhimavaram AWS', lat: 16.545, lng: 81.521, rainMm: 1066.0 },
    { nameTe: 'నరసాపురం AWS', nameEn: 'Narsapuram AWS', lat: 16.434, lng: 81.697, rainMm: 1163.5 },
    { nameTe: 'పాలకొల్లు AWS', nameEn: 'Palakol AWS', lat: 16.518, lng: 81.725, rainMm: 1152.1 },
    { nameTe: 'తణుకు AWS', nameEn: 'Tanuku AWS', lat: 16.757, lng: 81.682, rainMm: 1072.6 },
    { nameTe: 'తాడేపల్లిగూడెం AWS', nameEn: 'Tadepalligudem AWS', lat: 16.815, lng: 81.527, rainMm: 1049.1 },
    { nameTe: 'ఆకివీడు AWS', nameEn: 'Akiveedu AWS', lat: 16.582, lng: 81.377, rainMm: 1003.3 },
    { nameTe: 'మొగల్తూరు AWS', nameEn: 'Mogalthur AWS', lat: 16.418, lng: 81.606, rainMm: 1112.1 },
    { nameTe: 'ఆచంట AWS', nameEn: 'Achanta AWS', lat: 16.601, lng: 81.805, rainMm: 1107.9 },
    { nameTe: 'అత్తిలి AWS', nameEn: 'Attili AWS', lat: 16.690, lng: 81.598, rainMm: 1090.0 },
    { nameTe: 'ఉండి AWS', nameEn: 'Undi AWS', lat: 16.593, lng: 81.452, rainMm: 1103.8 },
    { nameTe: 'గణపవరం AWS', nameEn: 'Ganapavaram AWS', lat: 16.695, lng: 81.468, rainMm: 1035.9 },
    { nameTe: 'పెనుగొండ AWS', nameEn: 'Penugonda AWS', lat: 16.663, lng: 81.745, rainMm: 1012.6 }
  ];

  window.WG_DSR_PIEZOMETERS = [
    { nameTe: 'భీమవరం పీజోమీటర్', nameEn: 'Bhimavaram Piezometer Well', lat: 16.535, lng: 81.534, status: 'Very Good (Alluvial)' },
    { nameTe: 'ఆకివీడు పీజోమీటర్', nameEn: 'Akiveedu Piezometer Well', lat: 16.578, lng: 81.392, status: 'Very Good (Deltaic)' },
    { nameTe: 'మొగల్తూరు పీజోమీటర్', nameEn: 'Mogalthur Piezometer Well', lat: 16.405, lng: 81.615, status: 'Coastal Brackish Watch' },
    { nameTe: 'నరసాపురం పీజోమీటర్', nameEn: 'Narsapuram Piezometer Well', lat: 16.442, lng: 81.706, status: 'Coastal Ridge Zone' },
    { nameTe: 'పాలకొల్లు పీజోమీటర్', nameEn: 'Palakol Piezometer Well', lat: 16.512, lng: 81.714, status: 'Very Good (Flood Plain)' },
    { nameTe: 'యలమంచిలి పీజోమీటర్', nameEn: 'Elamanchili Piezometer Well', lat: 16.489, lng: 81.778, status: 'Riverine Alluvial' },
    { nameTe: 'ఆచంట పీజోమీటర్', nameEn: 'Achanta Piezometer Well', lat: 16.595, lng: 81.792, status: 'Very Good (Vasishta)' },
    { nameTe: 'పెనుమంట్ర పీజోమీటర్', nameEn: 'Penumantra Piezometer Well', lat: 16.638, lng: 81.675, status: 'Very Good (Alluvial)' },
    { nameTe: 'తణుకు పీజోమీటర్', nameEn: 'Tanuku Piezometer Well', lat: 16.749, lng: 81.672, status: 'Very Good (Desirable)' },
    { nameTe: 'పెంటపాడు పీజోమీటర్', nameEn: 'Pentapadu Piezometer Well', lat: 16.755, lng: 81.528, status: 'Very Good (Desirable)' },
    { nameTe: 'తాడేపల్లిగూడెం పీజోమీటర్', nameEn: 'Tadepalligudem Piezometer Well', lat: 16.822, lng: 81.518, status: 'Good to Very Good' },
    { nameTe: 'కాళ్ళ పీజోమీటర్', nameEn: 'Kalla Piezometer Well', lat: 16.498, lng: 81.412, status: 'Deltaic Flood Plain' }
  ];

  // Narsapur–Coastal Structural Fault Line digitized from Fig. 23 (Page 90)
  window.WG_DSR_STRUCTURAL_FAULT = {
    nameTe: 'నరసాపురం – తీరప్రాంత స్ట్రక్చరల్ ఫాల్ట్ లైన్ (Fig. 23)',
    nameEn: 'Narsapuram – Coastal Structural Fault Line (DSR-2018 Fig. 23)',
    coords: [[16.368, 81.538], [16.395, 81.635], [16.425, 81.735], [16.458, 81.835]]
  };
})();
