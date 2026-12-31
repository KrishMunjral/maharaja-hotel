export function assetUrl(path: string): string {
  return `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`;
}

export function formatINR(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}

export const SITE_URL =
  (import.meta.env.VITE_SITE_URL as string | undefined)?.replace(/\/$/, '') ||
  'https://mymaharajahotel.com/sgnr';

const RAW_WHATSAPP = (import.meta.env.VITE_WHATSAPP_NUMBER as string | undefined) || '';
export const VERIFIED_WHATSAPP_DIGITS = RAW_WHATSAPP.replace(/\D/g, '');

export const HOTEL = {
  name: 'Maharaja Hotel',
  nameHindi: 'महाराजा होटल श्रीगंगानगर',
  group: 'Maharaja Group of Hotels',
  tagline: 'Suratgarh Road · Sri Ganganagar, Rajasthan',
  streetAddress: 'Suratgarh Road, Hardeep Colony',
  landmarkNote: 'NH 62, near Shiv Circle & Nishan Singh Petrol Pump',
  city: 'Sri Ganganagar',
  state: 'Rajasthan',
  postalCode: '335001',
  country: 'India',
  fullAddress: 'Suratgarh Road, Hardeep Colony, Sri Ganganagar, Rajasthan 335001, India',
  plusCode: 'WV4G+X2 Sri Ganganagar, Rajasthan',
  coordinates: {
    lat: 29.9074206,
    lng: 73.8750729,
  },
  phoneDisplay: '0154 401 5955',
  phoneIntl: '+91 154 401 5955',
  phoneHref: 'tel:+911544015955',
  legacyPhones: [
    { label: 'Front Desk (Legacy)', display: '0154 246 2955', href: 'tel:+911542462955' },
    { label: 'Reservations (Legacy)', display: '0154 246 3955', href: 'tel:+911542463955' },
  ],
  email: 'maharajahotelsgnr@gmail.com',
  emailStatus: 'Listed on official Sri Ganganagar subsite — confirm active inbox before launch',
  googleMapsUrl: 'https://maps.app.goo.gl/7afLxL2B7GhbSv7m6',
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=29.9074206,73.8750729+(Maharaja+Hotel+Sri+Ganganagar)&t=&z=16&ie=UTF8&iwloc=B&output=embed',
  mapsDirectionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=29.9074206,73.8750729&destination_place_id=ChIJ8dI14jy1FzkRqTw9eGDUZP0',
  officialSubsiteUrl: 'https://mymaharajahotel.com/sgnr/',
  googleRating: {
    score: '4.1',
    reviewCount: '1,476',
    classification: '2-star hotel',
    snapshotDate: 'December 2026',
  },
  checkInPolicyNote:
    'Please confirm check-in, check-out, and early arrival arrangements directly with reception when booking.',
  extraPersonRate: 600,
  whatsappPendingNote: 'Call 0154 401 5955 or use the reservation inquiry form.',
} as const;

export const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/rooms', label: 'Rooms' },
  { to: '/dining', label: 'Dining' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/facilities', label: 'Facilities' },
  { to: '/location', label: 'Location' },
  { to: '/contact', label: 'Contact' },
] as const;

export const LEGAL_LINKS = [
  { to: '/faq', label: 'FAQ' },
  { to: '/privacy', label: 'Privacy & Security' },
] as const;

export interface RoomPhoto {
  src: string;
  alt: string;
  label: string;
}

export interface RoomCategory {
  id: string;
  code: string;
  name: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  photos: RoomPhoto[];
  description: string;
  highlights: string[];
  occupancyNote: string;
  priceSingle: number;
  priceDouble: number;
  tariffNote: string;
  objectPosition?: string;
}

export const ROOM_CATEGORIES: RoomCategory[] = [
  {
    id: 'maharaja-suite',
    code: '01',
    name: 'Maharaja Suite',
    subtitle: 'Connecting Suite with Sitting Area',
    image: assetUrl('images/room-suite-lounge.webp'),
    imageAlt:
      'Maharaja Suite featuring a frosted glass partition between the king bedroom and private sitting lounge',
    photos: [
      {
        src: assetUrl('images/room-suite-lounge.webp'),
        alt: 'Maharaja Suite frosted glass partition linking the king bedroom and private sitting lounge',
        label: 'Suite & Lounge',
      },
      {
        src: assetUrl('images/room-suite-king.webp'),
        alt: 'Maharaja Suite king bed with crisp white linens, crimson runner, and paneled headboard',
        label: 'King Bed',
      },
      {
        src: assetUrl('images/room-suite-modern.webp'),
        alt: 'Maharaja Suite alternate view with charcoal tufted headboard and timber louver partition',
        label: 'Partition View',
      },
      {
        src: assetUrl('images/room-bathroom.webp'),
        alt: 'Modern tiled en-suite bathroom with glass walk-in shower and vanity mirror',
        label: 'En-Suite Bath',
      },
    ],
    description:
      'Our flagship suite pairs a warm wood-paneled sleeping area with a partitioned sitting and work vestibule. Designed for extended business stays and families who appreciate generous separation and quiet comfort.',
    highlights: [
      'Air conditioning',
      'Separate sitting / lounge area',
      'Executive work desk',
      'Flat-screen TV',
      'Minibar & tea/coffee maker',
      'Free Wi-Fi',
      'En-suite bathroom',
      '24/7 room service',
    ],
    occupancyNote: 'Single / Double occupancy · Extra person ₹600/night',
    priceSingle: 3575,
    priceDouble: 3950,
    tariffNote: '₹3,575 single · ₹3,950 double / night',
  },
  {
    id: 'super-deluxe',
    code: '02',
    name: 'Super Deluxe Room',
    subtitle: 'Spacious Double Room with Armchair Lounge',
    image: assetUrl('images/room-super-deluxe.webp'),
    imageAlt:
      'Super Deluxe room featuring crisp white linen with deep burgundy runner, tufted leather headboard, two high-back armchairs, and beamed ceiling lighting',
    photos: [
      {
        src: assetUrl('images/room-super-deluxe.webp'),
        alt: 'Super Deluxe room with twin lounge armchairs, burgundy runner, and wood flooring',
        label: 'Lounge View',
      },
      {
        src: assetUrl('images/room-super-deluxe-bed.webp'),
        alt: 'Super Deluxe king bed angle with flat-screen TV, bedside table, and wardrobe',
        label: 'King Bed & TV',
      },
      {
        src: assetUrl('images/room-super-deluxe-alt.webp'),
        alt: 'Super Deluxe room showing window blind, recessed ceiling beams, and warm lighting',
        label: 'Interior View',
      },
      {
        src: assetUrl('images/room-bathroom.webp'),
        alt: 'Modern tiled en-suite bathroom with glass walk-in shower and vanity mirror',
        label: 'En-Suite Bath',
      },
    ],
    description:
      'A bright, generously proportioned room finished in dark walnut flooring, crisp linens accented in deep burgundy, twin lounge armchairs with ottoman, and warm recessed ceiling beams for relaxed evenings.',
    highlights: [
      'Air conditioning',
      'Twin lounge armchairs & table',
      'Executive work desk',
      'Flat-screen TV',
      'Minibar & tea/coffee maker',
      'Free Wi-Fi',
      'Attached bathroom',
      'Laundry service access',
    ],
    occupancyNote: 'Single / Double occupancy · Extra person ₹600/night',
    priceSingle: 3475,
    priceDouble: 3850,
    tariffNote: '₹3,475 single · ₹3,850 double / night',
  },
  {
    id: 'deluxe',
    code: '03',
    name: 'Deluxe Room',
    subtitle: 'Comfortable Business & Family Stay',
    image: assetUrl('images/room-deluxe-king.webp'),
    imageAlt:
      'Deluxe King Room with tufted charcoal headboard, crisp white linens, walnut floor, roller blind, and armchair seating',
    photos: [
      {
        src: assetUrl('images/room-deluxe-king.webp'),
        alt: 'Deluxe King Room with tufted charcoal headboard, crisp white linens, and seating corner',
        label: 'King Bed',
      },
      {
        src: assetUrl('images/room-deluxe-twin.webp'),
        alt: 'Deluxe Twin Room with two crisp twin beds, tufted headboards, and lounge chairs',
        label: 'Twin Beds',
      },
      {
        src: assetUrl('images/room-deluxe-warm.webp'),
        alt: 'Warm golden twin room with patterned wall and comfortable side table',
        label: 'Warm Twin',
      },
      {
        src: assetUrl('images/room-bathroom.webp'),
        alt: 'Modern tiled en-suite bathroom with glass walk-in shower and vanity mirror',
        label: 'En-Suite Bath',
      },
    ],
    description:
      'Well-appointed rooms tailored for overnight travelers and visiting professionals arriving along Suratgarh Road (NH 62). Every stay includes air conditioning, Wi-Fi, flat-screen entertainment, in-room refreshments, and round-the-clock service.',
    highlights: [
      'Air conditioning',
      'Free Wi-Fi',
      'Flat-screen TV',
      'In-room minibar cabinet',
      'Tea & coffee maker',
      'En-suite bathroom',
      'Daily housekeeping',
      '24/7 room service',
    ],
    occupancyNote: 'Single / Double occupancy · Extra person ₹600/night',
    priceSingle: 2875,
    priceDouble: 3350,
    tariffNote: '₹2,875 single · ₹3,350 double / night',
    objectPosition: 'object-center',
  },
];

export type GalleryCategory = 'Exterior' | 'Rooms' | 'Restaurant' | 'Madira Bar' | 'Interiors';

export interface GalleryItem {
  id: string;
  title: string;
  category: GalleryCategory;
  src: string;
  alt: string;
  width: number;
  height: number;
  sourceLabel: string;
  featured?: boolean;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'suite-lounge',
    title: 'Maharaja Suite — Sitting Lounge & Bedroom',
    category: 'Rooms',
    src: assetUrl('images/room-suite-lounge.webp'),
    alt: 'Maharaja Suite frosted glass partition linking the king bedroom and private sitting lounge',
    width: 1000,
    height: 667,
    sourceLabel: '',
    featured: true,
  },
  {
    id: 'deluxe-king',
    title: 'Deluxe Room — King Bed',
    category: 'Rooms',
    src: assetUrl('images/room-deluxe-king.webp'),
    alt: 'Deluxe King Room with tufted charcoal headboard, crisp white linens, and seating corner',
    width: 1000,
    height: 562,
    sourceLabel: '',
    featured: true,
  },
  {
    id: 'deluxe-twin',
    title: 'Deluxe Room — Twin Beds',
    category: 'Rooms',
    src: assetUrl('images/room-deluxe-twin.webp'),
    alt: 'Deluxe Twin Room with two crisp twin beds, tufted headboards, and lounge chairs',
    width: 1000,
    height: 562,
    sourceLabel: '',
  },
  {
    id: 'suite-modern',
    title: 'Maharaja Suite — Louvered Partition View',
    category: 'Rooms',
    src: assetUrl('images/room-suite-modern.webp'),
    alt: 'Partitioned suite bedroom with charcoal leather headboard, walnut timber louvers, white linens, and study area',
    width: 1200,
    height: 675,
    sourceLabel: 'Google Maps listing photo · clearance pending',
    featured: true,
  },
  {
    id: 'restaurant-hall',
    title: 'In-House Restaurant — Jali & Burgundy Booths',
    category: 'Restaurant',
    src: assetUrl('images/restaurant-hall.webp'),
    alt: 'Main dining hall with burgundy velvet booths, crisp carved white jali screens, and sculptural crescent ceiling cove',
    width: 1024,
    height: 683,
    sourceLabel: 'Google Maps listing photo · clearance pending',
    featured: true,
  },
  {
    id: 'exterior-elevation',
    title: 'Building Facade — Suratgarh Road',
    category: 'Exterior',
    src: assetUrl('images/exterior-elevation.webp'),
    alt: 'Front elevation of Maharaja Hotel Sri Ganganagar showing stone cladding, glass atrium, crown lettering, entrance ramps, and bar doorway',
    width: 960,
    height: 1137,
    sourceLabel: 'Google Maps listing photo · clearance pending',
    featured: true,
  },
  {
    id: 'super-deluxe',
    title: 'Super Deluxe Room — Lounge & Bedding',
    category: 'Rooms',
    src: assetUrl('images/room-super-deluxe.webp'),
    alt: 'Super Deluxe bedroom with burgundy bed runner, twin lounge armchairs, warm wood flooring, and recessed ceiling beams',
    width: 1200,
    height: 800,
    sourceLabel: 'Google Maps listing photo · clearance pending',
    featured: true,
  },
  {
    id: 'madira-bar-counter',
    title: 'Madira Bar — Illuminated Counter',
    category: 'Madira Bar',
    src: assetUrl('images/madira-bar-counter.webp'),
    alt: 'Madira Bar counter illuminated in warm crimson with curved seating and dark wood finishes',
    width: 960,
    height: 500,
    sourceLabel: 'Official SGNR website archive',
    featured: true,
  },
  {
    id: 'restaurant-booth',
    title: 'Private Group & Family Dining Booth',
    category: 'Restaurant',
    src: assetUrl('images/restaurant-booth.webp'),
    alt: 'Private dining alcove lined with espresso leatherette banquettes and a gold-toned table runner',
    width: 1100,
    height: 733,
    sourceLabel: 'Google Maps listing photo · clearance pending',
  },
  {
    id: 'exterior-daylight',
    title: 'Afternoon Arrival — NH 62 Facade',
    category: 'Exterior',
    src: assetUrl('images/exterior-facade.webp'),
    alt: 'Daylight angle of Maharaja Hotel Sri Ganganagar granite and glass facade with Bar entrance signage',
    width: 1100,
    height: 792,
    sourceLabel: 'Google Maps listing photo · clearance pending',
  },
  {
    id: 'restaurant-classic',
    title: 'Restaurant Dining Floor — Warm Lighting',
    category: 'Restaurant',
    src: assetUrl('images/restaurant-classic.webp'),
    alt: 'Dining hall interior with warm cove illumination, white tablecloths, and raised booth seating',
    width: 960,
    height: 500,
    sourceLabel: 'Official SGNR website archive',
  },
  {
    id: 'madira-bar-lounge',
    title: 'Madira Bar — Seating Lounge',
    category: 'Madira Bar',
    src: assetUrl('images/madira-bar-lounge.webp'),
    alt: 'Round dark wood bar tables with curved armchairs and amber backlit wall panels inside Madira Bar',
    width: 1100,
    height: 733,
    sourceLabel: 'Google Maps listing photo · clearance pending',
  },
  {
    id: 'minibar-cabinetry',
    title: 'In-Room Refreshment & Tea Station',
    category: 'Interiors',
    src: assetUrl('images/room-minibar-detail.webp'),
    alt: 'Built-in walnut cabinetry with compact minibar refrigerator and tea and coffee maker inside a guest room',
    width: 900,
    height: 1023,
    sourceLabel: 'Google Maps listing photo · clearance pending',
  },
];

export interface FacilityCategory {
  id: string;
  title: string;
  subtitle: string;
  items: {
    name: string;
    detail: string;
    source: 'Google Maps & Official Site' | 'Google Maps' | 'Official SGNR Site';
  }[];
}

export const VERIFIED_FACILITY_CATEGORIES: FacilityCategory[] = [
  {
    id: 'in-room',
    title: 'In-Room Comfort',
    subtitle: 'Essential conveniences inside guest rooms',
    items: [
      {
        name: 'Air Conditioning',
        detail: 'Climate-controlled guest rooms throughout the property.',
        source: 'Google Maps & Official Site',
      },
      {
        name: 'Free Wi-Fi',
        detail: 'Wireless internet access for guests during their stay.',
        source: 'Google Maps & Official Site',
      },
      {
        name: 'Flat-Screen TV',
        detail: 'In-room television entertainment for a relaxing stay.',
        source: 'Google Maps & Official Site',
      },
      {
        name: 'Minibar & Tea / Coffee Maker',
        detail: 'In-room refreshment station with compact cooler and kettle.',
        source: 'Google Maps & Official Site',
      },
      {
        name: 'Executive Work Desk',
        detail: 'Dedicated desk seating suited for business travelers.',
        source: 'Official SGNR Site',
      },
      {
        name: 'En-Suite Bathroom',
        detail: 'Attached private washroom with hot water and essentials.',
        source: 'Google Maps & Official Site',
      },
      {
        name: 'Sound-Proof Windows',
        detail: 'Quiet, insulated windows for restful nights off NH 62.',
        source: 'Official SGNR Site',
      },
    ],
  },
  {
    id: 'dining-lounge',
    title: 'Dining & Lounge',
    subtitle: 'Food and beverage spaces on the premises',
    items: [
      {
        name: 'In-House Restaurant',
        detail: 'Full-service dining room with family booth and main hall seating.',
        source: 'Google Maps & Official Site',
      },
      {
        name: 'Madira Bar',
        detail: 'Dedicated on-site bar and lounge accessible from the front facade.',
        source: 'Google Maps & Official Site',
      },
      {
        name: 'Free Breakfast',
        detail: 'Complimentary breakfast options; confirm inclusions with your room plan.',
        source: 'Google Maps',
      },
      {
        name: '24/7 Room Service',
        detail: 'Round-the-clock in-room dining delivery for hotel guests.',
        source: 'Google Maps & Official Site',
      },
    ],
  },
  {
    id: 'services',
    title: 'Guest Services',
    subtitle: 'Day-to-day operational support',
    items: [
      {
        name: 'Laundry Service',
        detail: 'Same-day laundry support arranged through the front desk.',
        source: 'Google Maps & Official Site',
      },
      {
        name: '100% Power Backup',
        detail: 'Uninterrupted power backup across rooms and common spaces.',
        source: 'Official SGNR Site',
      },
      {
        name: 'Daily Newspaper',
        detail: 'Morning newspapers available for resident guests.',
        source: 'Official SGNR Site',
      },
    ],
  },
  {
    id: 'access-parking',
    title: 'Parking & Accessibility',
    subtitle: 'Arrival ease along NH 62',
    items: [
      {
        name: 'Free Parking',
        detail: 'Complimentary guest parking right at the property.',
        source: 'Google Maps',
      },
      {
        name: 'Wheelchair-Accessible Entrance',
        detail: 'Convenient ramp access at the front entrance steps.',
        source: 'Google Maps',
      },
      {
        name: 'Child-Friendly Stay',
        detail: 'Welcoming for families traveling with children.',
        source: 'Google Maps',
      },
    ],
  },
];

export const UNAVAILABLE_AMENITIES = [
  'Swimming Pool',
  'Pet-Friendly Accommodation',
  'Airport Shuttle',
  'Smoke-Free Property',
] as const;

export const PENDING_VERIFICATION_ITEMS = [
  {
    item: 'Fitness Centre / Gym',
    note: 'Google Maps editorial summary mentions a gym, while the structured About tab marks Fitness centre unavailable. Confirm directly before advertising.',
  },
  {
    item: 'Party Hall / Kitty Hall',
    note: 'Appears on an exterior side signboard photographed on Google Maps; not documented on the official Sri Ganganagar webpage or Maps amenities.',
  },
  {
    item: 'Check-in / Check-out Hours',
    note: 'Official subsite states 1:00 PM / 11:00 AM, Google Maps shows 12:00 AM / 12:00 AM, and OTAs display 12:00 PM–2:00 PM / 12:00 PM.',
  },
  {
    item: 'Live Room Tariffs & Room Count',
    note: 'Legacy official subsite lists 28 rooms and rack rates of ₹2,875–₹3,950; confirm current seasonal pricing directly with the front desk.',
  },
  {
    item: 'Restaurant & Bar Hours + Menu',
    note: 'Current official dining hours, bar menu, and vegetarian/non-vegetarian offerings should be supplied by hotel management before publishing.',
  },
  {
    item: 'Official WhatsApp & Active Email',
    note: 'Confirm whether maharajahotelsgnr@gmail.com is actively monitored and provide an official WhatsApp Business number if desired.',
  },
] as const;

export const NEARBY_LANDMARKS = [
  {
    name: 'Suratgarh Road (NH 62)',
    distance: 'Direct access',
    detail: 'Situated directly off the main highway corridor connecting Sri Ganganagar and Suratgarh.',
  },
  {
    name: 'Shiv Circle (Shiv Chowk)',
    distance: 'Immediate vicinity',
    detail: 'Prominent city junction just north along Suratgarh Road, making arrival straightforward by cab or car.',
  },
  {
    name: 'Gauri Shankar Mandir',
    distance: '9-min walk',
    detail: 'Historic Hindu temple dedicated to Lord Shiva in the nearby neighborhood.',
  },
  {
    name: 'Sri Ganganagar Junction Railway Station',
    distance: '3 km',
    detail: 'Primary rail hub serving Sri Ganganagar, a short drive from the hotel.',
  },
] as const;
