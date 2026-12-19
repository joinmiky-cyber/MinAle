export type CategoryId =
  | "cafes"
  | "traditional"
  | "modern"
  | "salons"
  | "gyms";

export type Place = {
  id: number;
  name: string;
  area: string;
  landmark: string;
  category: CategoryId;
  categoryLabel: string;
  rating: number;
  reviews: number;
  price: number;
  distanceKm: number;
  hours: string;
  open: boolean;
  payments: string[];
  taste: number;
  environment: number;
  service: number;
  rankLabel?: string;
  cover: string;
  photos: string[];
  blurb: string;
  pin: { x: number; y: number };
  mustTry?: boolean;
  deals: Deal[];
  dishes: string[];
  reviewsList: Review[];
};

export type Deal = {
  id: string;
  title: string;
  price: number;
  was: number;
  note: string;
  photo: string;
};

export type Review = {
  id: string;
  user: string;
  level: string;
  score: number;
  body: string;
  helpful: number;
  photos: string[];
};

export type Thread = {
  id: string;
  name: string;
  time: string;
  preview: string;
  messages: { from: "them" | "me"; text: string }[];
};

export const CATEGORIES: { id: CategoryId; letter: string; name: string }[] = [
  { id: "cafes", letter: "C", name: "Cafes" },
  { id: "traditional", letter: "T", name: "Traditional" },
  { id: "modern", letter: "M", name: "Modern" },
  { id: "salons", letter: "S", name: "Salons" },
  { id: "gyms", letter: "G", name: "Gyms" },
];

const img = {
  cafe: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=900&q=70",
  patio:
    "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=900&q=70",
  injera:
    "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=900&q=70",
  stew: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=900&q=70",
  coffee:
    "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=70",
  night:
    "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=70",
  salon:
    "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=900&q=70",
  gym: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=900&q=70",
};

export const PLACES: Place[] = [
  {
    id: 1,
    name: "Tomoca Coffee",
    area: "Piazza",
    landmark: "near St. George's Cathedral",
    category: "cafes",
    categoryLabel: "Cafe",
    rating: 4.8,
    reviews: 1420,
    price: 180,
    distanceKm: 1.2,
    hours: "Open until 21:00",
    open: true,
    payments: ["Telebirr", "Cash"],
    taste: 4.9,
    environment: 4.6,
    service: 4.7,
    rankLabel: "#1 Cafe · Piazza",
    cover: img.patio,
    photos: [img.patio, img.coffee, img.cafe],
    blurb: "Addis classic macchiato, roasted in-house since 1953.",
    pin: { x: 22, y: 28 },
    deals: [
      {
        id: "d1",
        title: "Macchiato + pastry set",
        price: 95,
        was: 140,
        note: "Telebirr · Refund anytime",
        photo: img.coffee,
      },
    ],
    dishes: ["Macchiato", "Italian roast", "Croissant"],
    reviewsList: [
      {
        id: "r1",
        user: "Hana M.",
        level: "Lv6 · Verified visit",
        score: 5,
        body: "Still the best macchiato in Piazza. Busy, loud, perfect.",
        helpful: 62,
        photos: [img.coffee, img.patio],
      },
    ],
  },
  {
    id: 2,
    name: "Kategna (Bole)",
    area: "Bole",
    landmark: "near Bole Atlas",
    category: "traditional",
    categoryLabel: "Traditional",
    rating: 4.6,
    reviews: 890,
    price: 420,
    distanceKm: 0.6,
    hours: "Open until 22:00",
    open: true,
    payments: ["Telebirr", "M-Pesa", "Cash"],
    taste: 4.7,
    environment: 4.5,
    service: 4.6,
    rankLabel: "#2 Traditional · Bole",
    cover: img.stew,
    photos: [img.stew, img.injera, img.night],
    blurb: "Kitfo, tibs, and a courtyard that fills up after work.",
    pin: { x: 62, y: 48 },
    mustTry: true,
    deals: [
      {
        id: "d2",
        title: "Family tibs set for 2",
        price: 699,
        was: 980,
        note: "Telebirr · Refund anytime",
        photo: img.injera,
      },
    ],
    dishes: ["Kitfo", "Tibs", "Shiro", "Injera platter"],
    reviewsList: [
      {
        id: "r2",
        user: "Sara T.",
        level: "Lv5 · Verified visit",
        score: 4.9,
        body: "Best kitfo outside of my auntie kitchen. Easy Telebirr payment.",
        helpful: 41,
        photos: [img.injera, img.patio, img.night],
      },
      {
        id: "r3",
        user: "Yonas K.",
        level: "Lv3 · Verified visit",
        score: 4.4,
        body: "Come early on Friday. Service is warm, parking is tight.",
        helpful: 18,
        photos: [img.stew],
      },
    ],
  },
  {
    id: 3,
    name: "Yod Abyssinia",
    area: "Bole",
    landmark: "Bole Road",
    category: "traditional",
    categoryLabel: "Traditional",
    rating: 4.7,
    reviews: 2100,
    price: 480,
    distanceKm: 1.8,
    hours: "Open until 23:30",
    open: true,
    payments: ["Telebirr", "Card", "Cash"],
    taste: 4.6,
    environment: 4.8,
    service: 4.5,
    rankLabel: "Must-try · Bole",
    cover: img.injera,
    photos: [img.injera, img.night, img.stew],
    blurb: "Dinner, coffee ceremony, and live music in one night.",
    pin: { x: 48, y: 62 },
    mustTry: true,
    deals: [
      {
        id: "d3",
        title: "Cultural night for 2",
        price: 890,
        was: 1200,
        note: "Includes coffee ceremony",
        photo: img.night,
      },
    ],
    dishes: ["Doro wat", "Beyaynetu", "Tej"],
    reviewsList: [
      {
        id: "r4",
        user: "Maya L.",
        level: "Lv4 · Verified visit",
        score: 4.7,
        body: "Touristy but the show is worth it. Book the earlier seating.",
        helpful: 33,
        photos: [img.night, img.injera],
      },
    ],
  },
  {
    id: 4,
    name: "Garden of Coffee",
    area: "Bole Atlas",
    landmark: "Atlas road",
    category: "cafes",
    categoryLabel: "Cafe",
    rating: 4.7,
    reviews: 650,
    price: 160,
    distanceKm: 0.9,
    hours: "Open until 20:00",
    open: true,
    payments: ["Telebirr", "CBE Birr"],
    taste: 4.8,
    environment: 4.7,
    service: 4.5,
    cover: img.coffee,
    photos: [img.coffee, img.cafe, img.patio],
    blurb: "Single-origin flights and a quiet garden table.",
    pin: { x: 74, y: 32 },
    deals: [
      {
        id: "d4",
        title: "Free trial macchiato set",
        price: 0,
        was: 120,
        note: "First visit · ETB 0",
        photo: img.coffee,
      },
    ],
    dishes: ["Yirgacheffe pour-over", "Macchiato", "Avocado toast"],
    reviewsList: [
      {
        id: "r5",
        user: "Liya A.",
        level: "Lv2",
        score: 4.8,
        body: "Quiet laptop-friendly corner and a serious espresso.",
        helpful: 21,
        photos: [img.coffee],
      },
    ],
  },
  {
    id: 5,
    name: "Lucy Lounge",
    area: "Bole",
    landmark: "near Edna Mall",
    category: "modern",
    categoryLabel: "Modern",
    rating: 4.4,
    reviews: 310,
    price: 520,
    distanceKm: 1.1,
    hours: "Open until 01:00",
    open: true,
    payments: ["Telebirr", "Card"],
    taste: 4.3,
    environment: 4.6,
    service: 4.2,
    cover: img.night,
    photos: [img.night, img.cafe, img.stew],
    blurb: "Late kitchen, cocktails, and a good balcony.",
    pin: { x: 30, y: 70 },
    deals: [
      {
        id: "d5",
        title: "Sunset cocktail for 2",
        price: 390,
        was: 540,
        note: "After 17:00",
        photo: img.night,
      },
    ],
    dishes: ["Burger", "Tibs pasta", "Espresso martini"],
    reviewsList: [
      {
        id: "r6",
        user: "Daniel P.",
        level: "Lv3 · Verified visit",
        score: 4.2,
        body: "Great balcony. Food is fine, drinks are the reason to come.",
        helpful: 9,
        photos: [img.night],
      },
    ],
  },
  {
    id: 6,
    name: "Sheba Cuts",
    area: "Kazanchis",
    landmark: "near UNECA",
    category: "salons",
    categoryLabel: "Salon",
    rating: 4.5,
    reviews: 188,
    price: 350,
    distanceKm: 2.4,
    hours: "Open until 19:30",
    open: true,
    payments: ["Telebirr", "Cash"],
    taste: 0,
    environment: 4.6,
    service: 4.7,
    cover: img.salon,
    photos: [img.salon, img.cafe],
    blurb: "Barber and salon, walk-ins until 6pm.",
    pin: { x: 18, y: 50 },
    deals: [
      {
        id: "d6",
        title: "Cut + beard combo",
        price: 280,
        was: 400,
        note: "Weekdays only",
        photo: img.salon,
      },
    ],
    dishes: [],
    reviewsList: [
      {
        id: "r7",
        user: "Abel G.",
        level: "Lv1 · Verified visit",
        score: 4.5,
        body: "On time and clean. Book morning slots.",
        helpful: 7,
        photos: [img.salon],
      },
    ],
  },
];

export const THREADS: Thread[] = [
  {
    id: "activity",
    name: "Activity",
    time: "23:11",
    preview: "Your review helped 12 people this week",
    messages: [
      {
        from: "them",
        text: "Your review of Kategna helped 12 people this week. Keep going — Lv4 is close.",
      },
    ],
  },
  {
    id: "kategna",
    name: "Kategna (Bole)",
    time: "Mon",
    preview: "Thanks for visiting — reply to your review?",
    messages: [
      {
        from: "them",
        text: "Thanks for visiting last Friday. Would you like us to reply to your review?",
      },
      { from: "me", text: "The kitfo was excellent. Please keep the courtyard seating." },
    ],
  },
  {
    id: "tomoca",
    name: "Tomoca Coffee",
    time: "Sun",
    preview: "Your voucher for macchiato set is ready",
    messages: [
      {
        from: "them",
        text: "Your macchiato set voucher is ready. Show the QR at the Piazza counter.",
      },
    ],
  },
  {
    id: "support",
    name: "MinAle Support",
    time: "04/12",
    preview: "Welcome to MinAle in Addis Ababa",
    messages: [
      {
        from: "them",
        text: "Welcome to MinAle. This demo uses sample places around Addis Ababa.",
      },
    ],
  },
];

export function formatKm(km: number) {
  return `${km.toFixed(1)} km`;
}

export function formatReviews(n: number) {
  if (n >= 1000) return `${(n / 1000).toFixed(1).replace(/\.0$/, "")}k`;
  return String(n);
}
