// Bhimavaram Municipality - 52 Elected Ward Councillors (Municipal Elections Nov, 2026)
// Source: Official Election Results Chart (Eenadu, 01/12/2026)
// Seat Tally (52 Wards): JSP: 20 | TDP: 17 | IND: 7 | BJP: 5 | YSRCP: 3

var BHIMAVARAM_PARTY_META = {
  TDP: {
    code: "TDP",
    shortTe: "తెదేపా",
    nameTe: "తెలుగుదేశం పార్టీ (TDP)",
    nameEn: "Telugu Desam Party (TDP)",
    color: "#eab308",
    bg: "#713f12",
    border: "#facc15",
    lightBg: "#fef9c3",
    lightText: "#854d0e",
    badgeText: "#422006",
    symbol: "🚲",
    symbolName: "సైకిల్ (Bicycle)",
    logoSvg: '<svg viewBox="0 0 24 24" class="w-4 h-4 inline-block shrink-0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="5.5" cy="17.5" r="3.5"/><circle cx="18.5" cy="17.5" r="3.5"/><path d="M15 6a1 1 0 1 0 0-2 1 1 0 0 0 0 2zm-3 11.5V14l-3-3 4-3 2 3h2"/><path d="M5.5 17.5L9 11h5l4.5 6.5"/></svg>'
  },
  JSP: {
    code: "JSP",
    shortTe: "జనసేన",
    nameTe: "జనసేన పార్టీ (JSP)",
    nameEn: "Janasena Party (JSP)",
    color: "#ef4444",
    bg: "#7f1d1d",
    border: "#f87171",
    lightBg: "#fee2e2",
    lightText: "#991b1b",
    badgeText: "#ffffff",
    symbol: '<svg viewBox="0 0 24 24" class="inline-block shrink-0" style="width:1.1em;height:1.1em;vertical-align:-0.16em;" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-label="Glass"><ellipse cx="12" cy="5" rx="7" ry="2.2" fill="currentColor" fill-opacity="0.22"/><path d="M5 5l2.2 15.2c.2 1 2.2 1.8 4.8 1.8s4.6-.8 4.8-1.8L19 5"/><path d="M6.4 12.5c1.5.7 3.5 1 5.6 1s4.1-.3 5.6-1" stroke-width="1.4" opacity="0.9"/><path d="M9.5 8.5l.7 9.5" stroke-width="1.3" opacity="0.75"/></svg>',
    symbolName: "గాజు గ్లాస్ (Glass Tumbler)",
    logoSvg: '<svg viewBox="0 0 24 24" class="inline-block shrink-0" style="width:1.1em;height:1.1em;vertical-align:-0.16em;" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-label="Glass"><ellipse cx="12" cy="5" rx="7" ry="2.2" fill="currentColor" fill-opacity="0.22"/><path d="M5 5l2.2 15.2c.2 1 2.2 1.8 4.8 1.8s4.6-.8 4.8-1.8L19 5"/><path d="M6.4 12.5c1.5.7 3.5 1 5.6 1s4.1-.3 5.6-1" stroke-width="1.4" opacity="0.9"/><path d="M9.5 8.5l.7 9.5" stroke-width="1.3" opacity="0.75"/></svg>'
  },
  BJP: {
    code: "BJP",
    shortTe: "భాజపా",
    nameTe: "భారతీయ జనతా పార్టీ (BJP)",
    nameEn: "Bharatiya Janata Party (BJP)",
    color: "#f97316",
    bg: "#7c2d12",
    border: "#fb923c",
    lightBg: "#ffedd5",
    lightText: "#9a3412",
    badgeText: "#ffffff",
    symbol: "🪷",
    symbolName: "కమలం (Lotus)",
    logoSvg: '<svg viewBox="0 0 24 24" class="w-4 h-4 inline-block shrink-0" fill="currentColor"><path d="M12 3c-1.8 2.8-2.8 5.6-2.8 8.2 0 1.8.8 3.5 2.8 4.8 2-1.3 2.8-3 2.8-4.8C14.8 8.6 13.8 5.8 12 3z"/><path d="M6.2 7.2c-.3 3.2.5 6 2.5 8.1 1 .9 2.1 1.5 3.3 1.7-1.8-2.3-2.9-5.1-3.1-8.2-.1-.7-.5-1.3-1.1-1.6-.6-.3-1.5-.3-1.6 0z" opacity="0.88"/><path d="M17.8 7.2c.3 3.2-.5 6-2.5 8.1-1 .9-2.1 1.5-3.3 1.7 1.8-2.3 2.9-5.1 3.1-8.2.1-.7.5-1.3 1.1-1.6.6-.3 1.5-.3 1.6 0z" opacity="0.88"/><path d="M2.5 13c1.6 3 4.3 4.8 7.8 5.2-2.6-1.4-4.7-3.3-6.1-5.5-.4-.6-1.4-.3-1.7.3z" opacity="0.75"/><path d="M21.5 13c-1.6 3-4.3 4.8-7.8 5.2 2.6-1.4 4.7-3.3 6.1-5.5.4-.6 1.4-.3 1.7.3z" opacity="0.75"/><rect x="7" y="19" width="10" height="2" rx="1"/></svg>'
  },
  YSRCP: {
    code: "YSRCP",
    shortTe: "వైకాపా",
    nameTe: "వైఎస్ఆర్ కాంగ్రెస్ పార్టీ (YSRCP)",
    nameEn: "YSR Congress Party (YSRCP)",
    color: "#1d4ed8",
    bg: "#1e3a8a",
    border: "#60a5fa",
    lightBg: "#dbeafe",
    lightText: "#1e40af",
    badgeText: "#ffffff",
    symbol: '<svg viewBox="0 0 24 24" class="inline-block shrink-0" style="width:1.15em;height:1.15em;vertical-align:-0.18em;" fill="currentColor" aria-label="Fan"><circle cx="12" cy="12" r="2.7"/><path d="M10.4 9.5L9.5 3.3C9.4 2.4 10.5 1.8 12 1.8s2.6.6 2.5 1.5l-.9 6.2h-3.2z"/><path d="M14.3 11.4l6 2.4c.9.4 1 1.6.2 2.8-.8 1.2-1.9 1.7-2.6 1.2l-4.9-3.9 1.3-2.5z"/><path d="M9.7 11.4l-6 2.4c-.9.4-1 1.6-.2 2.8.8 1.2 1.9 1.7 2.6 1.2l4.9-3.9-1.3-2.5z"/></svg>',
    symbolName: "ఫ్యాన్ (Ceiling Fan)",
    logoSvg: '<svg viewBox="0 0 24 24" class="inline-block shrink-0" style="width:1.15em;height:1.15em;vertical-align:-0.18em;" fill="currentColor" aria-label="Fan"><circle cx="12" cy="12" r="2.7"/><path d="M10.4 9.5L9.5 3.3C9.4 2.4 10.5 1.8 12 1.8s2.6.6 2.5 1.5l-.9 6.2h-3.2z"/><path d="M14.3 11.4l6 2.4c.9.4 1 1.6.2 2.8-.8 1.2-1.9 1.7-2.6 1.2l-4.9-3.9 1.3-2.5z"/><path d="M9.7 11.4l-6 2.4c-.9.4-1 1.6-.2 2.8.8 1.2 1.9 1.7 2.6 1.2l4.9-3.9-1.3-2.5z"/></svg>'
  },
  IND: {
    code: "IND",
    shortTe: "స్వతంత్ర",
    nameTe: "స్వతంత్ర అభ్యర్థి (Independent)",
    nameEn: "Independent (IND)",
    color: "#9333ea",
    bg: "#581c87",
    border: "#c084fc",
    lightBg: "#f3e8ff",
    lightText: "#6b21a8",
    badgeText: "#ffffff",
    symbol: "🏅",
    symbolName: "స్వతంత్ర (Independent)",
    logoSvg: '<svg viewBox="0 0 24 24" class="w-4 h-4 inline-block shrink-0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="9" r="6"/><path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11"/><path d="M12 6.5l.8 1.6 1.8.3-1.3 1.2.3 1.8-1.6-.8-1.6.8.3-1.8-1.3-1.2 1.8-.3L12 6.5z" fill="currentColor" stroke="none"/></svg>'
  }
};

var _RAW_COUNCILLORS_NOV_2026 = [
  [1,  "అబ్దుల్ రహమాన్ షేక్", "Abdul Rahaman Shaik", "TDP", 1468],
  [2,  "తోట లీలా మాధవి", "Thota Leela Madhavi", "JSP", null],
  [3,  "గాదిరాజు కృష్ణవేణి", "Gadiraju Krishnaveni", "BJP", 424],
  [4,  "పేరూరి ప్రకాశ్", "Peruri Prakash", "BJP", null],
  [5,  "నదింపల్లి సౌజన్య", "Nadimpalli Sowjanya", "BJP", 465],
  [6,  "గూడూరి రమేశ్", "Guduri Ramesh", "JSP", 49],
  [7,  "వాసర్ల ముత్యాలరావు", "Vasarala Mutyalarao", "YSRCP", 305],
  [8,  "చెల్లబోయిన వెంకటలక్ష్మి", "Chellaboyina Venkatalakshmi", "TDP", 237],
  [9,  "కలిదిండి వినోద్ వర్మ", "Kalidindi Vinod Varma", "BJP", null],
  [10, "యోహాన్ యేలేటి", "Yohan Yeleti", "IND", 187],
  [11, "బళ్ల ఇందిర", "Balla Indira", "YSRCP", 819],
  [12, "తూటారపు పద్మావతి", "Thootarapu Padmavathi", "JSP", 1379],
  [13, "నామన మహేశ్", "Namana Mahesh", "IND", 587],
  [14, "చేగొండి మంజు భార్గవి", "Chegondi Manju Bhargavi", "JSP", 657],
  [15, "గంటా అనితారాణి", "Ganta Anitharani", "YSRCP", 47],
  [16, "నల్లం అశ్విని", "Nallam Ashwini", "TDP", 223],
  [17, "యడ్రా వెంకట సత్యనారాయణ", "Yadra Venkata Satyanarayana", "TDP", 512],
  [18, "నందమూరి రాజేశ్", "Nandamuri Rajesh", "IND", 499],
  [19, "చెరుకుపల్లి శ్యామల", "Cherukupalli Shyamala", "TDP", 1311],
  [20, "వీరమల్లు గౌతమి", "Veeramallu Gowthami", "JSP", 1075],
  [21, "ఎండీ జహరున్నీసా", "MD Jaharunnisa", "TDP", 272],
  [22, "గంటా నాగలక్ష్మి", "Ganta Nagalakshmi", "TDP", 1483],
  [23, "మేడిశెట్టి లోవరాజు", "Medisetti Lovaraju", "IND", 413],
  [24, "మెంటే హిమబిందు", "Mente Himabindu", "IND", 314],
  [25, "సుంకర రవీంద్రనాథ్ ఠాగూర్", "Sunkara Ravindranath Tagore", "JSP", 838],
  [26, "జాలూరి వెంకటేశ్వరరావు", "Jaloori Venkateswararao", "JSP", 108],
  [27, "గొలగాని సాయిభవాని", "Golagani Saibhavani", "JSP", 1351],
  [28, "విజ్జరోతి శివజ్యోతి", "Vijjarothi Shivajyothi", "TDP", 1443],
  [29, "మాగాపు సత్యవాణి", "Magapu Satyavani", "JSP", 981],
  [30, "యర్రా నాగలక్ష్మి", "Yarra Nagalakshmi", "JSP", 1593],
  [31, "పడమట లక్ష్మీపద్మజ", "Padamata Lakshmipadmaja", "JSP", 892],
  [32, "కఠారి వరలక్ష్మి", "Katari Varalakshmi", "JSP", 896],
  [33, "వానపల్లి సూర్యప్రకాశరావు", "Vanapalli Suryaprakashrao", "JSP", 654],
  [34, "కాయిత సురేంద్ర", "Kayitha Surendra", "BJP", 1215],
  [35, "వీరమల్లు పార్వతి", "Veeramallu Parvathi", "JSP", 924],
  [36, "కంతేటి హర్షిత", "Kanteti Harshitha", "JSP", 1116],
  [37, "పొత్తూరి బాపిరాజు", "Pothuri Bapiraju", "TDP", null],
  [38, "బాదంపూడి శివ", "Badampudi Shiva", "IND", 448],
  [39, "పాతా ధనుంజయ నర్సింహమూర్తి", "Pata Dhanunjaya Narsimhamurthy", "IND", 310],
  [40, "వీరిన తనూజలక్ష్మి", "Veerina Thanoojalakshmi", "JSP", 24],
  [41, "గూడపాటి బాబూరావు", "Gudapati Baburao", "TDP", 645],
  [42, "కోళ్ల నాగబాబు", "Kolla Nagababu", "TDP", 1409],
  [43, "గొట్టుముక్కల రవికుమార్ రాజు", "Gottumukkala Ravikumar Raju", "TDP", 451],
  [44, "బుద్ధరాజు శ్రీనివాసరాజు", "Buddharaju Srinivasaraju", "TDP", 1338],
  [45, "ముదునూరి సూర్యనారాయణరాజు", "Mudunoori Suryanarayanaraju", "TDP", 1172],
  [46, "పాకలపాటి లోకేశ్వర్మ", "Pakalapati Lokesh Varma", "TDP", 1178],
  [47, "చంద్రకళ దూది", "Chandrakala Doodi", "JSP", 1212],
  [48, "మల్లీశ్వరి ఉప్పులూరి", "Malleswari Uppuluri", "TDP", 949],
  [49, "దాసరి సురేశ్", "Dasari Suresh", "JSP", 648],
  [50, "దివ్య కమలశ్రీ ముద్దింశెట్టి", "Divya Kamalasri Muddimsetti", "JSP", 648],
  [51, "బాలసుబ్రహ్మణ్యం తోట", "Balasubrahmanyam Thota", "JSP", 1193],
  [52, "తుమ్మిడి సుబ్బారావు", "Thummidi Subbarao", "TDP", 1238]
];

var BHIMAVARAM_ELECTION_CANDIDATES = {};
_RAW_COUNCILLORS_NOV_2026.forEach(function(row) {
  var wardNum = row[0];
  var nameTe = row[1];
  var nameEn = row[2];
  var partyCode = row[3];
  var majority = row[4];
  var meta = BHIMAVARAM_PARTY_META[partyCode];
  var isUnanimous = (majority === null);
  BHIMAVARAM_ELECTION_CANDIDATES[wardNum] = {
    ward: wardNum,
    candidateTe: nameTe,
    candidateEn: nameEn,
    councillorTe: nameTe,
    councillorEn: nameEn,
    photo: "assets/councillors/ward-" + wardNum + ".jpg",
    party: partyCode,
    partyShortTe: meta.shortTe,
    partyNameTe: meta.nameTe,
    partyNameEn: meta.nameEn,
    partyColor: meta.color,
    partyBg: meta.bg,
    partyBorder: meta.border,
    partyLightBg: meta.lightBg,
    partyLightText: meta.lightText,
    partyBadgeText: meta.badgeText,
    symbol: meta.symbol,
    symbolName: meta.symbolName,
    logoSvg: meta.logoSvg,
    majority: majority,
    isUnanimous: isUnanimous,
    majorityTextTe: isUnanimous ? "ఏకగ్రీవం" : (majority.toLocaleString("en-IN") + " ఓట్లు"),
    majorityTextEn: isUnanimous ? "Unanimous" : (majority.toLocaleString("en-IN") + " Votes"),
    electionTerm: "Elections Nov, 2026"
  };
});

var BHIMAVARAM_WARD_COUNCILLORS = BHIMAVARAM_ELECTION_CANDIDATES;

if (typeof window !== 'undefined') {
  window.BHIMAVARAM_PARTY_META = BHIMAVARAM_PARTY_META;
  window.BHIMAVARAM_ELECTION_CANDIDATES = BHIMAVARAM_ELECTION_CANDIDATES;
  window.BHIMAVARAM_WARD_COUNCILLORS = BHIMAVARAM_WARD_COUNCILLORS;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    BHIMAVARAM_PARTY_META,
    BHIMAVARAM_ELECTION_CANDIDATES,
    BHIMAVARAM_WARD_COUNCILLORS
  };
}
