export type ZoneCategory = 'Digital' | 'Cue Sports' | 'Table & Board';

export interface GamingZone {
  id: string;
  index: string;
  name: string;
  shortName: string;
  category: ZoneCategory;
  headline: string;
  description: string;
  specs: string[];
  capacity: string;
  hourlyRate: string;
  rateNote: string;
  image: string;
  imageAlt: string;
  signalTag?: string;
}

export const VENUE_INFO = {
  brand: 'GAMERS DEN',
  tagline: 'Digital arenas, championship tables, and space to gather.',
  addressLine1: '42 Mercer Street, Level 2',
  addressLine2: 'Central District · Parking Available',
  hoursWeekday: 'Mon – Thu · 11:00 AM – 12:30 AM',
  hoursWeekend: 'Fri – Sun · 11:00 AM – 2:00 AM',
  phone: '+1 (555) 014-8920',
  email: 'hello@gamersden.club',
  statusLabel: 'WALK-INS & BOOKINGS OPEN',
};

export const GAMING_ZONES: GamingZone[] = [
  {
    id: 'pc-gaming',
    index: '01',
    name: 'PC Gaming Bay',
    shortName: 'PC Gaming',
    category: 'Digital',
    headline: 'Calibrated rigs built for clean frames and quiet focus.',
    description:
      'Twelve acoustically spaced stations running 240Hz displays, current-gen GPUs, and tuned mechanical peripherals—kept cool, dark, and free from visual clutter.',
    specs: [
      '240Hz IPS & OLED Displays',
      'RTX-Class GPU Workstations',
      'Low-Latency Wired Fiber',
      'Custom Mechanical Peripherals',
    ],
    capacity: '12 Stations · Solo or 5v5 Squads',
    hourlyRate: '$8 / hr',
    rateNote: 'Per station · Squad blocks available',
    image: '/images/pc-arena.jpg',
    imageAlt: 'Rows of dark 240Hz PC gaming bays with headsets and illuminated keyboards',
    signalTag: '240HZ READY',
  },
  {
    id: 'ps5-lounge',
    index: '02',
    name: 'PS5 Private Lounges',
    shortName: 'PS5 Lounge',
    category: 'Digital',
    headline: 'Living-room comfort at flagship scale.',
    description:
      'Four semi-private sectional suites built around 65-inch 4K OLED screens, four DualSense controllers per bay, and curated libraries for couch co-op, football, fighters, and family sessions.',
    specs: [
      'PlayStation 5 Consoles',
      '65" 4K 120Hz OLED Screens',
      'Up to 4 DualSense Controllers',
      'Deep Sectional Seating',
    ],
    capacity: '4 Suites · 2 to 6 Players',
    hourlyRate: '$22 / hr',
    rateNote: 'Per private suite (up to 6 guests)',
    image: '/images/ps5-lounge.jpg',
    imageAlt: 'Close-up of a PlayStation 5 DualSense wireless controller in moody dark light',
    signalTag: '4K 120HZ',
  },
  {
    id: 'snooker',
    index: '03',
    name: 'Tournament Snooker',
    shortName: 'Snooker',
    category: 'Cue Sports',
    headline: 'Full 12-foot slate beneath warm linear pendants.',
    description:
      'Two championship snooker tables dressed in fine directional wool baize with generous cue clearance, calibrated overhead lighting, and balanced ash cues.',
    specs: [
      '12ft Steel-Block Slate Tables',
      'Directional Tournament Baize',
      'Aramith Pro-Cup Ball Sets',
      'Full 5ft Perimeter Clearance',
    ],
    capacity: '2 Tables · 2 to 4 Players',
    hourlyRate: '$18 / hr',
    rateNote: 'Per table · Chalk & cues included',
    image: '/images/snooker-hall.jpg',
    imageAlt: 'Full-size green snooker table with red pack illuminated beneath a dark canopy lamp',
  },
  {
    id: 'pool',
    index: '04',
    name: 'American 8-Ball Pool',
    shortName: 'Pool',
    category: 'Cue Sports',
    headline: 'Fast slate tables made for late-night frames.',
    description:
      'Four 9-foot American pool tables surrounded by bar-height benches and warm architectural sightlines—equally welcoming for casual pairs and sharp regular crews.',
    specs: [
      '9ft Championship Pool Tables',
      'Fast Worsted Slate Cloth',
      'Balanced Maple House Cues',
      'Dedicated Lounge Seating',
    ],
    capacity: '4 Tables · 2 to 4 Players',
    hourlyRate: '$15 / hr',
    rateNote: 'Per table · Walk-in friendly',
    image: '/images/pool-table.jpg',
    imageAlt: 'Mahogany 9-foot pool table with racked balls under warm pendant lights in a dark room',
  },
  {
    id: 'table-tennis',
    index: '05',
    name: 'Table Tennis Court',
    shortName: 'Table Tennis',
    category: 'Table & Board',
    headline: 'Anti-glare 25mm tops with proper room to move.',
    description:
      'Two tournament-spec courts featuring matte dark surfaces, crisp overhead spot distribution that removes harsh reflection, and full run-off clearance for singles or doubles rallies.',
    specs: [
      '25mm ITTF-Grade Matte Tops',
      'Anti-Glare Overhead Lighting',
      'Carbon Rackets & 3-Star Balls',
      'Non-Slip Sports Flooring',
    ],
    capacity: '2 Courts · Singles & Doubles',
    hourlyRate: '$14 / hr',
    rateNote: 'Per court · Paddles provided',
    image: '/images/table-tennis.jpg',
    imageAlt: 'Table tennis rackets and an orange ball resting on a dark court surface',
  },
  {
    id: 'carrom',
    index: '06',
    name: 'Carrom & Social Boards',
    shortName: 'Carrom',
    category: 'Table & Board',
    headline: 'Hardwood tournament boards for generations at one table.',
    description:
      'Four heavy tournament rosewood carrom tables kept finely powdered for crisp rebounds, paired with warm booth seating where families and friends settle in for hours.',
    specs: [
      'Tournament Rosewood Frames',
      'Precision Acrylic Strikers',
      'Smooth Micro-Fine Powder',
      'Warm Booth Lighting',
    ],
    capacity: '4 Boards · 2 to 4 Players',
    hourlyRate: '$10 / hr',
    rateNote: 'Per board · Family favorite',
    image: '/images/carrom-board.jpg',
    imageAlt: 'Player taking aim at a hardwood carrom board under a warm brass pendant lamp',
  },
];

export const HERO_TUNNEL_MEDIA = [
  {
    id: 'tunnel-pc',
    label: '01 · PC ARENA',
    src: '/images/pc-arena.jpg',
    alt: 'Dark PC gaming bay with glowing displays',
  },
  {
    id: 'tunnel-snooker',
    label: '03 · SNOOKER',
    src: '/images/snooker-hall.jpg',
    alt: 'Tournament snooker table under pendant lighting',
  },
  {
    id: 'tunnel-ps5',
    label: '02 · PS5 LOUNGE',
    src: '/images/ps5-lounge.jpg',
    alt: 'PS5 console and controllers in lounge lighting',
  },
  {
    id: 'tunnel-pool',
    label: '04 · 8-BALL POOL',
    src: '/images/pool-table.jpg',
    alt: 'Pool player lining up a shot in a dimly lit room',
  },
  {
    id: 'tunnel-tt',
    label: '05 · TABLE TENNIS',
    src: '/images/table-tennis.jpg',
    alt: 'Indoor table tennis court',
  },
  {
    id: 'tunnel-carrom',
    label: '06 · CARROM',
    src: '/images/carrom-board.jpg',
    alt: 'Wooden carrom board with arranged coins',
  },
];

export const ATMOSPHERE_IMAGES = {
  manifestoLead: '/images/lounge-friends.jpg',
  manifestoDetail: '/images/controller-detail.jpg',
  socialBanner: '/images/lounge-friends.jpg',
};
