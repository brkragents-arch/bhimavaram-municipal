// West Godavari District - Complete Official Profile, History, 20-Mandal & 6 PDF-Derived Thematic GIS Dataset
// Sources:
//   1. Official West Godavari District Website: https://westgodavari.ap.gov.in/ & /map-of-district/
//   2. Official District Profile Snapshot PDF (5 Pages: 2011 Census, 2020 Livestock, 2023-24 Land/Agri/Rain, June 2024 Welfare)

var WEST_GODAVARI_DISTRICT_BOUNDARY = [
  [
    16.925,
    81.468
  ],
  [
    16.922,
    81.52
  ],
  [
    16.89,
    81.578
  ],
  [
    16.842,
    81.608
  ],
  [
    16.798,
    81.615
  ],
  [
    16.785,
    81.68
  ],
  [
    16.762,
    81.735
  ],
  [
    16.705,
    81.782
  ],
  [
    16.65,
    81.825
  ],
  [
    16.58,
    81.842
  ],
  [
    16.52,
    81.826
  ],
  [
    16.47,
    81.775
  ],
  [
    16.43,
    81.72
  ],
  [
    16.365,
    81.725
  ],
  [
    16.332,
    81.692
  ],
  [
    16.342,
    81.615
  ],
  [
    16.362,
    81.545
  ],
  [
    16.392,
    81.472
  ],
  [
    16.428,
    81.425
  ],
  [
    16.49,
    81.362
  ],
  [
    16.545,
    81.318
  ],
  [
    16.615,
    81.305
  ],
  [
    16.655,
    81.345
  ],
  [
    16.678,
    81.415
  ],
  [
    16.735,
    81.425
  ],
  [
    16.782,
    81.455
  ],
  [
    16.855,
    81.445
  ]
];
var WEST_GODAVARI_20_MANDALS = [
  {
    "id": 1,
    "nameEn": "Bhimavaram",
    "nameTe": "భీమవరం",
    "division": "Bhimavaram",
    "divisionTe": "భీమవరం రెవెన్యూ డివిజన్",
    "ulb": "Municipality (District HQ • 52 Wards)",
    "ulbTe": "మున్సిపాలిటీ (జిల్లా కేంద్రం • 52 వార్డులు)",
    "villages": 14,
    "center": [
      16.5449,
      81.5212
    ],
    "seed": [
      16.515,
      81.515
    ],
    "highways": "NH-165, NH-216 (Link)",
    "water": "Yenamadurru Drain, Gosthani & Velpuru Canal",
    "highlightsTe": "జిల్లా ప్రధాన కేంద్రం, శ్రీ సోమేశ్వర జనార్ధన స్వామి (సోమారామం - పంచారామం), శ్రీ మవుళ్ళమ్మ ఆలయం, SRKR & విష్ణు విద్యాసంస్థలు, ఆక్వాకల్చర్ ఎగుమతి కేంద్రం.",
    "highlightsEn": "District Headquarters, Somaramam Pancharama Kshetra, Sri Mavullamma Temple, SRKR & Vishnu Engineering Colleges, major Aquaculture Hub.",
    "areaSqKmEst": 125.76,
    "polygon": [
      [
        16.41265,
        81.49052
      ],
      [
        16.53821,
        81.46262
      ],
      [
        16.55966,
        81.49121
      ],
      [
        16.53939,
        81.56212
      ],
      [
        16.47185,
        81.57563
      ]
    ],
    "theme": {
      "popEst": 231462,
      "urbanPct": 68.5,
      "literacyPct": 77.4,
      "density": 1420,
      "soilTe": "నల్లరేగడి (Black Cotton Delta)",
      "aquaSharePct": 34,
      "netSownPct": 42,
      "cropFocusTe": "వరి & ఆక్వాకల్చర్ (Paddy + Fish/Prawn)",
      "cropKey": "paddy_aqua",
      "healthTe": "జిల్లా ఆసుపత్రి (1 DH), 6 UPHCs, 2 PHCs",
      "healthTier": "DH",
      "eduTe": "SRKR, SVECW, DNR, విష్ణు విద్యాసంస్థలు (4 Engg, 6 Degree)",
      "enggCount": 4,
      "industryTe": "ఆక్వా & ఫుడ్ ప్రాసెసింగ్, రైస్ మిల్స్, హ్యాచరీస్",
      "industryKey": "aqua",
      "pensionsEst": 23723,
      "icdsHub": "భీమవరం ICDS ప్రాజెక్ట్",
      "riverBoundary": false,
      "coastal": false
    }
  },
  {
    "id": 2,
    "nameEn": "Akiveedu",
    "nameTe": "ఆకివీడు",
    "division": "Bhimavaram",
    "divisionTe": "భీమవరం రెవెన్యూ డివిజన్",
    "ulb": "Nagar Panchayat",
    "ulbTe": "నగర పంచాయతీ",
    "villages": 16,
    "center": [
      16.582,
      81.377
    ],
    "seed": [
      16.585,
      81.365
    ],
    "highways": "NH-165 (Kaikaluru–Bhimavaram)",
    "water": "Kolleru Lake, Upputeru",
    "highlightsTe": "జిల్లాలోని ఏకైక నగర పంచాయతీ, కొల్లేరు సరస్సు ముఖద్వారం, చేపల & రొయ్యల మార్కెట్ కేంద్రం.",
    "highlightsEn": "Only Nagar Panchayat in the district, gateway to Kolleru Lake, major freshwater fish & prawn trading hub.",
    "areaSqKmEst": 141.96,
    "polygon": [
      [
        16.64625,
        81.40375
      ],
      [
        16.55276,
        81.41414
      ],
      [
        16.50826,
        81.34739
      ],
      [
        16.545,
        81.318
      ],
      [
        16.615,
        81.305
      ],
      [
        16.655,
        81.345
      ],
      [
        16.66737,
        81.38263
      ]
    ],
    "theme": {
      "popEst": 81715,
      "urbanPct": 36.2,
      "literacyPct": 69.8,
      "density": 790,
      "soilTe": "నల్లరేగడి & కొల్లేరు ఒండ్రు",
      "aquaSharePct": 48,
      "netSownPct": 36,
      "cropFocusTe": "చేపల చెరువులు (కొల్లేరు ఆక్వా) & వరి",
      "cropKey": "aqua_heavy",
      "healthTe": "1 CHC (24x7), 2 PHCs, 24 HWCs",
      "healthTier": "CHC",
      "eduTe": "1 డిగ్రీ కళాశాల, 5 జూనియర్ కళాశాలలు",
      "enggCount": 0,
      "industryTe": "ఆక్వా ఫీడ్, ఐస్ ప్లాంట్స్, ఫిష్ ప్రాసెసింగ్",
      "industryKey": "aqua",
      "pensionsEst": 10713,
      "icdsHub": "ఆకివీడు ICDS",
      "riverBoundary": false,
      "coastal": false
    }
  },
  {
    "id": 3,
    "nameEn": "Kalla",
    "nameTe": "కాళ్ళ",
    "division": "Bhimavaram",
    "divisionTe": "భీమవరం రెవెన్యూ డివిజన్",
    "ulb": "Rural Mandal",
    "ulbTe": "గ్రామీణ మండలం",
    "villages": 13,
    "center": [
      16.495,
      81.425
    ],
    "seed": [
      16.495,
      81.425
    ],
    "highways": "Bhimavaram–Kaikaluru Corridor",
    "water": "Western Delta Canals & Fish Ponds",
    "highlightsTe": "కళ్ళకూరు శ్రీ వేంకటేశ్వర స్వామి ఆలయం, భారీ ఆక్వా చెరువులు మరియు సారవంతమైన వరి పొలాలు.",
    "highlightsEn": "Famous for Sri Venkateswara Swamy Temple at Kallakuru, extensive aquaculture ponds and lush paddy fields.",
    "areaSqKmEst": 145.75,
    "polygon": [
      [
        16.55276,
        81.41414
      ],
      [
        16.53821,
        81.46262
      ],
      [
        16.41265,
        81.49052
      ],
      [
        16.38967,
        81.47768
      ],
      [
        16.392,
        81.472
      ],
      [
        16.428,
        81.425
      ],
      [
        16.49,
        81.362
      ],
      [
        16.50826,
        81.34739
      ]
    ],
    "theme": {
      "popEst": 74242,
      "urbanPct": 0,
      "literacyPct": 67.5,
      "density": 640,
      "soilTe": "నల్లరేగడి (Black Cotton Delta)",
      "aquaSharePct": 52,
      "netSownPct": 35,
      "cropFocusTe": "ఆక్వాకల్చర్ (చేపలు/రొయ్యలు) & వరి",
      "cropKey": "aqua_heavy",
      "healthTe": "2 PHCs, 22 HWCs",
      "healthTier": "PHC",
      "eduTe": "ప్రాథమిక & ఉన్నత పాఠశాలలు, 3 జూనియర్ కళాశాలలు",
      "enggCount": 0,
      "industryTe": "ఆక్వాకల్చర్ & ఫుడ్ ప్రాసెసింగ్",
      "industryKey": "aqua",
      "pensionsEst": 10426,
      "icdsHub": "భీమవరం ICDS",
      "riverBoundary": false,
      "coastal": false
    }
  },
  {
    "id": 4,
    "nameEn": "Undi",
    "nameTe": "ఉండి",
    "division": "Bhimavaram",
    "divisionTe": "భీమవరం రెవెన్యూ డివిజన్",
    "ulb": "Rural Mandal",
    "ulbTe": "గ్రామీణ మండలం",
    "villages": 20,
    "center": [
      16.593,
      81.452
    ],
    "seed": [
      16.595,
      81.455
    ],
    "highways": "NH-165, Undi–Bhimavaram Rail",
    "water": "Undi Canal, Western Delta Network",
    "highlightsTe": "ఉండి అసెంబ్లీ నియోజకవర్గ కేంద్రం, వరి & ఆక్వాకల్చర్ వ్యవసాయ ఆధారిత మండలం.",
    "highlightsEn": "Undi Assembly Constituency HQ on NH-165 corridor; rich delta agriculture and aquaculture belt.",
    "areaSqKmEst": 96.12,
    "polygon": [
      [
        16.63548,
        81.50068
      ],
      [
        16.55966,
        81.49121
      ],
      [
        16.53821,
        81.46262
      ],
      [
        16.55276,
        81.41414
      ],
      [
        16.64625,
        81.40375
      ]
    ],
    "theme": {
      "popEst": 76572,
      "urbanPct": 0,
      "literacyPct": 68.4,
      "density": 695,
      "soilTe": "నల్లరేగడి (Black Cotton Delta)",
      "aquaSharePct": 44,
      "netSownPct": 44,
      "cropFocusTe": "వరి & ఆక్వా చెరువులు (NH-165 బెల్ట్)",
      "cropKey": "paddy_aqua",
      "healthTe": "2 PHCs, 26 HWCs",
      "healthTier": "PHC",
      "eduTe": "1 డిగ్రీ, 4 జూనియర్ కళాశాలలు",
      "enggCount": 0,
      "industryTe": "రైస్ మిల్స్ & ఆక్వా ఫీడ్ పరిశ్రమలు",
      "industryKey": "rice_aqua",
      "pensionsEst": 10905,
      "icdsHub": "భీమవరం ICDS",
      "riverBoundary": false,
      "coastal": false
    }
  },
  {
    "id": 5,
    "nameEn": "Palacoderu",
    "nameTe": "పాలకోడేరు",
    "division": "Bhimavaram",
    "divisionTe": "భీమవరం రెవెన్యూ డివిజన్",
    "ulb": "Rural Mandal",
    "ulbTe": "గ్రామీణ మండలం",
    "villages": 14,
    "center": [
      16.58,
      81.545
    ],
    "seed": [
      16.585,
      81.535
    ],
    "highways": "Bhimavaram–Tanuku / Attili Road",
    "water": "Yenamadurru Drain, Gosthani Canal",
    "highlightsTe": "యనమదుర్రు డ్రెయిన్ పరీవాహక ప్రాంతం, విస్సాకోడేరు, గొల్లలకోడేరు, పెన్నడ గ్రామాలు.",
    "highlightsEn": "Located along Yenamadurru Drain northeast of Bhimavaram; fertile double-crop paddy belt.",
    "areaSqKmEst": 97.75,
    "polygon": [
      [
        16.63548,
        81.50068
      ],
      [
        16.6525,
        81.525
      ],
      [
        16.61947,
        81.59105
      ],
      [
        16.5992,
        81.5995
      ],
      [
        16.53939,
        81.56212
      ],
      [
        16.55966,
        81.49121
      ]
    ],
    "theme": {
      "popEst": 65411,
      "urbanPct": 0,
      "literacyPct": 70.2,
      "density": 760,
      "soilTe": "నల్లరేగడి (Black Cotton Delta)",
      "aquaSharePct": 26,
      "netSownPct": 58,
      "cropFocusTe": "వరి (డబుల్ క్రాప్) & కూరగాయలు",
      "cropKey": "paddy",
      "healthTe": "2 PHCs, 24 HWCs",
      "healthTier": "PHC",
      "eduTe": "ప్రభుత్వ & ప్రైవేట్ ఉన్నత పాఠశాలలు, 2 జూనియర్",
      "enggCount": 0,
      "industryTe": "రైస్ మిల్స్ & అగ్రో ప్రాసెసింగ్",
      "industryKey": "rice",
      "pensionsEst": 8992,
      "icdsHub": "భీమవరం ICDS",
      "riverBoundary": false,
      "coastal": false
    }
  },
  {
    "id": 6,
    "nameEn": "Veeravasaram",
    "nameTe": "వీరవాసరం",
    "division": "Bhimavaram",
    "divisionTe": "భీమవరం రెవెన్యూ డివిజన్",
    "ulb": "Rural Mandal",
    "ulbTe": "గ్రామీణ మండలం",
    "villages": 14,
    "center": [
      16.535,
      81.622
    ],
    "seed": [
      16.535,
      81.615
    ],
    "highways": "NH-165 (Bhimavaram–Palakol)",
    "water": "Narasapuram Canal",
    "highlightsTe": "NH-165 మరియు భీమవరం-నరసాపురం రైల్వే మార్గంపై ఉన్న ప్రధాన గ్రామీణ వాణిజ్య కేంద్రం.",
    "highlightsEn": "Strategic railway & NH-165 agricultural hub connecting Bhimavaram with Palakol and Narsapuram.",
    "areaSqKmEst": 122.35,
    "polygon": [
      [
        16.575,
        81.66
      ],
      [
        16.55141,
        81.67011
      ],
      [
        16.48726,
        81.65323
      ],
      [
        16.46505,
        81.62151
      ],
      [
        16.47185,
        81.57563
      ],
      [
        16.53939,
        81.56212
      ],
      [
        16.5992,
        81.5995
      ]
    ],
    "theme": {
      "popEst": 66770,
      "urbanPct": 0,
      "literacyPct": 71.1,
      "density": 785,
      "soilTe": "నల్లరేగడి (Black Cotton Delta)",
      "aquaSharePct": 22,
      "netSownPct": 60,
      "cropFocusTe": "వరి (Paddy) & ఆక్వా చెరువులు",
      "cropKey": "paddy",
      "healthTe": "2 PHCs, 25 HWCs",
      "healthTier": "PHC",
      "eduTe": "4 జూనియర్ కళాశాలలు, 1 ITI",
      "enggCount": 0,
      "industryTe": "రైస్ మిల్స్, ఆయిల్ & అగ్రో వ్యాపారం",
      "industryKey": "rice",
      "pensionsEst": 9374,
      "icdsHub": "పాలకొల్లు ICDS",
      "riverBoundary": false,
      "coastal": false
    }
  },
  {
    "id": 7,
    "nameEn": "Ganapavaram",
    "nameTe": "గణపవరం",
    "division": "Bhimavaram",
    "divisionTe": "భీమవరం రెవెన్యూ డివిజన్",
    "ulb": "Rural Mandal",
    "ulbTe": "గ్రామీణ మండలం",
    "villages": 26,
    "center": [
      16.695,
      81.468
    ],
    "seed": [
      16.685,
      81.465
    ],
    "highways": "Narayanapuram–Bhimavaram Road",
    "water": "Yerrakaluva & Pippara Drain Junction",
    "highlightsTe": "పిప్పర వద్ద ఎర్రకాలువ–యనమదుర్రు డ్రెయిన్ సంగమం, ఉంగుటూరు అసెంబ్లీ నియోజకవర్గ భాగం (56 పోలింగ్ కేంద్రాలు).",
    "highlightsEn": "Confluence of Yerrakaluva & Yenamadurru Drain at Pippara; part of Unguturu Assembly Constituency (51,895 voters).",
    "areaSqKmEst": 121.45,
    "polygon": [
      [
        16.69917,
        81.525
      ],
      [
        16.6525,
        81.525
      ],
      [
        16.63548,
        81.50068
      ],
      [
        16.64625,
        81.40375
      ],
      [
        16.66737,
        81.38263
      ],
      [
        16.678,
        81.415
      ],
      [
        16.735,
        81.425
      ],
      [
        16.75663,
        81.43881
      ]
    ],
    "theme": {
      "popEst": 69099,
      "urbanPct": 0,
      "literacyPct": 69,
      "density": 680,
      "soilTe": "నల్లరేగడి (Black Cotton Delta)",
      "aquaSharePct": 38,
      "netSownPct": 48,
      "cropFocusTe": "వరి & ఆక్వాకల్చర్ (పిప్పర డ్రెయిన్ బెల్ట్)",
      "cropKey": "paddy_aqua",
      "healthTe": "1 CHC (24x7), 2 PHCs, 28 HWCs",
      "healthTier": "CHC",
      "eduTe": "1 ప్రభుత్వ డిగ్రీ కళాశాల, 5 జూనియర్ కళాశాలలు",
      "enggCount": 0,
      "industryTe": "రైస్ మిల్స్, ఆక్వా & అగ్రో ప్రోసెసింగ్",
      "industryKey": "rice_aqua",
      "pensionsEst": 10140,
      "icdsHub": "తాడేపల్లిగూడెం ICDS",
      "riverBoundary": false,
      "coastal": false
    }
  },
  {
    "id": 8,
    "nameEn": "Narsapuram",
    "nameTe": "నరసాపురం",
    "division": "Narsapuram",
    "divisionTe": "నరసాపురం రెవెన్యూ డివిజన్",
    "ulb": "Municipality (Division & Lok Sabha HQ)",
    "ulbTe": "మున్సిపాలిటీ (డివిజన్ & లోక్‌సభ కేంద్రం)",
    "villages": 17,
    "center": [
      16.433,
      81.696
    ],
    "seed": [
      16.435,
      81.685
    ],
    "highways": "NH-216 (Kruthivennu–Razole)",
    "water": "Vasishta Godavari River & Bay of Bengal",
    "highlightsTe": "పార్లమెంటరీ నియోజకవర్గ కేంద్రం, వశిష్ఠ గోదావరి తీరం, వలందరేవు బ్యాక్‌వాటర్స్, ప్రసిద్ధ నరసాపురం లేస్ పార్క్ (GI క్రోచెట్ లేస్).",
    "highlightsEn": "Narsapuram Lok Sabha & Revenue Division HQ on Vasishta Godavari banks; world-famous GI-tagged Crochet Lace Park & Valanderarevu Backwaters.",
    "areaSqKmEst": 130.73,
    "polygon": [
      [
        16.46505,
        81.62151
      ],
      [
        16.48726,
        81.65323
      ],
      [
        16.45972,
        81.73583
      ],
      [
        16.44725,
        81.74371
      ],
      [
        16.43,
        81.72
      ],
      [
        16.365,
        81.725
      ],
      [
        16.332,
        81.692
      ],
      [
        16.33456,
        81.67225
      ]
    ],
    "theme": {
      "popEst": 138295,
      "urbanPct": 44.5,
      "literacyPct": 74.2,
      "density": 940,
      "soilTe": "తీర ఇసుక & ఒండ్రు నేలలు (Coastal Sandy)",
      "aquaSharePct": 28,
      "netSownPct": 44,
      "cropFocusTe": "వరి, కొబ్బరి (Coconut) & ఆక్వా",
      "cropKey": "coconut_paddy",
      "healthTe": "ఏరియా ఆసుపత్రి (1 AH), 3 UPHCs, 2 PHCs",
      "healthTier": "AH",
      "eduTe": "స్వర్ణాంధ్ర & శ్రీ వాసవి (2 Engg, 4 Degree)",
      "enggCount": 2,
      "industryTe": "క్రోచెట్ లేస్ (GI), కాయిర్ (Coir), ఆక్వా ప్రాసెసింగ్",
      "industryKey": "coir_lace",
      "pensionsEst": 18079,
      "icdsHub": "నరసాపురం ICDS ప్రాజెక్ట్",
      "riverBoundary": true,
      "coastal": true
    }
  },
  {
    "id": 9,
    "nameEn": "Mogalthur",
    "nameTe": "మొగల్తూరు",
    "division": "Narsapuram",
    "divisionTe": "నరసాపురం రెవెన్యూ డివిజన్",
    "ulb": "Rural Mandal",
    "ulbTe": "గ్రామీణ మండలం",
    "villages": 6,
    "center": [
      16.418,
      81.606
    ],
    "seed": [
      16.4,
      81.595
    ],
    "highways": "NH-216 Coastal Highway",
    "water": "Bay of Bengal (19 km Coastal Belt)",
    "highlightsTe": "పేరుపాలెం బీచ్, మొల్లపర్రు బీచ్, ముత్యాలపల్లి శ్రీ బండి ముత్యాలమ్మ ఆలయం, కొబ్బరి తోటలు & రొయ్యల పెంపకం.",
    "highlightsEn": "Home to scenic Perupalem & Mollaparru Beaches along the 19 km Bay of Bengal coastline and Sri Bandi Mutyalamma Temple.",
    "areaSqKmEst": 181.28,
    "polygon": [
      [
        16.41265,
        81.49052
      ],
      [
        16.47185,
        81.57563
      ],
      [
        16.46505,
        81.62151
      ],
      [
        16.33456,
        81.67225
      ],
      [
        16.342,
        81.615
      ],
      [
        16.362,
        81.545
      ],
      [
        16.38967,
        81.47768
      ]
    ],
    "theme": {
      "popEst": 74145,
      "urbanPct": 0,
      "literacyPct": 65.8,
      "density": 590,
      "soilTe": "తీర ప్రాంత ఇసుక నేలలు (19 km Sea Coast)",
      "aquaSharePct": 45,
      "netSownPct": 32,
      "cropFocusTe": "ఆక్వా (రొయ్యలు), కొబ్బరి & వరి",
      "cropKey": "coastal_aqua",
      "healthTe": "2 PHCs, 24 HWCs",
      "healthTier": "PHC",
      "eduTe": "3 జూనియర్ కళాశాలలు, 1 ITI",
      "enggCount": 0,
      "industryTe": "మత్స్య, ఆక్వా ప్రాసెసింగ్ & కొబ్బరి పీచు (Coir)",
      "industryKey": "coir_lace",
      "pensionsEst": 11287,
      "icdsHub": "నరసాపురం ICDS",
      "riverBoundary": false,
      "coastal": true
    }
  },
  {
    "id": 10,
    "nameEn": "Palakol",
    "nameTe": "పాలకొల్లు",
    "division": "Narsapuram",
    "divisionTe": "నరసాపురం రెవెన్యూ డివిజన్",
    "ulb": "Municipality",
    "ulbTe": "మున్సిపాలిటీ",
    "villages": 19,
    "center": [
      16.517,
      81.725
    ],
    "seed": [
      16.51,
      81.71
    ],
    "highways": "NH-165 & NH-216 (Digamarru Junction)",
    "water": "Narasapuram Canal",
    "highlightsTe": "శ్రీ క్షీరారామలింగేశ్వర స్వామి ఆలయం (క్షీరారామం - పంచారామ క్షేత్రం, జాతీయ ప్రాముఖ్యత స్మారక చిహ్నం), లేస్ & వాణిజ్య కేంద్రం.",
    "highlightsEn": "Municipality famous for Ksheeraramam Pancharama Kshetra (ASI Protected Monument), lace craft, and NH-165/NH-216 junction.",
    "areaSqKmEst": 74.72,
    "polygon": [
      [
        16.45972,
        81.73583
      ],
      [
        16.48726,
        81.65323
      ],
      [
        16.55141,
        81.67011
      ],
      [
        16.53958,
        81.75295
      ]
    ],
    "theme": {
      "popEst": 127910,
      "urbanPct": 51,
      "literacyPct": 75.6,
      "density": 1180,
      "soilTe": "నల్లరేగడి & గోదావరి ఒండ్రు",
      "aquaSharePct": 14,
      "netSownPct": 56,
      "cropFocusTe": "వరి, కొబ్బరి & అరటి (Plantains)",
      "cropKey": "coconut_paddy",
      "healthTe": "ఏరియా ఆసుపత్రి (1 AH), 3 UPHCs, 2 PHCs",
      "healthTier": "AH",
      "eduTe": "1 ఇంజనీరింగ్, 4 డిగ్రీ, 11 జూనియర్ కళాశాలలు",
      "enggCount": 1,
      "industryTe": "లేస్ క్రాఫ్ట్, రైస్ మిల్స్, కాయిర్ & టెక్స్‌టైల్స్",
      "industryKey": "coir_lace",
      "pensionsEst": 15688,
      "icdsHub": "పాలకొల్లు ICDS ప్రాజెక్ట్",
      "riverBoundary": false,
      "coastal": false
    }
  },
  {
    "id": 11,
    "nameEn": "Poduru",
    "nameTe": "పోడూరు",
    "division": "Narsapuram",
    "divisionTe": "నరసాపురం రెవెన్యూ డివిజన్",
    "ulb": "Rural Mandal",
    "ulbTe": "గ్రామీణ మండలం",
    "villages": 14,
    "center": [
      16.583,
      81.732
    ],
    "seed": [
      16.58,
      81.72
    ],
    "highways": "Palakol–Penugonda Road",
    "water": "Godavari Western Delta Canals",
    "highlightsTe": "సారవంతమైన కొబ్బరి, అరటి మరియు వరి తోటలతో కూడిన డెల్టా మండలం.",
    "highlightsEn": "Lush Godavari delta belt renowned for coconut groves, plantains, and double-crop paddy.",
    "areaSqKmEst": 79.39,
    "polygon": [
      [
        16.63011,
        81.70663
      ],
      [
        16.61598,
        81.75466
      ],
      [
        16.54958,
        81.76711
      ],
      [
        16.53958,
        81.75295
      ],
      [
        16.55141,
        81.67011
      ],
      [
        16.575,
        81.66
      ]
    ],
    "theme": {
      "popEst": 63276,
      "urbanPct": 0,
      "literacyPct": 70.8,
      "density": 730,
      "soilTe": "గోదావరి డెల్టా ఒండ్రు నేలలు",
      "aquaSharePct": 8,
      "netSownPct": 66,
      "cropFocusTe": "కొబ్బరి (Coconut), వరి & అరటి",
      "cropKey": "coconut_paddy",
      "healthTe": "2 PHCs, 24 HWCs",
      "healthTier": "PHC",
      "eduTe": "3 జూనియర్ కళాశాలలు, 1 పాలిటెక్నిక్",
      "enggCount": 0,
      "industryTe": "కొబ్బరి పీచు (Coir), నూనె & రైస్ మిల్స్",
      "industryKey": "coir_lace",
      "pensionsEst": 8800,
      "icdsHub": "పాలకొల్లు ICDS",
      "riverBoundary": false,
      "coastal": false
    }
  },
  {
    "id": 12,
    "nameEn": "Elamanchili",
    "nameTe": "యలమంచిలి",
    "division": "Narsapuram",
    "divisionTe": "నరసాపురం రెవెన్యూ డివిజన్",
    "ulb": "Rural Mandal",
    "ulbTe": "గ్రామీణ మండలం",
    "villages": 15,
    "center": [
      16.498,
      81.785
    ],
    "seed": [
      16.495,
      81.78
    ],
    "highways": "NH-216 (Palakol–Razole Bridge)",
    "water": "Vasishta Godavari River Boundary",
    "highlightsTe": "వశిష్ఠ గోదావరి నదీ తీర మండలం, కోనసీమ సరిహద్దు మరియు సారవంతమైన లంక భూములు.",
    "highlightsEn": "Situated on the banks of River Vasishta Godavari bordering Konaseema; rich alluvial lanka lands.",
    "areaSqKmEst": 61.22,
    "polygon": [
      [
        16.45972,
        81.73583
      ],
      [
        16.53958,
        81.75295
      ],
      [
        16.54958,
        81.76711
      ],
      [
        16.5369,
        81.83051
      ],
      [
        16.52,
        81.826
      ],
      [
        16.47,
        81.775
      ],
      [
        16.44725,
        81.74371
      ]
    ],
    "theme": {
      "popEst": 64829,
      "urbanPct": 0,
      "literacyPct": 69.2,
      "density": 710,
      "soilTe": "గోదావరి లంక & ఒండ్రు నేలలు",
      "aquaSharePct": 10,
      "netSownPct": 64,
      "cropFocusTe": "కొబ్బరి, అరటి, కూరగాయలు & వరి",
      "cropKey": "coconut_paddy",
      "healthTe": "2 PHCs, 25 HWCs",
      "healthTier": "PHC",
      "eduTe": "2 జూనియర్ కళాశాలలు, ఉన్నత పాఠశాలలు",
      "enggCount": 0,
      "industryTe": "కొబ్బరి, అగ్రో & ఇటుక పరిశ్రమలు",
      "industryKey": "coir_lace",
      "pensionsEst": 9183,
      "icdsHub": "ఆచంట / పాలకొల్లు ICDS",
      "riverBoundary": true,
      "coastal": false
    }
  },
  {
    "id": 13,
    "nameEn": "Achanta",
    "nameTe": "ఆచంట",
    "division": "Narsapuram",
    "divisionTe": "నరసాపురం రెవెన్యూ డివిజన్",
    "ulb": "Rural Mandal",
    "ulbTe": "గ్రామీణ మండలం",
    "villages": 10,
    "center": [
      16.601,
      81.805
    ],
    "seed": [
      16.595,
      81.8
    ],
    "highways": "Penugonda–Palakol River Road",
    "water": "Vasishta Godavari River Boundary",
    "highlightsTe": "ఆచంట అసెంబ్లీ నియోజకవర్గ కేంద్రం, శ్రీ ఉమా రామలింగేశ్వర స్వామి ఆలయం, వశిష్ఠ గోదావరి తీరం.",
    "highlightsEn": "Achanta Assembly Constituency HQ on Vasishta Godavari; home to historic Sri Uma Ramalingeswara Swamy Temple.",
    "areaSqKmEst": 89.13,
    "polygon": [
      [
        16.54958,
        81.76711
      ],
      [
        16.61598,
        81.75466
      ],
      [
        16.66316,
        81.81471
      ],
      [
        16.65,
        81.825
      ],
      [
        16.58,
        81.842
      ],
      [
        16.5369,
        81.83051
      ]
    ],
    "theme": {
      "popEst": 62985,
      "urbanPct": 0,
      "literacyPct": 70.5,
      "density": 720,
      "soilTe": "గోదావరి నదీ తీర ఒండ్రు నేలలు",
      "aquaSharePct": 6,
      "netSownPct": 68,
      "cropFocusTe": "వరి, కొబ్బరి, అరటి & కూరగాయలు",
      "cropKey": "coconut_paddy",
      "healthTe": "1 CHC (24x7), 1 PHC, 22 HWCs",
      "healthTier": "CHC",
      "eduTe": "1 డిగ్రీ, 4 జూనియర్ కళాశాలలు",
      "enggCount": 0,
      "industryTe": "అగ్రో ప్రాసెసింగ్, కాయిర్ & ఇటుక బట్టీలు",
      "industryKey": "coir_lace",
      "pensionsEst": 8896,
      "icdsHub": "ఆచంట ICDS ప్రాజెక్ట్",
      "riverBoundary": true,
      "coastal": false
    }
  },
  {
    "id": 14,
    "nameEn": "Penugonda",
    "nameTe": "పెనుగొండ",
    "division": "Narsapuram",
    "divisionTe": "నరసాపురం రెవెన్యూ డివిజన్",
    "ulb": "Rural Mandal",
    "ulbTe": "గ్రామీణ మండలం",
    "villages": 14,
    "center": [
      16.663,
      81.745
    ],
    "seed": [
      16.665,
      81.745
    ],
    "highways": "NH-216A (Tanuku–Ravulapalem)",
    "water": "Vasishta Godavari River",
    "highlightsTe": "శ్రీ వాసవి కన్యకాపరమేశ్వరి అమ్మవారి ఆలయం (వైశ్యుల కాశీ - ఏడంతస్తుల గాలి గోపురం), శ్రీ నాగేశ్వర స్వామి ఆలయం.",
    "highlightsEn": "Pilgrimage center revered as Kasi of Vysyas — Sri Vasavi Kanyakaparameswari Temple (7-storied Gali Gopuram) & Sri Nageswara Swamy Temple.",
    "areaSqKmEst": 87.72,
    "polygon": [
      [
        16.61598,
        81.75466
      ],
      [
        16.63011,
        81.70663
      ],
      [
        16.6508,
        81.69973
      ],
      [
        16.73632,
        81.75618
      ],
      [
        16.705,
        81.782
      ],
      [
        16.66316,
        81.81471
      ]
    ],
    "theme": {
      "popEst": 72884,
      "urbanPct": 0,
      "literacyPct": 72.3,
      "density": 830,
      "soilTe": "గోదావరి డెల్టా ఒండ్రు నేలలు",
      "aquaSharePct": 5,
      "netSownPct": 70,
      "cropFocusTe": "వరి, కొబ్బరి & ఆయిల్ పామ్",
      "cropKey": "paddy",
      "healthTe": "2 PHCs, 26 HWCs",
      "healthTier": "PHC",
      "eduTe": "SVKP డిగ్రీ & PG కళాశాల, 5 జూనియర్ కళాశాలలు",
      "enggCount": 0,
      "industryTe": "రైస్ మిల్స్, నూనె & వ్యవసాయ వాణిజ్యం",
      "industryKey": "rice",
      "pensionsEst": 9757,
      "icdsHub": "పెనుగొండ ICDS",
      "riverBoundary": false,
      "coastal": false
    }
  },
  {
    "id": 15,
    "nameEn": "Penumantra",
    "nameTe": "పెనుమంట్ర",
    "division": "Narsapuram",
    "divisionTe": "నరసాపురం రెవెన్యూ డివిజన్",
    "ulb": "Rural Mandal",
    "ulbTe": "గ్రామీణ మండలం",
    "villages": 16,
    "center": [
      16.642,
      81.662
    ],
    "seed": [
      16.635,
      81.655
    ],
    "highways": "Attili–Penugonda–Palakol Link",
    "water": "Gosthani River & Delta Canals",
    "highlightsTe": "దక్షిణ కాశీగా ప్రసిద్ధి చెందిన జుత్తిగ (ఉమా వాసుకి రవి సోమేశ్వర స్వామి) & నత్తా రామేశ్వరం ఆలయాలు.",
    "highlightsEn": "Famous for twin Dakshina Kasi temples on Gosthani River: Juttiga Someswara Swamy & Natta Rameswaram (conch-shell Linga).",
    "areaSqKmEst": 90.97,
    "polygon": [
      [
        16.6885,
        81.64035
      ],
      [
        16.6508,
        81.69973
      ],
      [
        16.63011,
        81.70663
      ],
      [
        16.575,
        81.66
      ],
      [
        16.5992,
        81.5995
      ],
      [
        16.61947,
        81.59105
      ]
    ],
    "theme": {
      "popEst": 61917,
      "urbanPct": 0,
      "literacyPct": 71.4,
      "density": 745,
      "soilTe": "నల్లరేగడి (Black Cotton Delta)",
      "aquaSharePct": 12,
      "netSownPct": 65,
      "cropFocusTe": "వరి (Paddy) & కొబ్బరి",
      "cropKey": "paddy",
      "healthTe": "2 PHCs, 24 HWCs",
      "healthTier": "PHC",
      "eduTe": "3 జూనియర్ కళాశాలలు, 1 ITI",
      "enggCount": 0,
      "industryTe": "రైస్ మిల్స్ & అగ్రో పరిశ్రమలు",
      "industryKey": "rice",
      "pensionsEst": 8513,
      "icdsHub": "పెనుగొండ ICDS",
      "riverBoundary": false,
      "coastal": false
    }
  },
  {
    "id": 16,
    "nameEn": "Tadepalligudem",
    "nameTe": "తాడేపల్లిగూడెం",
    "division": "Tadepalligudem",
    "divisionTe": "తాడేపల్లిగూడెం రెవెన్యూ డివిజన్",
    "ulb": "Municipality (Division HQ)",
    "ulbTe": "మున్సిపాలిటీ (డివిజన్ కేంద్రం)",
    "villages": 20,
    "center": [
      16.8147,
      81.5272
    ],
    "seed": [
      16.845,
      81.525
    ],
    "highways": "NH-216A & Howrah–Chennai Main Rail",
    "water": "Yerrakaluva & Eluru Canal",
    "highlightsTe": "రెవెన్యూ డివిజన్ కేంద్రం, NIT ఆంధ్రప్రదేశ్, డా. వై.ఎస్.ఆర్. ఉద్యాన విశ్వవిద్యాలయం, ఆసియాలోని పెద్ద ధాన్యం & ఆహార మార్కెట్లలో ఒకటి.",
    "highlightsEn": "Revenue Division HQ on NH-216A & Main Railway Trunk; home to NIT Andhra Pradesh, Dr. YSR Horticultural University & major grain market.",
    "areaSqKmEst": 192.59,
    "polygon": [
      [
        16.925,
        81.468
      ],
      [
        16.922,
        81.52
      ],
      [
        16.89,
        81.578
      ],
      [
        16.842,
        81.608
      ],
      [
        16.81374,
        81.6125
      ],
      [
        16.79323,
        81.59882
      ],
      [
        16.81061,
        81.45108
      ],
      [
        16.855,
        81.445
      ]
    ],
    "theme": {
      "popEst": 169059,
      "urbanPct": 60.4,
      "literacyPct": 74.8,
      "density": 1120,
      "soilTe": "నల్లరేగడి & ఎర్ర నేలల సమ్మేళనం",
      "aquaSharePct": 12,
      "netSownPct": 52,
      "cropFocusTe": "వరి, ఆయిల్ పామ్ (Oil Palm), మామిడి & జామ",
      "cropKey": "oilpalm_paddy",
      "healthTe": "ఏరియా ఆసుపత్రి (1 AH), 3 UPHCs, 2 PHCs",
      "healthTier": "AH",
      "eduTe": "NIT ఆంధ్రప్రదేశ్ (Govt Engg), YSR ఉద్యాన విశ్వవిద్యాలయం (2 Engg)",
      "enggCount": 2,
      "industryTe": "ధాన్యం మార్కెట్, ఆయిల్ మిల్స్, ఫుడ్ ప్రాసెసింగ్, ఇటుక పరిశ్రమలు",
      "industryKey": "sugar_chem",
      "pensionsEst": 17601,
      "icdsHub": "తాడేపల్లిగూడెం ICDS ప్రాజెక్ట్",
      "riverBoundary": false,
      "coastal": false
    }
  },
  {
    "id": 17,
    "nameEn": "Pentapadu",
    "nameTe": "పెంటపాడు",
    "division": "Tadepalligudem",
    "divisionTe": "తాడేపల్లిగూడెం రెవెన్యూ డివిజన్",
    "ulb": "Rural Mandal",
    "ulbTe": "గ్రామీణ మండలం",
    "villages": 21,
    "center": [
      16.762,
      81.515
    ],
    "seed": [
      16.76,
      81.515
    ],
    "highways": "Tadepalligudem–Bhimavaram Highway",
    "water": "Yerrakaluva & Eluru Canal",
    "highlightsTe": "వ్యవసాయ, రైస్ మిల్లులు మరియు ఇటుక పరిశ్రమలకు ప్రసిద్ధి చెందిన మండలం.",
    "highlightsEn": "Key agro-industrial corridor south of Tadepalligudem known for rice mills, brick kilns, and paddy cultivation.",
    "areaSqKmEst": 129.27,
    "polygon": [
      [
        16.79323,
        81.59882
      ],
      [
        16.76565,
        81.59623
      ],
      [
        16.69917,
        81.525
      ],
      [
        16.75663,
        81.43881
      ],
      [
        16.782,
        81.455
      ],
      [
        16.81061,
        81.45108
      ]
    ],
    "theme": {
      "popEst": 67449,
      "urbanPct": 0,
      "literacyPct": 69.6,
      "density": 690,
      "soilTe": "నల్లరేగడి (Black Cotton Delta)",
      "aquaSharePct": 15,
      "netSownPct": 60,
      "cropFocusTe": "వరి, ఆయిల్ పామ్ & మామిడి",
      "cropKey": "oilpalm_paddy",
      "healthTe": "2 PHCs, 26 HWCs",
      "healthTier": "PHC",
      "eduTe": "1 పాలిటెక్నిక్, 4 జూనియర్ కళాశాలలు",
      "enggCount": 0,
      "industryTe": "రైస్ మిల్స్, ఇటుక & వ్యవసాయ పరిశ్రమలు",
      "industryKey": "rice",
      "pensionsEst": 9087,
      "icdsHub": "తాడేపల్లిగూడెం ICDS",
      "riverBoundary": false,
      "coastal": false
    }
  },
  {
    "id": 18,
    "nameEn": "Tanuku",
    "nameTe": "తణుకు",
    "division": "Tadepalligudem",
    "divisionTe": "తాడేపల్లిగూడెం రెవెన్యూ డివిజన్",
    "ulb": "Municipality",
    "ulbTe": "మున్సిపాలిటీ",
    "villages": 11,
    "center": [
      16.7566,
      81.6815
    ],
    "seed": [
      16.745,
      81.675
    ],
    "highways": "NH-216A (Vijayawada–Ravulapalem)",
    "water": "Gosthani & Velpuru Canal",
    "highlightsTe": "జిల్లా ప్రధాన పారిశ్రామిక నగరం — చక్కెర, రసాయనాలు, ఎరువులు, ఫార్మా & టెక్స్‌టైల్ పరిశ్రమలు, నన్నయ సాహిత్య వారసత్వం.",
    "highlightsEn": "Premier industrial municipality (Sugar, Chemicals, Fertilizers, Pharma & Textiles) on NH-216A; rich Telugu literary heritage.",
    "areaSqKmEst": 99.86,
    "polygon": [
      [
        16.70183,
        81.63878
      ],
      [
        16.76565,
        81.59623
      ],
      [
        16.79323,
        81.59882
      ],
      [
        16.81374,
        81.6125
      ],
      [
        16.798,
        81.615
      ],
      [
        16.785,
        81.68
      ],
      [
        16.762,
        81.735
      ],
      [
        16.74777,
        81.74673
      ]
    ],
    "theme": {
      "popEst": 144118,
      "urbanPct": 62.5,
      "literacyPct": 76.9,
      "density": 1360,
      "soilTe": "నల్లరేగడి (Black Cotton Delta)",
      "aquaSharePct": 4,
      "netSownPct": 58,
      "cropFocusTe": "వరి, చెరకు & ఆయిల్ పామ్",
      "cropKey": "oilpalm_paddy",
      "healthTe": "ఏరియా ఆసుపత్రి (1 AH), 3 UPHCs, 1 PHC, 2 ESI",
      "healthTier": "AH",
      "eduTe": "1 ఇంజనీరింగ్, 4 డిగ్రీ, 14 జూనియర్, 2 పాలిటెక్నిక్",
      "enggCount": 1,
      "industryTe": "చక్కెర (Sugar), రసాయనాలు & ఎరువులు (Andhra Sugars), ఫార్మా",
      "industryKey": "sugar_chem",
      "pensionsEst": 14157,
      "icdsHub": "తణుకు ICDS ప్రాజెక్ట్",
      "riverBoundary": false,
      "coastal": false
    }
  },
  {
    "id": 19,
    "nameEn": "Attili",
    "nameTe": "అత్తిలి",
    "division": "Tadepalligudem",
    "divisionTe": "తాడేపల్లిగూడెం రెవెన్యూ డివిజన్",
    "ulb": "Rural Mandal",
    "ulbTe": "గ్రామీణ మండలం",
    "villages": 16,
    "center": [
      16.69,
      81.598
    ],
    "seed": [
      16.685,
      81.585
    ],
    "highways": "Tanuku–Bhimavaram Railway & Road",
    "water": "Gosthani Canal",
    "highlightsTe": "తణుకు–భీమవరం మధ్య ప్రధాన వాణిజ్య, విద్యా మరియు రైల్వే జంక్షన్ ప్రాంతం.",
    "highlightsEn": "Bustling commercial & agricultural center linking Tanuku and Bhimavaram via road and railway.",
    "areaSqKmEst": 121.55,
    "polygon": [
      [
        16.69917,
        81.525
      ],
      [
        16.76565,
        81.59623
      ],
      [
        16.70183,
        81.63878
      ],
      [
        16.6885,
        81.64035
      ],
      [
        16.61947,
        81.59105
      ],
      [
        16.6525,
        81.525
      ]
    ],
    "theme": {
      "popEst": 66187,
      "urbanPct": 0,
      "literacyPct": 71,
      "density": 790,
      "soilTe": "నల్లరేగడి (Black Cotton Delta)",
      "aquaSharePct": 14,
      "netSownPct": 64,
      "cropFocusTe": "వరి (Paddy) & ఆయిల్ పామ్",
      "cropKey": "paddy",
      "healthTe": "2 PHCs, 24 HWCs",
      "healthTier": "PHC",
      "eduTe": "1 డిగ్రీ కళాశాల, 5 జూనియర్ కళాశాలలు",
      "enggCount": 0,
      "industryTe": "రైస్ మిల్స్ & అగ్రో వ్యాపారం",
      "industryKey": "rice",
      "pensionsEst": 8992,
      "icdsHub": "తణుకు ICDS",
      "riverBoundary": false,
      "coastal": false
    }
  },
  {
    "id": 20,
    "nameEn": "Iragavaram",
    "nameTe": "ఇరగవరం",
    "division": "Tadepalligudem",
    "divisionTe": "తాడేపల్లిగూడెం రెవెన్యూ డివిజన్",
    "ulb": "Rural Mandal",
    "ulbTe": "గ్రామీణ మండలం",
    "villages": 22,
    "center": [
      16.698,
      81.695
    ],
    "seed": [
      16.698,
      81.695
    ],
    "highways": "Tanuku–Penugonda–Relangi Road",
    "water": "Gosthani Canal Network",
    "highlightsTe": "రేలంగి శ్రీ ఆంజనేయ స్వామి & శ్రీ మంటాలమ్మ తల్లి ఆలయాలు, సమృద్ధిగా కాలువ నీటిపారుదల వ్యవసాయం.",
    "highlightsEn": "Known for Sri Anjaneya Swamy & Sri Mantalamma Talli Temples at Relangi and dense canal-irrigated paddy fields.",
    "areaSqKmEst": 62.33,
    "polygon": [
      [
        16.6508,
        81.69973
      ],
      [
        16.6885,
        81.64035
      ],
      [
        16.70183,
        81.63878
      ],
      [
        16.74777,
        81.74673
      ],
      [
        16.73632,
        81.75618
      ]
    ],
    "theme": {
      "popEst": 66573,
      "urbanPct": 0,
      "literacyPct": 70.6,
      "density": 750,
      "soilTe": "నల్లరేగడి (Black Cotton Delta)",
      "aquaSharePct": 8,
      "netSownPct": 68,
      "cropFocusTe": "వరి (Paddy) & చెరకు / కొబ్బరి",
      "cropKey": "paddy",
      "healthTe": "2 PHCs, 26 HWCs",
      "healthTier": "PHC",
      "eduTe": "3 జూనియర్ కళాశాలలు, ఉన్నత పాఠశాలలు",
      "enggCount": 0,
      "industryTe": "రైస్ మిల్స్ & చక్కెర అనుబంధ పరిశ్రమలు",
      "industryKey": "rice",
      "pensionsEst": 9084,
      "icdsHub": "తణుకు ICDS",
      "riverBoundary": false,
      "coastal": false
    }
  }
];
var WEST_GODAVARI_INFRASTRUCTURE = {
  "highways": [
    {
      "id": "NH-165",
      "nameEn": "NH-165 (Kaikaluru – Akiveedu – Bhimavaram – Palakol – Digamarru)",
      "nameTe": "జాతీయ రహదారి NH-165 (కైకలూరు – భీమవరం – పాలకొల్లు – దిగమర్రు)",
      "color": "#f59e0b",
      "coords": [
        [
          16.555,
          81.295
        ],
        [
          16.582,
          81.377
        ],
        [
          16.593,
          81.452
        ],
        [
          16.5449,
          81.5212
        ],
        [
          16.535,
          81.622
        ],
        [
          16.517,
          81.725
        ],
        [
          16.498,
          81.765
        ]
      ]
    },
    {
      "id": "NH-216",
      "nameEn": "NH-216 (Kruthivennu – Mogalthur – Narsapuram – Razole)",
      "nameTe": "జాతీయ రహదారి NH-216 (కృత్తివెన్ను – మొగల్తూరు – నరసాపురం – రాజోలు)",
      "color": "#ef4444",
      "coords": [
        [
          16.425,
          81.425
        ],
        [
          16.405,
          81.51
        ],
        [
          16.418,
          81.606
        ],
        [
          16.433,
          81.696
        ],
        [
          16.47,
          81.76
        ],
        [
          16.462,
          81.815
        ]
      ]
    },
    {
      "id": "NH-216A",
      "nameEn": "NH-216A (Vijayawada – Tadepalligudem – Tanuku – Ravulapalem)",
      "nameTe": "జాతీయ రహదారి NH-216A (విజయవాడ – తాడేపల్లిగూడెం – తణుకు – రావులపాలెం)",
      "color": "#f97316",
      "coords": [
        [
          16.82,
          81.44
        ],
        [
          16.8147,
          81.5272
        ],
        [
          16.778,
          81.61
        ],
        [
          16.7566,
          81.6815
        ],
        [
          16.72,
          81.755
        ],
        [
          16.705,
          81.805
        ]
      ]
    }
  ],
  "waterways": [
    {
      "id": "vasishta_godavari",
      "nameEn": "River Vasishta Godavari (Eastern Boundary)",
      "nameTe": "వశిష్ఠ గోదావరి నది (తూర్పు సరిహద్దు)",
      "color": "#0ea5e9",
      "weight": 6,
      "coords": [
        [
          16.715,
          81.785
        ],
        [
          16.665,
          81.825
        ],
        [
          16.601,
          81.842
        ],
        [
          16.54,
          81.832
        ],
        [
          16.485,
          81.785
        ],
        [
          16.433,
          81.718
        ],
        [
          16.365,
          81.725
        ],
        [
          16.325,
          81.705
        ]
      ]
    },
    {
      "id": "yerrakaluva",
      "nameEn": "Yerrakaluva (Veerampalem to Pippara)",
      "nameTe": "ఎర్రకాలువ (వీరంపాలెం నుండి పిప్పర వరకు)",
      "color": "#38bdf8",
      "weight": 4,
      "coords": [
        [
          16.92,
          81.495
        ],
        [
          16.86,
          81.535
        ],
        [
          16.795,
          81.565
        ],
        [
          16.73,
          81.535
        ],
        [
          16.69,
          81.518
        ]
      ]
    },
    {
      "id": "yenamadurru_drain",
      "nameEn": "Yenamadurru Drain (Pippara – Bhimavaram – L.G. Padu)",
      "nameTe": "యనమదుర్రు డ్రెయిన్ (పిప్పర – భీమవరం – ఎల్.జి.పాడు)",
      "color": "#06b6d4",
      "weight": 4.5,
      "coords": [
        [
          16.69,
          81.518
        ],
        [
          16.63,
          81.518
        ],
        [
          16.58,
          81.522
        ],
        [
          16.5449,
          81.523
        ],
        [
          16.49,
          81.512
        ],
        [
          16.435,
          81.495
        ],
        [
          16.385,
          81.472
        ]
      ]
    },
    {
      "id": "coastal_belt",
      "nameEn": "19 km Bay of Bengal Coastal Belt (Perupalem – Antarvedi)",
      "nameTe": "19 కి.మీ. బంగాళాఖాతం తీర ప్రాంతం (పేరుపాలెం – అంతర్వేది)",
      "color": "#22d3ee",
      "weight": 4,
      "dashArray": "6, 5",
      "coords": [
        [
          16.362,
          81.545
        ],
        [
          16.342,
          81.615
        ],
        [
          16.332,
          81.692
        ]
      ]
    }
  ],
  "landmarks": [
    {
      "nameTe": "శ్రీ సోమేశ్వర స్వామి (సోమారామం)",
      "nameEn": "Somaramam Pancharama Kshetra, Bhimavaram",
      "icon": "🛕",
      "cat": "Pancharama",
      "lat": 16.5432,
      "lng": 81.539,
      "mandal": "Bhimavaram"
    },
    {
      "nameTe": "శ్రీ మవుళ్ళమ్మ అమ్మవారి ఆలయం",
      "nameEn": "Sri Mavullamma Ammavari Temple, Bhimavaram",
      "icon": "🛕",
      "cat": "Heritage",
      "lat": 16.5416,
      "lng": 81.5256,
      "mandal": "Bhimavaram"
    },
    {
      "nameTe": "శ్రీ క్షీరారామలింగేశ్వర స్వామి (క్షీరారామం)",
      "nameEn": "Ksheeraramam Pancharama Kshetra, Palakol",
      "icon": "🛕",
      "cat": "Pancharama",
      "lat": 16.5175,
      "lng": 81.7295,
      "mandal": "Palakol"
    },
    {
      "nameTe": "శ్రీ వాసవి కన్యకాపరమేశ్వరి ఆలయం",
      "nameEn": "Sri Vasavi Kanyakaparameswari Temple, Penugonda",
      "icon": "🛕",
      "cat": "Pilgrimage",
      "lat": 16.6635,
      "lng": 81.7455,
      "mandal": "Penugonda"
    },
    {
      "nameTe": "జుత్తిగ & నత్తా రామేశ్వరం (దక్షిణ కాశీ)",
      "nameEn": "Juttiga & Natta Rameswaram Temples",
      "icon": "🛕",
      "cat": "Heritage",
      "lat": 16.638,
      "lng": 81.668,
      "mandal": "Penumantra"
    },
    {
      "nameTe": "కళ్ళకూరు శ్రీ వేంకటేశ్వర స్వామి ఆలయం",
      "nameEn": "Sri Venkateswara Swamy Temple, Kallakuru",
      "icon": "🛕",
      "cat": "Pilgrimage",
      "lat": 16.498,
      "lng": 81.438,
      "mandal": "Kalla"
    },
    {
      "nameTe": "పేరుపాలెం బీచ్ & రిసార్ట్స్",
      "nameEn": "Perupalem Beach (Bay of Bengal Coast)",
      "icon": "🏖️",
      "cat": "Tourism",
      "lat": 16.348,
      "lng": 81.588,
      "mandal": "Mogalthur"
    },
    {
      "nameTe": "నరసాపురం లేస్ పార్క్ & వలందరేవు",
      "nameEn": "Narsapuram Lace Park & Valanderarevu Backwaters",
      "icon": "🧶",
      "cat": "Handicraft",
      "lat": 16.4335,
      "lng": 81.701,
      "mandal": "Narsapuram"
    },
    {
      "nameTe": "NIT ఆంధ్రప్రదేశ్ (తాడేపల్లిగూడెం)",
      "nameEn": "NIT Andhra Pradesh, Tadepalligudem",
      "icon": "🎓",
      "cat": "Education",
      "lat": 16.835,
      "lng": 81.538,
      "mandal": "Tadepalligudem"
    },
    {
      "nameTe": "కొల్లేరు సరస్సు (పశ్చిమ సరిహద్దు)",
      "nameEn": "Kolleru Lake (Western Border, Akiveedu)",
      "icon": "🦢",
      "cat": "Ecology",
      "lat": 16.612,
      "lng": 81.32,
      "mandal": "Akiveedu"
    },
    {
      "nameTe": "తణుకు పారిశ్రామిక కేంద్రం",
      "nameEn": "Tanuku Industrial & Literary Hub",
      "icon": "🏭",
      "cat": "Industry",
      "lat": 16.7566,
      "lng": 81.6815,
      "mandal": "Tanuku"
    },
    {
      "nameTe": "శ్రీ ఉమా రామలింగేశ్వర స్వామి (ఆచంట)",
      "nameEn": "Sri Uma Ramalingeswara Swamy Temple, Achanta",
      "icon": "🛕",
      "cat": "Pilgrimage",
      "lat": 16.6015,
      "lng": 81.8065,
      "mandal": "Achanta"
    }
  ]
};
var WEST_GODAVARI_PDF_THEMATIC_MARKERS = {
  "health": [
    {
      "nameTe": "జిల్లా ఆసుపత్రి (District Hospital), భీమవరం",
      "detail": "1 District Hospital + 6 UPHCs",
      "icon": "🏥",
      "lat": 16.5418,
      "lng": 81.519,
      "color": "#ef4444"
    },
    {
      "nameTe": "ఏరియా ఆసుపత్రి, తాడేపల్లిగూడెం",
      "detail": "Area Hospital + 3 UPHCs",
      "icon": "🏥",
      "lat": 16.814,
      "lng": 81.531,
      "color": "#f97316"
    },
    {
      "nameTe": "ఏరియా ఆసుపత్రి, తణుకు",
      "detail": "Area Hospital + ESI Dispensary",
      "icon": "🏥",
      "lat": 16.754,
      "lng": 81.685,
      "color": "#f97316"
    },
    {
      "nameTe": "ఏరియా ఆసుపత్రి, పాలకొల్లు",
      "detail": "Area Hospital + 3 UPHCs",
      "icon": "🏥",
      "lat": 16.519,
      "lng": 81.72,
      "color": "#f97316"
    },
    {
      "nameTe": "ఏరియా ఆసుపత్రి, నరసాపురం",
      "detail": "Area Hospital + 3 UPHCs",
      "icon": "🏥",
      "lat": 16.436,
      "lng": 81.692,
      "color": "#f97316"
    },
    {
      "nameTe": "24x7 CHC, ఆకివీడు",
      "detail": "Round-the-clock Community Health Centre",
      "icon": "🚑",
      "lat": 16.584,
      "lng": 81.38,
      "color": "#06b6d4"
    },
    {
      "nameTe": "24x7 CHC, గణపవరం",
      "detail": "Round-the-clock Community Health Centre",
      "icon": "🚑",
      "lat": 16.696,
      "lng": 81.471,
      "color": "#06b6d4"
    },
    {
      "nameTe": "24x7 CHC, ఆచంట",
      "detail": "Round-the-clock Community Health Centre",
      "icon": "🚑",
      "lat": 16.603,
      "lng": 81.801,
      "color": "#06b6d4"
    }
  ],
  "education": [
    {
      "nameTe": "NIT ఆంధ్రప్రదేశ్ & YSR ఉద్యాన వర్సిటీ",
      "detail": "Govt Engineering (1) + Horticulture Univ • తాడేపల్లిగూడెం",
      "icon": "🎓",
      "lat": 16.835,
      "lng": 81.538,
      "color": "#38bdf8"
    },
    {
      "nameTe": "భీమవరం ఇంజనీరింగ్ & డెంటల్ హబ్",
      "detail": "SRKR, SVECW, విష్ణు డెంటల్ (1), DNR • 4 Engg Colleges",
      "icon": "🎓",
      "lat": 16.544,
      "lng": 81.501,
      "color": "#38bdf8"
    },
    {
      "nameTe": "నరసాపురం ఇంజనీరింగ్ క్లస్టర్",
      "detail": "స్వర్ణాంధ్ర & శ్రీ వాసవి • 2 Engg Colleges",
      "icon": "🎓",
      "lat": 16.458,
      "lng": 81.682,
      "color": "#38bdf8"
    },
    {
      "nameTe": "తణుకు సాంకేతిక & డిగ్రీ హబ్",
      "detail": "1 Engg + 4 Degree + 2 Polytechnics",
      "icon": "🎓",
      "lat": 16.759,
      "lng": 81.676,
      "color": "#38bdf8"
    },
    {
      "nameTe": "పాలకొల్లు విద్యా కేంద్రం",
      "detail": "1 Engg + 4 Degree + 11 Junior Colleges",
      "icon": "🎓",
      "lat": 16.521,
      "lng": 81.732,
      "color": "#38bdf8"
    }
  ],
  "industries": [
    {
      "nameTe": "తణుకు – తాడేపల్లిగూడెం పారిశ్రామిక కారిడార్",
      "detail": "చక్కెర (Sugar), రసాయనాలు & ఎరువులు, ఆయిల్ & ధాన్యం మిల్స్",
      "icon": "🏭",
      "lat": 16.768,
      "lng": 81.64,
      "color": "#f59e0b"
    },
    {
      "nameTe": "భీమవరం – ఆకివీడు – కాళ్ళ ఆక్వా హబ్",
      "detail": "51,501 ha చేపల చెరువులు • ఆక్వా & ఫుడ్ ప్రాసెసింగ్",
      "icon": "🦐",
      "lat": 16.53,
      "lng": 81.455,
      "color": "#0ea5e9"
    },
    {
      "nameTe": "నరసాపురం – పాలకొల్లు లేస్ & కాయిర్ క్లస్టర్",
      "detail": "క్రోచెట్ లేస్ (GI), కొబ్బరి పీచు (Coir) & ఇటుక పరిశ్రమలు",
      "icon": "🧶",
      "lat": 16.465,
      "lng": 81.715,
      "color": "#a855f7"
    },
    {
      "nameTe": "19 కి.మీ సముద్ర తీర ప్రాంతం (Coastal Belt)",
      "detail": "తీర ఇసుక నేలలు • పేరుపాలెం – అంతర్వేది",
      "icon": "🏖️",
      "lat": 16.345,
      "lng": 81.615,
      "color": "#22d3ee"
    }
  ]
};
var WEST_GODAVARI_DISTRICT_PROFILE = {
  "meta": {
    "nameTe": "పశ్చిమ గోదావరి జిల్లా",
    "nameEn": "West Godavari District",
    "hqTe": "భీమవరం",
    "hqEn": "Bhimavaram",
    "formedDate": "04.04.2022",
    "coordinates": "16° 15' – 17° 30' N Latitude | 80° 55' – 81° 55' E Longitude",
    "regionTe": "గోదావరి పశ్చిమ డెల్టా ప్రాంతం (కోస్తా ఆంధ్ర)",
    "regionEn": "Godavari Western Delta Region (Coastal Andhra)",
    "coastalBeltKm": 19,
    "riverBoundaryMandals": [
      "యలమంచిలి (Elamanchili)",
      "ఆచంట (Achanta)",
      "నరసాపురం (Narsapuram)"
    ],
    "officialWebsite": "https://westgodavari.ap.gov.in/",
    "officialMapUrl": "https://westgodavari.ap.gov.in/map-of-district/",
    "officialMapImageBounds": [
      [
        16.1035,
        81.1728
      ],
      [
        17.0886,
        81.8905
      ]
    ]
  },
  "boundaries": {
    "north": "రాజమండ్రి / తూర్పు గోదావరి జిల్లా (North: Rajahmundry / East Godavari District)",
    "east": "గోదావరి (వశిష్ఠ) నది & కోనసీమ జిల్లా (East: River Vasishta Godavari & Konaseema District)",
    "south": "కృష్ణా జిల్లా & బంగాళాఖాతం (South: Krishna District & Bay of Bengal – 19 km Coastline)",
    "west": "ఏలూరు జిల్లా & కొల్లేరు సరస్సు (West: Eluru District & Kolleru Lake)"
  },
  "officials": [
    {
      "roleTe": "జిల్లా కలెక్టర్ & మేజిస్ట్రేట్",
      "roleEn": "District Collector & Magistrate",
      "name": "శ్రీమతి సి. నాగరాణి, IAS (Smt. C. Nagarani, IAS)"
    },
    {
      "roleTe": "జాయింట్ కలెక్టర్",
      "roleEn": "Joint Collector",
      "name": "శ్రీమతి కె.ఆర్. కల్పశ్రీ, IAS (Smt. K. R. Kalpasree, IAS)"
    },
    {
      "roleTe": "సూపరింటెండెంట్ ఆఫ్ పోలీస్ (SP)",
      "roleEn": "Superintendent of Police",
      "name": "శ్రీ అద్నాన్ నయీమ్ అస్మి, IPS (Sri Adnan Nayeem Asmi, IPS)"
    },
    {
      "roleTe": "జిల్లా రెవెన్యూ అధికారి (DRO)",
      "roleEn": "District Revenue Officer",
      "name": "శ్రీ ఎం. వెంకటేశ్వర్లు (Sri M. Venkateswarlu)"
    }
  ],
  "general": {
    "areaSqKm": 2278.35,
    "revenueDivisions": 3,
    "mandals": 20,
    "revenueVillages": 318,
    "habitations": 1023,
    "gramPanchayats": 409,
    "gramSachivalayams": 398,
    "gramSachivalayamEmployees": 3382,
    "gramVolunteers": 8441,
    "municipalities": 5,
    "municipalityNames": [
      "భీమవరం (Bhimavaram)",
      "తాడేపల్లిగూడెం (Tadepalligudem)",
      "నరసాపురం (Narsapuram)",
      "పాలకొల్లు (Palakol)",
      "తణుకు (Tanuku)"
    ],
    "nagarPanchayats": 1,
    "nagarPanchayatName": "ఆకివీడు (Akiveedu)",
    "municipalityWards": 198,
    "wardSachivalayams": 137,
    "wardSachivalayamEmployees": 1047,
    "wardVolunteers": 2240,
    "parliamentaryConstituencies": 1,
    "parliamentaryName": "నరసాపురం (Narsapuram)",
    "assemblyConstituencies": "7 పూర్తిగా + 1 భాగం (ఉంగుటూరు నియోజకవర్గంలోని గణపవరం మండలం)",
    "pollingStations": 1517,
    "pollingStationsGanapavaram": 56,
    "totalVoters": 1513232,
    "votersGanapavaram": 51895
  },
  "population2011": {
    "total": 1844898,
    "male": 921771,
    "female": 923127,
    "sexRatio": 1001,
    "child0to6Total": 172582,
    "child0to6Male": 87949,
    "child0to6Female": 84633,
    "rural": 1375974,
    "ruralPct": 74.58,
    "urban": 468924,
    "urbanPct": 25.42,
    "sc": 302836,
    "scPct": 16.41,
    "st": 16926,
    "stPct": 0.92,
    "householdsTotal": 517300,
    "householdsRural": 396350,
    "householdsUrban": 120950,
    "densityPerSqKm": 810
  },
  "literacy": {
    "totalLiterates": 1293384,
    "maleLiterates": 673736,
    "femaleLiterates": 619648,
    "rate": 70.11,
    "maleRate": 73.09,
    "femaleRate": 67.12
  },
  "rainfall2023_24": {
    "normalMm": 1223.5,
    "actualMm": 925.8,
    "deviationPct": -24.3,
    "status": "Deficient (-24.3%) / లోటు వర్షపాతం",
    "tempRange": "19.0°C – 36.2°C (Moderate Coastal Climate)"
  },
  "health": [
    {
      "itemTe": "జిల్లా ఆసుపత్రి (District Hospital)",
      "count": 1
    },
    {
      "itemTe": "ఏరియా ఆసుపత్రులు (Area Hospitals)",
      "count": 4
    },
    {
      "itemTe": "24x7 సామాజిక ఆరోగ్య కేంద్రాలు (CHCs)",
      "count": 3
    },
    {
      "itemTe": "ప్రాథమిక ఆరోగ్య కేంద్రాలు (PHCs)",
      "count": 34
    },
    {
      "itemTe": "పట్టణ ప్రాథమిక ఆరోగ్య కేంద్రాలు (UPHCs)",
      "count": 18
    },
    {
      "itemTe": "సబ్ సెంటర్లు / హెల్త్ & వెల్‌నెస్ కేంద్రాలు",
      "count": 535
    },
    {
      "itemTe": "ESI డిస్పెన్సరీలు (ESI Dispensaries)",
      "count": 4
    },
    {
      "itemTe": "ఆయుష్ కేంద్రాలు (AYUSH)",
      "count": 12
    }
  ],
  "education": [
    {
      "itemTe": "ప్రాథమిక పాఠశాలలు (Primary Schools)",
      "detail": "Govt 1,100 | Aided 13 | Pvt 102",
      "count": 1215
    },
    {
      "itemTe": "ప్రాథమికోన్నత పాఠశాలలు (Upper Primary)",
      "detail": "Govt 93 | Pvt 190",
      "count": 283
    },
    {
      "itemTe": "ఉన్నత పాఠశాలలు (High Schools)",
      "detail": "Govt 214 | Aided 17 | Pvt 205",
      "count": 436
    },
    {
      "itemTe": "దివ్యాంగుల పాఠశాలలు (Physically Challenged)",
      "detail": "Un-Aided 4",
      "count": 4
    },
    {
      "itemTe": "జూనియర్ కళాశాలలు (Junior Colleges)",
      "detail": "Govt 15 | Aided 5 | Pvt 86 | SW 2",
      "count": 108
    },
    {
      "itemTe": "డిగ్రీ కళాశాలలు (Degree Colleges)",
      "detail": "Govt 6 | Aided 5 | Un-Aided 15",
      "count": 26
    },
    {
      "itemTe": "ఇంజనీరింగ్ కళాశాలలు (Engineering Colleges)",
      "detail": "Govt 1 (NIT/State) | Pvt 9",
      "count": 10
    },
    {
      "itemTe": "డెంటల్ కళాశాల (Dental College)",
      "detail": "Private 1",
      "count": 1
    },
    {
      "itemTe": "పాలిటెక్నిక్ కళాశాలలు (Polytechnics)",
      "detail": "Technical Diploma",
      "count": 9
    },
    {
      "itemTe": "ఐటీఐ కేంద్రాలు (ITIs)",
      "detail": "Vocational Training",
      "count": 18
    }
  ],
  "hostels": [
    {
      "itemTe": "సాంఘిక సంక్షేమ హాస్టళ్లు (Social Welfare)",
      "detail": "Boys 15 | Girls 19",
      "count": 34
    },
    {
      "itemTe": "బీసీ సంక్షేమ హాస్టళ్లు (BC Welfare)",
      "detail": "Boys 16 | Girls 13",
      "count": 29
    },
    {
      "itemTe": "గిరిజన సంక్షేమ హాస్టళ్లు (Tribal Welfare)",
      "detail": "Tribal Welfare",
      "count": 2
    }
  ],
  "animalHusbandry": {
    "institutions": [
      {
        "itemTe": "వెటర్నరీ పాలీక్లినిక్ (VPC)",
        "count": 1
      },
      {
        "itemTe": "వెటర్నరీ ఆసుపత్రులు (VHs)",
        "count": 11
      },
      {
        "itemTe": "వెటర్నరీ డిస్పెన్సరీలు (VDs)",
        "count": 46
      },
      {
        "itemTe": "రూరల్ లైవ్‌స్టాక్ యూనిట్లు (RLUs)",
        "count": 30
      },
      {
        "itemTe": "గోపాలమిత్ర కేంద్రాలు (Gopalamithra)",
        "count": 51
      },
      {
        "itemTe": "రైతు భరోసా కేంద్రాలు (RBKs)",
        "count": 403
      }
    ],
    "livestock2020": [
      {
        "itemTe": "గేదెలు (Buffaloes)",
        "count": 178137
      },
      {
        "itemTe": "ఆవులు (Cows)",
        "count": 45539
      },
      {
        "itemTe": "గొర్రెలు (Sheep)",
        "count": 38804
      },
      {
        "itemTe": "మేకలు (Goats)",
        "count": 22765
      },
      {
        "itemTe": "దేశీయ కోళ్లు (Indigenous Poultry)",
        "count": 548771
      },
      {
        "itemTe": "బ్రాయిలర్ & లేయర్ కోళ్లు (Commercial Poultry)",
        "count": 3755626
      }
    ]
  },
  "womenChildJune2024": {
    "icdsProjects": 7,
    "anganwadiCentres": 1626,
    "childrenBenefitted": 80983,
    "pregnantWomen": 8490,
    "lactatingMothers": 6352
  },
  "pensionsJune2024": {
    "total": 233397,
    "breakdown": [
      {
        "labelTe": "వృద్ధాప్య పెన్షన్లు (Old Aged)",
        "count": 126410,
        "color": "#38bdf8"
      },
      {
        "labelTe": "వితంతు పెన్షన్లు (Widow)",
        "count": 49588,
        "color": "#a855f7"
      },
      {
        "labelTe": "దివ్యాంగుల పెన్షన్లు (Disabled)",
        "count": 28086,
        "color": "#f59e0b"
      },
      {
        "labelTe": "అభయహస్తం (Abhayahastham)",
        "count": 8936,
        "color": "#10b981"
      },
      {
        "labelTe": "ఒంటరి మహిళలు (Single Women)",
        "count": 6927,
        "color": "#ec4899"
      },
      {
        "labelTe": "మత్స్యకారులు (Fishermen)",
        "count": 4467,
        "color": "#06b6d4"
      },
      {
        "labelTe": "గీత కార్మికులు (Toddy Tappers)",
        "count": 2934,
        "color": "#84cc16"
      },
      {
        "labelTe": "చేనేత కార్మికులు (Weavers)",
        "count": 2675,
        "color": "#eab308"
      },
      {
        "labelTe": "ఇతర ఆరోగ్య పెన్షన్లు (Other Health)",
        "count": 2175,
        "color": "#fb7185"
      },
      {
        "labelTe": "CKDU (Govt 158 & Pvt 258)",
        "count": 416,
        "color": "#f43f5e"
      },
      {
        "labelTe": "చర్మకారులు (Traditional Cobblers)",
        "count": 315,
        "color": "#94a3b8"
      },
      {
        "labelTe": "డప్పు కళాకారులు (Dappu Artists)",
        "count": 283,
        "color": "#c084fc"
      },
      {
        "labelTe": "వృద్ధ కళాకారులు (Old Artists)",
        "count": 133,
        "color": "#fbbf24"
      },
      {
        "labelTe": "ట్రాన్స్‌జెండర్లు (Transgenders)",
        "count": 34,
        "color": "#2dd4bf"
      },
      {
        "labelTe": "సైనిక సంక్షేమం (Sainik Welfare)",
        "count": 18,
        "color": "#60a5fa"
      }
    ]
  },
  "landUse2023_24": {
    "geographicalAreaHa": 227835,
    "items": [
      {
        "labelTe": "నికర సాగు విస్తీర్ణం (Net Area Sown)",
        "ha": 100657,
        "color": "#22c55e"
      },
      {
        "labelTe": "వ్యవసాయేతర వినియోగం (Non-Agri Uses)",
        "ha": 53908,
        "color": "#64748b"
      },
      {
        "labelTe": "చేపల చెరువులు (Fish Ponds / Aquaculture)",
        "ha": 51501,
        "color": "#0ea5e9"
      },
      {
        "labelTe": "ప్రస్తుత బీడు భూములు (Current Fallow)",
        "ha": 11711,
        "color": "#f59e0b"
      },
      {
        "labelTe": "ఇతర బీడు భూములు (Other Fallow)",
        "ha": 3118,
        "color": "#d97706"
      },
      {
        "labelTe": "చెట్ల తోటలు (Misc. Tree Crops & Groves)",
        "ha": 2580,
        "color": "#84cc16"
      },
      {
        "labelTe": "శాశ్వత పచ్చిక బయళ్ళు (Pastures)",
        "ha": 2217,
        "color": "#10b981"
      },
      {
        "labelTe": "బంజరు & సాగుకు పనికిరాని భూమి (Barren)",
        "ha": 1349,
        "color": "#ef4444"
      },
      {
        "labelTe": "సాగుకు యోగ్యమైన బీడు (Culturable Waste)",
        "ha": 794,
        "color": "#a855f7"
      },
      {
        "labelTe": "అటవీ ప్రాంతం (Forest Area)",
        "ha": 0,
        "color": "#14532d"
      }
    ]
  },
  "irrigationAgriculture2023_24": {
    "majorSource": "గోదావరి పశ్చిమ డెల్టా (Godavari Western Delta – 1 Major Source)",
    "minorSources": 6839,
    "grossCroppedHa": 191206,
    "grossIrrigatedHa": 187900,
    "grossUnIrrigatedHa": 3306,
    "netAreaSownHa": 100657,
    "sourceWiseNetIrrigated": [
      {
        "labelTe": "కాలువలు (Canals)",
        "ha": 86658,
        "color": "#0ea5e9"
      },
      {
        "labelTe": "బోరుబావులు (Tube Wells)",
        "ha": 10269,
        "color": "#38bdf8"
      },
      {
        "labelTe": "చెరువులు (Tanks)",
        "ha": 1342,
        "color": "#22d3ee"
      }
    ],
    "principalCrops": [
      {
        "labelTe": "వరి (Paddy)",
        "ha": 85708,
        "color": "#22c55e"
      },
      {
        "labelTe": "కొబ్బరి (Coconut)",
        "ha": 6730,
        "color": "#10b981"
      },
      {
        "labelTe": "ఆయిల్ పామ్ (Oil Palm)",
        "ha": 1464,
        "color": "#f59e0b"
      },
      {
        "labelTe": "మామిడి (Mangoes)",
        "ha": 704,
        "color": "#fbbf24"
      },
      {
        "labelTe": "కూరగాయలు (Total Vegetables)",
        "ha": 573,
        "color": "#84cc16"
      },
      {
        "labelTe": "అరటి (Plantains)",
        "ha": 437,
        "color": "#a3e635"
      },
      {
        "labelTe": "జామ (Guava)",
        "ha": 348,
        "color": "#34d399"
      }
    ]
  }
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    WEST_GODAVARI_DISTRICT_BOUNDARY,
    WEST_GODAVARI_20_MANDALS,
    WEST_GODAVARI_INFRASTRUCTURE,
    WEST_GODAVARI_PDF_THEMATIC_MARKERS,
    WEST_GODAVARI_DISTRICT_PROFILE
  };
}
