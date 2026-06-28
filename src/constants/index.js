// ─── Site ─────────────────────────────────────────────────────
export const SITE = {
  name:     'Suzuki Khyber Motors',
  tagline:  'Authorized 7S Dealership',
  phone:    '03033030733',
  phone2:   '091-6510777',
  email:    'suzukikhybermotors@gmail.com',
  address:  'Main Tangi Road, Kosar Abad, Charsadda, KPK',
  facebook: 'https://www.facebook.com/suzuki.khyber.motors',
  mapEmbed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d105615.11195610086!2d71.67069098485207!3d34.14856403072235!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38d946ed71fb8e61%3A0xc39bcffcde954602!2sCharsadda%2C%20Khyber%20Pakhtunkhwa%2C%20Pakistan!5e0!3m2!1sen!2s!4v1700000000000!5m2!1sen!2s',
};

// ─── Navbar links (matches real site) ─────────────────────────
export const NAV_LINKS = [
  { label: 'Home',       path: '/'         },
  { label: 'Vehicles',   path: '/vehicles' },
  { label: 'Price List', path: '/prices'   },
  { label: 'Services',   path: '/services' },
  { label: 'Gallery',    path: '/gallery'  },
  { label: 'About',      path: '/about'    },
  { label: 'Contact',    path: '/contact'  },
];

// ─── Images (real site CDN) ────────────────────────────────────
const BASE = 'https://suzukikhybermotors.pk/images';
export const IMGS = {
  fronx:      `${BASE}/suzuki-fronx.webp`,
  fronx2:     `${BASE}/fronx.webp`,
  swift:      `${BASE}/suzuki-swift-glx.webp`,
  alto:       `${BASE}/suzuki-alto-vxl.png`,
  every:      `${BASE}/suzuki-every.webp`,
  showroom:   `${BASE}/suzuki_khyber_showroom_charsadda.png`,
  mechanic:   `${BASE}/mechanic_working_on_car_engine.png`,
  steering:   `${BASE}/car_steering_wheel_and_dashboard.png`,
  driving:    `${BASE}/red_hatchback_car_driving_in_city.png`,
  parts:      `${BASE}/suzuki_car_parts_on_workbench.webp`,
  minivan:    `${BASE}/white_minivan_parked_outside.webp`,
};

// ─── Vehicles ─────────────────────────────────────────────────
export const VEHICLES = [
  {
    id: 'fronx',
    name: 'Suzuki Fronx',
    badge: 'New Hybrid',
    badgeColor: '#E31837',
    tagline: 'Smart Hybrid SUV',
    description: 'The all-new Fronx redefines the compact SUV segment with a mild-hybrid powertrain, premium cabin, and bold stance. Built for those who demand more from every drive across Pakistan.',
    img: IMGS.fronx,
    img2: IMGS.fronx2,
    engine: '1.5L K15C Smart Hybrid',
    transmission: '6-Speed AT / 5-MT',
    power: '101 hp',
    torque: '135 Nm',
    fuel: 'Petrol + Mild Hybrid',
    seats: '5',
    topSpeed: '170 km/h',
    category: 'SUV',
    colors: ['#C0C0C0','#1a1a1a','#fff','#8B0000','#1A56DB'],
    features: ['Smart Hybrid System','360° Camera','Sunroof','LED Matrix Lights','Wireless Charging','Apple CarPlay','Keyless Entry','Rear Camera'],
    variants: [
      { name:'GL MT',                ex:'5,999,999', tax:'120,000', retail:'6,119,999', nfRetail:'6,359,999' },
      { name:'GL 4AT',               ex:'6,099,999', tax:'122,000', retail:'6,221,999', nfRetail:'6,465,999' },
      { name:'GLX 6AT (Mono Tone)',   ex:'6,299,999', tax:'126,000', retail:'6,425,999', nfRetail:'6,677,999' },
      { name:'GLX 6AT (Two Tone)',    ex:'6,374,999', tax:'127,500', retail:'6,502,499', nfRetail:'6,757,499' },
    ],
  },
  {
    id: 'swift',
    name: 'Suzuki Swift',
    badge: 'Premium',
    badgeColor: '#003087',
    tagline: 'Pure Driving Pleasure',
    description: 'The iconic Swift continues to set the benchmark for sporty hatchbacks. With sleek new design, refined interior, and a punchy 1200cc DualJet engine, every drive becomes an event.',
    img: IMGS.swift,
    img2: IMGS.swift,
    engine: '1.2L DualJet VVT',
    transmission: 'CVT / 5-MT',
    power: '82 hp',
    torque: '107 Nm',
    fuel: 'Petrol',
    seats: '5',
    topSpeed: '165 km/h',
    category: 'Hatchback',
    colors: ['#CC0000','#fff','#1a1a1a','#C0C0C0','#1A56DB'],
    features: ['Push Start','Alloy Wheels','Rear Camera','Keyless Entry','Multi-Info Display','Cruise Control','Auto AC','LED DRLs'],
    variants: [
      { name:'GL MT',    ex:'4,460,160', tax:'66,902', retail:'4,527,062', nfRetail:'4,660,867' },
      { name:'GL CVT',   ex:'4,605,600', tax:'69,084', retail:'4,674,684', nfRetail:'4,812,852' },
      { name:'GLX CVT',  ex:'4,766,190', tax:'71,493', retail:'4,837,683', nfRetail:'4,980,669' },
    ],
  },
  {
    id: 'alto',
    name: 'Suzuki Alto',
    badge: 'Best Seller',
    badgeColor: '#059669',
    tagline: 'Maximum Efficiency',
    description: "Pakistan's most fuel-efficient car delivers exceptional value. The Alto VXL AGS combines smart auto-gear shifting with legendary Suzuki reliability — perfect for city and highway.",
    img: IMGS.alto,
    img2: IMGS.alto,
    engine: '660cc F8D',
    transmission: 'AGS / 5-MT',
    power: '38 hp',
    torque: '57 Nm',
    fuel: 'Petrol',
    seats: '5',
    topSpeed: '140 km/h',
    category: 'Hatchback',
    colors: ['#fff','#C0C0C0','#1a1a1a','#CC0000','#2563EB'],
    features: ['Auto Gear Shift','Digital Speedometer','Power Steering','ABS + EBD','Dual Airbags','Keyless Entry','Rear Defogger','Power Windows'],
    variants: [
      { name:'VXR 660cc',      ex:'2,994,861', tax:'14,974', retail:'3,009,835', nfRetail:'3,039,784' },
      { name:'VXR AGS 660cc',  ex:'3,166,480', tax:'15,832', retail:'3,182,312', nfRetail:'3,213,977' },
      { name:'VXL AGS 660cc',  ex:'3,326,446', tax:'16,632', retail:'3,343,078', nfRetail:'3,376,343' },
    ],
  },
  {
    id: 'cultus',
    name: 'Suzuki Cultus',
    badge: 'Popular',
    badgeColor: '#7C3AED',
    tagline: 'Reliable City Car',
    description: 'A trusted name in Pakistani roads for decades. The Cultus delivers comfortable family travel with proven reliability and excellent fuel economy in its EURO-II engine lineup.',
    img: 'https://suzukipakistan.com/api/media/file/Cultus-new.png',
    img2:'https://suzukipakistan.com/api/media/file/Cultus-new.png',
    engine: '1000cc EURO-II',
    transmission: 'AGS / 5-MT',
    power: '67 hp',
    torque: '90 Nm',
    fuel: 'Petrol',
    seats: '5',
    topSpeed: '155 km/h',
    category: 'Hatchback',
    colors: ['#fff','#C0C0C0','#1a1a1a','#CC0000'],
    features: ['Power Steering','Auto AC','Rear Camera','Keyless Entry','AGS Available','Power Windows','ABS','CD Player'],
    variants: [
      { name:'VXR EURO-II',  ex:'4,089,490', tax:'40,895', retail:'4,130,385', nfRetail:'4,212,175' },
      { name:'VXL EURO-II',  ex:'4,359,160', tax:'43,592', retail:'4,402,752', nfRetail:'4,489,936' },
      { name:'AGS EURO-II',  ex:'4,591,460', tax:'45,915', retail:'4,637,375', nfRetail:'4,729,204' },
    ],
  },
  {
    id: 'every',
    name: 'Suzuki Every',
    badge: 'Spacious',
    badgeColor: '#D97706',
    tagline: 'Family Freedom',
    description: 'The versatile Every minivan offers maximum cabin space, dual sliding doors, and remarkable fuel efficiency. The perfect companion for families who refuse to compromise.',
    img: IMGS.every,
    img2: IMGS.minivan,
    engine: '660cc K6A',
    transmission: '4-AT / 5-MT',
    power: '46 hp',
    torque: '58 Nm',
    fuel: 'Petrol',
    seats: '8',
    topSpeed: '130 km/h',
    category: 'Van',
    colors: ['#fff','#C0C0C0','#1a1a1a','#003087'],
    features: ['Dual Sliding Doors','8-Seater Capacity','High Roof','Fold-Flat Seats','Power Windows','Rear AC Vents','ABS','Immobilizer'],
    variants: [
      { name:'VX 660cc',               ex:'2,912,230', tax:'14,561', retail:'2,926,791', nfRetail:'2,955,913' },
      { name:'VXR 660cc (immobilizer)', ex:'2,965,200', tax:'14,826', retail:'2,980,026', nfRetail:'3,009,678' },
    ],
  },
];

// ─── Services ─────────────────────────────────────────────────
export const SERVICES = [
  { icon:'FaOilCan',         title:'Oil & Filter Change',   desc:'Genuine ECSTAR engine oil with OEM filters. Fast 30-minute express service, no appointment needed.' },
  { icon:'FaWrench',         title:'Periodic Maintenance',  desc:'Scheduled servicing by Suzuki-certified technicians ensuring peak performance and warranty validity.' },
  { icon:'FaMicroscope',     title:'Engine Diagnostics',    desc:'State-of-the-art OBD scanning and comprehensive health check for all Suzuki models in Pakistan.' },
  { icon:'FaCar',            title:'Body & Paint Shop',     desc:'Premium PPF, ceramic coating, and factory-matched paint correction by expert body technicians.' },
  { icon:'FaShieldAlt',      title:'Warranty Services',     desc:'Full manufacturer warranty support and extended coverage plans to keep your Suzuki protected.' },
  { icon:'FaCogs',           title:'Genuine Parts',         desc:'Original Pak Suzuki Motor parts sourced directly for guaranteed fit, longevity, and resale value.' },
  { icon:'FaThermometerHalf','title':'AC Servicing',        desc:'Complete air conditioning system check, recharge, and repair with genuine refrigerants and seals.' },
  { icon:'FaTachometerAlt',  title:'Alignment & Tyres',     desc:'Computerized wheel alignment, balancing, and rotation to maximize tyre life and handling precision.' },
];

// ─── Stats ────────────────────────────────────────────────────
export const STATS = [
  { value:5000,  suffix:'+', label:'Cars Sold'        },
  { value:4800,  suffix:'+', label:'Happy Customers'  },
  { value:20,    suffix:'+', label:'Years of Service' },
  { value:3,     suffix:'',  label:'Service Centers'  },
];

// ─── Testimonials ─────────────────────────────────────────────
export const TESTIMONIALS = [
  { name:'Asad Khan',    role:'Fronx Hybrid Owner',  avatar:'AK', rating:5,
    text:'The buying experience at Khyber Motors was seamless. Guided me through the Fronx booking and delivered to Islamabad on time with no hidden charges.' },
  { name:'Zara Ahmed',   role:'Swift GLX CVT Owner', avatar:'ZA', rating:5,
    text:'Incredible customer service. Transparent pricing, zero hidden charges, and the Swift GLX was exactly as described. Best dealership in KPK.' },
  { name:'Bilal Hussain',role:'Alto VXL AGS Owner',  avatar:'BH', rating:5,
    text:'First time buying a car and Khyber Motors made it effortless. The Alto has been absolutely perfect for my daily Peshawar commute.' },
  { name:'Sana Malik',   role:'Every VXR Owner',     avatar:'SM', rating:5,
    text:'Needed a family van — the Every was perfect. Khyber Motors gave us the best deal and delivered to Nowshera in just three days.' },
  { name:'Usman Tariq',  role:'Swift GL MT Owner',   avatar:'UT', rating:5,
    text:"The after-sales here is outstanding. Genuine parts, certified mechanics, transparent about everything. I'll never go anywhere else for service." },
  { name:'Fahim Shah',   role:'Cultus AGS Owner',    avatar:'FS', rating:5,
    text:'Smooth booking process, accurate delivery date, and the Cultus AGS runs like a dream. Highly recommend Khyber Motors to everyone in KPK.' },
];

// ─── Gallery ──────────────────────────────────────────────────
export const GALLERY = [
  { src:IMGS.showroom,  alt:'Khyber Motors Showroom', category:'Showroom' },
  { src:IMGS.fronx,     alt:'Suzuki Fronx Hybrid',    category:'Vehicles' },
  { src:IMGS.swift,     alt:'Suzuki Swift GLX',        category:'Vehicles' },
  { src:IMGS.alto,      alt:'Suzuki Alto VXL',         category:'Vehicles' },
  { src:IMGS.every,     alt:'Suzuki Every Minivan',    category:'Vehicles' },
  { src:IMGS.mechanic,  alt:'Expert Service Center',   category:'Service'  },
  { src:IMGS.steering,  alt:'Premium Interior',        category:'Interior' },
  { src:IMGS.driving,   alt:'Test Drive Experience',   category:'Vehicles' },
  { src:IMGS.parts,     alt:'Genuine Suzuki Parts',    category:'Service'  },
  { src:IMGS.minivan,   alt:'Suzuki Every Parked',     category:'Vehicles' },
  { src:IMGS.fronx2,    alt:'Fronx Front View',        category:'Vehicles' },
];

// ─── Price table (full, matches real site) ────────────────────
export const PRICE_TABLE = [
  {
    model: 'Suzuki Alto', img: IMGS.alto,
    variants: [
      { name:'VXR 660cc',      ex:'2,994,861', filerTax:'14,974', filerRetail:'3,009,835', nfTax:'44,923', nfRetail:'3,039,784' },
      { name:'VXR-AGS 660cc',  ex:'3,166,480', filerTax:'15,832', filerRetail:'3,182,312', nfTax:'47,497', nfRetail:'3,213,977' },
      { name:'VXL (AGS) 660cc',ex:'3,326,446', filerTax:'16,632', filerRetail:'3,343,078', nfTax:'49,897', nfRetail:'3,376,343' },
    ],
  },
  {
    model: 'Suzuki Cultus', img:'https://suzukipakistan.com/api/media/file/Cultus-new.png',
    variants: [
      { name:'VXR EURO-II 1000cc', ex:'4,089,490', filerTax:'40,895', filerRetail:'4,130,385', nfTax:'122,685', nfRetail:'4,212,175' },
      { name:'VXL EURO-II 1000cc', ex:'4,359,160', filerTax:'43,592', filerRetail:'4,402,752', nfTax:'130,776', nfRetail:'4,489,936' },
      { name:'AGS EURO-II 1000cc', ex:'4,591,460', filerTax:'45,915', filerRetail:'4,637,375', nfTax:'137,744', nfRetail:'4,729,204' },
    ],
  },
  {
    model: 'Suzuki Swift', img: IMGS.swift,
    variants: [
      { name:'GL-MT 1198cc',   ex:'4,460,160', filerTax:'66,902', filerRetail:'4,527,062', nfTax:'200,707', nfRetail:'4,660,867' },
      { name:'GL-CVT 1198cc',  ex:'4,605,600', filerTax:'69,084', filerRetail:'4,674,684', nfTax:'207,252', nfRetail:'4,812,852' },
      { name:'GLX-CVT 1198cc', ex:'4,766,190', filerTax:'71,493', filerRetail:'4,837,683', nfTax:'214,479', nfRetail:'4,980,669' },
    ],
  },
  {
    model: 'Suzuki Every', img: IMGS.every,
    variants: [
      { name:'VX 660cc',               ex:'2,912,230', filerTax:'14,561', filerRetail:'2,926,791', nfTax:'43,683', nfRetail:'2,955,913' },
      { name:'VXR 660cc (immobilizer)', ex:'2,965,200', filerTax:'14,826', filerRetail:'2,980,026', nfTax:'44,478', nfRetail:'3,009,678' },
    ],
  },
  {
    model: 'Suzuki Fronx', img: IMGS.fronx,
    variants: [
      { name:'GL-MT',                     ex:'5,999,999', filerTax:'120,000', filerRetail:'6,119,999', nfTax:'360,000', nfRetail:'6,359,999' },
      { name:'GL-4AT',                    ex:'6,099,999', filerTax:'122,000', filerRetail:'6,221,999', nfTax:'366,000', nfRetail:'6,465,999' },
      { name:'GLX-6AT Hybrid (Mono Tone)',ex:'6,299,999', filerTax:'126,000', filerRetail:'6,425,999', nfTax:'378,000', nfRetail:'6,677,999' },
      { name:'GLX-6AT Hybrid (Two Tone)', ex:'6,374,999', filerTax:'127,500', filerRetail:'6,502,499', nfTax:'382,500', nfRetail:'6,757,499' },
    ],
  },
];
