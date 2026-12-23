/**
 * Bhimavaram RTO (AP137) Official VAHAN Vehicle Registrations (2020 - Dec 2026)
 * & 2017 Transport Department Baseline -> To-Date Class-Wise Fleet Estimation
 *
 * Sources:
 * 1. The Hans India (18 Dec 2017): "Traffic hurdles in Bhimavaram aplenty"
 *    https://www.thehansindia.com/posts/index/amaravati-tab/2017-12-18/traffic-hurdles-in-bhimavaram-aplenty/346144
 * 2. VAHAN Market Share / MoRTH VAHAN Dashboard - Bhimavaram RTO-137 (AP137)
 *    https://vahan.ms/andhra-pradesh/bhimavaram/rto-137/
 *    Snapshot synced: 2026-12-23T04:01:17.293341+05:30
 */
const BHIMAVARAM_VAHAN_RTO137_DATA = {
  "meta": {
    "source_vahan": "https://vahan.ms/andhra-pradesh/bhimavaram/rto-137/",
    "source_vahan_portal": "VAHAN Dashboard, Ministry of Road Transport & Highways (MoRTH)",
    "source_2017": "https://www.thehansindia.com/posts/index/amaravati-tab/2017-12-18/traffic-hurdles-in-bhimavaram-aplenty/346144",
    "rto_name": "Bhimavaram RTO (AP137)",
    "rto_code": "AP|137",
    "rebuilt_at": "2026-12-23T04:01:17.293341+05:30",
    "period_from": "2020-01-01",
    "period_to": "2026-12-01"
  },
  "baseline_2017": {
    "date": "2017-12-18",
    "licensed_owners": 269137,
    "regional_operating_multiplier": 2,
    "estimated_operating_vehicles_2017": 538274,
    "note_en": "2,69,137 vehicle owners are licensed according to transport officials in Bhimavaram. However, the vehicles are twice the number of license-holders. Out of this, about 13,064 are autos, 1,236 school buses, 9,908 lorries, 11,129 cars, 2,04,728 motorbikes, 2,833 three-wheelers, 15 car travels, and 5 bus travel vehicles are registered with the transport department.",
    "note_te": "భీమవరం రవాణా శాఖ అధికారుల ప్రకారం 2,69,137 మంది వాహనదారులకు లైసెన్సులు ఉన్నాయి. అయితే వాస్తవంగా పట్టణంలో తిరిగే వాహనాల సంఖ్య లైసెన్స్‌దారుల కంటే రెట్టింపు (~5.38 లక్షలు) ఉంది. రవాణా శాఖ వద్ద నమోదైన వాటిలో సుమారు 2,04,728 మోటార్‌బైక్‌లు, 13,064 ఆటోలు, 11,129 కార్లు, 9,908 లారీలు, 2,833 త్రీ-వీలర్లు, 1,236 స్కూల్ బస్సులు, 15 కార్ ట్రావెల్స్ మరియు 5 బస్ ట్రావెల్ వాహనాలు ఉన్నాయి.",
    "itemized_classes": [
      {
        "id": "motorbikes",
        "nameEn": "Motorbikes (2W)",
        "nameTe": "మోటార్‌బైక్‌లు (2W)",
        "vahan_seg": "2W",
        "count_2017": 204728,
        "color": "#06b6d4",
        "icon": "🏍️"
      },
      {
        "id": "autos",
        "nameEn": "Autos (Passenger 3W)",
        "nameTe": "ఆటోలు (ప్యాసింజర్ 3W)",
        "vahan_seg": "3W",
        "count_2017": 13064,
        "color": "#f59e0b",
        "icon": "🛺"
      },
      {
        "id": "cars",
        "nameEn": "Cars (Private PV)",
        "nameTe": "కార్లు (ప్రైవేట్ PV)",
        "vahan_seg": "CAR",
        "count_2017": 11129,
        "color": "#3b82f6",
        "icon": "🚗"
      },
      {
        "id": "lorries",
        "nameEn": "Lorries / Goods Vehicles (CV)",
        "nameTe": "లారీలు / సరుకు వాహనాలు (CV)",
        "vahan_seg": "CV",
        "count_2017": 9908,
        "color": "#f97316",
        "icon": "🚛"
      },
      {
        "id": "three_wheelers",
        "nameEn": "Three-Wheelers (Goods / Other 3W)",
        "nameTe": "త్రీ-వీలర్లు (గూడ్స్ / ఇతర 3W)",
        "vahan_seg": "3W",
        "count_2017": 2833,
        "color": "#a855f7",
        "icon": "🛞"
      },
      {
        "id": "school_buses",
        "nameEn": "School Buses (Institutional CV)",
        "nameTe": "స్కూల్ బస్సులు",
        "vahan_seg": "CV",
        "count_2017": 1236,
        "color": "#eab308",
        "icon": "🚌"
      },
      {
        "id": "car_travels",
        "nameEn": "Car Travels (Commercial Taxis)",
        "nameTe": "కార్ ట్రావెల్స్ (టాక్సీలు)",
        "vahan_seg": "CAR",
        "count_2017": 15,
        "color": "#14b8a6",
        "icon": "🚖"
      },
      {
        "id": "bus_travels",
        "nameEn": "Bus Travel Vehicles",
        "nameTe": "బస్ ట్రావెల్ వాహనాలు",
        "vahan_seg": "CV",
        "count_2017": 5,
        "color": "#f43f5e",
        "icon": "🚍"
      }
    ],
    "itemized_total": 242918,
    "unitemized_other_2017": 26219
  },
  "years": [
    2020,
    2021,
    2022,
    2023,
    2024,
    2025,
    2026
  ],
  "vahan_segments": {
    "2W": {
      "yearly_totals": {
        "2020": 12423,
        "2021": 11379,
        "2022": 9937,
        "2023": 9958,
        "2024": 10878,
        "2025": 11744,
        "2026": 14282
      },
      "monthly_by_year": {
        "2020": [
          {
            "m": "Jan",
            "q": 1394
          },
          {
            "m": "Feb",
            "q": 1808
          },
          {
            "m": "Mar",
            "q": 1750
          },
          {
            "m": "Apr",
            "q": 348
          },
          {
            "m": "May",
            "q": 322
          },
          {
            "m": "Jun",
            "q": 754
          },
          {
            "m": "Jul",
            "q": 481
          },
          {
            "m": "Aug",
            "q": 756
          },
          {
            "m": "Sep",
            "q": 829
          },
          {
            "m": "Oct",
            "q": 1085
          },
          {
            "m": "Nov",
            "q": 1764
          },
          {
            "m": "Dec",
            "q": 1132
          }
        ],
        "2021": [
          {
            "m": "Jan",
            "q": 1209
          },
          {
            "m": "Feb",
            "q": 1154
          },
          {
            "m": "Mar",
            "q": 1082
          },
          {
            "m": "Apr",
            "q": 1030
          },
          {
            "m": "May",
            "q": 539
          },
          {
            "m": "Jun",
            "q": 545
          },
          {
            "m": "Jul",
            "q": 803
          },
          {
            "m": "Aug",
            "q": 791
          },
          {
            "m": "Sep",
            "q": 908
          },
          {
            "m": "Oct",
            "q": 1223
          },
          {
            "m": "Nov",
            "q": 1391
          },
          {
            "m": "Dec",
            "q": 704
          }
        ],
        "2022": [
          {
            "m": "Jan",
            "q": 1056
          },
          {
            "m": "Feb",
            "q": 921
          },
          {
            "m": "Mar",
            "q": 813
          },
          {
            "m": "Apr",
            "q": 895
          },
          {
            "m": "May",
            "q": 681
          },
          {
            "m": "Jun",
            "q": 757
          },
          {
            "m": "Jul",
            "q": 603
          },
          {
            "m": "Aug",
            "q": 811
          },
          {
            "m": "Sep",
            "q": 641
          },
          {
            "m": "Oct",
            "q": 872
          },
          {
            "m": "Nov",
            "q": 1318
          },
          {
            "m": "Dec",
            "q": 569
          }
        ],
        "2023": [
          {
            "m": "Jan",
            "q": 1009
          },
          {
            "m": "Feb",
            "q": 860
          },
          {
            "m": "Mar",
            "q": 798
          },
          {
            "m": "Apr",
            "q": 619
          },
          {
            "m": "May",
            "q": 811
          },
          {
            "m": "Jun",
            "q": 572
          },
          {
            "m": "Jul",
            "q": 757
          },
          {
            "m": "Aug",
            "q": 771
          },
          {
            "m": "Sep",
            "q": 618
          },
          {
            "m": "Oct",
            "q": 768
          },
          {
            "m": "Nov",
            "q": 1536
          },
          {
            "m": "Dec",
            "q": 839
          }
        ],
        "2024": [
          {
            "m": "Jan",
            "q": 980
          },
          {
            "m": "Feb",
            "q": 954
          },
          {
            "m": "Mar",
            "q": 960
          },
          {
            "m": "Apr",
            "q": 918
          },
          {
            "m": "May",
            "q": 931
          },
          {
            "m": "Jun",
            "q": 851
          },
          {
            "m": "Jul",
            "q": 779
          },
          {
            "m": "Aug",
            "q": 707
          },
          {
            "m": "Sep",
            "q": 608
          },
          {
            "m": "Oct",
            "q": 1151
          },
          {
            "m": "Nov",
            "q": 1424
          },
          {
            "m": "Dec",
            "q": 615
          }
        ],
        "2025": [
          {
            "m": "Jan",
            "q": 509
          },
          {
            "m": "Feb",
            "q": 1141
          },
          {
            "m": "Mar",
            "q": 910
          },
          {
            "m": "Apr",
            "q": 931
          },
          {
            "m": "May",
            "q": 697
          },
          {
            "m": "Jun",
            "q": 961
          },
          {
            "m": "Jul",
            "q": 816
          },
          {
            "m": "Aug",
            "q": 866
          },
          {
            "m": "Sep",
            "q": 563
          },
          {
            "m": "Oct",
            "q": 1921
          },
          {
            "m": "Nov",
            "q": 1681
          },
          {
            "m": "Dec",
            "q": 748
          }
        ],
        "2026": [
          {
            "m": "Jan",
            "q": 1002
          },
          {
            "m": "Feb",
            "q": 1268
          },
          {
            "m": "Mar",
            "q": 1406
          },
          {
            "m": "Apr",
            "q": 1190
          },
          {
            "m": "May",
            "q": 1062
          },
          {
            "m": "Jun",
            "q": 1176
          },
          {
            "m": "Jul",
            "q": 1249
          },
          {
            "m": "Aug",
            "q": 1086
          },
          {
            "m": "Sep",
            "q": 897
          },
          {
            "m": "Oct",
            "q": 1636
          },
          {
            "m": "Nov",
            "q": 1479
          },
          {
            "m": "Dec",
            "q": 831
          }
        ]
      },
      "total_2020_to_date": 80601,
      "est_2018_2019": 23802,
      "ev_yearly": {
        "2020": {
          "ev": 68,
          "total": 12423,
          "share_pct": 0.55
        },
        "2021": {
          "ev": 221,
          "total": 11379,
          "share_pct": 1.94
        },
        "2022": {
          "ev": 749,
          "total": 9937,
          "share_pct": 7.54
        },
        "2023": {
          "ev": 794,
          "total": 9958,
          "share_pct": 7.97
        },
        "2024": {
          "ev": 1206,
          "total": 10878,
          "share_pct": 11.09
        },
        "2025": {
          "ev": 1138,
          "total": 11744,
          "share_pct": 9.69
        },
        "2026": {
          "ev": 2122,
          "total": 14219,
          "share_pct": 14.92
        }
      },
      "total_ev_2020_to_date": 6298,
      "ev_share_2026_pct": 14.92,
      "top_oems_2026": [
        {
          "oem": "Honda",
          "qty": 3933,
          "share": 27.54,
          "qty_ly": 3556
        },
        {
          "oem": "Hero MotoCorp",
          "qty": 3215,
          "share": 22.51,
          "qty_ly": 2510
        },
        {
          "oem": "Bajaj",
          "qty": 1836,
          "share": 12.86,
          "qty_ly": 1532
        },
        {
          "oem": "TVS",
          "qty": 1610,
          "share": 11.27,
          "qty_ly": 1113
        },
        {
          "oem": "Suzuki",
          "qty": 1603,
          "share": 11.22,
          "qty_ly": 1470
        },
        {
          "oem": "Ather",
          "qty": 691,
          "share": 4.84,
          "qty_ly": 357
        }
      ],
      "top_oems_2025": [
        {
          "oem": "Honda",
          "qty": 3556,
          "share": 30.28
        },
        {
          "oem": "Hero MotoCorp",
          "qty": 2510,
          "share": 21.37
        },
        {
          "oem": "Bajaj",
          "qty": 1532,
          "share": 13.04
        },
        {
          "oem": "Suzuki",
          "qty": 1470,
          "share": 12.52
        },
        {
          "oem": "TVS",
          "qty": 1113,
          "share": 9.48
        },
        {
          "oem": "Royal Enfield",
          "qty": 414,
          "share": 3.53
        }
      ]
    },
    "3W": {
      "yearly_totals": {
        "2020": 672,
        "2021": 544,
        "2022": 479,
        "2023": 960,
        "2024": 723,
        "2025": 1429,
        "2026": 1915
      },
      "monthly_by_year": {
        "2020": [
          {
            "m": "Jan",
            "q": 162
          },
          {
            "m": "Feb",
            "q": 127
          },
          {
            "m": "Mar",
            "q": 116
          },
          {
            "m": "Apr",
            "q": 0
          },
          {
            "m": "May",
            "q": 6
          },
          {
            "m": "Jun",
            "q": 18
          },
          {
            "m": "Jul",
            "q": 15
          },
          {
            "m": "Aug",
            "q": 30
          },
          {
            "m": "Sep",
            "q": 21
          },
          {
            "m": "Oct",
            "q": 64
          },
          {
            "m": "Nov",
            "q": 57
          },
          {
            "m": "Dec",
            "q": 56
          }
        ],
        "2021": [
          {
            "m": "Jan",
            "q": 57
          },
          {
            "m": "Feb",
            "q": 68
          },
          {
            "m": "Mar",
            "q": 76
          },
          {
            "m": "Apr",
            "q": 65
          },
          {
            "m": "May",
            "q": 15
          },
          {
            "m": "Jun",
            "q": 21
          },
          {
            "m": "Jul",
            "q": 41
          },
          {
            "m": "Aug",
            "q": 39
          },
          {
            "m": "Sep",
            "q": 49
          },
          {
            "m": "Oct",
            "q": 51
          },
          {
            "m": "Nov",
            "q": 39
          },
          {
            "m": "Dec",
            "q": 23
          }
        ],
        "2022": [
          {
            "m": "Jan",
            "q": 25
          },
          {
            "m": "Feb",
            "q": 40
          },
          {
            "m": "Mar",
            "q": 41
          },
          {
            "m": "Apr",
            "q": 36
          },
          {
            "m": "May",
            "q": 32
          },
          {
            "m": "Jun",
            "q": 30
          },
          {
            "m": "Jul",
            "q": 31
          },
          {
            "m": "Aug",
            "q": 54
          },
          {
            "m": "Sep",
            "q": 41
          },
          {
            "m": "Oct",
            "q": 50
          },
          {
            "m": "Nov",
            "q": 49
          },
          {
            "m": "Dec",
            "q": 50
          }
        ],
        "2023": [
          {
            "m": "Jan",
            "q": 71
          },
          {
            "m": "Feb",
            "q": 73
          },
          {
            "m": "Mar",
            "q": 72
          },
          {
            "m": "Apr",
            "q": 71
          },
          {
            "m": "May",
            "q": 58
          },
          {
            "m": "Jun",
            "q": 52
          },
          {
            "m": "Jul",
            "q": 82
          },
          {
            "m": "Aug",
            "q": 97
          },
          {
            "m": "Sep",
            "q": 95
          },
          {
            "m": "Oct",
            "q": 121
          },
          {
            "m": "Nov",
            "q": 98
          },
          {
            "m": "Dec",
            "q": 70
          }
        ],
        "2024": [
          {
            "m": "Jan",
            "q": 48
          },
          {
            "m": "Feb",
            "q": 62
          },
          {
            "m": "Mar",
            "q": 75
          },
          {
            "m": "Apr",
            "q": 66
          },
          {
            "m": "May",
            "q": 35
          },
          {
            "m": "Jun",
            "q": 47
          },
          {
            "m": "Jul",
            "q": 57
          },
          {
            "m": "Aug",
            "q": 20
          },
          {
            "m": "Sep",
            "q": 63
          },
          {
            "m": "Oct",
            "q": 65
          },
          {
            "m": "Nov",
            "q": 115
          },
          {
            "m": "Dec",
            "q": 70
          }
        ],
        "2025": [
          {
            "m": "Jan",
            "q": 42
          },
          {
            "m": "Feb",
            "q": 87
          },
          {
            "m": "Mar",
            "q": 129
          },
          {
            "m": "Apr",
            "q": 125
          },
          {
            "m": "May",
            "q": 102
          },
          {
            "m": "Jun",
            "q": 137
          },
          {
            "m": "Jul",
            "q": 144
          },
          {
            "m": "Aug",
            "q": 118
          },
          {
            "m": "Sep",
            "q": 77
          },
          {
            "m": "Oct",
            "q": 194
          },
          {
            "m": "Nov",
            "q": 166
          },
          {
            "m": "Dec",
            "q": 108
          }
        ],
        "2026": [
          {
            "m": "Jan",
            "q": 130
          },
          {
            "m": "Feb",
            "q": 194
          },
          {
            "m": "Mar",
            "q": 182
          },
          {
            "m": "Apr",
            "q": 129
          },
          {
            "m": "May",
            "q": 176
          },
          {
            "m": "Jun",
            "q": 183
          },
          {
            "m": "Jul",
            "q": 151
          },
          {
            "m": "Aug",
            "q": 135
          },
          {
            "m": "Sep",
            "q": 148
          },
          {
            "m": "Oct",
            "q": 254
          },
          {
            "m": "Nov",
            "q": 132
          },
          {
            "m": "Dec",
            "q": 101
          }
        ]
      },
      "total_2020_to_date": 6722,
      "est_2018_2019": 1216,
      "ev_yearly": {
        "2020": {
          "ev": 2,
          "total": 672,
          "share_pct": 0.3
        },
        "2021": {
          "ev": 11,
          "total": 544,
          "share_pct": 2.02
        },
        "2022": {
          "ev": 12,
          "total": 479,
          "share_pct": 2.51
        },
        "2023": {
          "ev": 26,
          "total": 960,
          "share_pct": 2.71
        },
        "2024": {
          "ev": 38,
          "total": 723,
          "share_pct": 5.26
        },
        "2025": {
          "ev": 71,
          "total": 1429,
          "share_pct": 4.97
        },
        "2026": {
          "ev": 209,
          "total": 1892,
          "share_pct": 11.05
        }
      },
      "total_ev_2020_to_date": 369,
      "ev_share_2026_pct": 11.05,
      "top_oems_2026": [
        {
          "oem": "Bajaj",
          "qty": 1012,
          "share": 52.85,
          "qty_ly": 801
        },
        {
          "oem": "Piaggio",
          "qty": 721,
          "share": 37.65,
          "qty_ly": 503
        },
        {
          "oem": "Atul Auto",
          "qty": 67,
          "share": 3.5,
          "qty_ly": 48
        },
        {
          "oem": "Mahindra",
          "qty": 27,
          "share": 1.41,
          "qty_ly": 22
        },
        {
          "oem": "TVS",
          "qty": 14,
          "share": 0.73,
          "qty_ly": 7
        },
        {
          "oem": "Dilli Electric",
          "qty": 2,
          "share": 0.1,
          "qty_ly": 3
        }
      ],
      "top_oems_2025": [
        {
          "oem": "Bajaj",
          "qty": 801,
          "share": 56.05
        },
        {
          "oem": "Piaggio",
          "qty": 503,
          "share": 35.2
        },
        {
          "oem": "Atul Auto",
          "qty": 48,
          "share": 3.36
        },
        {
          "oem": "Mahindra",
          "qty": 22,
          "share": 1.54
        },
        {
          "oem": "TVS",
          "qty": 7,
          "share": 0.49
        },
        {
          "oem": "Dilli Electric",
          "qty": 3,
          "share": 0.21
        }
      ]
    },
    "CAR": {
      "yearly_totals": {
        "2020": 1187,
        "2021": 1487,
        "2022": 1378,
        "2023": 1534,
        "2024": 1478,
        "2025": 1502,
        "2026": 1928
      },
      "monthly_by_year": {
        "2020": [
          {
            "m": "Jan",
            "q": 149
          },
          {
            "m": "Feb",
            "q": 112
          },
          {
            "m": "Mar",
            "q": 102
          },
          {
            "m": "Apr",
            "q": 20
          },
          {
            "m": "May",
            "q": 14
          },
          {
            "m": "Jun",
            "q": 69
          },
          {
            "m": "Jul",
            "q": 76
          },
          {
            "m": "Aug",
            "q": 104
          },
          {
            "m": "Sep",
            "q": 105
          },
          {
            "m": "Oct",
            "q": 135
          },
          {
            "m": "Nov",
            "q": 153
          },
          {
            "m": "Dec",
            "q": 148
          }
        ],
        "2021": [
          {
            "m": "Jan",
            "q": 155
          },
          {
            "m": "Feb",
            "q": 98
          },
          {
            "m": "Mar",
            "q": 157
          },
          {
            "m": "Apr",
            "q": 148
          },
          {
            "m": "May",
            "q": 107
          },
          {
            "m": "Jun",
            "q": 122
          },
          {
            "m": "Jul",
            "q": 143
          },
          {
            "m": "Aug",
            "q": 122
          },
          {
            "m": "Sep",
            "q": 116
          },
          {
            "m": "Oct",
            "q": 129
          },
          {
            "m": "Nov",
            "q": 107
          },
          {
            "m": "Dec",
            "q": 83
          }
        ],
        "2022": [
          {
            "m": "Jan",
            "q": 118
          },
          {
            "m": "Feb",
            "q": 96
          },
          {
            "m": "Mar",
            "q": 109
          },
          {
            "m": "Apr",
            "q": 115
          },
          {
            "m": "May",
            "q": 126
          },
          {
            "m": "Jun",
            "q": 112
          },
          {
            "m": "Jul",
            "q": 120
          },
          {
            "m": "Aug",
            "q": 135
          },
          {
            "m": "Sep",
            "q": 122
          },
          {
            "m": "Oct",
            "q": 105
          },
          {
            "m": "Nov",
            "q": 142
          },
          {
            "m": "Dec",
            "q": 78
          }
        ],
        "2023": [
          {
            "m": "Jan",
            "q": 172
          },
          {
            "m": "Feb",
            "q": 110
          },
          {
            "m": "Mar",
            "q": 133
          },
          {
            "m": "Apr",
            "q": 125
          },
          {
            "m": "May",
            "q": 149
          },
          {
            "m": "Jun",
            "q": 120
          },
          {
            "m": "Jul",
            "q": 117
          },
          {
            "m": "Aug",
            "q": 129
          },
          {
            "m": "Sep",
            "q": 108
          },
          {
            "m": "Oct",
            "q": 104
          },
          {
            "m": "Nov",
            "q": 164
          },
          {
            "m": "Dec",
            "q": 103
          }
        ],
        "2024": [
          {
            "m": "Jan",
            "q": 154
          },
          {
            "m": "Feb",
            "q": 120
          },
          {
            "m": "Mar",
            "q": 170
          },
          {
            "m": "Apr",
            "q": 114
          },
          {
            "m": "May",
            "q": 117
          },
          {
            "m": "Jun",
            "q": 117
          },
          {
            "m": "Jul",
            "q": 135
          },
          {
            "m": "Aug",
            "q": 109
          },
          {
            "m": "Sep",
            "q": 96
          },
          {
            "m": "Oct",
            "q": 114
          },
          {
            "m": "Nov",
            "q": 126
          },
          {
            "m": "Dec",
            "q": 106
          }
        ],
        "2025": [
          {
            "m": "Jan",
            "q": 112
          },
          {
            "m": "Feb",
            "q": 104
          },
          {
            "m": "Mar",
            "q": 128
          },
          {
            "m": "Apr",
            "q": 146
          },
          {
            "m": "May",
            "q": 108
          },
          {
            "m": "Jun",
            "q": 120
          },
          {
            "m": "Jul",
            "q": 116
          },
          {
            "m": "Aug",
            "q": 132
          },
          {
            "m": "Sep",
            "q": 83
          },
          {
            "m": "Oct",
            "q": 189
          },
          {
            "m": "Nov",
            "q": 175
          },
          {
            "m": "Dec",
            "q": 89
          }
        ],
        "2026": [
          {
            "m": "Jan",
            "q": 197
          },
          {
            "m": "Feb",
            "q": 121
          },
          {
            "m": "Mar",
            "q": 187
          },
          {
            "m": "Apr",
            "q": 197
          },
          {
            "m": "May",
            "q": 202
          },
          {
            "m": "Jun",
            "q": 177
          },
          {
            "m": "Jul",
            "q": 152
          },
          {
            "m": "Aug",
            "q": 148
          },
          {
            "m": "Sep",
            "q": 134
          },
          {
            "m": "Oct",
            "q": 176
          },
          {
            "m": "Nov",
            "q": 157
          },
          {
            "m": "Dec",
            "q": 80
          }
        ]
      },
      "total_2020_to_date": 10494,
      "est_2018_2019": 2674,
      "ev_yearly": {
        "2020": {
          "ev": 0,
          "total": 1187,
          "share_pct": 0
        },
        "2021": {
          "ev": 9,
          "total": 1487,
          "share_pct": 0.61
        },
        "2022": {
          "ev": 25,
          "total": 1378,
          "share_pct": 1.81
        },
        "2023": {
          "ev": 42,
          "total": 1534,
          "share_pct": 2.74
        },
        "2024": {
          "ev": 107,
          "total": 1478,
          "share_pct": 7.24
        },
        "2025": {
          "ev": 114,
          "total": 1502,
          "share_pct": 7.59
        },
        "2026": {
          "ev": 283,
          "total": 1789,
          "share_pct": 15.82
        }
      },
      "total_ev_2020_to_date": 580,
      "ev_share_2026_pct": 15.82,
      "top_oems_2026": [
        {
          "oem": "Maruti Suzuki",
          "qty": 487,
          "share": 25.26,
          "qty_ly": 405
        },
        {
          "oem": "Tata Motors",
          "qty": 304,
          "share": 15.77,
          "qty_ly": 233
        },
        {
          "oem": "Mahindra",
          "qty": 285,
          "share": 14.78,
          "qty_ly": 204
        },
        {
          "oem": "Hyundai",
          "qty": 280,
          "share": 14.52,
          "qty_ly": 287
        },
        {
          "oem": "Toyota",
          "qty": 162,
          "share": 8.4,
          "qty_ly": 167
        },
        {
          "oem": "Kia",
          "qty": 111,
          "share": 5.76,
          "qty_ly": 73
        }
      ],
      "top_oems_2025": [
        {
          "oem": "Maruti Suzuki",
          "qty": 405,
          "share": 26.96
        },
        {
          "oem": "Hyundai",
          "qty": 287,
          "share": 19.11
        },
        {
          "oem": "Tata Motors",
          "qty": 233,
          "share": 15.51
        },
        {
          "oem": "Mahindra",
          "qty": 204,
          "share": 13.58
        },
        {
          "oem": "Toyota",
          "qty": 167,
          "share": 11.12
        },
        {
          "oem": "Kia",
          "qty": 73,
          "share": 4.86
        }
      ]
    },
    "CV": {
      "yearly_totals": {
        "2020": 791,
        "2021": 957,
        "2022": 1027,
        "2023": 1094,
        "2024": 999,
        "2025": 1247,
        "2026": 1654
      },
      "monthly_by_year": {
        "2020": [
          {
            "m": "Jan",
            "q": 98
          },
          {
            "m": "Feb",
            "q": 118
          },
          {
            "m": "Mar",
            "q": 219
          },
          {
            "m": "Apr",
            "q": 3
          },
          {
            "m": "May",
            "q": 4
          },
          {
            "m": "Jun",
            "q": 17
          },
          {
            "m": "Jul",
            "q": 28
          },
          {
            "m": "Aug",
            "q": 34
          },
          {
            "m": "Sep",
            "q": 59
          },
          {
            "m": "Oct",
            "q": 63
          },
          {
            "m": "Nov",
            "q": 83
          },
          {
            "m": "Dec",
            "q": 65
          }
        ],
        "2021": [
          {
            "m": "Jan",
            "q": 102
          },
          {
            "m": "Feb",
            "q": 88
          },
          {
            "m": "Mar",
            "q": 116
          },
          {
            "m": "Apr",
            "q": 79
          },
          {
            "m": "May",
            "q": 41
          },
          {
            "m": "Jun",
            "q": 56
          },
          {
            "m": "Jul",
            "q": 60
          },
          {
            "m": "Aug",
            "q": 100
          },
          {
            "m": "Sep",
            "q": 85
          },
          {
            "m": "Oct",
            "q": 93
          },
          {
            "m": "Nov",
            "q": 71
          },
          {
            "m": "Dec",
            "q": 66
          }
        ],
        "2022": [
          {
            "m": "Jan",
            "q": 74
          },
          {
            "m": "Feb",
            "q": 63
          },
          {
            "m": "Mar",
            "q": 91
          },
          {
            "m": "Apr",
            "q": 75
          },
          {
            "m": "May",
            "q": 84
          },
          {
            "m": "Jun",
            "q": 90
          },
          {
            "m": "Jul",
            "q": 84
          },
          {
            "m": "Aug",
            "q": 128
          },
          {
            "m": "Sep",
            "q": 105
          },
          {
            "m": "Oct",
            "q": 110
          },
          {
            "m": "Nov",
            "q": 65
          },
          {
            "m": "Dec",
            "q": 58
          }
        ],
        "2023": [
          {
            "m": "Jan",
            "q": 82
          },
          {
            "m": "Feb",
            "q": 74
          },
          {
            "m": "Mar",
            "q": 123
          },
          {
            "m": "Apr",
            "q": 93
          },
          {
            "m": "May",
            "q": 66
          },
          {
            "m": "Jun",
            "q": 132
          },
          {
            "m": "Jul",
            "q": 95
          },
          {
            "m": "Aug",
            "q": 98
          },
          {
            "m": "Sep",
            "q": 89
          },
          {
            "m": "Oct",
            "q": 95
          },
          {
            "m": "Nov",
            "q": 77
          },
          {
            "m": "Dec",
            "q": 70
          }
        ],
        "2024": [
          {
            "m": "Jan",
            "q": 81
          },
          {
            "m": "Feb",
            "q": 61
          },
          {
            "m": "Mar",
            "q": 94
          },
          {
            "m": "Apr",
            "q": 72
          },
          {
            "m": "May",
            "q": 71
          },
          {
            "m": "Jun",
            "q": 140
          },
          {
            "m": "Jul",
            "q": 98
          },
          {
            "m": "Aug",
            "q": 59
          },
          {
            "m": "Sep",
            "q": 84
          },
          {
            "m": "Oct",
            "q": 62
          },
          {
            "m": "Nov",
            "q": 97
          },
          {
            "m": "Dec",
            "q": 80
          }
        ],
        "2025": [
          {
            "m": "Jan",
            "q": 61
          },
          {
            "m": "Feb",
            "q": 123
          },
          {
            "m": "Mar",
            "q": 130
          },
          {
            "m": "Apr",
            "q": 101
          },
          {
            "m": "May",
            "q": 92
          },
          {
            "m": "Jun",
            "q": 104
          },
          {
            "m": "Jul",
            "q": 128
          },
          {
            "m": "Aug",
            "q": 98
          },
          {
            "m": "Sep",
            "q": 40
          },
          {
            "m": "Oct",
            "q": 139
          },
          {
            "m": "Nov",
            "q": 128
          },
          {
            "m": "Dec",
            "q": 103
          }
        ],
        "2026": [
          {
            "m": "Jan",
            "q": 88
          },
          {
            "m": "Feb",
            "q": 170
          },
          {
            "m": "Mar",
            "q": 165
          },
          {
            "m": "Apr",
            "q": 145
          },
          {
            "m": "May",
            "q": 183
          },
          {
            "m": "Jun",
            "q": 176
          },
          {
            "m": "Jul",
            "q": 175
          },
          {
            "m": "Aug",
            "q": 129
          },
          {
            "m": "Sep",
            "q": 132
          },
          {
            "m": "Oct",
            "q": 142
          },
          {
            "m": "Nov",
            "q": 99
          },
          {
            "m": "Dec",
            "q": 50
          }
        ]
      },
      "total_2020_to_date": 7769,
      "est_2018_2019": 1748,
      "ev_yearly": {
        "2020": {
          "ev": 0,
          "total": 791,
          "share_pct": 0
        },
        "2021": {
          "ev": 0,
          "total": 957,
          "share_pct": 0
        },
        "2022": {
          "ev": 0,
          "total": 1027,
          "share_pct": 0
        },
        "2023": {
          "ev": 1,
          "total": 1094,
          "share_pct": 0.09
        },
        "2024": {
          "ev": 4,
          "total": 999,
          "share_pct": 0.4
        },
        "2025": {
          "ev": 4,
          "total": 1247,
          "share_pct": 0.32
        },
        "2026": {
          "ev": 22,
          "total": 1406,
          "share_pct": 1.56
        }
      },
      "total_ev_2020_to_date": 31,
      "ev_share_2026_pct": 1.56,
      "top_oems_2026": [
        {
          "oem": "Tata Motors",
          "qty": 473,
          "share": 28.6,
          "qty_ly": 492
        },
        {
          "oem": "Mahindra",
          "qty": 442,
          "share": 26.72,
          "qty_ly": 370
        },
        {
          "oem": "Ashok Leyland",
          "qty": 291,
          "share": 17.59,
          "qty_ly": 192
        },
        {
          "oem": "BharatBenz",
          "qty": 115,
          "share": 6.95,
          "qty_ly": 85
        },
        {
          "oem": "VECV",
          "qty": 66,
          "share": 3.99,
          "qty_ly": 95
        },
        {
          "oem": "Euler",
          "qty": 4,
          "share": 0.24,
          "qty_ly": 4
        }
      ],
      "top_oems_2025": [
        {
          "oem": "Tata Motors",
          "qty": 492,
          "share": 39.45
        },
        {
          "oem": "Mahindra",
          "qty": 370,
          "share": 29.67
        },
        {
          "oem": "Ashok Leyland",
          "qty": 192,
          "share": 15.4
        },
        {
          "oem": "VECV",
          "qty": 95,
          "share": 7.62
        },
        {
          "oem": "BharatBenz",
          "qty": 85,
          "share": 6.82
        },
        {
          "oem": "Maruti Suzuki",
          "qty": 6,
          "share": 0.48
        }
      ]
    },
    "TRACTOR": {
      "yearly_totals": {
        "2020": 233,
        "2021": 269,
        "2022": 232,
        "2023": 178,
        "2024": 235,
        "2025": 328,
        "2026": 385
      },
      "monthly_by_year": {
        "2020": [
          {
            "m": "Jan",
            "q": 19
          },
          {
            "m": "Feb",
            "q": 26
          },
          {
            "m": "Mar",
            "q": 17
          },
          {
            "m": "Apr",
            "q": 14
          },
          {
            "m": "May",
            "q": 12
          },
          {
            "m": "Jun",
            "q": 17
          },
          {
            "m": "Jul",
            "q": 19
          },
          {
            "m": "Aug",
            "q": 10
          },
          {
            "m": "Sep",
            "q": 20
          },
          {
            "m": "Oct",
            "q": 12
          },
          {
            "m": "Nov",
            "q": 46
          },
          {
            "m": "Dec",
            "q": 21
          }
        ],
        "2021": [
          {
            "m": "Jan",
            "q": 26
          },
          {
            "m": "Feb",
            "q": 18
          },
          {
            "m": "Mar",
            "q": 27
          },
          {
            "m": "Apr",
            "q": 20
          },
          {
            "m": "May",
            "q": 18
          },
          {
            "m": "Jun",
            "q": 17
          },
          {
            "m": "Jul",
            "q": 26
          },
          {
            "m": "Aug",
            "q": 16
          },
          {
            "m": "Sep",
            "q": 16
          },
          {
            "m": "Oct",
            "q": 35
          },
          {
            "m": "Nov",
            "q": 38
          },
          {
            "m": "Dec",
            "q": 12
          }
        ],
        "2022": [
          {
            "m": "Jan",
            "q": 20
          },
          {
            "m": "Feb",
            "q": 27
          },
          {
            "m": "Mar",
            "q": 17
          },
          {
            "m": "Apr",
            "q": 21
          },
          {
            "m": "May",
            "q": 23
          },
          {
            "m": "Jun",
            "q": 33
          },
          {
            "m": "Jul",
            "q": 26
          },
          {
            "m": "Aug",
            "q": 6
          },
          {
            "m": "Sep",
            "q": 17
          },
          {
            "m": "Oct",
            "q": 4
          },
          {
            "m": "Nov",
            "q": 6
          },
          {
            "m": "Dec",
            "q": 32
          }
        ],
        "2023": [
          {
            "m": "Jan",
            "q": 18
          },
          {
            "m": "Feb",
            "q": 6
          },
          {
            "m": "Mar",
            "q": 24
          },
          {
            "m": "Apr",
            "q": 9
          },
          {
            "m": "May",
            "q": 23
          },
          {
            "m": "Jun",
            "q": 16
          },
          {
            "m": "Jul",
            "q": 12
          },
          {
            "m": "Aug",
            "q": 9
          },
          {
            "m": "Sep",
            "q": 6
          },
          {
            "m": "Oct",
            "q": 6
          },
          {
            "m": "Nov",
            "q": 24
          },
          {
            "m": "Dec",
            "q": 25
          }
        ],
        "2024": [
          {
            "m": "Jan",
            "q": 15
          },
          {
            "m": "Feb",
            "q": 8
          },
          {
            "m": "Mar",
            "q": 15
          },
          {
            "m": "Apr",
            "q": 26
          },
          {
            "m": "May",
            "q": 16
          },
          {
            "m": "Jun",
            "q": 16
          },
          {
            "m": "Jul",
            "q": 25
          },
          {
            "m": "Aug",
            "q": 14
          },
          {
            "m": "Sep",
            "q": 16
          },
          {
            "m": "Oct",
            "q": 10
          },
          {
            "m": "Nov",
            "q": 24
          },
          {
            "m": "Dec",
            "q": 50
          }
        ],
        "2025": [
          {
            "m": "Jan",
            "q": 18
          },
          {
            "m": "Feb",
            "q": 21
          },
          {
            "m": "Mar",
            "q": 16
          },
          {
            "m": "Apr",
            "q": 23
          },
          {
            "m": "May",
            "q": 12
          },
          {
            "m": "Jun",
            "q": 14
          },
          {
            "m": "Jul",
            "q": 31
          },
          {
            "m": "Aug",
            "q": 25
          },
          {
            "m": "Sep",
            "q": 34
          },
          {
            "m": "Oct",
            "q": 23
          },
          {
            "m": "Nov",
            "q": 86
          },
          {
            "m": "Dec",
            "q": 25
          }
        ],
        "2026": [
          {
            "m": "Jan",
            "q": 45
          },
          {
            "m": "Feb",
            "q": 20
          },
          {
            "m": "Mar",
            "q": 34
          },
          {
            "m": "Apr",
            "q": 32
          },
          {
            "m": "May",
            "q": 32
          },
          {
            "m": "Jun",
            "q": 43
          },
          {
            "m": "Jul",
            "q": 54
          },
          {
            "m": "Aug",
            "q": 25
          },
          {
            "m": "Sep",
            "q": 18
          },
          {
            "m": "Oct",
            "q": 26
          },
          {
            "m": "Nov",
            "q": 36
          },
          {
            "m": "Dec",
            "q": 20
          }
        ]
      },
      "total_2020_to_date": 1860,
      "est_2018_2019": 502,
      "ev_yearly": {
        "2020": {
          "ev": 0,
          "total": 233,
          "share_pct": 0
        },
        "2021": {
          "ev": 0,
          "total": 269,
          "share_pct": 0
        },
        "2022": {
          "ev": 0,
          "total": 232,
          "share_pct": 0
        },
        "2023": {
          "ev": 0,
          "total": 178,
          "share_pct": 0
        },
        "2024": {
          "ev": 0,
          "total": 235,
          "share_pct": 0
        },
        "2025": {
          "ev": 0,
          "total": 328,
          "share_pct": 0
        },
        "2026": {
          "ev": 0,
          "total": 260,
          "share_pct": 0
        }
      },
      "total_ev_2020_to_date": 0,
      "ev_share_2026_pct": 0,
      "top_oems_2026": [
        {
          "oem": "Mahindra",
          "qty": 168,
          "share": 43.64,
          "qty_ly": 222
        },
        {
          "oem": "John Deere",
          "qty": 51,
          "share": 13.25,
          "qty_ly": 15
        },
        {
          "oem": "Sonalika",
          "qty": 22,
          "share": 5.71,
          "qty_ly": 5
        },
        {
          "oem": "Escorts Kubota",
          "qty": 8,
          "share": 2.08,
          "qty_ly": 7
        },
        {
          "oem": "TAFE",
          "qty": 5,
          "share": 1.3,
          "qty_ly": 24
        },
        {
          "oem": "Cnh Industrial",
          "qty": 3,
          "share": 0.78,
          "qty_ly": 4
        }
      ],
      "top_oems_2025": [
        {
          "oem": "Mahindra",
          "qty": 222,
          "share": 67.68
        },
        {
          "oem": "Royal Enfield",
          "qty": 42,
          "share": 12.8
        },
        {
          "oem": "TAFE",
          "qty": 24,
          "share": 7.32
        },
        {
          "oem": "John Deere",
          "qty": 15,
          "share": 4.57
        },
        {
          "oem": "Kubota",
          "qty": 8,
          "share": 2.44
        },
        {
          "oem": "Escorts Kubota",
          "qty": 7,
          "share": 2.13
        }
      ]
    }
  },
  "all_segments_yearly": {
    "2020": {
      "total": 15306,
      "ev": 70,
      "ev_share_pct": 0.46
    },
    "2021": {
      "total": 14636,
      "ev": 241,
      "ev_share_pct": 1.65
    },
    "2022": {
      "total": 13053,
      "ev": 786,
      "ev_share_pct": 6.02
    },
    "2023": {
      "total": 13724,
      "ev": 863,
      "ev_share_pct": 6.29
    },
    "2024": {
      "total": 14313,
      "ev": 1355,
      "ev_share_pct": 9.47
    },
    "2025": {
      "total": 16250,
      "ev": 1327,
      "ev_share_pct": 8.17
    },
    "2026": {
      "total": 20164,
      "ev": 2636,
      "ev_share_pct": 13.07
    }
  },
  "all_segments_total_2020_to_date": 107446,
  "all_segments_total_ev_2020_to_date": 7278,
  "class_wise_estimation": [
    {
      "id": "motorbikes",
      "icon": "🏍️",
      "nameEn": "Motorbikes & Scooters (2W)",
      "nameTe": "మోటార్‌బైక్‌లు & స్కూటర్లు (2W)",
      "vahan_seg": "2W",
      "color": "#06b6d4",
      "baseline_2017": 204728,
      "baseline_observed": true,
      "est_2018_2019": 23802,
      "vahan_2020_2026": 80601,
      "ev_2020_2026": 6298,
      "gross_to_date": 309131
    },
    {
      "id": "autos",
      "icon": "🛺",
      "nameEn": "Autos (Passenger 3W)",
      "nameTe": "ఆటోలు (ప్యాసింజర్ 3W)",
      "vahan_seg": "3W",
      "color": "#f59e0b",
      "baseline_2017": 13064,
      "baseline_observed": true,
      "est_2018_2019": 999,
      "vahan_2020_2026": 5524,
      "ev_2020_2026": 303,
      "gross_to_date": 19587
    },
    {
      "id": "three_wheelers",
      "icon": "🛞",
      "nameEn": "Three-Wheelers (Goods / Other 3W)",
      "nameTe": "త్రీ-వీలర్లు (గూడ్స్ / ఇతర 3W)",
      "vahan_seg": "3W",
      "color": "#a855f7",
      "baseline_2017": 2833,
      "baseline_observed": true,
      "est_2018_2019": 217,
      "vahan_2020_2026": 1198,
      "ev_2020_2026": 66,
      "gross_to_date": 4248
    },
    {
      "id": "cars",
      "icon": "🚗",
      "nameEn": "Cars (Private Passenger Vehicles)",
      "nameTe": "కార్లు (ప్రైవేట్ కార్లు)",
      "vahan_seg": "CAR",
      "color": "#3b82f6",
      "baseline_2017": 11129,
      "baseline_observed": true,
      "est_2018_2019": 2670,
      "vahan_2020_2026": 10480,
      "ev_2020_2026": 580,
      "gross_to_date": 24279
    },
    {
      "id": "car_travels",
      "icon": "🚖",
      "nameEn": "Car Travels (Commercial Taxis)",
      "nameTe": "కార్ ట్రావెల్స్ (కమర్షియల్ టాక్సీలు)",
      "vahan_seg": "CAR",
      "color": "#14b8a6",
      "baseline_2017": 15,
      "baseline_observed": true,
      "est_2018_2019": 4,
      "vahan_2020_2026": 14,
      "ev_2020_2026": 0,
      "gross_to_date": 33
    },
    {
      "id": "lorries",
      "icon": "🚛",
      "nameEn": "Lorries & Goods Commercial Vehicles (CV)",
      "nameTe": "లారీలు & సరుకు రవాణా వాహనాలు (CV)",
      "vahan_seg": "CV",
      "color": "#f97316",
      "baseline_2017": 9908,
      "baseline_observed": true,
      "est_2018_2019": 1553,
      "vahan_2020_2026": 6904,
      "ev_2020_2026": 31,
      "gross_to_date": 18365
    },
    {
      "id": "school_buses",
      "icon": "🚌",
      "nameEn": "School Buses (Educational Institutions)",
      "nameTe": "స్కూల్ బస్సులు (విద్యా సంస్థలు)",
      "vahan_seg": "CV",
      "color": "#eab308",
      "baseline_2017": 1236,
      "baseline_observed": true,
      "est_2018_2019": 194,
      "vahan_2020_2026": 861,
      "ev_2020_2026": 0,
      "gross_to_date": 2291
    },
    {
      "id": "bus_travels",
      "icon": "🚍",
      "nameEn": "Bus Travel Vehicles (Private Operators)",
      "nameTe": "బస్ ట్రావెల్ వాహనాలు",
      "vahan_seg": "CV",
      "color": "#f43f5e",
      "baseline_2017": 5,
      "baseline_observed": true,
      "est_2018_2019": 1,
      "vahan_2020_2026": 4,
      "ev_2020_2026": 0,
      "gross_to_date": 10
    },
    {
      "id": "tractors",
      "icon": "🚜",
      "nameEn": "Tractors & Agricultural Vehicles",
      "nameTe": "ట్రాక్టర్లు & వ్యవసాయ వాహనాలు",
      "vahan_seg": "TRACTOR",
      "color": "#22c55e",
      "baseline_2017": 4200,
      "baseline_observed": false,
      "est_2018_2019": 502,
      "vahan_2020_2026": 1860,
      "ev_2020_2026": 0,
      "gross_to_date": 6562
    }
  ]
};
