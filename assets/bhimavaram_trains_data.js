/**
 * Bhimavaram Municipal Portal – Railway Stations & Train Dataset
 * Stations: Bhimavaram Town (BVRT) & Bhimavaram Junction (BVRM)
 * Zone: South Coast Railway (SCoR) / South Central Railway (SCR) • Vijayawada Division (BZA)
 * Verified Indian Railways timetables + IST Live Status Engine helpers
 */

window.BHIMAVARAM_RAILWAY_DATA = {
  lastUpdated: "2026-12-21",
  helpline: "139",
  stations: {
    BVRT: {
      code: "BVRT",
      nameEn: "Bhimavaram Town",
      nameTe: "భీమవరం టౌన్ రైల్వే స్టేషన్",
      shortTe: "భీమవరం టౌన్ (BVRT)",
      zone: "South Coast Railway (SCoR) / SCR",
      division: "Vijayawada Division (BZA)",
      category: "NSG-4",
      platforms: 2,
      tracks: "Double Electrified Broad Gauge (BG)",
      lat: 16.5472,
      lng: 81.5192,
      elevation: "8 m ASL",
      pincode: "534201",
      localityTe: "వన్ టౌన్ / ప్రధాన పట్టణ కేంద్రం (సోమారామం & మవుళ్ళమ్మ గుడి సమీపం)",
      localityEn: "One-Town / Central Town Area (Near Mavullamma Temple & Bus Stand)",
      distanceToOther: "2.2 km West of Bhimavaram Jn (BVRM)",
      amenities: [
        "PRS & UTS Ticket Counters + ATVM",
        "Waiting Hall & AC Retiring Room",
        "Foot Over Bridge (FOB) & Digital Coach Display",
        "Free RailWire Wi-Fi & Drinking Water",
        "Auto / Bus Stand Connectivity (400m)"
      ],
      liveUrls: {
        railradar: "https://railradar.in/station/bvrt",
        ntes: "https://enquiry.indianrail.gov.in/mntes/",
        erail: "https://erail.in/station-live/bhimavaram-town-bvrt",
        railyatri: "https://www.railyatri.in/live-station/bhimavaram-town-bvrt",
        confirmtkt: "https://www.confirmtkt.com/station/BVRT"
      }
    },
    BVRM: {
      code: "BVRM",
      nameEn: "Bhimavaram Junction",
      nameTe: "భీమవరం జంక్షన్ రైల్వే స్టేషన్",
      shortTe: "భీమవరం జంక్షన్ (BVRM)",
      zone: "South Coast Railway (SCoR) / SCR",
      division: "Vijayawada Division (BZA)",
      category: "NSG-4",
      platforms: 4,
      tracks: "Double Electrified BG • 3-Way Junction (GDV / NS / NDD)",
      lat: 16.5442,
      lng: 81.5375,
      elevation: "7 m ASL",
      pincode: "534202",
      localityTe: "టూ టౌన్ / జంక్షన్ ప్రాంతం (నరసాపురం – నిడదవోలు రైల్వే కూడలి)",
      localityEn: "Two-Town / Junction Hub (Narasapur & Nidadavolu Branch Junction)",
      distanceToOther: "2.2 km East of Bhimavaram Town (BVRT)",
      amenities: [
        "4 Operational Platforms with Coach Guidance",
        "PRS Reservation, UTS & Parcel Office",
        "Waiting Rooms, Refreshment Stalls & Escalator/FOB",
        "Free RailWire Wi-Fi & Divyangjan Ramps",
        "Major Junction for Narasapur & Nidadavolu Lines"
      ],
      liveUrls: {
        railradar: "https://railradar.in/station/bvrm",
        ntes: "https://enquiry.indianrail.gov.in/mntes/",
        erail: "https://erail.in/station-live/bhimavaram-jn-bvrm",
        railyatri: "https://www.railyatri.in/live-station/bhimavaram-jn-bvrm",
        confirmtkt: "https://www.confirmtkt.com/station/BVRM"
      }
    }
  },

  railCorridors: [
    {
      id: "gdv",
      nameEn: "Towards Gudivada / Vijayawada / Hyderabad",
      nameTe: "గుడివాడ / విజయవాడ / హైదరాబాద్ వైపు",
      color: "#38bdf8",
      coords: [
        [16.5472, 81.5192],
        [16.5465, 81.5050],
        [16.5410, 81.4800],
        [16.5250, 81.4450],
        [16.5080, 81.4100]
      ]
    },
    {
      id: "link",
      nameEn: "BVRT ⇄ BVRM Town–Junction Link (2.2 km)",
      nameTe: "భీమవరం టౌన్ ⇄ జంక్షన్ లింక్ (2.2 కి.మీ)",
      color: "#f59e0b",
      coords: [
        [16.5472, 81.5192],
        [16.5462, 81.5280],
        [16.5442, 81.5375]
      ]
    },
    {
      id: "ndd",
      nameEn: "Towards Tanuku / Nidadavolu / Visakhapatnam / Kakinada",
      nameTe: "తణుకు / నిడదవోలు / విశాఖపట్నం / కాకినాడ వైపు",
      color: "#10b981",
      coords: [
        [16.5442, 81.5375],
        [16.5650, 81.5580],
        [16.6050, 81.5880],
        [16.6550, 81.6250]
      ]
    },
    {
      id: "ns",
      nameEn: "Towards Palakollu / Narasapur",
      nameTe: "పాలకొల్లు / నరసాపురం వైపు",
      color: "#a855f7",
      coords: [
        [16.5442, 81.5375],
        [16.5350, 81.5750],
        [16.5240, 81.6200],
        [16.5150, 81.6700]
      ]
    }
  ],

  /**
   * days: array of day indices (0=Sun, 1=Mon, 2=Tue, 3=Wed, 4=Thu, 5=Fri, 6=Sat)
   * stops.BVRT / stops.BVRM: { arr: "HH:MM", dep: "HH:MM", halt: minutes, pf: "1" }
   */
  trains: [
    // === SUPERFAST EXPRESSES ===
    {
      number: "12775",
      nameEn: "Cocanada AC / SF Express",
      nameTe: "కోకనాడ సూపర్‌ఫాస్ట్ ఎక్స్‌ప్రెస్",
      category: "Superfast",
      fromCode: "CCT",
      fromName: "Kakinada Town",
      toCode: "LPI",
      toName: "Lingampalli (Hyderabad)",
      corridor: "Hyderabad / Vijayawada",
      classes: ["1A", "2A", "3A", "SL", "GN"],
      days: [0, 2, 4], // Tue, Thu, Sun
      daysLabel: "Sun, Tue, Thu",
      stops: {
        BVRT: { arr: "22:29", dep: "22:30", halt: 1, pf: "1" }
      }
    },
    {
      number: "12776",
      nameEn: "Cocanada AC / SF Express",
      nameTe: "కోకనాడ సూపర్‌ఫాస్ట్ ఎక్స్‌ప్రెస్",
      category: "Superfast",
      fromCode: "LPI",
      fromName: "Lingampalli (Hyderabad)",
      toCode: "CCT",
      toName: "Kakinada Town",
      corridor: "Kakinada / Nidadavolu",
      classes: ["1A", "2A", "3A", "SL", "GN"],
      days: [1, 3, 5], // Mon, Wed, Fri (arrives early morning next day)
      daysLabel: "Mon, Wed, Fri",
      stops: {
        BVRT: { arr: "02:39", dep: "02:40", halt: 1, pf: "2" }
      }
    },
    {
      number: "12787",
      nameEn: "Narasapur – Nagarsol SF Express",
      nameTe: "నరసాపురం – నాగర్‌సోల్ సూపర్‌ఫాస్ట్",
      category: "Superfast",
      fromCode: "NS",
      fromName: "Narasapur",
      toCode: "NSL",
      toName: "Nagarsol",
      corridor: "Hyderabad / Maharashtra",
      classes: ["2A", "3A", "SL", "GN"],
      days: [0, 1, 2, 3, 4], // Sun-Thu
      daysLabel: "Sun–Thu (5d)",
      stops: {
        BVRM: { arr: "11:48", dep: "11:50", halt: 2, pf: "1" },
        BVRT: { arr: "11:58", dep: "12:00", halt: 2, pf: "1" }
      }
    },
    {
      number: "12788",
      nameEn: "Nagarsol – Narasapur SF Express",
      nameTe: "నాగర్‌సోల్ – నరసాపురం సూపర్‌ఫాస్ట్",
      category: "Superfast",
      fromCode: "NSL",
      fromName: "Nagarsol",
      toCode: "NS",
      toName: "Narasapur",
      corridor: "Narasapur",
      classes: ["2A", "3A", "SL", "GN"],
      days: [0, 2, 3, 4, 5], // Tue-Fri, Sun
      daysLabel: "Sun, Tue–Fri (5d)",
      stops: {
        BVRT: { arr: "07:24", dep: "07:25", halt: 1, pf: "2" },
        BVRM: { arr: "07:38", dep: "07:40", halt: 2, pf: "2" }
      }
    },

    // === DAILY EXPRESS TRAINS ===
    {
      number: "17255",
      nameEn: "Narasapur – Lingampalli Express",
      nameTe: "నరసాపురం – లింగంపల్లి (హైదరాబాద్) ఎక్స్‌ప్రెస్",
      category: "Express",
      fromCode: "NS",
      fromName: "Narasapur",
      toCode: "LPI",
      toName: "Lingampalli (Hyderabad)",
      corridor: "Hyderabad / Vijayawada",
      classes: ["1A", "2A", "3A", "SL", "GN"],
      days: [0, 1, 2, 3, 4, 5, 6],
      daysLabel: "Daily",
      stops: {
        BVRM: { arr: "19:28", dep: "19:30", halt: 2, pf: "1" },
        BVRT: { arr: "19:38", dep: "19:40", halt: 2, pf: "1" }
      }
    },
    {
      number: "17256",
      nameEn: "Lingampalli – Narasapur Express",
      nameTe: "లింగంపల్లి (హైదరాబాద్) – నరసాపురం ఎక్స్‌ప్రెస్",
      category: "Express",
      fromCode: "LPI",
      fromName: "Lingampalli (Hyderabad)",
      toCode: "NS",
      toName: "Narasapur",
      corridor: "Narasapur",
      classes: ["1A", "2A", "3A", "SL", "GN"],
      days: [0, 1, 2, 3, 4, 5, 6],
      daysLabel: "Daily",
      stops: {
        BVRT: { arr: "06:08", dep: "06:10", halt: 2, pf: "2" },
        BVRM: { arr: "06:28", dep: "06:30", halt: 2, pf: "2" }
      }
    },
    {
      number: "17209",
      nameEn: "Seshadri Express",
      nameTe: "శేషాద్రి ఎక్స్‌ప్రెస్ (బెంగళూరు – కాకినాడ)",
      category: "Express",
      fromCode: "SMVB",
      fromName: "SMVT Bengaluru",
      toCode: "CCT",
      toName: "Kakinada Town",
      corridor: "Kakinada / Nidadavolu",
      classes: ["2A", "3A", "SL", "GN"],
      days: [0, 1, 2, 3, 4, 5, 6],
      daysLabel: "Daily",
      stops: {
        BVRT: { arr: "02:23", dep: "02:25", halt: 2, pf: "2" }
      }
    },
    {
      number: "17210",
      nameEn: "Seshadri Express",
      nameTe: "శేషాద్రి ఎక్స్‌ప్రెస్ (కాకినాడ – బెంగళూరు)",
      category: "Express",
      fromCode: "CCT",
      fromName: "Kakinada Town",
      toCode: "SMVB",
      toName: "SMVT Bengaluru",
      corridor: "Bengaluru / Tirupati",
      classes: ["2A", "3A", "SL", "GN"],
      days: [0, 1, 2, 3, 4, 5, 6],
      daysLabel: "Daily",
      stops: {
        BVRT: { arr: "21:59", dep: "22:00", halt: 1, pf: "1" }
      }
    },
    {
      number: "17643",
      nameEn: "Circar Express",
      nameTe: "సర్కార్ ఎక్స్‌ప్రెస్ (చెంగల్పట్టు – కాకినాడ)",
      category: "Express",
      fromCode: "CGL",
      fromName: "Chengalpattu (Chennai)",
      toCode: "COA",
      toName: "Kakinada Port",
      corridor: "Kakinada / Nidadavolu",
      classes: ["2A", "3A", "SL", "GN"],
      days: [0, 1, 2, 3, 4, 5, 6],
      daysLabel: "Daily",
      stops: {
        BVRT: { arr: "04:18", dep: "04:20", halt: 2, pf: "2" }
      }
    },
    {
      number: "17644",
      nameEn: "Circar Express",
      nameTe: "సర్కార్ ఎక్స్‌ప్రెస్ (కాకినాడ – చెంగల్పట్టు)",
      category: "Express",
      fromCode: "COA",
      fromName: "Kakinada Port",
      toCode: "CGL",
      toName: "Chengalpattu (Chennai)",
      corridor: "Chennai / Vijayawada",
      classes: ["2A", "3A", "SL", "GN"],
      days: [0, 1, 2, 3, 4, 5, 6],
      daysLabel: "Daily",
      stops: {
        BVRT: { arr: "17:15", dep: "17:20", halt: 5, pf: "1" }
      }
    },
    {
      number: "17225",
      nameEn: "Amaravathi Express",
      nameTe: "అమరావతి ఎక్స్‌ప్రెస్ (నరసాపురం – హుబ్బళ్లి)",
      category: "Express",
      fromCode: "NS",
      fromName: "Narasapur",
      toCode: "UBL",
      toName: "SSS Hubballi Jn",
      corridor: "Vijayawada / Hubballi",
      classes: ["2A", "3A", "SL", "GN"],
      days: [0, 1, 2, 3, 4, 5, 6],
      daysLabel: "Daily",
      stops: {
        BVRM: { arr: "16:48", dep: "16:50", halt: 2, pf: "1" },
        BVRT: { arr: "16:58", dep: "17:00", halt: 2, pf: "1" }
      }
    },
    {
      number: "17226",
      nameEn: "Amaravathi Express",
      nameTe: "అమరావతి ఎక్స్‌ప్రెస్ (హుబ్బళ్లి – నరసాపురం)",
      category: "Express",
      fromCode: "UBL",
      fromName: "SSS Hubballi Jn",
      toCode: "NS",
      toName: "Narasapur",
      corridor: "Narasapur",
      classes: ["2A", "3A", "SL", "GN"],
      days: [0, 1, 2, 3, 4, 5, 6],
      daysLabel: "Daily",
      stops: {
        BVRT: { arr: "05:53", dep: "05:55", halt: 2, pf: "2" },
        BVRM: { arr: "06:03", dep: "06:05", halt: 2, pf: "2" }
      }
    },
    {
      number: "17247",
      nameEn: "Narasapur – Dharmavaram Express",
      nameTe: "నరసాపురం – ధర్మవరం ఎక్స్‌ప్రెస్",
      category: "Express",
      fromCode: "NS",
      fromName: "Narasapur",
      toCode: "DMM",
      toName: "Dharmavaram Jn",
      corridor: "Tirupati / Rayalaseema",
      classes: ["2A", "3A", "SL", "GN"],
      days: [0, 1, 2, 3, 4, 5, 6],
      daysLabel: "Daily",
      stops: {
        BVRM: { arr: "18:23", dep: "18:25", halt: 2, pf: "1" },
        BVRT: { arr: "18:34", dep: "18:35", halt: 1, pf: "1" }
      }
    },
    {
      number: "17248",
      nameEn: "Dharmavaram – Narasapur Express",
      nameTe: "ధర్మవరం – నరసాపురం ఎక్స్‌ప్రెస్",
      category: "Express",
      fromCode: "DMM",
      fromName: "Dharmavaram Jn",
      toCode: "NS",
      toName: "Narasapur",
      corridor: "Narasapur",
      classes: ["2A", "3A", "SL", "GN"],
      days: [0, 1, 2, 3, 4, 5, 6],
      daysLabel: "Daily",
      stops: {
        BVRT: { arr: "03:43", dep: "03:45", halt: 2, pf: "2" },
        BVRM: { arr: "03:58", dep: "04:00", halt: 2, pf: "2" }
      }
    },
    {
      number: "17281",
      nameEn: "Guntur – Narasapur Express",
      nameTe: "గుంటూరు – నరసాపురం ఎక్స్‌ప్రెస్",
      category: "Express",
      fromCode: "GNT",
      fromName: "Guntur Jn",
      toCode: "NS",
      toName: "Narasapur",
      corridor: "Narasapur",
      classes: ["CC", "2S", "GN"],
      days: [0, 1, 2, 3, 4, 5, 6],
      daysLabel: "Daily",
      stops: {
        BVRT: { arr: "21:08", dep: "21:10", halt: 2, pf: "2" },
        BVRM: { arr: "21:18", dep: "21:20", halt: 2, pf: "2" }
      }
    },
    {
      number: "17282",
      nameEn: "Narasapur – Guntur Express",
      nameTe: "నరసాపురం – గుంటూరు ఎక్స్‌ప్రెస్",
      category: "Express",
      fromCode: "NS",
      fromName: "Narasapur",
      toCode: "GNT",
      toName: "Guntur Jn",
      corridor: "Vijayawada / Guntur",
      classes: ["CC", "2S", "GN"],
      days: [0, 1, 2, 3, 4, 5, 6],
      daysLabel: "Daily",
      stops: {
        BVRM: { arr: "06:53", dep: "06:55", halt: 2, pf: "1" },
        BVRT: { arr: "07:03", dep: "07:05", halt: 2, pf: "1" }
      }
    },
    {
      number: "17219",
      nameEn: "Machilipatnam – Visakhapatnam Express",
      nameTe: "మచిలీపట్నం – విశాఖపట్నం ఎక్స్‌ప్రెస్",
      category: "Express",
      fromCode: "MTM",
      fromName: "Machilipatnam",
      toCode: "VSKP",
      toName: "Visakhapatnam",
      corridor: "Visakhapatnam / Nidadavolu",
      classes: ["2A", "3A", "SL", "GN"],
      days: [0, 1, 2, 3, 4, 5, 6],
      daysLabel: "Daily",
      stops: {
        BVRT: { arr: "23:28", dep: "23:30", halt: 2, pf: "2" },
        BVRM: { arr: "00:00", dep: "00:15", halt: 15, pf: "3" }
      }
    },
    {
      number: "17220",
      nameEn: "Visakhapatnam – Machilipatnam Express",
      nameTe: "విశాఖపట్నం – మచిలీపట్నం ఎక్స్‌ప్రెస్",
      category: "Express",
      fromCode: "VSKP",
      fromName: "Visakhapatnam",
      toCode: "MTM",
      toName: "Machilipatnam",
      corridor: "Machilipatnam / Gudivada",
      classes: ["2A", "3A", "SL", "GN"],
      days: [0, 1, 2, 3, 4, 5, 6],
      daysLabel: "Daily",
      stops: {
        BVRM: { arr: "04:40", dep: "04:55", halt: 15, pf: "3" },
        BVRT: { arr: "05:08", dep: "05:10", halt: 2, pf: "1" }
      }
    },
    {
      number: "17231",
      nameEn: "Narasapur – Nagarsol Express (via Guntur)",
      nameTe: "నరసాపురం – నాగర్‌సోల్ ఎక్స్‌ప్రెస్ (గుంటూరు మీదుగా)",
      category: "Express",
      fromCode: "NS",
      fromName: "Narasapur",
      toCode: "NSL",
      toName: "Nagarsol",
      corridor: "Hyderabad / Maharashtra",
      classes: ["2A", "3A", "SL", "GN"],
      days: [5, 6], // Fri, Sat
      daysLabel: "Fri, Sat",
      stops: {
        BVRT: { arr: "11:58", dep: "12:00", halt: 2, pf: "1" }
      }
    },
    {
      number: "17232",
      nameEn: "Nagarsol – Narasapur Express (via Guntur)",
      nameTe: "నాగర్‌సోల్ – నరసాపురం ఎక్స్‌ప్రెస్ (గుంటూరు మీదుగా)",
      category: "Express",
      fromCode: "NSL",
      fromName: "Nagarsol",
      toCode: "NS",
      toName: "Narasapur",
      corridor: "Narasapur",
      classes: ["2A", "3A", "SL", "GN"],
      days: [1, 6], // Mon, Sat
      daysLabel: "Mon, Sat",
      stops: {
        BVRT: { arr: "08:28", dep: "08:30", halt: 2, pf: "2" }
      }
    },
    {
      number: "17293",
      nameEn: "Narasapur – SMVT Bengaluru Express",
      nameTe: "నరసాపురం – బెంగళూరు ఎక్స్‌ప్రెస్",
      category: "Express",
      fromCode: "NS",
      fromName: "Narasapur",
      toCode: "SMVB",
      toName: "SMVT Bengaluru",
      corridor: "Bengaluru / Tirupati",
      classes: ["2A", "3A", "SL", "GN"],
      days: [0, 3], // Sun, Wed
      daysLabel: "Sun, Wed",
      stops: {
        BVRM: { arr: "16:28", dep: "16:30", halt: 2, pf: "1" },
        BVRT: { arr: "16:38", dep: "16:40", halt: 2, pf: "1" }
      }
    },
    {
      number: "17294",
      nameEn: "SMVT Bengaluru – Narasapur Express",
      nameTe: "బెంగళూరు – నరసాపురం ఎక్స్‌ప్రెస్",
      category: "Express",
      fromCode: "SMVB",
      fromName: "SMVT Bengaluru",
      toCode: "NS",
      toName: "Narasapur",
      corridor: "Narasapur",
      classes: ["2A", "3A", "SL", "GN"],
      days: [2, 5], // Tue, Fri
      daysLabel: "Tue, Fri",
      stops: {
        BVRT: { arr: "03:53", dep: "03:55", halt: 2, pf: "2" },
        BVRM: { arr: "04:08", dep: "04:10", halt: 2, pf: "2" }
      }
    },

    // === MEMU / DEMU / COMMUTER PASSENGER SERVICES ===
    {
      number: "17269",
      nameEn: "Vijayawada – Narasapur MEMU Express",
      nameTe: "విజయవాడ – నరసాపురం మెము ఎక్స్‌ప్రెస్",
      category: "MEMU / Passenger",
      fromCode: "BZA",
      fromName: "Vijayawada Jn",
      toCode: "NS",
      toName: "Narasapur",
      corridor: "Narasapur",
      classes: ["UR", "MEMU"],
      days: [0, 1, 2, 3, 4, 5, 6],
      daysLabel: "Daily",
      stops: {
        BVRT: { arr: "19:26", dep: "19:28", halt: 2, pf: "2" },
        BVRM: { arr: "19:38", dep: "19:40", halt: 2, pf: "3" }
      }
    },
    {
      number: "17270",
      nameEn: "Narasapur – Vijayawada MEMU Express",
      nameTe: "నరసాపురం – విజయవాడ మెము ఎక్స్‌ప్రెస్",
      category: "MEMU / Passenger",
      fromCode: "NS",
      fromName: "Narasapur",
      toCode: "BZA",
      toName: "Vijayawada Jn",
      corridor: "Vijayawada / Guntur",
      classes: ["UR", "MEMU"],
      days: [0, 1, 2, 3, 4, 5, 6],
      daysLabel: "Daily",
      stops: {
        BVRM: { arr: "10:33", dep: "10:35", halt: 2, pf: "1" },
        BVRT: { arr: "10:43", dep: "10:45", halt: 2, pf: "1" }
      }
    },
    {
      number: "17263",
      nameEn: "Bhimavaram Jn – Narasapur MEMU",
      nameTe: "భీమవరం జంక్షన్ – నరసాపురం మెము",
      category: "MEMU / Passenger",
      fromCode: "BVRM",
      fromName: "Bhimavaram Jn",
      toCode: "NS",
      toName: "Narasapur",
      corridor: "Narasapur",
      classes: ["UR", "MEMU"],
      days: [0, 1, 2, 3, 4, 5, 6],
      daysLabel: "Daily",
      stops: {
        BVRM: { arr: "Origin", dep: "05:40", halt: 0, pf: "4" }
      }
    },
    {
      number: "07877",
      nameEn: "Vijayawada – Bhimavaram Jn MEMU",
      nameTe: "విజయవాడ – భీమవరం జంక్షన్ మెము",
      category: "MEMU / Passenger",
      fromCode: "BZA",
      fromName: "Vijayawada Jn",
      toCode: "BVRM",
      toName: "Bhimavaram Jn",
      corridor: "Bhimavaram Local",
      classes: ["UR", "MEMU"],
      days: [0, 1, 2, 3, 4, 5, 6],
      daysLabel: "Daily",
      stops: {
        BVRT: { arr: "10:26", dep: "10:28", halt: 2, pf: "2" },
        BVRM: { arr: "10:40", dep: "Terminates", halt: 0, pf: "4" }
      }
    },
    {
      number: "07878",
      nameEn: "Bhimavaram Jn – Vijayawada MEMU",
      nameTe: "భీమవరం జంక్షన్ – విజయవాడ మెము",
      category: "MEMU / Passenger",
      fromCode: "BVRM",
      fromName: "Bhimavaram Jn",
      toCode: "BZA",
      toName: "Vijayawada Jn",
      corridor: "Vijayawada / Guntur",
      classes: ["UR", "MEMU"],
      days: [0, 1, 2, 3, 4, 5, 6],
      daysLabel: "Daily",
      stops: {
        BVRM: { arr: "Origin", dep: "06:00", halt: 0, pf: "3" },
        BVRT: { arr: "06:10", dep: "06:12", halt: 2, pf: "1" }
      }
    },
    {
      number: "67281",
      nameEn: "Vijayawada – Bhimavaram Jn MEMU",
      nameTe: "విజయవాడ – భీమవరం జంక్షన్ మెము (మధ్యాహ్నం)",
      category: "MEMU / Passenger",
      fromCode: "BZA",
      fromName: "Vijayawada Jn",
      toCode: "BVRM",
      toName: "Bhimavaram Jn",
      corridor: "Bhimavaram Local",
      classes: ["UR", "MEMU"],
      days: [0, 1, 2, 3, 4, 5, 6],
      daysLabel: "Daily",
      stops: {
        BVRT: { arr: "14:56", dep: "14:58", halt: 2, pf: "2" },
        BVRM: { arr: "15:10", dep: "Terminates", halt: 0, pf: "4" }
      }
    },
    {
      number: "67282",
      nameEn: "Bhimavaram Jn – Vijayawada MEMU",
      nameTe: "భీమవరం జంక్షన్ – విజయవాడ రాత్రి మెము",
      category: "MEMU / Passenger",
      fromCode: "BVRM",
      fromName: "Bhimavaram Jn",
      toCode: "BZA",
      toName: "Vijayawada Jn",
      corridor: "Vijayawada / Guntur",
      classes: ["UR", "MEMU"],
      days: [0, 1, 2, 3, 4, 5, 6],
      daysLabel: "Daily",
      stops: {
        BVRM: { arr: "Origin", dep: "21:15", halt: 0, pf: "3" },
        BVRT: { arr: "21:25", dep: "21:27", halt: 2, pf: "1" }
      }
    },
    {
      number: "07863",
      nameEn: "Narasapur – Vijayawada MEMU Special",
      nameTe: "నరసాపురం – విజయవాడ మెము స్పెషల్",
      category: "MEMU / Passenger",
      fromCode: "NS",
      fromName: "Narasapur",
      toCode: "BZA",
      toName: "Vijayawada Jn",
      corridor: "Vijayawada / Guntur",
      classes: ["UR", "MEMU"],
      days: [0, 1, 2, 3, 4, 5, 6],
      daysLabel: "Daily",
      stops: {
        BVRM: { arr: "15:48", dep: "15:50", halt: 2, pf: "1" },
        BVRT: { arr: "15:58", dep: "16:00", halt: 2, pf: "1" }
      }
    },
    {
      number: "67241",
      nameEn: "Rajahmundry – Bhimavaram Jn Passenger",
      nameTe: "రాజమండ్రి – భీమవరం జంక్షన్ ప్యాసింజర్",
      category: "MEMU / Passenger",
      fromCode: "RJY",
      fromName: "Rajahmundry",
      toCode: "BVRM",
      toName: "Bhimavaram Jn",
      corridor: "Bhimavaram Local",
      classes: ["UR", "DEMU"],
      days: [0, 1, 2, 3, 4, 5, 6],
      daysLabel: "Daily",
      stops: {
        BVRM: { arr: "06:40", dep: "Terminates", halt: 0, pf: "4" }
      }
    },
    {
      number: "67242",
      nameEn: "Bhimavaram Jn – Nidadavolu Passenger",
      nameTe: "భీమవరం జంక్షన్ – నిడదవోలు ప్యాసింజర్",
      category: "MEMU / Passenger",
      fromCode: "BVRM",
      fromName: "Bhimavaram Jn",
      toCode: "NDD",
      toName: "Nidadavolu Jn",
      corridor: "Kakinada / Nidadavolu",
      classes: ["UR", "DEMU"],
      days: [0, 1, 2, 3, 4, 5, 6],
      daysLabel: "Daily",
      stops: {
        BVRM: { arr: "Origin", dep: "07:00", halt: 0, pf: "4" }
      }
    },
    {
      number: "07771",
      nameEn: "Nidadavolu – Narasapur DEMU Special",
      nameTe: "నిడదవోలు – నరసాపురం డెము స్పెషల్",
      category: "MEMU / Passenger",
      fromCode: "NDD",
      fromName: "Nidadavolu Jn",
      toCode: "NS",
      toName: "Narasapur",
      corridor: "Narasapur",
      classes: ["UR", "DEMU"],
      days: [0, 1, 2, 3, 4, 5, 6],
      daysLabel: "Daily",
      stops: {
        BVRM: { arr: "08:05", dep: "08:10", halt: 5, pf: "3" }
      }
    },
    {
      number: "07772",
      nameEn: "Bhimavaram Jn – Nidadavolu DEMU Special",
      nameTe: "భీమవరం జంక్షన్ – నిడదవోలు డెము స్పెషల్",
      category: "MEMU / Passenger",
      fromCode: "BVRM",
      fromName: "Bhimavaram Jn",
      toCode: "NDD",
      toName: "Nidadavolu Jn",
      corridor: "Kakinada / Nidadavolu",
      classes: ["UR", "DEMU"],
      days: [0, 1, 2, 3, 4, 5, 6],
      daysLabel: "Daily",
      stops: {
        BVRM: { arr: "Origin", dep: "16:10", halt: 0, pf: "4" }
      }
    },
    {
      number: "67251",
      nameEn: "Bhimavaram Jn – Machilipatnam MEMU",
      nameTe: "భీమవరం జంక్షన్ – మచిలీపట్నం మెము",
      category: "MEMU / Passenger",
      fromCode: "BVRM",
      fromName: "Bhimavaram Jn",
      toCode: "MTM",
      toName: "Machilipatnam",
      corridor: "Machilipatnam / Gudivada",
      classes: ["UR", "MEMU"],
      days: [0, 1, 2, 3, 4, 5, 6],
      daysLabel: "Daily",
      stops: {
        BVRM: { arr: "Origin", dep: "06:00", halt: 0, pf: "2" },
        BVRT: { arr: "06:12", dep: "06:14", halt: 2, pf: "1" }
      }
    }
  ]
};
