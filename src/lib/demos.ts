export interface DemoRoomTier {
  name: string;
  occupancy: string;
  price: string;
  deposit: string;
  availableBeds: number;
  features: string[];
}

export type DemoLayoutVariant = "clean-white" | "bold-hero" | "editorial" | "bulletin-board";
export type DemoFontStyle = "sans" | "serif" | "mono";

export interface DemoBoardItem {
  badge: string;
  text: string;
}

export interface DemoSiteConfig {
  slug: string;
  brandName: string;
  emoji: string;
  caption: string;
  funQuote: string;
  tagline: string;
  pgType:
    | "Co-ed / Coliving"
    | "Girls PG"
    | "Boys PG"
    | "Luxury Studio"
    | "Student Campus"
    | "Budget PG";
  tierTag: "Clean & Budget" | "Modern" | "Campus" | "Editorial";
  layoutVariant: DemoLayoutVariant;
  fontStyle: DemoFontStyle;
  city: string;
  locality: string;
  address: string;
  phone: string;
  heroImage: string;
  galleryImages: string[];
  accentBg: string;
  accentText: string;
  accentBorder: string;
  accentSoftBg: string;
  heroGradient: string;
  boardTitle: string;
  boardItems: DemoBoardItem[];
  rooms: DemoRoomTier[];
  amenities: { title: string; detail: string }[];
  mealPlan: { meal: string; timing: string; items: string }[];
  nearby: { place: string; distance: string }[];
  rules: string[];
  testimonials: { name: string; role: string; quote: string }[];
}

export const DEMO_SITES: Record<string, DemoSiteConfig> = {
  "urban-nest-coliving": {
    slug: "urban-nest-coliving",
    brandName: "UrbanNest Coliving",
    emoji: "🏙️",
    caption: "Plug-and-play tech coliving with rooftop desk pods",
    funQuote: "Where the Wi-Fi is faster than your Monday morning standup ☕⚡",
    tagline: "Designer Coliving Steps Away from Indiranagar Metro & Tech Parks",
    pgType: "Co-ed / Coliving",
    tierTag: "Modern",
    layoutVariant: "bold-hero",
    fontStyle: "sans",
    city: "Bengaluru",
    locality: "Indiranagar 100ft Road",
    address: "42, 14th Main Road, HAL 2nd Stage, Indiranagar, Bengaluru 560038",
    phone: "+91 98450 11223",
    heroImage:
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1400&q=80",
    galleryImages: [
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80",
    ],
    accentBg: "bg-indigo-600",
    accentText: "text-indigo-600",
    accentBorder: "border-indigo-200",
    accentSoftBg: "bg-indigo-50",
    heroGradient: "from-slate-950 via-indigo-950 to-slate-900",
    boardTitle: "📌 Coliving Community Board",
    boardItems: [
      { badge: "FRI 7 PM", text: "Rooftop Chai & Board Games Mixer on Terrace B" },
      { badge: "FIBER", text: "300 Mbps ACT + Airtel Dual-ISP Backup Active" },
      { badge: "VACANCY", text: "3 Private Executive Rooms open for 1st of next month" },
    ],
    rooms: [
      {
        name: "Private Executive Room",
        occupancy: "Single Occupancy",
        price: "₹21,000 / mo",
        deposit: "1 Month Deposit",
        availableBeds: 3,
        features: ["Queen bed & orthopedic mattress", "Dedicated work desk", "Attached balcony", "Smart TV & AC"],
      },
      {
        name: "Twin Coliving Suite",
        occupancy: "Double Sharing",
        price: "₹12,500 / mo",
        deposit: "1 Month Deposit",
        availableBeds: 6,
        features: ["Individual wardrobes", "300 Mbps dual-band Wi-Fi", "Attached washroom", "Daily housekeeping"],
      },
      {
        name: "Compact Studio Pod",
        occupancy: "Private Studio",
        price: "₹24,500 / mo",
        deposit: "1 Month Deposit",
        availableBeds: 2,
        features: ["Private kitchenette", "Mini fridge & microwave", "Keycard access", "Complimentary gym"],
      },
    ],
    amenities: [
      { title: "300 Mbps Fiber + Backup", detail: "Dual-ISP mesh Wi-Fi built for remote engineering calls." },
      { title: "24/7 Co-Working Lounge", detail: "Ergonomic booths, monitor stands, and free filter coffee." },
      { title: "App-Controlled Laundry", detail: "Commercial washers and dryers on every alternate floor." },
      { title: "Biometric + CCTV Security", detail: "24/7 guard desk with smartphone visitor approval." },
    ],
    mealPlan: [
      { meal: "Breakfast", timing: "7:30 AM – 10:00 AM", items: "Idli/Dosa, Poha, Eggs to order, Oats & Filter Coffee" },
      { meal: "Dinner", timing: "7:45 PM – 10:15 PM", items: "Phulka, Dal Tadka, Paneer/Chicken curry, Rice & Salad" },
      { meal: "Weekend Brunch", timing: "9:00 AM – 11:30 AM", items: "Chole Bhature / Masala Dosa specials + Fresh Juice" },
    ],
    nearby: [
      { place: "Indiranagar Metro Station", distance: "450 m (5 min walk)" },
      { place: "Bagmane Tech Park", distance: "3.2 km (12 min)" },
      { place: "CMH Road Cafes & Gyms", distance: "300 m" },
    ],
    rules: [
      "Zero curfew — 24/7 smart keycard entry for residents",
      "Day visitors permitted in lounge from 9 AM to 9 PM",
      "1-month notice period with instant deposit refund policy",
    ],
    testimonials: [
      {
        name: "Karthik Nair",
        role: "Product Engineer, Indiranagar",
        quote: "Moved to Bengaluru and booked a bed straight from the website. Wi-Fi never drops during standups.",
      },
    ],
  },

  "serene-stays-girls": {
    slug: "serene-stays-girls",
    brandName: "SereneStays Girls PG",
    emoji: "🌸",
    caption: "Safe, parent-approved residence with warm home kitchens",
    funQuote: "Home-cooked rotis so good you will forget food delivery apps exist 🍲✨",
    tagline: "Safe, Homely & Parent-Trusted Women's Residence in Kothrud",
    pgType: "Girls PG",
    tierTag: "Editorial",
    layoutVariant: "editorial",
    fontStyle: "serif",
    city: "Pune",
    locality: "Kothrud, Paud Road",
    address: "18, Ideal Colony, Paud Road, Kothrud, Pune 411038",
    phone: "+91 98220 44556",
    heroImage:
      "https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=1400&q=80",
    galleryImages: [
      "https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=900&q=80",
    ],
    accentBg: "bg-rose-600",
    accentText: "text-rose-600",
    accentBorder: "border-rose-200",
    accentSoftBg: "bg-rose-50",
    heroGradient: "from-rose-950 via-slate-900 to-purple-950",
    boardTitle: "🌸 House & Safety Bulletin",
    boardItems: [
      { badge: "WARDEN", text: "24/7 Lady Warden Smt. Kavita Tai available on Ground Floor" },
      { badge: "SUNDAY", text: "Special Puran Poli & Masala Chaas Lunch Menu this Sunday" },
      { badge: "EXAM WEEK", text: "AC Reading Hall open until 1:00 AM with hot ginger tea" },
    ],
    rooms: [
      {
        name: "Single Comfort Room",
        occupancy: "Single Occupancy",
        price: "₹13,500 / mo",
        deposit: "₹15,000 Refundable",
        availableBeds: 2,
        features: ["Private study table & bookshelf", "Attached bathroom with geyser", "Full-length mirror", "Balcony view"],
      },
      {
        name: "Twin Sharing Suite",
        occupancy: "Double Sharing",
        price: "₹9,500 / mo",
        deposit: "₹10,000 Refundable",
        availableBeds: 5,
        features: ["2 separate wooden beds", "Lockable storage cabinets", "RO water dispenser on floor", "3 home-cooked meals"],
      },
      {
        name: "Triple Budget Room",
        occupancy: "Triple Sharing",
        price: "₹7,800 / mo",
        deposit: "₹8,000 Refundable",
        availableBeds: 7,
        features: ["Spacious ventilated layout", "Study lamps for each bed", "Daily room cleaning", "Included laundry"],
      },
    ],
    amenities: [
      { title: "24/7 Lady Warden On-Site", detail: "Dedicated female warden and biometric entry gate with parent SMS alerts." },
      { title: "Pure Veg Home Kitchen", detail: "Freshly prepared Maharashtrian & North Indian meals with zero soda." },
      { title: "Quiet Reading Lounge", detail: "Air-conditioned study space open until midnight during exams." },
      { title: "Doctor on Call & First Aid", detail: "Tie-up with Sahyadri Hospital just 600 meters away." },
    ],
    mealPlan: [
      { meal: "Breakfast", timing: "7:30 AM – 9:30 AM", items: "Upma, Sabudana Khichdi, Paratha, Milk & Tea" },
      { meal: "Lunch / Tiffin", timing: "12:00 PM – 2:00 PM", items: "Chapati, 2 Sabzis, Dal, Rice & Curd" },
      { meal: "Dinner", timing: "7:30 PM – 9:45 PM", items: "Bhakri/Roti, Veg Pulao, Paneer special twice a week" },
    ],
    nearby: [
      { place: "MIT-WPU University", distance: "700 m (8 min walk)" },
      { place: "Ideal Colony Metro", distance: "350 m" },
      { place: "Karve Statue Market", distance: "500 m" },
    ],
    rules: [
      "Only female residents and verified female guests in rooms",
      "Parents may visit common lounge anytime between 9 AM – 8 PM",
      "Entry curfew 10:30 PM (late passes via parent approval)",
    ],
    testimonials: [
      {
        name: "Mrs. Sunita Joshi (Parent)",
        role: "Mother of 2nd Year Student",
        quote: "The biometric alerts and lady warden gave our family complete peace of mind from day one.",
      },
    ],
  },

  "metro-scholars-boys": {
    slug: "metro-scholars-boys",
    brandName: "MetroScholars Boys Hostel",
    emoji: "📚",
    caption: "Exam-prep hostel with 24/7 library & metro proximity",
    funQuote: "Sleep, study, chai, repeat — your UPSC & college basecamp 📖☕",
    tagline: "Focused Student & Exam-Prep Boys Hostel in Mukherjee Nagar",
    pgType: "Boys PG",
    tierTag: "Campus",
    layoutVariant: "bulletin-board",
    fontStyle: "mono",
    city: "Delhi",
    locality: "Mukherjee Nagar",
    address: "B-14, Batra Cinema Road, Mukherjee Nagar, New Delhi 110009",
    phone: "+91 98110 77889",
    heroImage:
      "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=1400&q=80",
    galleryImages: [
      "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=900&q=80",
    ],
    accentBg: "bg-blue-600",
    accentText: "text-blue-600",
    accentBorder: "border-blue-200",
    accentSoftBg: "bg-blue-50",
    heroGradient: "from-slate-950 via-blue-950 to-slate-900",
    boardTitle: "📌 Scholars Notice Board",
    boardItems: [
      { badge: "LIBRARY", text: "60-seat Silent Reading Hall open 24x7 with backup UPS" },
      { badge: "NEWSPAPER", text: "The Hindu, Indian Express & Economic Times on Floor 1 desk at 6 AM" },
      { badge: "CHAI TIME", text: "Hot Adrak Chai & Samosa/Biscuits served daily at 5:15 PM" },
    ],
    rooms: [
      {
        name: "Silent Single Cabin",
        occupancy: "Single Occupancy",
        price: "₹14,500 / mo",
        deposit: "1 Month Deposit",
        availableBeds: 4,
        features: ["Sound-insulated study desk", "AC + Power backup", "Bookshelf & pinboard", "High-speed LAN + Wi-Fi"],
      },
      {
        name: "Scholar Double Room",
        occupancy: "Double Sharing",
        price: "₹9,500 / mo",
        deposit: "1 Month Deposit",
        availableBeds: 9,
        features: ["Twin ergonomic chairs", "Individual reading lamps", "4 meals daily included", "Weekly bedsheet change"],
      },
      {
        name: "Economy Triple Room",
        occupancy: "Triple Sharing",
        price: "₹7,500 / mo",
        deposit: "1 Month Deposit",
        availableBeds: 11,
        features: ["Cooler / AC options", "Lockable steel almirahs", "RO cold & hot water", "24/7 Library access"],
      },
    ],
    amenities: [
      { title: "24/7 Silent Library Hall", detail: "60-seat air-conditioned reading hall reserved exclusively for hostelers." },
      { title: "Full Power Backup", detail: "Zero interruption for online test series and lectures." },
      { title: "4-Time Hygienic Mess", detail: "Breakfast, lunch, evening chai-snacks, and nutritious dinner." },
      { title: "5 Min to GTB Nagar Metro", detail: "Walkable to all major UPSC & SSC coaching institutes." },
    ],
    mealPlan: [
      { meal: "Breakfast", timing: "7:00 AM – 9:30 AM", items: "Aloo Paratha, Daliya, Bread-Butter, Chai" },
      { meal: "Lunch", timing: "12:30 PM – 2:30 PM", items: "Rajma/Chole, Rice, Roti, Seasonal Sabzi, Salad" },
      { meal: "Dinner", timing: "8:00 PM – 10:00 PM", items: "Dal Makhani, Roti, Rice, Egg/Paneer special 3x week" },
    ],
    nearby: [
      { place: "GTB Nagar Metro Gate 3", distance: "600 m" },
      { place: "Coaching Hubs", distance: "250 m" },
      { place: "Delhi University North Campus", distance: "1.8 km" },
    ],
    rules: [
      "Strict quiet hours in study floor and corridors after 10 PM",
      "No outside guests inside sleeping quarters",
      "Transparent electricity meter billing for AC usage",
    ],
    testimonials: [
      {
        name: "Aditya Tiwari",
        role: "UPSC Aspirant",
        quote: "Having an in-house 24/7 reading hall saved me ₹2,500/month on outside library fees.",
      },
    ],
  },

  "luxe-havens-studio": {
    slug: "luxe-havens-studio",
    brandName: "LuxeHavens Studio",
    emoji: "✨",
    caption: "Boutique serviced studio suites for tech leads & founders",
    funQuote: "Hotel-grade fresh sheets without hotel-grade bills 🛎️🥂",
    tagline: "Serviced Executive PG Suites in Hitech City, Hyderabad",
    pgType: "Luxury Studio",
    tierTag: "Editorial",
    layoutVariant: "editorial",
    fontStyle: "serif",
    city: "Hyderabad",
    locality: "Madhapur, Hitech City",
    address: "Plot 88, Cyber Hills Colony, Madhapur, Hyderabad 500081",
    phone: "+91 98490 33445",
    heroImage:
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1400&q=80",
    galleryImages: [
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80",
    ],
    accentBg: "bg-amber-600",
    accentText: "text-amber-600",
    accentBorder: "border-amber-200",
    accentSoftBg: "bg-amber-50",
    heroGradient: "from-stone-950 via-neutral-900 to-amber-950",
    boardTitle: "✨ Concierge Highlights",
    boardItems: [
      { badge: "GST READY", text: "Monthly GST invoices issued automatically for HR reimbursement" },
      { badge: "HOUSEKEEPING", text: "Daily linen turn-down and bi-weekly deep steam sanitization" },
      { badge: "EV BAY", text: "4 basement EV fast-charging slots free for studio residents" },
    ],
    rooms: [
      {
        name: "Signature King Studio",
        occupancy: "Private Studio",
        price: "₹28,000 / mo",
        deposit: "1.5 Months Deposit",
        availableBeds: 2,
        features: ["King-size bed + lounge sofa", "Private balcony & kitchenette", "43-inch Smart TV", "Basement EV parking"],
      },
      {
        name: "Executive Single Suite",
        occupancy: "Single Occupancy",
        price: "₹22,500 / mo",
        deposit: "1 Month Deposit",
        availableBeds: 4,
        features: ["Hotel-grade linen service", "In-room coffee maker", "500 Mbps dedicated Wi-Fi", "Daily housekeeping"],
      },
      {
        name: "Premium Twin Suite",
        occupancy: "Double Sharing",
        price: "₹16,500 / mo",
        deposit: "1 Month Deposit",
        availableBeds: 6,
        features: ["Partitioned privacy curtains", "Dual study desks", "Buffet breakfast & dinner", "Fitness studio access"],
      },
    ],
    amenities: [
      { title: "Rooftop Cafe & Fitness Club", detail: "Complimentary gym membership and sunset terrace dining." },
      { title: "Hotel-Style Housekeeping", detail: "Daily room refresh and bi-weekly fresh linen rotation." },
      { title: "Corporate Lease Ready", detail: "GST invoices provided for company accommodation reimbursements." },
      { title: "Smart Access & Concierge", detail: "Parcel locker desk, EV charging bays, and 24/7 support." },
    ],
    mealPlan: [
      { meal: "Buffet Breakfast", timing: "7:30 AM – 10:30 AM", items: "South Indian specials, Eggs, Toast, Fresh Fruit & Juice" },
      { meal: "Chef Dinner", timing: "7:30 PM – 10:30 PM", items: "Rotating multi-cuisine buffet with Millet & High-Protein options" },
    ],
    nearby: [
      { place: "Cyber Towers / Mindspace", distance: "1.4 km (5 min drive)" },
      { place: "Durgam Cheruvu Metro", distance: "800 m" },
      { place: "Inorbit Mall", distance: "2.1 km" },
    ],
    rules: [
      "GST billing & corporate bulk bookings supported",
      "Flexible 3-month minimum stay with digital agreement",
      "Zero brokerage or hidden maintenance surcharges",
    ],
    testimonials: [
      {
        name: "Anirudh Rao",
        role: "Engineering Manager",
        quote: "Feels like a boutique serviced hotel at half the cost. GST invoices made HR reimbursement effortless.",
      },
    ],
  },

  "campus-hub-residence": {
    slug: "campus-hub-residence",
    brandName: "CampusHub Residence",
    emoji: "🎓",
    caption: "Lively student hostel steps from Koramangala universities",
    funQuote: "Come for the 5-minute walk to class, stay for the midnight Maggi nights 🍜🎮",
    tagline: "Vibrant Student Living Right Outside Koramangala Campuses",
    pgType: "Student Campus",
    tierTag: "Campus",
    layoutVariant: "bulletin-board",
    fontStyle: "sans",
    city: "Bengaluru",
    locality: "Koramangala 4th Block",
    address: "77, 80 Feet Road, Koramangala 4th Block, Bengaluru 560034",
    phone: "+91 99001 55443",
    heroImage:
      "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1400&q=80",
    galleryImages: [
      "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=900&q=80",
    ],
    accentBg: "bg-teal-600",
    accentText: "text-teal-600",
    accentBorder: "border-teal-200",
    accentSoftBg: "bg-teal-50",
    heroGradient: "from-teal-950 via-slate-900 to-emerald-950",
    boardTitle: "📌 Campus Pinboard",
    boardItems: [
      { badge: "GAME NIGHT", text: "FIFA & Table Tennis knockouts every Saturday 8 PM in Lounge" },
      { badge: "CAMPUS WALK", text: "650 meters to Christ University Main Gate — zero auto spend!" },
      { badge: "PANTRY", text: "24/7 induction, microwave & kettle free for late-night noodles" },
    ],
    rooms: [
      {
        name: "Campus Twin Room",
        occupancy: "Double Sharing",
        price: "₹11,000 / mo",
        deposit: "1 Month Deposit",
        availableBeds: 8,
        features: ["Bright pastel interiors", "Study desks + pinboards", "Unlimited Wi-Fi", "3 meals + evening snacks"],
      },
      {
        name: "Squad Triple Loft",
        occupancy: "Triple Sharing",
        price: "₹8,800 / mo",
        deposit: "1 Month Deposit",
        availableBeds: 10,
        features: ["Extra luggage loft storage", "Attached bath", "Shared pantry fridge", "Game zone access"],
      },
    ],
    amenities: [
      { title: "5-Min Walk to Campus", detail: "Right next to Christ University & St. John's bus stops." },
      { title: "Gaming & Movie Lounge", detail: "Table tennis, PS5 corner, and weekend community screenings." },
      { title: "24/7 Pantry & Vending", detail: "Induction stove, microwave, and late-night snack bar." },
      { title: "Parent Portal Updates", detail: "Transparent fee receipts and emergency helpline." },
    ],
    mealPlan: [
      { meal: "Breakfast", timing: "7:30 AM – 9:45 AM", items: "Poha, Masala Dosa, Toast, Boiled Eggs & Chai" },
      { meal: "Evening Snacks", timing: "5:00 PM – 6:15 PM", items: "Samosa / Maggi / Sandwich & Coffee" },
      { meal: "Dinner", timing: "7:45 PM – 10:00 PM", items: "North & South Indian rotating daily menu" },
    ],
    nearby: [
      { place: "Christ University Main Gate", distance: "650 m" },
      { place: "Sony World Signal", distance: "300 m" },
      { place: "Forum Rex Walk", distance: "900 m" },
    ],
    rules: [
      "Semester-friendly 6-month and 11-month stay plans",
      "Quiet study hours during university exam weeks",
      "Bicycle & two-wheeler covered parking included",
    ],
    testimonials: [
      {
        name: "Diya Menon",
        role: "BBA Student",
        quote: "Made my closest college friends in the common lounge during week one!",
      },
    ],
  },

  "heritage-comfort-pg": {
    slug: "heritage-comfort-pg",
    brandName: "HeritageComfort PG",
    emoji: "🏡",
    caption: "Clean white, honest budget PG with all-inclusive monthly rent",
    funQuote: "Simple white walls, warm Gujarati thali, and zero surprise bills 🍛✅",
    tagline: "Clean, Affordable All-Inclusive PG Near Gujarat University",
    pgType: "Budget PG",
    tierTag: "Clean & Budget",
    layoutVariant: "clean-white",
    fontStyle: "sans",
    city: "Ahmedabad",
    locality: "Navrangpura, CG Road",
    address: "11, Vijay Cross Road, Navrangpura, Ahmedabad 380009",
    phone: "+91 98250 99001",
    heroImage:
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1400&q=80",
    galleryImages: [
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=900&q=80",
    ],
    accentBg: "bg-emerald-600",
    accentText: "text-emerald-700",
    accentBorder: "border-emerald-200",
    accentSoftBg: "bg-emerald-50",
    heroGradient: "from-white via-white to-emerald-50",
    boardTitle: "📋 PG Rent & Mess Notice Board",
    boardItems: [
      { badge: "DEPOSIT", text: "Flat ₹5,000 refundable deposit — no hidden maintenance fee" },
      { badge: "SUNDAY", text: "Special Dal Baati / Pav Bhaji dinner every Sunday evening" },
      { badge: "METRO", text: "3-minute walk to Vijay Cross Road Metro & BRTS stop" },
    ],
    rooms: [
      {
        name: "AC Double Sharing",
        occupancy: "Double Sharing",
        price: "₹8,500 / mo",
        deposit: "₹5,000 Deposit",
        availableBeds: 6,
        features: ["Split AC", "Home-style Gujarati thali", "RO water & Wi-Fi", "Daily room cleaning"],
      },
      {
        name: "Standard Triple Sharing",
        occupancy: "Triple Sharing",
        price: "₹6,500 / mo",
        deposit: "₹5,000 Deposit",
        availableBeds: 9,
        features: ["Airy balcony rooms", "Individual cupboards", "Included laundry wash", "Zero hidden charges"],
      },
    ],
    amenities: [
      { title: "All-Inclusive Rent", detail: "Meals, Wi-Fi, housekeeping, and water included in one monthly fee." },
      { title: "Fresh Home Kitchen", detail: "Pure vegetarian Gujarati & North Indian meals cooked fresh twice daily." },
      { title: "BRTS & Metro Access", detail: "3-minute walk to Vijay Cross Road Metro & BRTS bus corridor." },
      { title: "Owner-Managed Care", detail: "Family-run building with 12+ years of trusted student hospitality." },
    ],
    mealPlan: [
      { meal: "Breakfast", timing: "7:30 AM – 9:30 AM", items: "Thepla, Poha, Upma, Tea & Milk" },
      { meal: "Lunch", timing: "12:00 PM – 2:00 PM", items: "Rotli, Dal, Bhaat, 2 Shaak, Chaas & Papad" },
      { meal: "Dinner", timing: "7:30 PM – 9:30 PM", items: "Bhakri / Khichdi-Kadhi / Pav Bhaji on Sundays" },
    ],
    nearby: [
      { place: "Gujarat University", distance: "850 m" },
      { place: "HL Commerce College", distance: "600 m" },
      { place: "Navrangpura Metro", distance: "400 m" },
    ],
    rules: [
      "Strictly vegetarian & smoke-free premises",
      "Simple ₹5,000 refundable security deposit",
      "Rent due by 5th of every month via UPI or Cash",
    ],
    testimonials: [
      {
        name: "Harshil Mehta",
        role: "CA Final Student",
        quote: "Best value PG in Navrangpura. Homely food and zero surprise bills at the end of the month.",
      },
    ],
  },

  "simple-home-stay": {
    slug: "simple-home-stay",
    brandName: "SimpleHome PG",
    emoji: "🤍",
    caption: "Normal, clean white website with zero clutter and direct owner contact",
    funQuote: "Just a clean bed, hot water, fast Wi-Fi & peace of mind 🛏️✨",
    tagline: "Straightforward & Affordable Clean Rooms in BTM Layout",
    pgType: "Budget PG",
    tierTag: "Clean & Budget",
    layoutVariant: "clean-white",
    fontStyle: "sans",
    city: "Bengaluru",
    locality: "BTM Layout 2nd Stage",
    address: "24, 7th Cross Road, BTM Layout 2nd Stage, Bengaluru 560076",
    phone: "+91 98800 22114",
    heroImage:
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1400&q=80",
    galleryImages: [
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=900&q=80",
    ],
    accentBg: "bg-slate-800",
    accentText: "text-slate-800",
    accentBorder: "border-slate-300",
    accentSoftBg: "bg-slate-100",
    heroGradient: "from-white via-white to-slate-50",
    boardTitle: "📌 Quick Facts Board",
    boardItems: [
      { badge: "NO BROKER", text: "Direct call to owner Mr. Ramesh — zero brokerage fees" },
      { badge: "INCLUDED", text: "Electricity, water, Wi-Fi & 2 meals included in rent" },
      { badge: "BEDS OPEN", text: "4 Double Sharing & 5 Triple Sharing beds ready today" },
    ],
    rooms: [
      {
        name: "Double Sharing Room",
        occupancy: "Double Sharing",
        price: "₹7,500 / mo",
        deposit: "₹4,000 Deposit",
        availableBeds: 4,
        features: ["Clean tiled floor", "Ceiling fan & LED light", "Individual steel cupboard", "2 meals + Wi-Fi"],
      },
      {
        name: "Triple Sharing Room",
        occupancy: "Triple Sharing",
        price: "₹6,000 / mo",
        deposit: "₹4,000 Deposit",
        availableBeds: 5,
        features: ["Well-ventilated window", "RO drinking water", "Common washing machine", "Daily sweeping"],
      },
    ],
    amenities: [
      { title: "Direct Owner Managed", detail: "Call or WhatsApp owner directly for repairs or queries." },
      { title: "100 Mbps Wi-Fi", detail: "Router on every floor for reliable browsing and classes." },
      { title: "24/7 Hot Water", detail: "Solar + electric geyser backup in every washroom." },
      { title: "Two-Wheeler Parking", detail: "Locked compound parking right below the building." },
    ],
    mealPlan: [
      { meal: "Breakfast", timing: "7:30 AM – 9:30 AM", items: "Idli, Vada, Lemon Rice, Upma & Tea" },
      { meal: "Dinner", timing: "7:45 PM – 9:45 PM", items: "Chapati, Rice, Dal, Sambar & Vegetable Curry" },
    ],
    nearby: [
      { place: "Udupi Garden Bus Stop", distance: "300 m" },
      { place: "Silk Board Junction", distance: "1.1 km" },
      { place: "Vega City Mall", distance: "1.4 km" },
    ],
    rules: [
      "15-day prior notice before vacating",
      "Keep common corridors and dining hall clean",
      "Friends allowed in ground reception lounge only",
    ],
    testimonials: [
      {
        name: "Manoj Kumar",
        role: "QA Analyst",
        quote: "Simple, neat, and honest pricing. No fancy gimmicks — just a clean room near BTM bus stop.",
      },
    ],
  },

  "sunshine-ladies-nest": {
    slug: "sunshine-ladies-nest",
    brandName: "Sunshine Ladies PG",
    emoji: "🌻",
    caption: "Clean white & warm marigold budget PG for girls",
    funQuote: "Bright mornings, safe evenings, and Sunday masala dosa 🌻🥞",
    tagline: "Safe, Clean & Budget-Friendly Working Women's PG in Ameerpet",
    pgType: "Girls PG",
    tierTag: "Clean & Budget",
    layoutVariant: "clean-white",
    fontStyle: "sans",
    city: "Hyderabad",
    locality: "Ameerpet",
    address: "102, Maitrivanam Lane, Ameerpet, Hyderabad 500016",
    phone: "+91 97010 33221",
    heroImage:
      "https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=1400&q=80",
    galleryImages: [
      "https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=900&q=80",
    ],
    accentBg: "bg-amber-500",
    accentText: "text-amber-700",
    accentBorder: "border-amber-200",
    accentSoftBg: "bg-amber-50",
    heroGradient: "from-white via-white to-amber-50",
    boardTitle: "🌻 Safety & Mess Notice Board",
    boardItems: [
      { badge: "GATE", text: "Biometric main door + female caretaker on premises 24x7" },
      { badge: "TIFFIN", text: "Morning lunch box packing available before 8:30 AM" },
      { badge: "OFFER", text: "Zero registration fee for admissions this month" },
    ],
    rooms: [
      {
        name: "Twin Sharing Non-AC",
        occupancy: "Double Sharing",
        price: "₹7,200 / mo",
        deposit: "₹4,000 Deposit",
        availableBeds: 4,
        features: ["Bright sunny window", "2 wardrobes", "Attached washroom", "3 Andhra/North meals"],
      },
      {
        name: "Triple Sharing Comfort",
        occupancy: "Triple Sharing",
        price: "₹5,800 / mo",
        deposit: "₹4,000 Deposit",
        availableBeds: 8,
        features: ["Spacious cot spacing", "RO water on each floor", "Weekly bedsheet wash", "Wi-Fi included"],
      },
    ],
    amenities: [
      { title: "Female Caretaker 24/7", detail: "Safe family environment trusted by parents across Telangana & AP." },
      { title: "3 Fresh Homely Meals", detail: "Breakfast, tiffin lunch, and hot dinner included daily." },
      { title: "2 Min to Metro", detail: "Easy commute to Hitech City, Madhapur & Secunderabad." },
      { title: "Washing Machine Included", detail: "Free semi-automatic washing machine access on terrace." },
    ],
    mealPlan: [
      { meal: "Breakfast", timing: "7:15 AM – 9:15 AM", items: "Idli, Pesarattu, Upma, Chutney & Tea" },
      { meal: "Lunch", timing: "12:30 PM – 2:15 PM", items: "Rice, Pappu, Fry Curry, Sambar & Curd" },
      { meal: "Dinner", timing: "7:30 PM – 9:30 PM", items: "Phulka, Curry, Rice & Rasam" },
    ],
    nearby: [
      { place: "Ameerpet Metro Station", distance: "250 m" },
      { place: "Maitrivanam Coaching Center", distance: "180 m" },
      { place: "Sarath City Bus Route", distance: "200 m" },
    ],
    rules: [
      "ID proof & parent contact mandatory at check-in",
      "Main gate closes at 10:00 PM (late entry with prior call)",
      "Monthly rent payable between 1st and 5th",
    ],
    testimonials: [
      {
        name: "Lavanya Devi",
        role: "Software Trainee",
        quote: "Clean rooms, affordable rent, and just 2 minutes from Ameerpet Metro!",
      },
    ],
  },

  "green-leaf-hostel": {
    slug: "green-leaf-hostel",
    brandName: "GreenLeaf Eco PG",
    emoji: "🌿",
    caption: "Calm white & sage-green PG with airy terrace plants",
    funQuote: "Breathe easy — quiet leafy lanes, clean rooms, and morning filter coffee 🌿☕",
    tagline: "Peaceful, Clean & Green Living in Jayanagar",
    pgType: "Co-ed / Coliving",
    tierTag: "Clean & Budget",
    layoutVariant: "clean-white",
    fontStyle: "serif",
    city: "Bengaluru",
    locality: "Jayanagar 4th Block",
    address: "19, 11th Main, Jayanagar 4th Block, Bengaluru 560011",
    phone: "+91 98455 77112",
    heroImage:
      "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1400&q=80",
    galleryImages: [
      "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1560185007-cde436f6a4d0?auto=format&fit=crop&w=900&q=80",
    ],
    accentBg: "bg-emerald-700",
    accentText: "text-emerald-700",
    accentBorder: "border-emerald-200",
    accentSoftBg: "bg-emerald-50",
    heroGradient: "from-white via-white to-emerald-50",
    boardTitle: "🌿 Green House Notice Board",
    boardItems: [
      { badge: "SOLAR", text: "100% solar-heated water available across all bathrooms" },
      { badge: "TERRACE", text: "Open-air plant terrace with benches & Wi-Fi booster" },
      { badge: "QUIET", text: "Located in a peaceful tree-lined residential street" },
    ],
    rooms: [
      {
        name: "Garden View Single",
        occupancy: "Single Occupancy",
        price: "₹12,000 / mo",
        deposit: "1 Month Deposit",
        availableBeds: 2,
        features: ["Tree-lined window", "Wooden study desk", "Attached bath", "Daily room cleaning"],
      },
      {
        name: "Breezy Twin Room",
        occupancy: "Double Sharing",
        price: "₹7,900 / mo",
        deposit: "₹6,000 Deposit",
        availableBeds: 5,
        features: ["Cross-ventilated room", "150 Mbps Wi-Fi", "Pure veg meals", "Solar hot water"],
      },
    ],
    amenities: [
      { title: "Tree-Lined Quiet Street", detail: "Zero traffic noise — ideal for peaceful sleep and WFH." },
      { title: "Solar Hot Water", detail: "Eco-friendly hot water available 24 hours." },
      { title: "Daily Hygiene Cleaning", detail: "Rooms and washrooms mopped with herbal disinfectant." },
      { title: "Terrace Seating", detail: "Evening breeze and greenery right upstairs." },
    ],
    mealPlan: [
      { meal: "Breakfast", timing: "7:30 AM – 9:30 AM", items: "Ragi Dosa, Idli, Pongal & Filter Coffee" },
      { meal: "Dinner", timing: "7:45 PM – 9:45 PM", items: "Chapati, Rice, Sambar, Rasam & Seasonal Stir-Fry" },
    ],
    nearby: [
      { place: "Jayanagar Metro", distance: "600 m" },
      { place: "Jayanagar Shopping Complex", distance: "450 m" },
      { place: "Lalbagh Botanical Garden", distance: "1.5 km" },
    ],
    rules: [
      "Quiet residential hours after 10:30 PM",
      "Separate waste segregation bins on every floor",
      "No smoking indoors or on balconies",
    ],
    testimonials: [
      {
        name: "Shruti Hegde",
        role: "Architect",
        quote: "Calm, clean, and filled with natural light. Feels like a home rather than a crowded hostel.",
      },
    ],
  },

  "pocket-stay-boys": {
    slug: "pocket-stay-boys",
    brandName: "PocketStay Boys PG",
    emoji: "🛏️",
    caption: "Low-budget clean white boys PG with straightforward rent tiers",
    funQuote: "Save your salary, not your comfort — clean beds starting at ₹5,500 💸🛏️",
    tagline: "Clean, Honest & Budget Boys Hostel in Wakad",
    pgType: "Boys PG",
    tierTag: "Clean & Budget",
    layoutVariant: "clean-white",
    fontStyle: "sans",
    city: "Pune",
    locality: "Wakad, Hinjewadi Road",
    address: "Near Bhumkar Chowk, Wakad, Pune 411057",
    phone: "+91 98500 66331",
    heroImage:
      "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1400&q=80",
    galleryImages: [
      "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=900&q=80",
    ],
    accentBg: "bg-sky-600",
    accentText: "text-sky-700",
    accentBorder: "border-sky-200",
    accentSoftBg: "bg-sky-50",
    heroGradient: "from-white via-white to-sky-50",
    boardTitle: "🛏️ Vacancy & Rent Board",
    boardItems: [
      { badge: "BUS STOP", text: "Hinjewadi IT Shuttle pickup point 200m from main gate" },
      { badge: "NO LOCK-IN", text: "Stay monthly with just 15 days notice period" },
      { badge: "PARKING", text: "Free covered bike parking inside gated compound" },
    ],
    rooms: [
      {
        name: "Double Sharing Bed",
        occupancy: "Double Sharing",
        price: "₹6,800 / mo",
        deposit: "₹3,500 Deposit",
        availableBeds: 6,
        features: ["Wooden cot & mattress", "Steel locker", "Wi-Fi + 2 meals", "Bike parking"],
      },
      {
        name: "Triple Sharing Bed",
        occupancy: "Triple Sharing",
        price: "₹5,500 / mo",
        deposit: "₹3,000 Deposit",
        availableBeds: 10,
        features: ["Clean tiled room", "Ceiling fan & ventilation", "24/7 water", "Daily sweeping"],
      },
    ],
    amenities: [
      { title: "Hinjewadi Commute Friendly", detail: "10 minutes to Hinjewadi Phase 1 & 2." },
      { title: "Covered Bike Parking", detail: "CCTV-monitored two-wheeler parking bay." },
      { title: "Simple Mess Included", detail: "Hot breakfast & dinner included without extra charges." },
      { title: "100 Mbps Fiber", detail: "Reliable Wi-Fi across all 3 floors." },
    ],
    mealPlan: [
      { meal: "Breakfast", timing: "7:30 AM – 9:30 AM", items: "Poha, Misal, Upma, Boiled Eggs & Chai" },
      { meal: "Dinner", timing: "8:00 PM – 10:00 PM", items: "Chapati, Dal Tadka, Sabzi & Rice" },
    ],
    nearby: [
      { place: "Bhumkar Chowk", distance: "200 m" },
      { place: "Hinjewadi Phase 1", distance: "2.8 km" },
      { place: "Phoenix Mall of the Millennium", distance: "900 m" },
    ],
    rules: [
      "Zero lock-in period — 15-day notice is sufficient",
      "Keep bike parking lane clear",
      "Rent due by 5th of every month",
    ],
    testimonials: [
      {
        name: "Nikhil Pawar",
        role: "Junior Developer, Hinjewadi",
        quote: "Clean rooms at ₹5,500 right near Bhumkar Chowk. Best budget PG for freshers.",
      },
    ],
  },

  "tech-pod-residency": {
    slug: "tech-pod-residency",
    brandName: "TechPod Residency",
    emoji: "💻",
    caption: "Futuristic pod living with 1 Gbps fiber & soundproof booths",
    funQuote: "Built for builders, coders & night-owl founders 💻🚀",
    tagline: "Smart Pod Coliving in HSR Layout Startup Corridor",
    pgType: "Co-ed / Coliving",
    tierTag: "Modern",
    layoutVariant: "bold-hero",
    fontStyle: "mono",
    city: "Bengaluru",
    locality: "HSR Layout Sector 2",
    address: "27th Main Road, HSR Layout Sector 2, Bengaluru 560102",
    phone: "+91 99002 88776",
    heroImage:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1400&q=80",
    galleryImages: [
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=900&q=80",
    ],
    accentBg: "bg-violet-600",
    accentText: "text-violet-600",
    accentBorder: "border-violet-200",
    accentSoftBg: "bg-violet-50",
    heroGradient: "from-slate-950 via-violet-950 to-cyan-950",
    boardTitle: "⚡ TechPod System Status",
    boardItems: [
      { badge: "1 GBPS", text: "Symmetric Fiber + Auto-Failover UPS on every desk port" },
      { badge: "CALL PODS", text: "4 Acoustic Zoom Booths available 24/7 on Floor 2" },
      { badge: "COFFEE", text: "Unlimited espresso & cold brew machine in work lounge" },
    ],
    rooms: [
      {
        name: "Solo Tech Pod",
        occupancy: "Single Occupancy",
        price: "₹18,500 / mo",
        deposit: "1 Month Deposit",
        availableBeds: 3,
        features: ["Acoustic door", "Height-adjustable desk", "1 Gbps Ethernet port", "AC & Smart Lock"],
      },
      {
        name: "Co-Builder Twin Suite",
        occupancy: "Double Sharing",
        price: "₹11,500 / mo",
        deposit: "1 Month Deposit",
        availableBeds: 4,
        features: ["Dual monitor arms", "Dedicated power strip", "Housekeeping", "Lounge & gym access"],
      },
    ],
    amenities: [
      { title: "1 Gbps Symmetric Fiber", detail: "CAT6 LAN jacks in rooms plus Wi-Fi 6 everywhere." },
      { title: "Acoustic Zoom Booths", detail: "Take client demos privately anytime." },
      { title: "Founder Mixer Fridays", detail: "Meet engineers and PMs across HSR startups." },
      { title: "Smart Keyless Doors", detail: "PIN + NFC entry for building and room." },
    ],
    mealPlan: [
      { meal: "Fuel Breakfast", timing: "8:00 AM – 10:30 AM", items: "Protein Oats, Eggs, Dosa & Cold Brew" },
      { meal: "Dinner", timing: "8:00 PM – 10:30 PM", items: "High-protein bowls, Roti, Dal & Grilled Specials" },
    ],
    nearby: [
      { place: "27th Main Startup Hubs", distance: "100 m" },
      { place: "Agara Lake", distance: "900 m" },
      { place: "Silk Board Metro", distance: "1.6 km" },
    ],
    rules: [
      "Quiet work lounge etiquette during business hours",
      "24/7 smart access with zero curfew",
      "1-month notice via digital resident portal",
    ],
    testimonials: [
      {
        name: "Rohan Mehta",
        role: "Founding Engineer",
        quote: "Ethernet ports in every room and acoustic call booths saved my remote workflow.",
      },
    ],
  },

  "vidya-bhavan-hostel": {
    slug: "vidya-bhavan-hostel",
    brandName: "VidyaBhavan Hostel",
    emoji: "📝",
    caption: "Clean white disciplined hostel trusted by parents & students",
    funQuote: "No distractions, steady meals, and calm study hours for top ranks 📝🏆",
    tagline: "Disciplined & Clean White Student Hostel in Kota",
    pgType: "Student Campus",
    tierTag: "Clean & Budget",
    layoutVariant: "clean-white",
    fontStyle: "serif",
    city: "Kota",
    locality: "Vigyan Nagar",
    address: "Plot 12, Vigyan Nagar Main Road, Kota, Rajasthan 324005",
    phone: "+91 94140 55119",
    heroImage:
      "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=1400&q=80",
    galleryImages: [
      "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=900&q=80",
    ],
    accentBg: "bg-orange-600",
    accentText: "text-orange-700",
    accentBorder: "border-orange-200",
    accentSoftBg: "bg-orange-50",
    heroGradient: "from-white via-white to-orange-50",
    boardTitle: "📝 Hostel Rules & Mess Board",
    boardItems: [
      { badge: "STUDY", text: "Strict silence observed from 8:00 PM to 6:00 AM daily" },
      { badge: "PARENTS", text: "Biometric attendance SMS sent directly to parents" },
      { badge: "TIFFIN", text: "Hot tiffin delivered to coaching gate if requested" },
    ],
    rooms: [
      {
        name: "Single Study Room",
        occupancy: "Single Occupancy",
        price: "₹9,500 / mo",
        deposit: "₹5,000 Deposit",
        availableBeds: 5,
        features: ["Study table & chair", "Cooler/AC option", "Bookshelf", "4 meals + laundry"],
      },
      {
        name: "Twin Study Room",
        occupancy: "Double Sharing",
        price: "₹6,500 / mo",
        deposit: "₹4,000 Deposit",
        availableBeds: 12,
        features: ["Separate study lamps", "RO water on floor", "Daily cleaning", "Parent helpline"],
      },
    ],
    amenities: [
      { title: "Parent Peace of Mind", detail: "Daily attendance logs and resident caretaker 24/7." },
      { title: "Nutritious 4-Time Mess", detail: "Low-spice, hygienic food tailored for students." },
      { title: "Walking Distance to Coaching", detail: "Save 45 minutes of daily commute." },
      { title: "Doctor & Medical Desk", detail: "First-aid and clinic visit support anytime." },
    ],
    mealPlan: [
      { meal: "Breakfast", timing: "6:45 AM – 9:00 AM", items: "Poha, Paratha, Daliya, Milk & Tea" },
      { meal: "Lunch & Dinner", timing: "12:30 PM & 8:00 PM", items: "Roti, Dal, Rice, Seasonal Sabzi, Salad & Curd" },
    ],
    nearby: [
      { place: "Allen / Resonance Hubs", distance: "500 m" },
      { place: "Vigyan Nagar Market", distance: "250 m" },
      { place: "Kota Junction Bus Stand", distance: "2.4 km" },
    ],
    rules: [
      "Lights out or quiet desk study after 10:30 PM",
      "No loud music or gaming speakers on residential floors",
      "Parent confirmation required for weekend outstation leave",
    ],
    testimonials: [
      {
        name: "Mr. Arvind Sharma",
        role: "Parent, Jaipur",
        quote: "Clean, disciplined, and regular homely meals. Exactly what a student needs in Kota.",
      },
    ],
  },

  "breeze-coastal-pg": {
    slug: "breeze-coastal-pg",
    brandName: "Breeze Coastal PG",
    emoji: "🌊",
    caption: "Airy ocean-breeze rooms for students & remote workers",
    funQuote: "Work from the balcony, walk to the beach by 6 PM 🌊🌴",
    tagline: "Fresh Sea-Breeze Coliving Near OMR & Thiruvanmiyur",
    pgType: "Co-ed / Coliving",
    tierTag: "Modern",
    layoutVariant: "bold-hero",
    fontStyle: "sans",
    city: "Chennai",
    locality: "Thiruvanmiyur, OMR",
    address: "8, East Coast Link Road, Thiruvanmiyur, Chennai 600041",
    phone: "+91 98400 77441",
    heroImage:
      "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=1400&q=80",
    galleryImages: [
      "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=900&q=80",
    ],
    accentBg: "bg-cyan-600",
    accentText: "text-cyan-600",
    accentBorder: "border-cyan-200",
    accentSoftBg: "bg-cyan-50",
    heroGradient: "from-cyan-950 via-slate-900 to-teal-950",
    boardTitle: "🌊 Coastal Stay Notice Board",
    boardItems: [
      { badge: "BEACH", text: "Thiruvanmiyur Beach sunrise walk just 10 mins away" },
      { badge: "OMR IT", text: "Tidel Park & IIT Madras Research Park 7 mins away" },
      { badge: "AC ROOMS", text: "Split AC rooms with inverter backup ready to move in" },
    ],
    rooms: [
      {
        name: "Sea-Breeze Balcony Single",
        occupancy: "Single Occupancy",
        price: "₹15,000 / mo",
        deposit: "1 Month Deposit",
        availableBeds: 2,
        features: ["Private balcony", "Split AC", "Work desk", "South/North Indian meals"],
      },
      {
        name: "Coastal Twin Suite",
        occupancy: "Double Sharing",
        price: "₹9,800 / mo",
        deposit: "1 Month Deposit",
        availableBeds: 6,
        features: ["Airy dual windows", "Attached bathroom", "200 Mbps Wi-Fi", "Laundry included"],
      },
    ],
    amenities: [
      { title: "Minutes to Tidel Park", detail: "Fast commute to OMR IT corridor & MRTS station." },
      { title: "Inverter + AC Comfort", detail: "Stay cool year-round with zero outage stress." },
      { title: "South & North Mess", detail: "Crispy dosas, sambar, and rotis cooked fresh." },
      { title: "Rooftop Chill Deck", detail: "Evening sea breeze with hammocks and Wi-Fi." },
    ],
    mealPlan: [
      { meal: "Breakfast", timing: "7:30 AM – 9:30 AM", items: "Idli, Pongal, Dosai, Vada & Filter Coffee" },
      { meal: "Dinner", timing: "7:45 PM – 10:00 PM", items: "Chapati, Variety Rice, Kurma & Rasam" },
    ],
    nearby: [
      { place: "Tidel Park OMR", distance: "2.1 km" },
      { place: "Thiruvanmiyur MRTS", distance: "700 m" },
      { place: "Thiruvanmiyur Beach", distance: "950 m" },
    ],
    rules: [
      "Keycard entry with 24/7 security guard",
      "AC metered transparently at actual EB tariff",
      "1-month notice period",
    ],
    testimonials: [
      {
        name: "Praveen Kumar",
        role: "Analyst, Tidel Park",
        quote: "Love the airy balconies and quick 7-minute ride to Tidel Park.",
      },
    ],
  },

  "royal-courtyard-pg": {
    slug: "royal-courtyard-pg",
    brandName: "Royal Courtyard PG",
    emoji: "👑",
    caption: "Heritage bungalow residence with serif elegance & courtyard dining",
    funQuote: "Live like royalty in a quiet leafy bungalow, not a concrete box 👑🏛️",
    tagline: "Heritage Bungalow Residences in Civil Lines, Jaipur",
    pgType: "Luxury Studio",
    tierTag: "Editorial",
    layoutVariant: "editorial",
    fontStyle: "serif",
    city: "Jaipur",
    locality: "Civil Lines",
    address: "7, Raj Bhawan Road, Civil Lines, Jaipur 302006",
    phone: "+91 98290 44118",
    heroImage:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=80",
    galleryImages: [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=900&q=80",
    ],
    accentBg: "bg-rose-900",
    accentText: "text-rose-800",
    accentBorder: "border-rose-200",
    accentSoftBg: "bg-rose-50",
    heroGradient: "from-stone-950 via-rose-950 to-amber-950",
    boardTitle: "👑 Residence Privileges",
    boardItems: [
      { badge: "HERITAGE", text: "Spacious 14-ft high ceiling rooms with courtyard veranda" },
      { badge: "DINING", text: "Chef-prepared Rajasthani & Continental dining hall" },
      { badge: "VALET", text: "Covered car & two-wheeler parking inside bungalow gates" },
    ],
    rooms: [
      {
        name: "Courtyard Veranda Suite",
        occupancy: "Private Studio",
        price: "₹22,000 / mo",
        deposit: "1 Month Deposit",
        availableBeds: 2,
        features: ["Teakwood furniture", "Private sit-out veranda", "Daily room service", "Complimentary laundry"],
      },
      {
        name: "Heritage Single Room",
        occupancy: "Single Occupancy",
        price: "₹16,500 / mo",
        deposit: "1 Month Deposit",
        availableBeds: 3,
        features: ["Ornate arched windows", "AC & heater", "Work desk", "High-speed fiber"],
      },
    ],
    amenities: [
      { title: "Lush Courtyard Garden", detail: "Morning tea under neem trees away from city rush." },
      { title: "Chef Dining Room", detail: "Freshly cooked gourmet meals served hot." },
      { title: "Covered Car Parking", detail: "Dedicated bays for working executives." },
      { title: "Full Linen & Ironing", detail: "Weekly pressed clothes delivered to your door." },
    ],
    mealPlan: [
      { meal: "Breakfast", timing: "7:30 AM – 10:00 AM", items: "Stuffed Parathas, Poha, Eggs, Fresh Fruit & Masala Chai" },
      { meal: "Dinner", timing: "7:45 PM – 10:00 PM", items: "Rajasthani thali specials, Paneer, Dal Baati Sundays" },
    ],
    nearby: [
      { place: "Civil Lines Metro", distance: "450 m" },
      { place: "MI Road / C-Scheme", distance: "2.2 km" },
      { place: "Jaipur Junction", distance: "2.8 km" },
    ],
    rules: [
      "Long-stay professionals, interns & visiting faculty welcome",
      "Quiet heritage ambiance maintained after 10 PM",
      "Written agreement with transparent refund terms",
    ],
    testimonials: [
      {
        name: "Siddharth Rathore",
        role: "Management Consultant",
        quote: "Staying in a Civil Lines bungalow instead of a cramped flat made my 6-month project unforgettable.",
      },
    ],
  },

  "metro-lane-pg": {
    slug: "metro-lane-pg",
    brandName: "MetroLane Basic PG",
    emoji: "🚇",
    caption: "Clean white monospace timetable UI — zero fluff, pure clarity",
    funQuote: "Catch the 8:42 Metro without skipping breakfast 🚇🥪",
    tagline: "Plain, Clean & Metro-Connected PG in Laxmi Nagar",
    pgType: "Budget PG",
    tierTag: "Clean & Budget",
    layoutVariant: "clean-white",
    fontStyle: "mono",
    city: "Delhi",
    locality: "Laxmi Nagar",
    address: "U-45, Shakarpur Main Market, Near Laxmi Nagar Metro Gate 2, Delhi 110092",
    phone: "+91 98180 55432",
    heroImage:
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1400&q=80",
    galleryImages: [
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=900&q=80",
    ],
    accentBg: "bg-zinc-900",
    accentText: "text-zinc-900",
    accentBorder: "border-zinc-300",
    accentSoftBg: "bg-zinc-100",
    heroGradient: "from-white via-white to-zinc-50",
    boardTitle: "🚇 Metro & Tariff Notice",
    boardItems: [
      { badge: "2 MIN", text: "150 meters from Laxmi Nagar Blue Line Metro Gate 2" },
      { badge: "CA HUB", text: "Walkable to all Laxmi Nagar CA / CS coaching centers" },
      { badge: "RENT", text: "Starting ₹5,200/month — electricity & Wi-Fi clearly itemized" },
    ],
    rooms: [
      {
        name: "Double Bed Room",
        occupancy: "Double Sharing",
        price: "₹7,000 / mo",
        deposit: "₹3,500 Deposit",
        availableBeds: 5,
        features: ["2 single beds", "Study table", "RO water", "Breakfast + Dinner"],
      },
      {
        name: "Triple Bed Economy",
        occupancy: "Triple Sharing",
        price: "₹5,200 / mo",
        deposit: "₹3,000 Deposit",
        availableBeds: 9,
        features: ["Clean whitewashed walls", "Individual lockers", "Wi-Fi", "Daily floor cleaning"],
      },
    ],
    amenities: [
      { title: "150m from Blue Line Metro", detail: "Direct train to Rajiv Chowk, Noida & Vaishali." },
      { title: "Simple Tariff Card", detail: "Clear monthly rent with zero hidden service charges." },
      { title: "High-Speed Wi-Fi", detail: "Smooth streaming for online CA/CS lectures." },
      { title: "Hygienic Mess", detail: "Fresh rotis, dal, and seasonal veg twice daily." },
    ],
    mealPlan: [
      { meal: "Breakfast", timing: "7:30 AM – 9:30 AM", items: "Paratha, Bread-Jam, Poha & Chai" },
      { meal: "Dinner", timing: "8:00 PM – 10:00 PM", items: "Roti, Rice, Dal Fry & Seasonal Sabzi" },
    ],
    nearby: [
      { place: "Laxmi Nagar Metro Gate 2", distance: "150 m" },
      { place: "ITO / Connaught Place", distance: "15 min by Metro" },
      { place: "Noida Sector 16", distance: "18 min by Metro" },
    ],
    rules: [
      "Valid Aadhaar / Student ID required at admission",
      "Quiet study discipline after 10:30 PM",
      "15-day prior vacating notice",
    ],
    testimonials: [
      {
        name: "Kunal Bansal",
        role: "CA Intermediate Student",
        quote: "Literally 2 minutes to the metro gate and simple clean rooms within budget.",
      },
    ],
  },

  "rosewood-girls-villa": {
    slug: "rosewood-girls-villa",
    brandName: "Rosewood Girls Villa",
    emoji: "🌷",
    caption: "Boutique plum & lavender villa residence for women",
    funQuote: "Cozy corners, fairy-light balconies, and zero landlord interference 🌷💜",
    tagline: "Boutique Women's Villa PG in Bandra West, Mumbai",
    pgType: "Girls PG",
    tierTag: "Editorial",
    layoutVariant: "editorial",
    fontStyle: "serif",
    city: "Mumbai",
    locality: "Bandra West, Pali Hill",
    address: "14, Perry Cross Road, Bandra West, Mumbai 400050",
    phone: "+91 98200 11884",
    heroImage:
      "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1400&q=80",
    galleryImages: [
      "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=900&q=80",
    ],
    accentBg: "bg-purple-700",
    accentText: "text-purple-700",
    accentBorder: "border-purple-200",
    accentSoftBg: "bg-purple-50",
    heroGradient: "from-purple-950 via-slate-900 to-fuchsia-950",
    boardTitle: "🌷 Villa Bulletin",
    boardItems: [
      { badge: "SECURITY", text: "24x7 female concierge & CCTV lobby monitoring" },
      { badge: "CAFE", text: "Carter Road promenade & Bandra cafes 6 mins walk" },
      { badge: "WELLNESS", text: "Sunday morning terrace yoga session included" },
    ],
    rooms: [
      {
        name: "Boutique Single Suite",
        occupancy: "Single Occupancy",
        price: "₹24,000 / mo",
        deposit: "1 Month Deposit",
        availableBeds: 2,
        features: ["Plush orthopedic bed", "Dressing vanity", "Split AC", "Daily housekeeping"],
      },
      {
        name: "Lavender Twin Room",
        occupancy: "Double Sharing",
        price: "₹15,500 / mo",
        deposit: "1 Month Deposit",
        availableBeds: 4,
        features: ["Two private wardrobes", "Attached bath", "200 Mbps Wi-Fi", "Breakfast & dinner"],
      },
    ],
    amenities: [
      { title: "Prime Bandra Address", detail: "Safe, tree-lined neighbourhood loved by media & finance pros." },
      { title: "All-Inclusive Housekeeping", detail: "Spotless rooms and laundry pickup twice weekly." },
      { title: "Pantry & Espresso Bar", detail: "Whip up quick meals anytime in the shared kitchen." },
      { title: "Keycard Villa Access", detail: "No curfew for working women with biometric entry." },
    ],
    mealPlan: [
      { meal: "Breakfast", timing: "7:45 AM – 10:00 AM", items: "Avocado Toast, Poha, Eggs, Fruit Bowl & Chai" },
      { meal: "Dinner", timing: "8:00 PM – 10:15 PM", items: "Home-style Phulkas, Dal, Sabzi & Salad" },
    ],
    nearby: [
      { place: "Carter Road Promenade", distance: "600 m" },
      { place: "Bandra Station", distance: "1.4 km" },
      { place: "BKC Business District", distance: "15 min drive" },
    ],
    rules: [
      "Female residents only inside sleeping quarters",
      "Smoke-free villa premises",
      "1-month notice period",
    ],
    testimonials: [
      {
        name: "Neha Kapoor",
        role: "Media Producer, Bandra",
        quote: "Moving to Mumbai was daunting until I found Rosewood — safe, pretty, and zero broker fees.",
      },
    ],
  },

  "hustle-hub-dorm": {
    slug: "hustle-hub-dorm",
    brandName: "HustleHub Co-Dorm",
    emoji: "⚡",
    caption: "Energetic coral-accented student & intern co-dorm with pinboard",
    funQuote: "Meet your future co-founder in the bunk next door ⚡🍕",
    tagline: "Vibrant Student & Intern Dorms in Vijay Nagar, Indore",
    pgType: "Student Campus",
    tierTag: "Campus",
    layoutVariant: "bulletin-board",
    fontStyle: "sans",
    city: "Indore",
    locality: "Vijay Nagar",
    address: "Scheme 54, Near Meghdoot Garden, Vijay Nagar, Indore 452010",
    phone: "+91 98260 33998",
    heroImage:
      "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=1400&q=80",
    galleryImages: [
      "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=900&q=80",
    ],
    accentBg: "bg-rose-500",
    accentText: "text-rose-600",
    accentBorder: "border-rose-200",
    accentSoftBg: "bg-rose-50",
    heroGradient: "from-slate-950 via-rose-950 to-orange-950",
    boardTitle: "⚡ Dorm Events & Notice Board",
    boardItems: [
      { badge: "POHA", text: "Hot Indori Poha-Jalebi breakfast every Sunday morning!" },
      { badge: "CO-STUDY", text: "24/7 Basement Brainstorm Lounge with projector & whiteboard" },
      { badge: "INTERNS", text: "Short 2-month & 6-month summer internship plans open" },
    ],
    rooms: [
      {
        name: "Bunk Pod Quad",
        occupancy: "Four Sharing",
        price: "₹5,999 / mo",
        deposit: "₹3,000 Deposit",
        availableBeds: 12,
        features: ["Curtained privacy bunk", "Individual charging + lamp", "Locker", "3 meals + Wi-Fi"],
      },
      {
        name: "Twin Hustle Room",
        occupancy: "Double Sharing",
        price: "₹8,999 / mo",
        deposit: "₹4,500 Deposit",
        availableBeds: 6,
        features: ["Dual study desks", "AC option", "Attached washroom", "Lounge access"],
      },
    ],
    amenities: [
      { title: "Short Internship Plans", detail: "Stay for 2, 3, 6, or 11 months with zero penalty." },
      { title: "Common Gaming & Chill", detail: "Carrom, foosball, and cricket screenings." },
      { title: "Indori Mess Kitchen", detail: "Hygienic local & North Indian meals daily." },
      { title: "200 Mbps Wi-Fi", detail: "Smooth video calls and downloads." },
    ],
    mealPlan: [
      { meal: "Breakfast", timing: "7:30 AM – 9:30 AM", items: "Indori Poha, Sev, Paratha & Chai" },
      { meal: "Dinner", timing: "8:00 PM – 10:00 PM", items: "Roti, Dal Tadka, Paneer/Veg & Rice" },
    ],
    nearby: [
      { place: "C21 Mall & IT Park", distance: "800 m" },
      { place: "Vijay Nagar Square", distance: "450 m" },
      { place: "Meghdoot Garden", distance: "350 m" },
    ],
    rules: [
      "Respect roommate sleep hours after 11 PM",
      "Keep study lounge tidy after group sessions",
      "ID verification mandatory for all stays",
    ],
    testimonials: [
      {
        name: "Aryan Dubey",
        role: "Design Intern",
        quote: "Loved the flexible 3-month internship stay and great vibe in the common lounge.",
      },
    ],
  },

  "shanti-niwas-pg": {
    slug: "shanti-niwas-pg",
    brandName: "Shanti Niwas PG",
    emoji: "🪴",
    caption: "Clean white, peaceful family-run PG with homely olive accents",
    funQuote: "Peaceful sleep, clean corridors, and maa-ke-haath-ka-khana 🪴🍲",
    tagline: "Homely, Quiet & Clean White PG in Salt Lake, Kolkata",
    pgType: "Budget PG",
    tierTag: "Clean & Budget",
    layoutVariant: "clean-white",
    fontStyle: "sans",
    city: "Kolkata",
    locality: "Salt Lake Sector V",
    address: "BF-48, Salt Lake Sector I, Near Sector V, Kolkata 700064",
    phone: "+91 98300 44210",
    heroImage:
      "https://images.unsplash.com/photo-1560185007-cde436f6a4d0?auto=format&fit=crop&w=1400&q=80",
    galleryImages: [
      "https://images.unsplash.com/photo-1560185007-cde436f6a4d0?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=900&q=80",
    ],
    accentBg: "bg-lime-700",
    accentText: "text-lime-700",
    accentBorder: "border-lime-200",
    accentSoftBg: "bg-lime-50",
    heroGradient: "from-white via-white to-lime-50",
    boardTitle: "🪴 Family PG Notice Board",
    boardItems: [
      { badge: "HOMELY", text: "Owner family stays on Ground Floor — immediate help anytime" },
      { badge: "MEALS", text: "Bengali & North Indian home kitchen (Veg & Fish/Egg options)" },
      { badge: "SECTOR V", text: "10 mins auto/bus ride to Salt Lake Sector V IT Parks" },
    ],
    rooms: [
      {
        name: "Single Peaceful Room",
        occupancy: "Single Occupancy",
        price: "₹8,500 / mo",
        deposit: "1 Month Deposit",
        availableBeds: 2,
        features: ["Quiet balcony view", "Almirah & study table", "2 meals included", "Daily room cleaning"],
      },
      {
        name: "Twin Homely Room",
        occupancy: "Double Sharing",
        price: "₹6,000 / mo",
        deposit: "₹5,000 Deposit",
        availableBeds: 6,
        features: ["Clean white walls", "Attached bathroom", "Wi-Fi & RO water", "Laundry option"],
      },
    ],
    amenities: [
      { title: "Family-Managed Building", detail: "Warm, safe residential block in Salt Lake." },
      { title: "Fresh Home Kitchen", detail: "Light, non-oily daily meals prepared in clean kitchen." },
      { title: "Salt Lake Sector V Access", detail: "Easy commute for TCS, Cognizant & Wipro staff." },
      { title: "Zero Hidden Charges", detail: "Clear monthly receipt for rent and electricity." },
    ],
    mealPlan: [
      { meal: "Breakfast", timing: "7:30 AM – 9:30 AM", items: "Luchi-Alur Dom / Bread-Omelette / Poha & Tea" },
      { meal: "Dinner", timing: "8:00 PM – 10:00 PM", items: "Rice, Roti, Dal, Bhaja & Veg/Fish Curry" },
    ],
    nearby: [
      { place: "Salt Lake Sector V", distance: "2.3 km" },
      { place: "Karunamoyee Metro", distance: "750 m" },
      { place: "City Centre 1", distance: "1.5 km" },
    ],
    rules: [
      "Quiet residential Salt Lake neighbourhood guidelines",
      "1-month notice period",
      "Visitors allowed only in ground reception area",
    ],
    testimonials: [
      {
        name: "Soham Chatterjee",
        role: "IT Consultant, Sector V",
        quote: "Peaceful, clean, and the food truly feels like home.",
      },
    ],
  },

  "skyline-loft-pg": {
    slug: "skyline-loft-pg",
    brandName: "Skyline Loft Suites",
    emoji: "🌇",
    caption: "High-rise executive lofts with sunset deck & rooftop gym",
    funQuote: "Rooftop sunsets after 9-to-6 sprints — welcome to the loft life 🌇🏋️",
    tagline: "High-Rise Serviced Lofts on Golf Course Extension, Gurugram",
    pgType: "Luxury Studio",
    tierTag: "Modern",
    layoutVariant: "bold-hero",
    fontStyle: "sans",
    city: "Gurugram",
    locality: "Sector 56, Golf Course Ext.",
    address: "Tower B, Meridian Enclave, Sector 56, Gurugram 122011",
    phone: "+91 98100 99334",
    heroImage:
      "https://images.unsplash.com/photo-1502672023488-70e25813eb80?auto=format&fit=crop&w=1400&q=80",
    galleryImages: [
      "https://images.unsplash.com/photo-1502672023488-70e25813eb80?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80",
    ],
    accentBg: "bg-orange-500",
    accentText: "text-orange-600",
    accentBorder: "border-orange-200",
    accentSoftBg: "bg-orange-50",
    heroGradient: "from-slate-950 via-neutral-900 to-orange-950",
    boardTitle: "🌇 Loft Club Highlights",
    boardItems: [
      { badge: "ROOFTOP", text: "12th-floor sunset lounge & open-air fitness zone" },
      { badge: "SHUTTLE", text: "Morning AC cab shuttle to Cyber City & Rapid Metro" },
      { badge: "POWER", text: "100% DG power backup including Split ACs" },
    ],
    rooms: [
      {
        name: "Skyline Studio Loft",
        occupancy: "Private Studio",
        price: "₹26,000 / mo",
        deposit: "1 Month Deposit",
        availableBeds: 3,
        features: ["Floor-to-ceiling window", "Kitchenette + microwave", "Smart TV", "Gym & lounge included"],
      },
      {
        name: "Executive Single Loft",
        occupancy: "Single Occupancy",
        price: "₹19,500 / mo",
        deposit: "1 Month Deposit",
        availableBeds: 5,
        features: ["Ergonomic work chair", "Daily housekeeping", "Full DG AC backup", "Buffet meals"],
      },
    ],
    amenities: [
      { title: "Rooftop Fitness Studio", detail: "Cardio, dumbbells & yoga mats with skyline views." },
      { title: "100% DG AC Power Backup", detail: "Zero summer power disruption." },
      { title: "Rapid Metro Shuttle", detail: "4 minutes to Sector 55–56 Rapid Metro station." },
      { title: "Biometric Lift & Lobby", detail: "24/7 guard and parcel locker desk." },
    ],
    mealPlan: [
      { meal: "Breakfast", timing: "7:30 AM – 10:00 AM", items: "Parathas, Eggs, Poha, Oats & Fresh Juice" },
      { meal: "Dinner", timing: "8:00 PM – 10:30 PM", items: "North Indian buffet, Salad bar & Dessert on Fridays" },
    ],
    nearby: [
      { place: "Sector 55-56 Rapid Metro", distance: "800 m" },
      { place: "CyberHub / Cyber City", distance: "18 min" },
      { place: "One Horizon Center", distance: "10 min" },
    ],
    rules: [
      "Zero curfew with resident access card",
      "Transparent monthly billing via app/WhatsApp",
      "1-month notice period",
    ],
    testimonials: [
      {
        name: "Kabir Malhotra",
        role: "Strategy Associate, Cyber City",
        quote: "The rooftop gym and morning shuttle to Rapid Metro made Gurugram living effortless.",
      },
    ],
  },

  "cornerstone-boys-mess": {
    slug: "cornerstone-boys-mess",
    brandName: "Cornerstone Boys & Mess",
    emoji: "🍛",
    caption: "Hearty mess specials, cricket lounge & clear bed vacancy board",
    funQuote: "Come hungry, stay happy — Sunday biryani is non-negotiable 🍛🏏",
    tagline: "Trusted Boys PG & Famous Home-Style Mess in Karve Nagar",
    pgType: "Boys PG",
    tierTag: "Campus",
    layoutVariant: "bulletin-board",
    fontStyle: "mono",
    city: "Pune",
    locality: "Karve Nagar",
    address: "33, Cummins College Road, Karve Nagar, Pune 411052",
    phone: "+91 98230 88225",
    heroImage:
      "https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=1400&q=80",
    galleryImages: [
      "https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=900&q=80",
    ],
    accentBg: "bg-amber-700",
    accentText: "text-amber-800",
    accentBorder: "border-amber-300",
    accentSoftBg: "bg-amber-50",
    heroGradient: "from-stone-950 via-amber-950 to-stone-900",
    boardTitle: "🍛 Mess & Cricket Board",
    boardItems: [
      { badge: "SUNDAY", text: "Unlimited Veg/Chicken Biryani & Gulab Jamun every Sunday 1 PM" },
      { badge: "IPL / TV", text: "65-inch Smart TV Lounge on Floor 1 for match nights" },
      { badge: "BEDS", text: "7 Double Sharing & 4 Triple Sharing beds open now" },
    ],
    rooms: [
      {
        name: "Double Sharing + Full Mess",
        occupancy: "Double Sharing",
        price: "₹8,400 / mo",
        deposit: "₹5,000 Deposit",
        availableBeds: 7,
        features: ["Unlimited mess meals", "Study desk", "Wi-Fi 150 Mbps", "Bike parking"],
      },
      {
        name: "Triple Sharing + Full Mess",
        occupancy: "Triple Sharing",
        price: "₹6,900 / mo",
        deposit: "₹4,000 Deposit",
        availableBeds: 4,
        features: ["Spacious cot layout", "Individual lockers", "RO water", "Daily sweeping"],
      },
    ],
    amenities: [
      { title: "Unlimited Homely Mess", detail: "Famous across Karve Nagar for clean, tasty meals." },
      { title: "Match-Night TV Lounge", detail: "Watch IPL and Champions League together." },
      { title: "High-Speed Wi-Fi", detail: "Dual-band routers on all floors." },
      { title: "Gated Bike Parking", detail: "Safe parking for students and engineers." },
    ],
    mealPlan: [
      { meal: "Breakfast", timing: "7:30 AM – 9:30 AM", items: "Poha, Misal Pav, Sabudana & Tea" },
      { meal: "Lunch", timing: "12:30 PM – 2:30 PM", items: "Unlimited Chapati, Bhaji, Varun-Bhaat & Chaas" },
      { meal: "Dinner", timing: "8:00 PM – 10:00 PM", items: "Roti, Paneer/Egg Curry, Dal Tadka & Rice" },
    ],
    nearby: [
      { place: "Karve Nagar Chowk", distance: "300 m" },
      { place: "Kothrud Stand", distance: "1.2 km" },
      { place: "Warje IT Park", distance: "2.5 km" },
    ],
    rules: [
      "Friendly hostel atmosphere — no ragging strictly enforced",
      "Dining hall open during scheduled meal windows",
      "15-day prior notice before vacating",
    ],
    testimonials: [
      {
        name: "Omkar Deshpande",
        role: "Engineering Student",
        quote: "You never need outside tiffin here — the mess food alone makes this PG worth it.",
      },
    ],
  },
};

export const DEMO_SLUG_LIST = Object.keys(DEMO_SITES);
