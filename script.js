/* =====================================================================
   JELLIAN E. MERCADO — FRESH TODAY: COZY SUPERMARKET & CAFÉ RESUME
   Files in this folder:
   - jellian.jpg                         (Her real ID photo)
   - jellian-chibi.png                   (Her 3D chibi character)
   - hat1.png .. hat4.png                (Hats)
   - costumer1.png .. costumer13.png     (Counter / Standing Guests)
   - costumer1 copy.png .. costumer13 copy.png (Seated Guests)
   ===================================================================== */
const JELLIAN_DATA = {
  fullName: "Jellian E. Mercado",
  roleTitle: "3rd Year Computer Engineering Student",
  avatarImage: "jellian.jpg",
  chibiImage: "jellian-chibi.png",

  about:
    "I believe my strong work ethic, being organized, and ability to thrive in fast-paced environments make me a great fit. I am eager to contribute to smooth operations, deliver excellent customer service, and learn valuable skills in this work, with good time management and a willingness to take on new challenges.",

  funFacts: [
    "Jellian is currently a 3rd Year Computer Engineering student at PUP Parañaque City!",
    "She balances her engineering studies with fast-paced teamwork as a McDonald's Service Crew!",
    "She is a nationally certified NC2 Food and Beverage Services passer with strong customer service skills!",
    "Aside from programming and AutoCAD, she enjoys photo & video editing and organizing digital projects!",
  ],

  contact: {
    address: "Blk 1, Saint Jude, Multinational Village, Moonwalk, Parañaque City",
    phone: "09518949882",
    email: "jellianmercado6@gmail.com",
  },

  education: [
    {
      level: "Currently Enrolled 3rd Year College",
      degree: "Bachelor of Science in Computer Engineering (BSCpE)",
      school: "Polytechnic University of the Philippines – Parañaque City",
      period: "SY: 2024 – Present",
    },
    {
      level: "Senior High School Graduate",
      degree: "Parañaque National High School – Main",
      school: "Parañaque City",
      period: "SY: 2022 – 2024",
    },
  ],

  experience: [
    {
      title: "Service Crew at McDonald's",
      period: "Present",
      desc: "Delivering fast, friendly customer service, maintaining cleanliness & food safety, and thriving in fast-paced shifts.",
    },
    {
      title: "NC2 Food and Beverage Passer",
      period: "Certified",
      desc: "Nationally certified in Food and Beverage Services—skilled in guest assistance, counter service, and operations.",
    },
  ],

  skillsTechnical: [
    "Programming",
    "AutoCAD",
    "Software Skills",
    "Encoding",
    "Photo & Video Editing",
    "Organizing Documents",
  ],
  skillsPersonal: [
    "Multitasking",
    "Time Management",
    "Problem Solving",
    "Critical Thinking",
    "Cleanliness and Hygiene",
    "Willingness to Learn",
  ],

  references: [
    { name: "Rosevilla Lajera", role: "Boutique's Cashier", phone: "09651364607" },
    { name: "Xavier Dacara", role: "Crocs Factory", phone: "09383699141" },
  ],
};

window._tryNextJellianPhoto = function (img) {
  const candidates = [
    "jellian.png",
    "jellian.jpeg",
    "jellian.JPG",
    "jellian.PNG",
    "Jellian.jpg",
    "Jellian.png",
  ];
  const idx = Number(img.dataset.tryIdx || 0);
  if (idx < candidates.length) {
    img.dataset.tryIdx = idx + 1;
    img.src = candidates[idx];
  } else {
    img.style.display = "none";
    if (img.nextElementSibling) img.nextElementSibling.style.display = "flex";
  }
};

document.addEventListener("DOMContentLoaded", () => {
  const VEC = {
    missions: `<svg class="vec-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="4" y="4" width="16" height="16" rx="3"/><path d="M8 10h8M8 14h5"/></svg>`,
    mail: `<svg class="vec-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="2" y="4" width="20" height="16" rx="3"/><path d="m22 7-9 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>`,
    user: `<svg class="vec-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/></svg>`,
    home: `<svg class="vec-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="m3 10 9-7 9 7v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>`,
    till: `<svg class="vec-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="3" y="10" width="18" height="10" rx="2"/><path d="M6 10V6h12v4M8 15h8"/></svg>`,
    truck: `<svg class="vec-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="2" y="6" width="13" height="11" rx="2"/><path d="M15 10h4l3 4v3h-7z"/><circle cx="7" cy="18" r="2"/><circle cx="18" cy="18" r="2"/></svg>`,
    shirt: `<svg class="vec-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M8 4 4 7l2 4 3-1v10h6V10l3 1 2-4-4-3a4 4 0 0 1-8 0z"/></svg>`,
    book: `<svg class="vec-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M4 5a2 2 0 0 1 2-2h12v18H6a2 2 0 0 1-2-2V5z"/><path d="M8 7h6M8 11h6"/></svg>`,
    pdf: `<svg class="vec-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>`,
    phone: `<svg class="vec-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`,
    check: `<svg class="vec-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>`,
    close: `<svg class="vec-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`,
    send: `<svg class="vec-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>`,
    copy: `<svg class="vec-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>`,
    spark: `<svg class="vec-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="m12 3 2.5 6.5L21 12l-6.5 2.5L12 21l-2.5-6.5L3 12l6.5-2.5Z"/></svg>`,
  };

  document.getElementById("ic-missions").innerHTML = VEC.missions;
  document.getElementById("ic-mail").innerHTML = VEC.mail;
  document.getElementById("ic-showcase").innerHTML = VEC.user;
  document.getElementById("ic-pdf").innerHTML = VEC.pdf;
  document.getElementById("ic-home").innerHTML = VEC.home;
  document.getElementById("ic-till").innerHTML = VEC.till;
  document.getElementById("ic-wholesaler").innerHTML = VEC.truck;
  document.getElementById("ic-staff").innerHTML = VEC.shirt;
  document.getElementById("ic-notebook").innerHTML = VEC.book;
  document.getElementById("ic-edit").innerHTML = VEC.home;
  document.getElementById("modal-close").innerHTML = VEC.close;

  const ORDER_TYPES = {
    breakfast: { foodName: "Breakfast Meal", reward: 180 },
    snacks: { foodName: "Snack Pack", reward: 160 },
    drinks: { foodName: "Cold Drink", reward: 150 },
    produce: { foodName: "Fresh Fruit", reward: 200 },
  };
  const ORDER_KEYS = Object.keys(ORDER_TYPES);

  const MAP_STOPS = {
    breakfast: { name: "Breakfast Bakery", x: 14, y: 66 },
    snacks: { name: "Snack Depot", x: 34, y: 30 },
    drinks: { name: "Drink Factory", x: 54, y: 66 },
    produce: { name: "Produce Farm", x: 74, y: 30 },
  };

  const DELIVERY_TRUCK_SVG = `
    <svg width="66" height="46" viewBox="0 0 74 52" aria-hidden="true">
      <rect x="4" y="10" width="40" height="28" rx="5" fill="#fff8eb" stroke="#6e4220" stroke-width="2.5"/>
      <circle cx="16" cy="24" r="5.5" fill="#e54d42" stroke="#6e4220" stroke-width="1.5"/>
      <circle cx="25" cy="24" r="5" fill="#58c472" stroke="#6e4220" stroke-width="1.5"/>
      <circle cx="34" cy="24" r="5" fill="#f5b041" stroke="#6e4220" stroke-width="1.5"/>
      <path d="M44 16 L60 16 L68 25 L68 38 L44 38 Z" fill="#4aa3df" stroke="#6e4220" stroke-width="2.5"/>
      <polygon points="48,19 58,19 64,25 48,25" fill="#d8f2ff" stroke="#6e4220" stroke-width="1.8"/>
      <circle cx="18" cy="40" r="6.5" fill="#3a2314" stroke="#6e4220" stroke-width="2"/>
      <circle cx="18" cy="40" r="2.5" fill="#e5d2b3"/>
      <circle cx="56" cy="40" r="6.5" fill="#3a2314" stroke="#6e4220" stroke-width="2"/>
      <circle cx="56" cy="40" r="2.5" fill="#e5d2b3"/>
    </svg>
  `;

  const state = {
    worldView: "market",
    isOpen: true,
    coins: 17656.71,
    comfort: 6,
    selectedHat: "none",
    previewHat: "none",
    shelvesStocked: { breakfast: true, snacks: false, drinks: false, produce: false },
    truckPos: { x: 86, y: 74 },
    customerIdx: 0,
    nextGuestIdx: 4,
    orderCycleIdx: 2,
    homeTab: "all",
    roomItems: [
      { id: "bed", x: 24, y: 63 },
      { id: "cat", x: 52, y: 74 },
    ],
    tables: [
      { id: 1, custIdx: 1, status: "ordering", food: "breakfast", foodName: "Breakfast Meal", reward: 180 },
      { id: 2, custIdx: 4, status: "ordering", food: "drinks", foodName: "Cold Drink", reward: 150 },
    ],
    wallIdx: 0,
    missionsDone: { stock: false, wardrobe: false, home: false, till: false },
  };

  const HATS = [
    { id: "none", name: "Natural Hair", img: null },
    { id: "hat1", name: "Baker's Cap", img: "hat1.png" },
    { id: "hat2", name: "Beret", img: "hat2.png" },
    { id: "hat3", name: "Festive Hat", img: "hat3.png" },
    { id: "hat4", name: "Bucket Hat", img: "hat4.png" },
  ];

  const CUSTOMERS = [
    { id: "costumer1", label: "Guest 1", img: "costumer1.png", seatedImg: "costumer1 copy.png", hair: "#3a2314", shirt: "#1e293b", skin: "#ffe0bd", glasses: false, order: "Popcorn & Breakfast ($12.50)", pays: "$20.00", change: "$7.50", options: ["$6.50", "$7.50", "$8.50"] },
    { id: "costumer2", label: "Guest 2", img: "costumer2.png", seatedImg: "costumer2 copy.png", hair: "#2b1c12", shirt: "#ffffff", skin: "#f5c99c", glasses: true, order: "Fresh Bread ($8.00)", pays: "$10.00", change: "$2.00", options: ["$1.50", "$2.00", "$3.00"] },
    { id: "costumer3", label: "Guest 3", img: "costumer3.png", seatedImg: "costumer3 copy.png", hair: "#6b3e26", shirt: "#e56b55", skin: "#ffe0bd", glasses: false, order: "Energy Drinks ($15.25)", pays: "$20.00", change: "$4.75", options: ["$4.25", "$4.75", "$5.25"] },
    { id: "costumer4", label: "Guest 4", img: "costumer4.png", seatedImg: "costumer4 copy.png", hair: "#1e293b", shirt: "#4aa3df", skin: "#f5c99c", glasses: false, order: "Snacks Combo ($9.50)", pays: "$10.00", change: "$0.50", options: ["$0.50", "$1.00", "$1.50"] },
    { id: "costumer5", label: "Guest 5", img: "costumer5.png", seatedImg: "costumer5 copy.png", hair: "#d97706", shirt: "#58c472", skin: "#ffe0bd", glasses: false, order: "Iced Latte ($6.25)", pays: "$10.00", change: "$3.75", options: ["$3.25", "$3.75", "$4.25"] },
    { id: "costumer6", label: "Guest 6", img: "costumer6.png", seatedImg: "costumer6 copy.png", hair: "#4c1d95", shirt: "#f5b041", skin: "#f3c19d", glasses: true, order: "Croissant Box ($11.50)", pays: "$20.00", change: "$8.50", options: ["$7.50", "$8.50", "$9.50"] },
    { id: "costumer7", label: "Guest 7", img: "costumer7.png", seatedImg: "costumer7 copy.png", hair: "#1f2937", shirt: "#ec4899", skin: "#ffe0bd", glasses: false, order: "Fruit Cup ($7.75)", pays: "$10.00", change: "$2.25", options: ["$2.25", "$2.75", "$3.25"] },
    { id: "costumer8", label: "Guest 8", img: "costumer8.png", seatedImg: "costumer8 copy.png", hair: "#7c2d12", shirt: "#3fb8af", skin: "#e6b087", glasses: true, order: "Breakfast Set ($14.00)", pays: "$20.00", change: "$6.00", options: ["$5.00", "$6.00", "$7.00"] },
    { id: "costumer9", label: "Guest 9", img: "costumer9.png", seatedImg: "costumer9 copy.png", hair: "#f59e0b", shirt: "#9b72cf", skin: "#ffe0bd", glasses: false, order: "Potato Chips ($4.50)", pays: "$5.00", change: "$0.50", options: ["$0.50", "$1.00", "$1.50"] },
    { id: "costumer10", label: "Guest 10", img: "costumer10.png", seatedImg: "costumer10 copy.png", hair: "#334155", shirt: "#e56b55", skin: "#f5c99c", glasses: false, order: "Fresh Apples ($9.25)", pays: "$10.00", change: "$0.75", options: ["$0.25", "$0.75", "$1.25"] },
    { id: "costumer11", label: "Guest 11", img: "costumer11.png", seatedImg: "costumer11 copy.png", hair: "#991b1b", shirt: "#4aa3df", skin: "#ffe0bd", glasses: true, order: "Soda & Muffin ($8.50)", pays: "$10.00", change: "$1.50", options: ["$1.00", "$1.50", "$2.00"] },
    { id: "costumer12", label: "Guest 12", img: "costumer12.png", seatedImg: "costumer12 copy.png", hair: "#0f172a", shirt: "#f472b6", skin: "#e6b087", glasses: false, order: "Pastry & Milk ($13.50)", pays: "$20.00", change: "$6.50", options: ["$5.50", "$6.50", "$7.50"] },
    { id: "costumer13", label: "Guest 13", img: "costumer13.png", seatedImg: "costumer13 copy.png", hair: "#92400e", shirt: "#58c472", skin: "#ffe0bd", glasses: true, order: "Café Special ($16.25)", pays: "$20.00", change: "$3.75", options: ["$3.25", "$3.75", "$4.75"] },
  ];

  const GUEST_CHAIR_SVG = `
    <svg class="guest-chair-svg" width="72" height="78" viewBox="0 0 74 80" aria-hidden="true">
      <ellipse cx="37" cy="74" rx="22" ry="5" fill="rgba(74,46,22,0.2)"/>
      <rect x="15" y="10" width="44" height="36" rx="7" fill="#c97a40" stroke="#6e4220" stroke-width="2.5"/>
      <rect x="20" y="15" width="34" height="24" rx="4" fill="#e56b55" stroke="#6e4220" stroke-width="1.8"/>
      <line x1="19" y1="53" x2="17" y2="73" stroke="#6e4220" stroke-width="4" stroke-linecap="round"/>
      <line x1="55" y1="53" x2="57" y2="73" stroke="#6e4220" stroke-width="4" stroke-linecap="round"/>
      <line x1="25" y1="53" x2="25" y2="69" stroke="#8b5a2b" stroke-width="3" stroke-linecap="round"/>
      <line x1="49" y1="53" x2="49" y2="69" stroke="#8b5a2b" stroke-width="3" stroke-linecap="round"/>
      <rect x="12" y="42" width="50" height="11" rx="5" fill="#f5b041" stroke="#6e4220" stroke-width="2.3"/>
      <rect x="12" y="48" width="50" height="5" rx="2.5" fill="#9c622e" stroke="#6e4220" stroke-width="1.8"/>
    </svg>
  `;

  function makeTableSVG(foodMarkup = "") {
    return `<svg width="124" height="72" viewBox="0 0 124 74">
      <ellipse cx="52" cy="65" rx="36" ry="8" fill="rgba(74,46,22,0.22)"/>
      <rect x="88" y="23" width="20" height="23" rx="4" fill="#d96b52" stroke="#6e4220" stroke-width="2"/>
      <rect x="85" y="41" width="26" height="7" rx="3" fill="#b8523b" stroke="#6e4220" stroke-width="2"/>
      <line x1="90" y1="48" x2="90" y2="63" stroke="#6e4220" stroke-width="3"/>
      <line x1="106" y1="48" x2="106" y2="63" stroke="#6e4220" stroke-width="3"/>
      <rect x="44" y="34" width="11" height="30" fill="#7a4b24" stroke="#6e4220" stroke-width="2"/>
      <ellipse cx="49.5" cy="64" rx="18" ry="5" fill="#6e4220"/>
      <ellipse cx="49" cy="30" rx="40" ry="13.5" fill="#f5d29c" stroke="#6e4220" stroke-width="2.5"/>
      <ellipse cx="49" cy="29" rx="33" ry="10" fill="#fff6e3" opacity="0.48"/>
      ${foodMarkup}
    </svg>`;
  }

  const CAFE_TABLE_SVGS = {
    empty: makeTableSVG(),
    breakfast: makeTableSVG(`
      <rect x="30" y="15" width="16" height="15" rx="3" fill="#d9a468" stroke="#6e4220" stroke-width="2"/>
      <ellipse cx="38" cy="15" rx="8" ry="2.8" fill="#fff8eb" stroke="#6e4220" stroke-width="1.8"/>
      <path d="M52 26 Q61 15 70 26 Z" fill="#f5b041" stroke="#6e4220" stroke-width="2"/>
    `),
    snacks: makeTableSVG(`
      <polygon points="33,11 49,9 52,28 35,30" fill="#f5b041" stroke="#6e4220" stroke-width="2"/>
      <circle cx="43" cy="20" r="3.5" fill="#fff9ee"/>
      <ellipse cx="61" cy="26" rx="9" ry="5" fill="#fff" stroke="#6e4220" stroke-width="1.8"/>
    `),
    drinks: makeTableSVG(`
      <rect x="42" y="10" width="15" height="20" rx="3.5" fill="#4aa3df" stroke="#6e4220" stroke-width="2"/>
      <ellipse cx="49.5" cy="10" rx="7.5" ry="2.5" fill="#8ad2ff" stroke="#6e4220" stroke-width="1.6"/>
      <line x1="50" y1="4" x2="54" y2="10" stroke="#fff" stroke-width="2.2"/>
    `),
    produce: makeTableSVG(`
      <ellipse cx="49" cy="26" rx="15" ry="7" fill="#fff" stroke="#6e4220" stroke-width="1.8"/>
      <circle cx="44" cy="21" r="7" fill="#e54d42" stroke="#6e4220" stroke-width="1.8"/>
      <circle cx="54" cy="22" r="6" fill="#58c472" stroke="#6e4220" stroke-width="1.8"/>
    `),
  };

  const COUNTER_PROPS_SVG = `
    <svg width="150" height="44" viewBox="0 0 160 48">
      <rect x="6" y="22" width="38" height="22" rx="4" fill="#fff8eb" stroke="#6e4220" stroke-width="2.2"/>
      <rect x="14" y="10" width="22" height="12" rx="2" fill="#4aa3df" stroke="#6e4220" stroke-width="2"/>
      <ellipse cx="76" cy="40" rx="22" ry="6" fill="#e8b878" stroke="#6e4220" stroke-width="2"/>
      <path d="M58 38 C58 14, 94 14, 94 38 Z" fill="rgba(224,246,255,0.75)" stroke="#6e4220" stroke-width="2"/>
      <circle cx="71" cy="33" r="4.5" fill="#f5b041"/>
      <circle cx="81" cy="33" r="4.5" fill="#e56b55"/>
      <rect x="110" y="10" width="38" height="34" rx="5" fill="#d95f4b" stroke="#6e4220" stroke-width="2.2"/>
      <rect x="117" y="24" width="24" height="14" rx="2" fill="#4a2e16"/>
      <rect x="124" y="28" width="10" height="9" rx="2" fill="#fff8eb"/>
      <rect x="114" y="5" width="30" height="5" rx="2" fill="#f5d29c" stroke="#6e4220" stroke-width="1.8"/>
    </svg>
  `;

  const WALL_THEMES = [
    { wallBack: "#dfd0f2", wallSide: "#cbb6e6", floor: "#e09f67", plank: "#c4824a", name: "Lavender & Oak" },
    { wallBack: "#cbeee8", wallSide: "#b0ddd5", floor: "#ebc194", plank: "#cf9f6e", name: "Mint & Birch" },
    { wallBack: "#fce0e4", wallSide: "#f2c4cb", floor: "#d18f58", plank: "#b5743f", name: "Blush & Walnut" },
  ];

  const HOME_CATALOG = [
    { id: "bed", cat: "furniture", name: "Single Bed", price: 1000, comfort: 4, svg: `<svg width="68" height="56" viewBox="0 0 70 58"><polygon points="8,34 38,20 64,32 34,46" fill="#62b6ec" stroke="#6e4220" stroke-width="2"/><polygon points="8,34 34,46 34,54 8,42" fill="#3a8cc4" stroke="#6e4220" stroke-width="2"/><polygon points="34,46 64,32 64,40 34,54" fill="#246899" stroke="#6e4220" stroke-width="2"/><polygon points="6,16 20,9 20,30 6,37" fill="#f5b041" stroke="#6e4220" stroke-width="2"/><polygon points="20,9 38,18 38,34 20,25" fill="#d98e1e" stroke="#6e4220" stroke-width="2"/><polygon points="18,28 31,22 40,26 27,32" fill="#fff" stroke="#6e4220" stroke-width="1.5"/></svg>` },
    { id: "desk", cat: "furniture", name: "Study Desk", price: 550, comfort: 3, svg: `<svg width="66" height="54" viewBox="0 0 70 58"><polygon points="8,28 38,14 62,25 32,39" fill="#f0c892" stroke="#6e4220" stroke-width="2"/><polygon points="8,28 32,39 32,44 8,33" fill="#c9965b" stroke="#6e4220" stroke-width="2"/><polygon points="32,39 62,25 62,30 32,44" fill="#a8753e" stroke="#6e4220" stroke-width="2"/><line x1="12" y1="35" x2="12" y2="52" stroke="#6e4220" stroke-width="3.5"/><line x1="32" y1="44" x2="32" y2="56" stroke="#6e4220" stroke-width="3.5"/><line x1="58" y1="32" x2="58" y2="49" stroke="#6e4220" stroke-width="3.5"/><polygon points="25,8 46,16 46,30 25,22" fill="#bce8ff" stroke="#6e4220" stroke-width="2"/></svg>` },
    { id: "shelf", cat: "furniture", name: "Bookshelf", price: 800, comfort: 2, svg: `<svg width="56" height="58" viewBox="0 0 60 62"><polygon points="10,14 34,4 50,11 26,21" fill="#f0c892" stroke="#6e4220" stroke-width="2"/><polygon points="10,14 26,21 26,56 10,49" fill="#c9965b" stroke="#6e4220" stroke-width="2"/><polygon points="26,21 50,11 50,46 26,56" fill="#9c6b36" stroke="#6e4220" stroke-width="2"/><line x1="28" y1="32" x2="48" y2="23" stroke="#6e4220" stroke-width="2"/><line x1="28" y1="44" x2="48" y2="35" stroke="#6e4220" stroke-width="2"/><polygon points="31,20 36,18 36,27 31,29" fill="#58c472"/><polygon points="38,17 43,15 43,24 38,26" fill="#4aa3df"/></svg>` },
    { id: "pouf", cat: "furniture", name: "Pink Pouf", price: 200, comfort: 1, svg: `<svg width="52" height="44" viewBox="0 0 56 48"><ellipse cx="28" cy="36" rx="20" ry="9" fill="rgba(74,46,22,0.22)"/><path d="M10 26 C10 38, 46 38, 46 26 L44 18 C44 10, 12 10, 12 18 Z" fill="#f472b6" stroke="#6e4220" stroke-width="2.2"/><ellipse cx="28" cy="18" rx="16" ry="7" fill="#fbcfe8" stroke="#6e4220" stroke-width="2"/></svg>` },
    { id: "cat", cat: "pets", name: "Calico Cat", price: 300, comfort: 2, svg: `<svg width="50" height="50" viewBox="0 0 56 56"><ellipse cx="28" cy="48" rx="14" ry="5" fill="rgba(74,46,22,0.25)"/><path d="M18 32 C16 44, 40 44, 38 32 L36 22 L20 22 Z" fill="#fff" stroke="#6e4220" stroke-width="2"/><circle cx="28" cy="20" r="11" fill="#fff" stroke="#6e4220" stroke-width="2"/><polygon points="18,14 21,5 26,11" fill="#f59e0b" stroke="#6e4220" stroke-width="1.8"/><polygon points="38,14 35,5 30,11" fill="#334155" stroke="#6e4220" stroke-width="1.8"/><circle cx="24" cy="20" r="1.8" fill="#1e293b"/><circle cx="32" cy="20" r="1.8" fill="#1e293b"/><path d="M38 36 Q48 34 45 25" stroke="#f59e0b" stroke-width="3.5" fill="none" stroke-linecap="round"/></svg>` },
    { id: "puppy", cat: "pets", name: "Corgi Puppy", price: 450, comfort: 3, svg: `<svg width="52" height="50" viewBox="0 0 58 56"><ellipse cx="29" cy="48" rx="15" ry="5" fill="rgba(74,46,22,0.25)"/><path d="M18 32 C16 44, 42 44, 40 32 L38 22 L20 22 Z" fill="#f59e0b" stroke="#6e4220" stroke-width="2"/><ellipse cx="29" cy="36" rx="7" ry="8" fill="#fff8eb"/><circle cx="29" cy="21" r="11.5" fill="#f59e0b" stroke="#6e4220" stroke-width="2"/><ellipse cx="29" cy="24" rx="6" ry="5" fill="#fff8eb"/><polygon points="18,14 19,4 26,11" fill="#d97706" stroke="#6e4220" stroke-width="1.8"/><polygon points="40,14 39,4 32,11" fill="#d97706" stroke="#6e4220" stroke-width="1.8"/><circle cx="24.5" cy="19.5" r="2" fill="#1e293b"/><circle cx="33.5" cy="19.5" r="2" fill="#1e293b"/><circle cx="29" cy="22.5" r="2" fill="#1e293b"/></svg>` },
    { id: "bunny", cat: "pets", name: "Fluffy Bunny", price: 350, comfort: 2, svg: `<svg width="48" height="52" viewBox="0 0 56 60"><ellipse cx="28" cy="52" rx="13" ry="5" fill="rgba(74,46,22,0.24)"/><ellipse cx="22" cy="14" rx="4" ry="11" fill="#fff8eb" stroke="#6e4220" stroke-width="2"/><ellipse cx="34" cy="14" rx="4" ry="11" fill="#fff8eb" stroke="#6e4220" stroke-width="2"/><ellipse cx="22" cy="14" rx="2" ry="7" fill="#fbcfe8"/><ellipse cx="34" cy="14" rx="2" ry="7" fill="#fbcfe8"/><path d="M18 36 C16 48, 40 48, 38 36 L36 28 L20 28 Z" fill="#fff8eb" stroke="#6e4220" stroke-width="2"/><circle cx="28" cy="26" r="11" fill="#fff8eb" stroke="#6e4220" stroke-width="2"/><circle cx="24" cy="25" r="1.8" fill="#1e293b"/><circle cx="32" cy="25" r="1.8" fill="#1e293b"/><ellipse cx="28" cy="28" rx="2" ry="1.3" fill="#f472b6"/></svg>` },
    { id: "hamster", cat: "pets", name: "Hamster", price: 250, comfort: 2, svg: `<svg width="46" height="46" viewBox="0 0 54 54"><ellipse cx="27" cy="46" rx="14" ry="5" fill="rgba(74,46,22,0.24)"/><circle cx="18" cy="16" r="5" fill="#fbbf24" stroke="#6e4220" stroke-width="2"/><circle cx="36" cy="16" r="5" fill="#fbbf24" stroke="#6e4220" stroke-width="2"/><ellipse cx="27" cy="30" rx="15" ry="15" fill="#fcd34d" stroke="#6e4220" stroke-width="2"/><ellipse cx="27" cy="34" rx="10" ry="9" fill="#fffbeb"/><circle cx="22" cy="26" r="2" fill="#1e293b"/><circle cx="32" cy="26" r="2" fill="#1e293b"/><circle cx="19" cy="30" r="2.5" fill="#fda4af"/><circle cx="35" cy="30" r="2.5" fill="#fda4af"/><ellipse cx="27" cy="28" rx="1.8" ry="1.2" fill="#f43f5e"/></svg>` },
  ];

  const SHELF_ITEMS = {
    breakfast: { label: "Breakfast", svg: `<svg width="32" height="32" viewBox="0 0 38 38"><rect x="9" y="12" width="20" height="19" rx="4" fill="#d9a468" stroke="#6e4220" stroke-width="2"/><ellipse cx="19" cy="12" rx="10" ry="3.5" fill="#fff8eb" stroke="#6e4220" stroke-width="2"/><circle cx="19" cy="22" r="4" fill="#6e4220"/></svg>` },
    snacks: { label: "Snacks", svg: `<svg width="32" height="32" viewBox="0 0 38 38"><polygon points="9,8 25,6 29,30 11,32" fill="#f5b041" stroke="#6e4220" stroke-width="2"/><circle cx="19" cy="19" r="5" fill="#fff9ee"/></svg>` },
    drinks: { label: "Drinks", svg: `<svg width="28" height="34" viewBox="0 0 34 40"><rect x="8" y="11" width="18" height="23" rx="4" fill="#4aa3df" stroke="#6e4220" stroke-width="2"/><ellipse cx="17" cy="11" rx="9" ry="3" fill="#8ad2ff" stroke="#6e4220" stroke-width="1.8"/></svg>` },
    produce: { label: "Produce", svg: `<svg width="32" height="32" viewBox="0 0 38 38"><circle cx="19" cy="21" r="10.5" fill="#e54d42" stroke="#6e4220" stroke-width="2"/><path d="M19 10 Q22 4 26 6" stroke="#36934d" stroke-width="2.5" fill="none"/></svg>` },
  };

  function renderHatFallbackSVG(hatId) {
    if (hatId === "hat2") return `<svg width="46" height="32" viewBox="0 0 60 38"><ellipse cx="30" cy="22" rx="24" ry="11" fill="#2aa89b" stroke="#6e4220" stroke-width="2.5"/><path d="M28 11 L32 6" stroke="#6e4220" stroke-width="3" stroke-linecap="round"/></svg>`;
    if (hatId === "hat3") return `<svg width="46" height="36" viewBox="0 0 60 44"><path d="M10 34 L30 6 L50 34 Z" fill="#e54d42" stroke="#6e4220" stroke-width="2.5"/><rect x="8" y="30" width="44" height="8" rx="4" fill="#fff" stroke="#6e4220" stroke-width="2"/><circle cx="30" cy="6" r="5" fill="#fff" stroke="#6e4220" stroke-width="2"/></svg>`;
    if (hatId === "hat4") return `<svg width="46" height="34" viewBox="0 0 60 40"><path d="M14 26 L18 10 L42 10 L46 26 Z" fill="#58c472" stroke="#6e4220" stroke-width="2.5"/><path d="M6 30 Q30 22 54 30 L48 34 Q30 28 12 34 Z" fill="#58c472" stroke="#6e4220" stroke-width="2.2"/></svg>`;
    return `<svg width="46" height="34" viewBox="0 0 60 40"><path d="M10 30 C2 22, 10 8, 22 14 C27 6, 33 6, 38 14 C50 8, 58 22, 50 30 Z" fill="#fff8eb" stroke="#6e4220" stroke-width="2.5"/></svg>`;
  }

  function renderHatPreview(hatId) {
    const hat = HATS.find((x) => x.id === hatId);
    if (!hat || !hat.img) return "";
    return `
      <img src="${hat.img}" alt="${hat.name}" class="hat-preview-img"
           onerror="this.style.display='none'; this.nextElementSibling.style.display='inline-block';" />
      <span style="display:none;">${renderHatFallbackSVG(hat.id)}</span>
    `;
  }

  function renderHatOverlay(hatId) {
    const hat = HATS.find((x) => x.id === hatId);
    if (!hat || !hat.img) return "";
    return `<img src="${hat.img}" alt="${hat.name}" class="chibi-hat-overlay" onerror="this.style.display='none';" />`;
  }

  function renderChibiFallbackSVG(size = 96, style = null) {
    const hair = style ? style.hair : "#3a2314";
    const shirt = style ? style.shirt : "#1e293b";
    const skin = style ? style.skin : "#ffe0bd";
    const glasses = style && style.glasses
      ? `<circle cx="51" cy="54" r="7" fill="none" stroke="#334155" stroke-width="2.2"/>
         <circle cx="69" cy="54" r="7" fill="none" stroke="#334155" stroke-width="2.2"/>
         <line x1="58" y1="54" x2="62" y2="54" stroke="#334155" stroke-width="2.2"/>`
      : "";

    return `<svg viewBox="0 0 120 126" width="${size}" height="${size}">
      <ellipse cx="60" cy="118" rx="30" ry="6.5" fill="rgba(74,46,22,0.24)"/>
      <path d="M29 56 C29 21, 91 21, 91 56 L93 86 L27 86 Z" fill="${hair}"/>
      <rect x="35" y="75" width="50" height="39" rx="11" fill="${shirt}" stroke="#6e4220" stroke-width="2.5"/>
      <circle cx="60" cy="54" r="22.5" fill="${skin}" stroke="#6e4220" stroke-width="2.5"/>
      <path d="M38 47 Q60 32 82 47 Q76 30 60 30 Q44 30 38 47 Z" fill="${hair}"/>
      <circle cx="51" cy="54" r="3.5" fill="#4a2e16"/>
      <circle cx="69" cy="54" r="3.5" fill="#4a2e16"/>
      ${glasses}
      <path d="M55 62 Q60 66 65 62" stroke="#6e4220" stroke-width="2.2" fill="none"/>
    </svg>`;
  }

  function renderJellianCharacter(hatId = state.selectedHat, heightPx = 118) {
    const widthPx = Math.round(heightPx * 0.78);
    return `
      <div class="chibi-sprite-wrap" style="width:${widthPx}px; height:${heightPx}px;">
        <img src="${JELLIAN_DATA.chibiImage}" alt="${JELLIAN_DATA.fullName}" class="chibi-img"
             onerror="this.style.display='none'; this.nextElementSibling.style.display='block';" />
        <div style="display:none; width:100%; height:100%;">${renderChibiFallbackSVG(widthPx)}</div>
        ${renderHatOverlay(hatId)}
      </div>
    `;
  }

  function renderCustomerSprite(cust, heightPx = 104, seated = false) {
    const widthPx = Math.round(heightPx * 0.78);
    const primarySrc = seated && cust.seatedImg ? cust.seatedImg : cust.img;
    const fallbackSrc = seated && cust.seatedImg ? cust.img : "";
    return `
      <div class="chibi-sprite-wrap" style="width:${widthPx}px; height:${heightPx}px;">
        <img src="${primarySrc}" alt="${cust.label || "Guest"}" class="chibi-img"
             data-fallback="${fallbackSrc}"
             onerror="if(this.dataset.fallback){var f=this.dataset.fallback;this.dataset.fallback='';this.src=f;}else{this.style.display='none';this.nextElementSibling.style.display='block';}" />
        <div style="display:none; width:100%; height:100%;">${renderChibiFallbackSVG(widthPx, cust)}</div>
      </div>
    `;
  }

  function getRealPhotoHTML() {
    return `
      <img src="${JELLIAN_DATA.avatarImage}" alt="${JELLIAN_DATA.fullName}"
           onerror="window._tryNextJellianPhoto(this)" />
      <div style="display:none; width:100%; height:100%; align-items:center; justify-content:center;">${renderChibiFallbackSVG(72)}</div>
    `;
  }

  function openPhotoZoom(clickedSrc = null) {
    let overlay = document.getElementById("photo-zoom-backdrop");
    if (overlay) overlay.remove();

    overlay = document.createElement("div");
    overlay.id = "photo-zoom-backdrop";
    overlay.className = "photo-zoom-backdrop no-print";

    const photoHTML = clickedSrc
      ? `<img src="${clickedSrc}" alt="${JELLIAN_DATA.fullName}" onerror="window._tryNextJellianPhoto(this)" />
         <div style="display:none; width:100%; height:100%; align-items:center; justify-content:center;">${renderChibiFallbackSVG(150)}</div>`
      : getRealPhotoHTML();

    overlay.innerHTML = `
      <div class="photo-zoom-card">
        <button type="button" id="pz-close" class="modal-close-btn" aria-label="Close photo">${VEC.close}</button>
        <div class="photo-zoom-frame">${photoHTML}</div>
        <div style="font-family:var(--font-title); font-size:1.05rem;">${JELLIAN_DATA.fullName}</div>
        <div class="accent-blue" style="font-size:0.82rem;">${JELLIAN_DATA.roleTitle}</div>
      </div>
    `;

    document.body.appendChild(overlay);
    overlay.addEventListener("click", (e) => {
      if (e.target === overlay || e.target.closest("#pz-close")) {
        overlay.remove();
      }
    });
  }

  function attachPhotoZoomListeners(container) {
    container.querySelectorAll(".avatar-photo-box").forEach((box) => {
      box.addEventListener("click", () => {
        const img = box.querySelector("img");
        const src = img && img.style.display !== "none" ? img.src : null;
        openPhotoZoom(src);
      });
    });
  }

  function renderSkillsHTML() {
    return `
      <div class="cols-2">
        <div class="info-box">
          <strong>Technical Skills</strong>
          <div class="skill-tags">
            ${JELLIAN_DATA.skillsTechnical.map((s) => `<span class="skill-tag">${s}</span>`).join("")}
          </div>
        </div>
        <div class="info-box">
          <strong>Personal Skills</strong>
          <div class="skill-tags">
            ${JELLIAN_DATA.skillsPersonal.map((s) => `<span class="skill-tag">${s}</span>`).join("")}
          </div>
        </div>
      </div>
    `;
  }

  function renderEducationHTML() {
    return JELLIAN_DATA.education
      .map(
        (ed) => `
        <div class="info-box">
          <div class="info-head">
            <strong>${ed.level}</strong>
            <span class="date-pill">${ed.period}</span>
          </div>
          <p class="accent-blue">${ed.degree}</p>
          <p style="font-size:0.86rem; color:var(--muted);">${ed.school}</p>
        </div>`
      )
      .join("");
  }

  function renderContactCardsHTML() {
    return `
      <div class="cols-2" style="margin-bottom:10px;">
        <div class="info-box" style="margin-bottom:0;">
          <div class="inline-row" style="margin-bottom:4px;">${VEC.phone} <strong>Phone</strong></div>
          <p style="font-size:0.88rem;">${JELLIAN_DATA.contact.phone}</p>
        </div>
        <div class="info-box" style="margin-bottom:0;">
          <div class="inline-row" style="margin-bottom:4px;">${VEC.mail} <strong>Email</strong></div>
          <p style="font-size:0.88rem; word-break:break-word;">${JELLIAN_DATA.contact.email}</p>
        </div>
      </div>
      <div class="info-box">
        <div class="inline-row" style="margin-bottom:4px;">${VEC.home} <strong>Address</strong></div>
        <p style="font-size:0.88rem;">${JELLIAN_DATA.contact.address}</p>
      </div>
    `;
  }

  function buildPrintableResumeSheet() {
    let sheet = document.getElementById("print-resume-sheet");
    if (!sheet) {
      sheet = document.createElement("section");
      sheet.id = "print-resume-sheet";
      sheet.className = "print-only-resume";
      document.body.appendChild(sheet);
    }

    sheet.innerHTML = `
      <div class="pr-header">
        <div class="pr-header-left">
          <h1>${JELLIAN_DATA.fullName}</h1>
          <div class="pr-subtitle">${JELLIAN_DATA.roleTitle}</div>
          <p class="pr-summary">${JELLIAN_DATA.about}</p>
          <div class="pr-contact-grid">
            <div class="pr-contact-item"><strong>Phone:</strong> ${JELLIAN_DATA.contact.phone}</div>
            <div class="pr-contact-item"><strong>Email:</strong> ${JELLIAN_DATA.contact.email}</div>
            <div class="pr-contact-item" style="grid-column:1 / -1;"><strong>Address:</strong> ${JELLIAN_DATA.contact.address}</div>
          </div>
        </div>
        <div class="pr-photo-box">
          <div class="pr-photo-wrap">${getRealPhotoHTML()}</div>
          <div class="pr-photo-name">${JELLIAN_DATA.fullName}</div>
        </div>
      </div>
      <hr class="pr-rule" />
      <div class="pr-section">
        <h2>EDUCATION</h2>
        ${JELLIAN_DATA.education
          .map(
            (ed) => `
            <div class="pr-edu-item">
              <strong>${ed.level}</strong> (${ed.period})<br/>
              ${ed.degree} — ${ed.school}
            </div>`
          )
          .join("")}
      </div>
      <hr class="pr-rule" />
      <div class="pr-section">
        <h2>WORK EXPERIENCE &amp; CERTIFICATION</h2>
        <ul>
          ${JELLIAN_DATA.experience
            .map((ex) => `<li><strong>${ex.title}</strong> (${ex.period}) — ${ex.desc}</li>`)
            .join("")}
        </ul>
      </div>
      <hr class="pr-rule" />
      <div class="pr-section pr-cols-2">
        <div>
          <h2>TECHNICAL SKILLS</h2>
          <ul>${JELLIAN_DATA.skillsTechnical.map((s) => `<li>${s}</li>`).join("")}</ul>
        </div>
        <div>
          <h2>PERSONAL SKILLS</h2>
          <ul>${JELLIAN_DATA.skillsPersonal.map((s) => `<li>${s}</li>`).join("")}</ul>
        </div>
      </div>
      <hr class="pr-rule" />
      <div class="pr-section">
        <h2>CHARACTER REFERENCES</h2>
        <div class="pr-cols-2">
          ${JELLIAN_DATA.references
            .map((r) => `<div><strong>${r.name}</strong><br/>${r.role}<br/>${r.phone}</div>`)
            .join("")}
        </div>
      </div>
    `;
  }

  function printResume() {
    buildPrintableResumeSheet();
    window.print();
  }

  document.getElementById("side-profile-mini").innerHTML = `
    <div class="mini-photo-thumb">${getRealPhotoHTML()}</div>
    <div>
      <div style="font-family:var(--font-title); font-size:0.8rem; line-height:1.2;">${JELLIAN_DATA.fullName}</div>
      <div class="accent-blue" style="font-size:0.68rem;">3rd Year BSCpE</div>
    </div>
  `;

  function setToast(msg) {
    document.getElementById("game-toast").textContent = msg;
  }

  function updateHUD() {
    document.getElementById("hud-coins").textContent = state.coins.toLocaleString("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
    const doneCount = Object.values(state.missionsDone).filter(Boolean).length;
    document.getElementById("hud-lvl-fill").style.width = `${Math.max(15, (doneCount / 4) * 100)}%`;
    renderTodayList();
  }

  function renderTodayList() {
    const tasks = [
      { key: "stock", label: "Fill shelves via Wholesaler (Experience & Skills)", action: () => openModal("wholesaler") },
      { key: "wardrobe", label: "Try hats in Staff Wardrobe (About)", action: () => openModal("wardrobe") },
      { key: "home", label: "Decorate My Home room (Education)", action: () => switchWorld("home") },
      { key: "till", label: "Serve Customer at Till (Fun Fact!)", action: () => openModal("till") },
    ];
    const ul = document.getElementById("today-list");
    ul.innerHTML = tasks
      .map(
        (t, i) => `
        <li class="today-task ${state.missionsDone[t.key] ? "done" : ""}" data-idx="${i}">
          <span>${state.missionsDone[t.key] ? VEC.check : "•"}</span>
          <span>${t.label}</span>
        </li>`
      )
      .join("");
    ul.querySelectorAll(".today-task").forEach((el, idx) => {
      el.addEventListener("click", tasks[idx].action);
    });
  }

  const sceneLayer = document.getElementById("scene-layer");

  function renderWorld() {
    if (state.worldView === "market") {
      document.getElementById("lbl-home").textContent = "My Home";
      document.getElementById("elev-num").textContent = "1";
      document.getElementById("elev-lbl").textContent = "Market";

      const activeCust = CUSTOMERS[state.customerIdx % CUSTOMERS.length];

      sceneLayer.innerHTML = `
        <div class="market-world">
          <div class="cafe-awning"></div>

          <div class="cafe-back-wall">
            <div class="cafe-wall-decor">
              <div class="cafe-sign-board">
                <span>Jellian's Cozy Café &amp; Market</span>
                <span class="open-green-pill" style="padding:2px 9px; font-size:0.7rem;">${state.isOpen ? "OPEN" : "PREP"}</span>
              </div>
              <div class="cafe-chalkboard">DRAG stocked shelf items directly onto seated Guests to serve!</div>
            </div>

            <div class="shelves-grid-3d">
              ${Object.entries(SHELF_ITEMS)
                .map(([key, item]) => {
                  const ok = state.shelvesStocked[key];
                  return `
                    <div class="shelf-rack-3d ${ok ? "can-drag" : ""}" data-shelf="${key}">
                      ${ok ? "" : `<span class="alert-bang">!</span>`}
                      <div class="shelf-tag ${ok ? "stocked" : ""}">${item.label}</div>
                      <div class="shelf-cubby">
                        ${ok ? item.svg + item.svg : `<span style="font-size:0.72rem; color:#fff8eb;">Click to Restock</span>`}
                      </div>
                      ${ok ? `<div class="shelf-drag-hint">Drag to Guest · Tap to Stock</div>` : ""}
                    </div>`;
                })
                .join("")}
            </div>
          </div>

          <div class="cafe-floor-room">
            <div class="counter-station" id="floor-till-btn">
              <div class="chibi-actor customer-at-counter">
                <span class="name-bubble nb-gold">${activeCust.label}</span>
                ${renderCustomerSprite(activeCust, 114, false)}
              </div>

              <div class="counter-bar-wrap">
                <div class="chibi-actor jellian-behind-counter">
                  <span class="name-bubble nb-blue">Jellian</span>
                  ${renderJellianCharacter(state.selectedHat, 124)}
                </div>

                <div class="wooden-bar-desk">
                  <div class="counter-props">${COUNTER_PROPS_SVG}</div>
                  <div class="till-plaque">
                    <div style="color:var(--coral-dark);">TILL 1 · ORDER COUNTER</div>
                    <div style="font-size:0.68rem; color:var(--muted);">Click counter to serve!</div>
                  </div>
                </div>
              </div>
            </div>

            <div class="dining-floor-zone">
              <div class="cafe-zone-header">
                <strong style="font-family:var(--font-title); font-size:0.95rem;">Café Dining Floor</strong>
                <span class="date-pill">Drag order from shelf to Guest!</span>
              </div>

              <div class="cafe-tables-floor">
                ${state.tables
                  .map((tbl, idx) => {
                    const cust = CUSTOMERS[tbl.custIdx % CUSTOMERS.length];
                    const isEating = tbl.status === "eating";
                    const shelfIcon = SHELF_ITEMS[tbl.food] ? SHELF_ITEMS[tbl.food].svg : "";
                    return `
                      <div class="bistro-spot ${isEating ? "eating" : ""}" data-tbl="${idx}" data-need="${tbl.food}">
                        <span class="order-speech">
                          ${isEating ? `Enjoying ${tbl.foodName}!` : `${shelfIcon}<span>Order: ${tbl.foodName}</span>`}
                        </span>
                        <div class="bistro-rug">
                          <div class="table-seat-scene">
                            <span class="name-bubble nb-gold guest-name-tag">${cust.label}</span>
                            ${GUEST_CHAIR_SVG}
                            <div class="guest-seated-body">
                              ${renderCustomerSprite(cust, 92, true)}
                            </div>
                            <div class="bistro-table-set">
                              ${isEating ? (CAFE_TABLE_SVGS[tbl.food] || CAFE_TABLE_SVGS.breakfast) : CAFE_TABLE_SVGS.empty}
                            </div>
                          </div>
                        </div>
                        <span class="bistro-tip-hint">
                          ${isEating ? "Click for next Guest" : `Drop ${SHELF_ITEMS[tbl.food].label} (+$${tbl.reward})`}
                        </span>
                      </div>`;
                  })
                  .join("")}
              </div>
            </div>
          </div>
        </div>
      `;

      sceneLayer.querySelectorAll(".shelf-rack-3d").forEach((el) => {
        const shelfKey = el.dataset.shelf;

        el.addEventListener("pointerdown", (e) => {
          if (!state.shelvesStocked[shelfKey]) {
            openModal("wholesaler");
            return;
          }

          e.preventDefault();
          const startX = e.clientX;
          const startY = e.clientY;
          let dragging = false;
          let ghost = null;
          let lastHovered = null;

          const clearHighlights = () => {
            sceneLayer.querySelectorAll(".bistro-spot").forEach((sp) => {
              sp.classList.remove("drop-target-match", "drop-hover");
            });
          };

          const onMove = (me) => {
            const dist = Math.hypot(me.clientX - startX, me.clientY - startY);
            if (!dragging && dist > 6) {
              dragging = true;
              const info = SHELF_ITEMS[shelfKey];
              ghost = document.createElement("div");
              ghost.className = "drag-food-ghost";
              ghost.innerHTML = `${info.svg}<span>${info.label}</span>`;
              document.body.appendChild(ghost);

              sceneLayer.querySelectorAll(".bistro-spot").forEach((sp) => {
                const tbl = state.tables[Number(sp.dataset.tbl)];
                if (tbl.status === "ordering" && tbl.food === shelfKey) {
                  sp.classList.add("drop-target-match");
                }
              });
            }

            if (dragging && ghost) {
              ghost.style.left = `${me.clientX}px`;
              ghost.style.top = `${me.clientY}px`;

              if (lastHovered) lastHovered.classList.remove("drop-hover");
              const elems = document.elementsFromPoint(me.clientX, me.clientY);
              const spot = elems.find((node) => node.classList && node.classList.contains("bistro-spot"));
              if (spot) {
                spot.classList.add("drop-hover");
                lastHovered = spot;
              } else {
                lastHovered = null;
              }
            }
          };

          const onUp = (ue) => {
            document.removeEventListener("pointermove", onMove);
            document.removeEventListener("pointerup", onUp);
            document.removeEventListener("pointercancel", onUp);
            clearHighlights();

            if (ghost) {
              ghost.remove();
              ghost = null;
            }

            if (!dragging) {
              openModal("wholesaler");
              return;
            }

            const elems = document.elementsFromPoint(ue.clientX, ue.clientY);
            const spot = elems.find((node) => node.classList && node.classList.contains("bistro-spot"));
            if (!spot) {
              setToast(`Drop ${SHELF_ITEMS[shelfKey].label} onto a waiting Guest's table!`);
              return;
            }

            const tbl = state.tables[Number(spot.dataset.tbl)];
            if (tbl.status === "eating") {
              setToast("That Guest is already eating! Click their table to seat the next Guest.");
              return;
            }

            if (tbl.food !== shelfKey) {
              setToast(`Oops! That Guest ordered ${tbl.foodName} (from ${SHELF_ITEMS[tbl.food].label}), not ${SHELF_ITEMS[shelfKey].label}.`);
              return;
            }

            tbl.status = "eating";
            state.coins += tbl.reward;
            const guestName = CUSTOMERS[tbl.custIdx % CUSTOMERS.length].label;
            setToast(`Served ${tbl.foodName} to ${guestName}! +$${tbl.reward}.00 earned!`);
            updateHUD();
            renderWorld();
          };

          document.addEventListener("pointermove", onMove);
          document.addEventListener("pointerup", onUp);
          document.addEventListener("pointercancel", onUp);
        });
      });

      document.getElementById("floor-till-btn").addEventListener("click", () => openModal("till"));

      sceneLayer.querySelectorAll(".bistro-spot").forEach((card) => {
        card.addEventListener("click", () => {
          const tbl = state.tables[Number(card.dataset.tbl)];
          if (tbl.status === "ordering") {
            const shelfName = SHELF_ITEMS[tbl.food].label;
            if (!state.shelvesStocked[tbl.food]) {
              setToast(`${shelfName} shelf is empty! Click the ${shelfName} shelf to restock it, then drag it here.`);
            } else {
              setToast(`Drag ${shelfName} from the ${shelfName} shelf and drop it on this Guest!`);
            }
          } else {
            const nextKey = ORDER_KEYS[state.orderCycleIdx % ORDER_KEYS.length];
            state.orderCycleIdx++;
            state.nextGuestIdx = (state.nextGuestIdx + 1) % CUSTOMERS.length;
            tbl.status = "ordering";
            tbl.custIdx = state.nextGuestIdx;
            tbl.food = nextKey;
            tbl.foodName = ORDER_TYPES[nextKey].foodName;
            tbl.reward = ORDER_TYPES[nextKey].reward;
            const guestName = CUSTOMERS[tbl.custIdx].label;
            setToast(`${guestName} sat down in the chair and ordered ${tbl.foodName}!`);
            updateHUD();
            renderWorld();
          }
        });
      });
    } else {
      document.getElementById("lbl-home").textContent = "Back to Shop";
      document.getElementById("elev-num").textContent = "2";
      document.getElementById("elev-lbl").textContent = "Home";
      const theme = WALL_THEMES[state.wallIdx % WALL_THEMES.length];

      const visibleCatalog = HOME_CATALOG.filter(
        (item) => state.homeTab === "all" || item.cat === state.homeTab
      );

      sceneLayer.innerHTML = `
        <div class="home-world">
          <div class="home-controls-row">
            <span class="day-pill">Dream Home · Comfort ${state.comfort} (Hover item to remove, drag to move)</span>
            <div style="display:flex; gap:8px; flex-wrap:wrap;">
              <button type="button" id="btn-wall-floor" class="cozy-btn btn-purple btn-sm">Wall · Floor (${theme.name})</button>
              <button type="button" id="btn-view-edu" class="cozy-btn btn-blue btn-sm">View Education</button>
            </div>
          </div>

          <div class="dollhouse-box" id="dollhouse-box">
            <svg class="dollhouse-svg" viewBox="0 0 600 320" preserveAspectRatio="none" aria-hidden="true">
              <defs>
                <pattern id="wallStripe" width="16" height="16" patternUnits="userSpaceOnUse">
                  <rect width="16" height="16" fill="${theme.wallBack}"/><rect width="7" height="16" fill="rgba(255,255,255,0.28)"/>
                </pattern>
                <pattern id="woodPlank" width="44" height="16" patternUnits="userSpaceOnUse">
                  <rect width="44" height="16" fill="${theme.floor}"/><line x1="0" y1="16" x2="44" y2="16" stroke="${theme.plank}" stroke-width="2"/><line x1="22" y1="0" x2="22" y2="16" stroke="${theme.plank}" stroke-width="1.2"/>
                </pattern>
              </defs>
              <rect x="85" y="0" width="430" height="150" fill="url(#wallStripe)" stroke="#6e4220" stroke-width="2"/>
              <polygon points="0,0 85,0 85,150 0,255" fill="${theme.wallSide}" stroke="#6e4220" stroke-width="2"/>
              <polygon points="515,0 600,0 600,255 515,150" fill="${theme.wallSide}" stroke="#6e4220" stroke-width="2"/>
              <polygon points="538,48 584,78 584,225 538,178" fill="#b87a44" stroke="#6e4220" stroke-width="2.5"/>
              <circle cx="546" cy="128" r="3.5" fill="#ffe066"/>
              <polygon points="85,150 515,150 600,255 600,320 0,320 0,255" fill="url(#woodPlank)" stroke="#6e4220" stroke-width="2.5"/>
              <rect x="335" y="26" width="96" height="72" rx="4" fill="#cbeeff" stroke="#6e4220" stroke-width="3"/>
              <line x1="383" y1="26" x2="383" y2="98" stroke="#6e4220" stroke-width="2.5"/>
              <line x1="335" y1="62" x2="431" y2="62" stroke="#6e4220" stroke-width="2.5"/>
              <path d="M332 22 L352 22 L344 102 L330 102 Z" fill="#f2a28c" stroke="#6e4220" stroke-width="2"/>
              <path d="M414 22 L434 22 L436 102 L422 102 Z" fill="#f2a28c" stroke="#6e4220" stroke-width="2"/>
            </svg>

            <div class="dollhouse-floor-items" id="dollhouse-floor-items">
              ${state.roomItems
                .map((placed, idx) => {
                  const info = HOME_CATALOG.find((x) => x.id === placed.id);
                  return `
                    <div class="placed-3d-piece" data-idx="${idx}"
                         style="left:${placed.x}%; top:${placed.y}%; z-index:${Math.round(placed.y)};">
                      <button type="button" class="remove-piece-btn" data-remove="${idx}" title="Remove ${info.name}" aria-label="Remove ${info.name}">${VEC.close}</button>
                      ${info.svg}
                      <span>${info.name}</span>
                    </div>`;
                })
                .join("")}
            </div>
          </div>

          <div class="home-tab-row">
            <button type="button" class="home-tab-btn ${state.homeTab === "all" ? "active" : ""}" data-htab="all">All</button>
            <button type="button" class="home-tab-btn ${state.homeTab === "furniture" ? "active" : ""}" data-htab="furniture">Furniture</button>
            <button type="button" class="home-tab-btn ${state.homeTab === "pets" ? "active" : ""}" data-htab="pets">Pets</button>
          </div>

          <div class="catalog-strip">
            ${visibleCatalog
              .map((item) => {
                const owned = state.roomItems.some((r) => r.id === item.id);
                return `
                  <button type="button" class="catalog-card ${owned ? "owned" : ""}" data-fid="${item.id}">
                    ${item.svg}
                    <span>${item.name}</span>
                    <span class="price-tag">${owned ? "In Room" : `$${item.price}`}</span>
                  </button>`;
              })
              .join("")}
          </div>
        </div>
      `;

      sceneLayer.querySelectorAll(".remove-piece-btn").forEach((delBtn) => {
        delBtn.addEventListener("click", (e) => {
          e.stopPropagation();
          const idx = Number(delBtn.dataset.remove);
          const removed = state.roomItems.splice(idx, 1)[0];
          const info = HOME_CATALOG.find((x) => x.id === removed.id);
          if (info) {
            state.coins += info.price;
            state.comfort = Math.max(0, state.comfort - info.comfort);
            setToast(`Removed ${info.name} (+$${info.price} refunded).`);
          }
          updateHUD();
          renderWorld();
        });
      });

      const box = document.getElementById("dollhouse-box");
      sceneLayer.querySelectorAll(".placed-3d-piece").forEach((el) => {
        el.addEventListener("pointerdown", (e) => {
          if (e.target.closest(".remove-piece-btn")) return;
          e.preventDefault();
          const idx = Number(el.dataset.idx);
          const item = state.roomItems[idx];
          el.classList.add("dragging-piece");

          const onMove = (me) => {
            const r = box.getBoundingClientRect();
            const nx = ((me.clientX - r.left) / r.width) * 100;
            const ny = ((me.clientY - r.top) / r.height) * 100;
            item.x = Math.max(10, Math.min(88, nx));
            item.y = Math.max(48, Math.min(86, ny));
            el.style.left = `${item.x}%`;
            el.style.top = `${item.y}%`;
          };

          const onUp = () => {
            el.classList.remove("dragging-piece");
            el.style.zIndex = Math.round(item.y);
            document.removeEventListener("pointermove", onMove);
            document.removeEventListener("pointerup", onUp);
          };

          document.addEventListener("pointermove", onMove);
          document.addEventListener("pointerup", onUp);
        });
      });

      document.getElementById("btn-wall-floor").addEventListener("click", () => {
        state.wallIdx++;
        renderWorld();
      });
      document.getElementById("btn-view-edu").addEventListener("click", () => openModal("education"));

      sceneLayer.querySelectorAll(".home-tab-btn").forEach((t) => {
        t.addEventListener("click", () => {
          state.homeTab = t.dataset.htab;
          renderWorld();
        });
      });

      sceneLayer.querySelectorAll(".catalog-card").forEach((btn) => {
        btn.addEventListener("click", () => {
          const item = HOME_CATALOG.find((x) => x.id === btn.dataset.fid);
          if (state.roomItems.some((r) => r.id === item.id)) {
            setToast(`${item.name} is already in your room! Drag it around or hover to remove.`);
            return;
          }
          const count = state.roomItems.length;
          const spawnX = 24 + ((count * 17) % 56);
          const spawnY = 58 + ((count * 9) % 22);
          state.roomItems.push({ id: item.id, x: spawnX, y: spawnY });
          state.coins = Math.max(0, state.coins - item.price);
          state.comfort += item.comfort;
          setToast(`Bought & placed ${item.name}! Drag it anywhere around your room.`);

          const furnitureCount = state.roomItems.filter((r) => {
            const def = HOME_CATALOG.find((x) => x.id === r.id);
            return def && def.cat === "furniture";
          }).length;

          if (furnitureCount >= 3 && !state.missionsDone.home) {
            state.missionsDone.home = true;
            openModal("education");
          }
          updateHUD();
          renderWorld();
        });
      });
    }
  }

  function switchWorld(mode) {
    state.worldView = mode;
    renderWorld();
  }

  const backdrop = document.getElementById("modal-backdrop");
  const modalTitle = document.getElementById("modal-title");
  const modalBody = document.getElementById("modal-body");

  function closeModal() {
    backdrop.classList.add("hidden");
  }
  document.getElementById("modal-close").addEventListener("click", closeModal);
  backdrop.addEventListener("click", (e) => {
    if (e.target === backdrop) closeModal();
  });

  function openModal(type, extraData = null) {
    backdrop.classList.remove("hidden");

    if (type === "wholesaler") {
      modalTitle.textContent = "Wholesaler · Delivery Map";
      modalBody.innerHTML = `
        <p style="margin-bottom:10px;">
          Click a supply stop on the map to send the <strong>Delivery Truck</strong>! Stocking all 4 shelves unlocks <strong>Jellian's Job Experience &amp; Skills</strong>.
        </p>

        <div class="wholesaler-map-board" id="wholesaler-map-board">
          <svg class="wholesaler-map-svg" viewBox="0 0 760 280" preserveAspectRatio="none" aria-hidden="true">
            <circle cx="80" cy="48" r="24" fill="#8bd17c" opacity="0.7"/>
            <circle cx="430" cy="46" r="20" fill="#8bd17c" opacity="0.65"/>
            <circle cx="670" cy="44" r="26" fill="#8bd17c" opacity="0.7"/>
            <circle cx="195" cy="238" r="22" fill="#82cb73" opacity="0.65"/>
            <circle cx="560" cy="242" r="26" fill="#82cb73" opacity="0.65"/>

            <path d="M 45 185 C 145 185, 175 84, 258 84 C 336 84, 345 185, 415 185 C 488 185, 495 84, 565 84 C 625 84, 635 175, 695 175"
                  fill="none" stroke="#6e4220" stroke-width="34" stroke-linecap="round"/>
            <path d="M 45 185 C 145 185, 175 84, 258 84 C 336 84, 345 185, 415 185 C 488 185, 495 84, 565 84 C 625 84, 635 175, 695 175"
                  fill="none" stroke="#857f79" stroke-width="26" stroke-linecap="round"/>
            <path d="M 45 185 C 145 185, 175 84, 258 84 C 336 84, 345 185, 415 185 C 488 185, 495 84, 565 84 C 625 84, 635 175, 695 175"
                  fill="none" stroke="#fff2bd" stroke-width="2.5" stroke-dasharray="10 10" stroke-linecap="round"/>
          </svg>

          ${Object.entries(MAP_STOPS)
            .map(([key, stop]) => {
              const item = SHELF_ITEMS[key];
              const ok = state.shelvesStocked[key];
              return `
                <button type="button" class="map-stop-pin ${ok ? "stocked" : ""}" data-key="${key}"
                        style="left:${stop.x}%; top:${stop.y}%;">
                  ${item.svg}
                  <span>${stop.name}</span>
                  <span class="map-stop-badge">${ok ? "Stocked!" : "Deliver"}</span>
                </button>`;
            })
            .join("")}

          <div class="map-cafe-pin">
            <div style="font-size:0.78rem; color:var(--coral-dark);">Jellian's</div>
            <div>Cozy Café</div>
          </div>

          <div class="map-delivery-truck" id="map-delivery-truck"
               style="left:${state.truckPos.x}%; top:${state.truckPos.y}%;">
            ${DELIVERY_TRUCK_SVG}
          </div>
        </div>

        <div class="map-footer-bar">
          <div id="map-status-pill" class="map-status-pill">Truck ready! Click any stop to deliver supplies.</div>
          <button type="button" id="m-open-exp-skills" class="cozy-btn btn-blue btn-sm">View Job Experience &amp; Skills</button>
        </div>
      `;

      const truckEl = document.getElementById("map-delivery-truck");
      const statusEl = document.getElementById("map-status-pill");

      modalBody.querySelectorAll(".map-stop-pin").forEach((btn) => {
        btn.addEventListener("click", () => {
          const key = btn.dataset.key;
          const stop = MAP_STOPS[key];
          const wasStocked = state.shelvesStocked[key];

          state.truckPos = { x: stop.x, y: stop.y + 12 };
          truckEl.style.left = `${state.truckPos.x}%`;
          truckEl.style.top = `${state.truckPos.y}%`;

          if (!wasStocked) {
            state.shelvesStocked[key] = true;
            state.coins += 250;
            btn.classList.add("stocked");
            btn.querySelector(".map-stop-badge").textContent = "Stocked!";
            statusEl.textContent = `Delivering ${SHELF_ITEMS[key].label} from ${stop.name}... (+$250!)`;
            updateHUD();
            renderWorld();

            setTimeout(() => {
              if (!document.getElementById("map-delivery-truck")) return;
              state.truckPos = { x: 86, y: 74 };
              truckEl.style.left = `${state.truckPos.x}%`;
              truckEl.style.top = `${state.truckPos.y}%`;
              statusEl.textContent = `Delivered ${SHELF_ITEMS[key].label} to Jellian's Café!`;
            }, 720);

            if (Object.values(state.shelvesStocked).every(Boolean)) {
              state.missionsDone.stock = true;
              updateHUD();
              setToast("All shelves stocked! Drag items onto seated Guests, & Skills unlocked!");
              setTimeout(() => {
                if (!backdrop.classList.contains("hidden")) {
                  openModal("expAndSkills");
                }
              }, 1450);
            }
          } else {
            statusEl.textContent = `Truck visited ${stop.name} (${SHELF_ITEMS[key].label} already stocked!).`;
          }
        });
      });

      document.getElementById("m-open-exp-skills").addEventListener("click", () => openModal("expAndSkills"));
    } else if (type === "expAndSkills") {
      modalTitle.textContent = "Job Experience & Skills";
      modalBody.innerHTML = `
        <h4 style="font-family:var(--font-title); margin-bottom:6px;">Job Experience</h4>
        ${JELLIAN_DATA.experience
          .map((ex) => `<div class="info-box"><div class="info-head"><strong>${ex.title}</strong><span class="date-pill">${ex.period}</span></div><p>${ex.desc}</p></div>`)
          .join("")}
        <h4 style="font-family:var(--font-title); margin:12px 0 6px;">Skills</h4>
        ${renderSkillsHTML()}
      `;
    } else if (type === "wardrobe") {
      if (!extraData || !extraData.keepPreview) {
        state.previewHat = state.selectedHat;
      }

      const isWearing = state.selectedHat === state.previewHat;
      const previewInfo = HATS.find((h) => h.id === state.previewHat);

      modalTitle.textContent = "Wardrobe · Choose Hat";
      modalBody.innerHTML = `
        <div class="wardrobe-grid">
          <div class="tryon-stage">
            <span class="date-pill" style="margin-bottom:8px; display:inline-block;">
              ${isWearing ? "Currently Wearing" : "Trying on"}
            </span>
            <div>${renderJellianCharacter(state.previewHat, 156)}</div>
            <p style="font-family:var(--font-title); margin-top:6px;">${JELLIAN_DATA.fullName}</p>
            <p style="font-size:0.78rem; color:var(--muted); margin-top:2px;">${previewInfo ? previewInfo.name : ""}</p>
          </div>
          <div>
            <div class="hat-grid">
              ${HATS.map(
                (h) => `
                  <button type="button" class="hat-card ${state.previewHat === h.id ? "selected" : ""}" data-hat="${h.id}">
                    ${h.id === "none" ? renderJellianCharacter("none", 54) : renderHatPreview(h.id)}
                    <span>${h.name}</span>
                  </button>`
              ).join("")}
            </div>

            <div style="display:flex; gap:10px; flex-wrap:wrap; align-items:center;">
              <button type="button" id="btn-wear-toggle" class="cozy-btn ${isWearing ? "btn-green" : "btn-gold"}" aria-pressed="${isWearing}">
                <span style="display:inline-flex; align-items:center; width:30px; height:16px; border-radius:99px; padding:2px; background:rgba(0,0,0,0.22); justify-content:${isWearing ? "flex-end" : "flex-start"};">
                  <span style="width:12px; height:12px; border-radius:50%; background:#fff; box-shadow:0 1px 2px rgba(0,0,0,0.3);"></span>
                </span>
                <span>${isWearing ? "Wearing ✓" : "Wear"}</span>
              </button>
              <button type="button" id="btn-view-about" class="cozy-btn btn-blue">View About Me</button>
            </div>
          </div>
        </div>
      `;

      modalBody.querySelectorAll(".hat-card").forEach((c) => {
        c.addEventListener("click", () => {
          state.previewHat = c.dataset.hat;
          openModal("wardrobe", { keepPreview: true });
        });
      });

      document.getElementById("btn-wear-toggle").addEventListener("click", () => {
        if (state.selectedHat === state.previewHat) {
          state.selectedHat = "none";
          setToast("Took off hat! Back to Natural Hair.");
        } else {
          state.selectedHat = state.previewHat;
          state.missionsDone.wardrobe = true;
          const hatObj = HATS.find((h) => h.id === state.selectedHat);
          setToast(`Equipped ${hatObj ? hatObj.name : "hat"}!`);
        }
        updateHUD();
        renderWorld();
        openModal("wardrobe", { keepPreview: true });
      });

      document.getElementById("btn-view-about").addEventListener("click", () => {
        state.missionsDone.wardrobe = true;
        updateHUD();
        openModal("showcase");
      });
    } else if (type === "till") {
      const cust = CUSTOMERS[state.customerIdx % CUSTOMERS.length];
      modalTitle.textContent = "Till 1 · Serve Customer";
      modalBody.innerHTML = `
        <div class="info-box" style="display:flex; align-items:center; gap:14px; background:#eaf6ff; border-color:var(--sky);">
          ${renderCustomerSprite(cust, 88, false)}
          <div>
            <p style="font-size:1rem;"><strong>${cust.label}</strong> ordered <strong>${cust.order}</strong> and pays with <strong>${cust.pays}</strong>.</p>
            <p style="color:var(--muted); margin-top:4px;">Give exact change to unlock a <strong>Fun Fact about Jellian</strong>:</p>
          </div>
        </div>
        <div style="display:flex; gap:10px; flex-wrap:wrap; margin:14px 0;">
          ${cust.options.map((opt) => `<button type="button" class="cozy-btn btn-gold till-ans" data-ans="${opt}">${opt}</button>`).join("")}
        </div>
        <div id="till-fb" style="font-family:var(--font-title); color:var(--muted);">Waiting at Till 1...</div>
      `;
      modalBody.querySelectorAll(".till-ans").forEach((b) => {
        b.addEventListener("click", () => {
          if (b.dataset.ans === cust.change) {
            const factIdx = state.customerIdx % JELLIAN_DATA.funFacts.length;
            const fact = JELLIAN_DATA.funFacts[factIdx];
            state.coins += 350;
            state.customerIdx++;
            state.missionsDone.till = true;
            updateHUD();
            renderWorld();
            setToast("Served Customer! +$350.00 & Fact unlocked!");
            openModal("fact", { fact, num: factIdx + 1 });
          } else {
            document.getElementById("till-fb").textContent = "Recount that change and try again!";
            document.getElementById("till-fb").style.color = "var(--coral-dark)";
          }
        });
      });
    } else if (type === "fact") {
      modalTitle.textContent = `Customer Served! · Fact #${extraData.num}`;
      modalBody.innerHTML = `
        <div class="info-box" style="display:flex; align-items:center; gap:16px; flex-wrap:wrap; background:#fff9e6; border-color:var(--gold);">
          ${renderJellianCharacter(state.selectedHat, 110)}
          <div style="flex:1; min-width:220px;">
            <span class="date-pill" style="display:inline-flex; align-items:center; gap:5px; margin-bottom:6px;">
              ${VEC.spark} <span>Fact About Jellian</span>
            </span>
            <p style="font-size:1.05rem; font-weight:700; color:var(--text);">${extraData.fact}</p>
          </div>
        </div>
        <div style="display:flex; gap:10px; flex-wrap:wrap; justify-content:flex-end; margin-top:10px;">
          <button type="button" id="btn-serve-next" class="cozy-btn btn-gold btn-sm">Serve Next Customer</button>
          <button type="button" id="btn-fact-done" class="cozy-btn btn-blue btn-sm">Back to Shop</button>
        </div>
      `;
      document.getElementById("btn-serve-next").addEventListener("click", () => openModal("till"));
      document.getElementById("btn-fact-done").addEventListener("click", closeModal);
    } else if (type === "showcase") {
      modalTitle.textContent = "Staff Profile · About Me";
      modalBody.innerHTML = `
        <div class="info-box" style="display:flex; gap:14px; align-items:center; flex-wrap:wrap;">
          <div class="avatar-photo-box" title="Click to zoom photo" style="margin:0;">${getRealPhotoHTML()}</div>
          <div style="flex:1; min-width:220px;">
            <h3 style="font-family:var(--font-title);">${JELLIAN_DATA.fullName}</h3>
            <p class="accent-blue" style="margin-bottom:6px;">${JELLIAN_DATA.roleTitle}</p>
            <p style="font-size:0.9rem;">${JELLIAN_DATA.about}</p>
          </div>
        </div>
        ${renderContactCardsHTML()}
        ${renderEducationHTML()}
      `;
      attachPhotoZoomListeners(modalBody);
    } else if (type === "education") {
      modalTitle.textContent = "Education";
      modalBody.innerHTML = renderEducationHTML();
    } else if (type === "missions") {
      modalTitle.textContent = "Today's Missions";
      modalBody.innerHTML = `
        <div class="info-box" style="display:grid; gap:8px;">
          <div>${state.missionsDone.stock ? "Done" : "Open"} — <strong>Stock all 4 shelves via Wholesaler</strong> → Unlocks Job Experience &amp; Skills</div>
          <div>${state.missionsDone.wardrobe ? "Done" : "Open"} — <strong>Equip a hat in Staff Wardrobe</strong> → Unlocks About Me</div>
          <div>${state.missionsDone.home ? "Done" : "Open"} — <strong>Place 3 furniture items in My Home</strong> → Unlocks Education</div>
          <div>${state.missionsDone.till ? "Done" : "Open"} — <strong>Serve a Customer at Till</strong> → Unlocks Fun Fact about Jellian</div>
        </div>
        <button type="button" id="m-open-nb" class="cozy-btn btn-blue btn-sm">Open Full Resume Notebook</button>
      `;
      document.getElementById("m-open-nb").addEventListener("click", () => openModal("notebook"));
    } else if (type === "mail") {
      modalTitle.textContent = "Mail & References";
      modalBody.innerHTML = `
        ${renderContactCardsHTML()}
        <div class="info-box">
          <h4 style="font-family:var(--font-title); color:var(--sky-dark); margin-bottom:6px;">Message ${JELLIAN_DATA.contact.email}</h4>
          <form id="j-mail-form" class="email-form">
            <div class="cols-2">
              <input type="text" id="jm-name" placeholder="Your Name" required />
              <input type="email" id="jm-from" placeholder="Your Email" required />
            </div>
            <input type="text" id="jm-sub" placeholder="Subject" required />
            <textarea id="jm-body" rows="3" placeholder="Write your message..." required></textarea>
            <div id="jm-status" style="font-family:var(--font-title); font-size:0.84rem;"></div>
            <div style="display:flex; gap:8px; flex-wrap:wrap;">
              <button type="submit" id="jm-send" class="cozy-btn btn-green btn-sm">${VEC.send} Send</button>
              <button type="button" id="jm-gmail" class="cozy-btn btn-blue btn-sm">${VEC.mail} Send via Gmail</button>
              <button type="button" id="jm-copy" class="cozy-btn btn-gold btn-sm">${VEC.copy} Copy Email</button>
            </div>
          </form>
        </div>
        <h4 style="font-family:var(--font-title); margin:12px 0 6px;">Character References</h4>
        <div class="cols-2">
          ${JELLIAN_DATA.references
            .map(
              (r) => `
              <div class="info-box" style="margin-bottom:0;">
                <strong>${r.name}</strong>
                <div style="font-size:0.82rem; color:var(--muted);">${r.role}</div>
                <div class="accent-blue" style="font-size:0.84rem; margin-top:2px;">${r.phone}</div>
              </div>`
            )
            .join("")}
        </div>
      `;

      document.getElementById("j-mail-form").addEventListener("submit", (e) => {
        e.preventDefault();
        const name = document.getElementById("jm-name").value.trim();
        const from = document.getElementById("jm-from").value.trim();
        const sub = encodeURIComponent(document.getElementById("jm-sub").value.trim());
        const body = encodeURIComponent(
          `From: ${name} (${from})\n\n${document.getElementById("jm-body").value.trim()}`
        );
        document.getElementById("jm-status").textContent = "Opening your mail app...";
        document.getElementById("jm-status").style.color = "var(--green-dark)";
        window.location.href = `mailto:${JELLIAN_DATA.contact.email}?subject=${sub}&body=${body}`;
      });

      document.getElementById("jm-gmail").addEventListener("click", () => {
        const sub = encodeURIComponent(document.getElementById("jm-sub").value.trim() || "Inquiry from Interactive Resume");
        const body = encodeURIComponent(document.getElementById("jm-body").value.trim());
        window.open(
          `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(JELLIAN_DATA.contact.email)}&su=${sub}&body=${body}`,
          "_blank"
        );
      });

      document.getElementById("jm-copy").addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(JELLIAN_DATA.contact.email);
          document.getElementById("jm-status").textContent = `Copied ${JELLIAN_DATA.contact.email}!`;
          document.getElementById("jm-status").style.color = "var(--green-dark)";
        } catch {
          document.getElementById("jm-status").textContent = `Email: ${JELLIAN_DATA.contact.email}`;
        }
      });
    } else if (type === "notebook") {
      modalTitle.textContent = "Full Resume Notebook";
      modalBody.innerHTML = `
        <div class="info-box" style="display:flex; gap:14px; align-items:center; flex-wrap:wrap;">
          <div class="avatar-photo-box" title="Click to zoom photo" style="margin:0;">${getRealPhotoHTML()}</div>
          <div style="flex:1; min-width:220px;">
            <h3 style="font-family:var(--font-title);">${JELLIAN_DATA.fullName}</h3>
            <p class="accent-blue" style="margin-bottom:6px;">${JELLIAN_DATA.roleTitle}</p>
            <p style="font-size:0.88rem;">${JELLIAN_DATA.about}</p>
          </div>
        </div>
        ${renderContactCardsHTML()}
        <h4 style="font-family:var(--font-title); margin:10px 0 6px;">Education</h4>
        ${renderEducationHTML()}
        <h4 style="font-family:var(--font-title); margin:10px 0 6px;">Job Experience</h4>
        ${JELLIAN_DATA.experience
          .map((ex) => `<div class="info-box"><div class="info-head"><strong>${ex.title}</strong><span class="date-pill">${ex.period}</span></div><p>${ex.desc}</p></div>`)
          .join("")}
        <h4 style="font-family:var(--font-title); margin:10px 0 6px;">Skills</h4>
        ${renderSkillsHTML()}
        <h4 style="font-family:var(--font-title); margin:10px 0 6px;">Character References</h4>
        <div class="cols-2" style="margin-bottom:12px;">
          ${JELLIAN_DATA.references
            .map(
              (r) => `
              <div class="info-box" style="margin-bottom:0;">
                <strong>${r.name}</strong>
                <div style="font-size:0.82rem; color:var(--muted);">${r.role}</div>
                <div class="accent-blue" style="font-size:0.84rem;">${r.phone}</div>
              </div>`
            )
            .join("")}
        </div>
        <div style="text-align:right;">
          <button type="button" id="nb-print-pdf" class="cozy-btn btn-green btn-sm">${VEC.pdf} Save / Print PDF</button>
        </div>
      `;
      attachPhotoZoomListeners(modalBody);
      document.getElementById("nb-print-pdf").addEventListener("click", printResume);
    }
  }

  document.querySelectorAll("[data-action]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const act = btn.dataset.action;
      if (act === "home") {
        switchWorld(state.worldView === "market" ? "home" : "market");
      } else if (act === "pdf") {
        printResume();
      } else {
        openModal(act);
      }
    });
  });

  document.getElementById("btn-pause-menu").addEventListener("click", () => openModal("notebook"));

  document.getElementById("btn-open-sign").addEventListener("click", () => {
    state.isOpen = !state.isOpen;
    const signBtn = document.getElementById("btn-open-sign");
    signBtn.textContent = state.isOpen ? "Open" : "Prep";
    document.getElementById("hud-day").textContent = state.isOpen ? "Day 68 · Open" : "Day 68 · Prep";
    setToast(state.isOpen ? "Shop is now OPEN for customers!" : "Shop switched to Prep mode.");
    renderWorld();
  });

  // --- WELCOMING 1ST SLIDE ---
  const welcomeSlide = document.getElementById("welcome-slide");
  const welcomeChibiSlot = document.getElementById("welcome-chibi-slot");
  if (welcomeChibiSlot) {
    welcomeChibiSlot.innerHTML = getRealPhotoHTML();
    welcomeChibiSlot.addEventListener("click", () => {
      const img = welcomeChibiSlot.querySelector("img");
      const src = img && img.style.display !== "none" ? img.src : null;
      openPhotoZoom(src);
    });
  }

  function enterCafeFromWelcome(openNotebookAfter = false) {
    if (!welcomeSlide) return;
    welcomeSlide.classList.add("fade-out");
    setTimeout(() => {
      welcomeSlide.classList.add("hidden");
      if (openNotebookAfter) openModal("notebook");
    }, 360);
  }

  const btnEnterCafe = document.getElementById("btn-enter-cafe");
  const btnWelcomeQuickNb = document.getElementById("btn-welcome-quick-nb");
  if (btnEnterCafe) {
    btnEnterCafe.addEventListener("click", () => enterCafeFromWelcome(false));
  }
  if (btnWelcomeQuickNb) {
    btnWelcomeQuickNb.addEventListener("click", () => enterCafeFromWelcome(true));
  }

  updateHUD();
  renderWorld();
});