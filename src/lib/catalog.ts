import { createServerSupabaseClient, isServerSupabaseConfigured } from "@/lib/supabase/server";
import type { Package, Template } from "@/types/database";

// 20 PG Website Templates matching supabase/seed.sql and src/lib/demos.ts
export const DEFAULT_TEMPLATES: Template[] = [
  {
    id: "22222222-2222-4222-8222-222222222201",
    name: "UrbanNest Coliving",
    slug: "urban-nest-coliving",
    category: "Co-ed / Coliving",
    description:
      "Sleek contemporary coliving template crafted for IT park professionals with high-speed Wi-Fi specs, workspace lounges, and flexible room tiers.",
    preview_image:
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=80",
    demo_url: "/demos/urban-nest-coliving",
    price: 14999,
    is_active: true,
    is_featured: true,
    highlights: ["🏙️ Tech-park commute badges", "💻 Co-working lounge board", "⚡ Instant WhatsApp booking"],
    sort_order: 1,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: "22222222-2222-4222-8222-222222222202",
    name: "SereneStays Girls PG",
    slug: "serene-stays-girls",
    category: "Girls PG",
    description:
      "Warm, trust-building layout highlighting biometric security, 24/7 warden support, home-style meals, and parent-friendly enquiry workflows.",
    preview_image:
      "https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=1200&q=80",
    demo_url: "/demos/serene-stays-girls",
    price: 14999,
    is_active: true,
    is_featured: true,
    highlights: ["🌸 Safety & warden spotlight", "🍲 Weekly home-food board", "👪 Parent assurance section"],
    sort_order: 2,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: "22222222-2222-4222-8222-222222222203",
    name: "MetroScholars Boys Hostel",
    slug: "metro-scholars-boys",
    category: "Boys PG",
    description:
      "Crisp student & exam-prep hostel template with study hall hours, library specs, metro distance, and a campus bulletin board.",
    preview_image:
      "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=1200&q=80",
    demo_url: "/demos/metro-scholars-boys",
    price: 9999,
    is_active: true,
    is_featured: false,
    highlights: ["📚 24/7 library notice board", "🚇 Metro & coaching distance", "🛏️ Quick bed availability"],
    sort_order: 3,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: "22222222-2222-4222-8222-222222222204",
    name: "LuxeHavens Studio",
    slug: "luxe-havens-studio",
    category: "Luxury Studio",
    description:
      "Editorial hospitality-grade design for serviced PG suites and private studios featuring housekeeping, gym, and concierge perks.",
    preview_image:
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80",
    demo_url: "/demos/luxe-havens-studio",
    price: 24999,
    is_active: true,
    is_featured: true,
    highlights: ["✨ Editorial serif styling", "🛎️ Concierge & housekeeping", "🏢 Corporate tie-up enquiry"],
    sort_order: 4,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: "22222222-2222-4222-8222-222222222205",
    name: "CampusHub Residence",
    slug: "campus-hub-residence",
    category: "Student Campus",
    description:
      "Vibrant multi-sharing student living website built around university campuses with roommate vibes, pinboards, and transparent rules.",
    preview_image:
      "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80",
    demo_url: "/demos/campus-hub-residence",
    price: 12999,
    is_active: true,
    is_featured: false,
    highlights: ["🎓 Campus walk timer", "📌 Hostel events pinboard", "🍕 Evening snacks schedule"],
    sort_order: 5,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: "22222222-2222-4222-8222-222222222206",
    name: "HeritageComfort PG",
    slug: "heritage-comfort-pg",
    category: "Budget PG",
    description:
      "Clean white, straightforward everyday PG website built for affordability, crystal-clear monthly rent tables, and one-tap WhatsApp calls.",
    preview_image:
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1200&q=80",
    demo_url: "/demos/heritage-comfort-pg",
    price: 5999,
    is_active: true,
    is_featured: false,
    highlights: ["🏡 Clean white classic layout", "📋 Simple monthly rent table", "💸 Low-budget friendly"],
    sort_order: 6,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: "22222222-2222-4222-8222-222222222207",
    name: "SimpleHome PG",
    slug: "simple-home-stay",
    category: "Budget PG",
    description:
      "Ultra-clean white minimal website with zero clutter. Shows room rents, tiffin timings, and owner phone number upfront.",
    preview_image:
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80",
    demo_url: "/demos/simple-home-stay",
    price: 4999,
    is_active: true,
    is_featured: false,
    highlights: ["🤍 Pure white minimalist UI", "📞 Direct owner call button", "⚡ Loads super fast on 4G"],
    sort_order: 7,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: "22222222-2222-4222-8222-222222222208",
    name: "Sunshine Ladies PG",
    slug: "sunshine-ladies-nest",
    category: "Girls PG",
    description:
      "Bright, clean white and warm marigold website tailored for budget-friendly working women and college girls PGs.",
    preview_image:
      "https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=1200&q=80",
    demo_url: "/demos/sunshine-ladies-nest",
    price: 6999,
    is_active: true,
    is_featured: false,
    highlights: ["🌻 Clean white + warm amber", "🔐 Gate & safety notice board", "🥗 Pure veg mess menu"],
    sort_order: 8,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: "22222222-2222-4222-8222-222222222209",
    name: "GreenLeaf Eco PG",
    slug: "green-leaf-hostel",
    category: "Co-ed / Coliving",
    description:
      "Fresh white and sage-green calm website ideal for garden-facing PGs, quiet residential streets, and eco-conscious stays.",
    preview_image:
      "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1200&q=80",
    demo_url: "/demos/green-leaf-hostel",
    price: 7499,
    is_active: true,
    is_featured: false,
    highlights: ["🌿 Calm white & sage theme", "☀️ Terrace garden showcase", "🧼 Daily hygiene checklist"],
    sort_order: 9,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: "22222222-2222-4222-8222-222222222210",
    name: "PocketStay Boys PG",
    slug: "pocket-stay-boys",
    category: "Boys PG",
    description:
      "Practical, no-frills clean white and sky-blue website designed for affordable boys PGs near industrial zones and colleges.",
    preview_image:
      "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1200&q=80",
    demo_url: "/demos/pocket-stay-boys",
    price: 5499,
    is_active: true,
    is_featured: false,
    highlights: ["🛏️ Budget rent-first layout", "🚲 Two-wheeler parking info", "🍽️ Simple 3-meal chart"],
    sort_order: 10,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: "22222222-2222-4222-8222-222222222211",
    name: "TechPod Residency",
    slug: "tech-pod-residency",
    category: "Co-ed / Coliving",
    description:
      "Modern monospace & cyan-accented website crafted for capsule pods, software engineers, and startup founders in IT corridors.",
    preview_image:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80",
    demo_url: "/demos/tech-pod-residency",
    price: 16999,
    is_active: true,
    is_featured: false,
    highlights: ["💻 Monospace tech typography", "🚀 1 Gbps Fiber & UPS specs", "🎧 Soundproof call booths"],
    sort_order: 11,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: "22222222-2222-4222-8222-222222222212",
    name: "VidyaBhavan Hostel",
    slug: "vidya-bhavan-hostel",
    category: "Student Campus",
    description:
      "Traditional, trustworthy clean white & terracotta website tailored for coaching hubs and disciplined university hostels.",
    preview_image:
      "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=1200&q=80",
    demo_url: "/demos/vidya-bhavan-hostel",
    price: 6499,
    is_active: true,
    is_featured: false,
    highlights: ["📝 Clean classic white look", "📖 Quiet study hours board", "👪 Parent fee transparency"],
    sort_order: 12,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: "22222222-2222-4222-8222-222222222213",
    name: "Breeze Coastal PG",
    slug: "breeze-coastal-pg",
    category: "Co-ed / Coliving",
    description:
      "Airy ocean-blue and crisp white template built for beach-city stays, digital nomads, and relaxed coliving homes.",
    preview_image:
      "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=1200&q=80",
    demo_url: "/demos/breeze-coastal-pg",
    price: 11999,
    is_active: true,
    is_featured: false,
    highlights: ["🌊 Fresh coastal color palette", "🏖️ Balcony & breeze rooms", "☕ Rooftop hangout board"],
    sort_order: 13,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: "22222222-2222-4222-8222-222222222214",
    name: "Royal Courtyard PG",
    slug: "royal-courtyard-pg",
    category: "Luxury Studio",
    description:
      "Refined cream and deep burgundy serif template for heritage bungalow PGs and premium single-occupancy residences.",
    preview_image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
    demo_url: "/demos/royal-courtyard-pg",
    price: 21999,
    is_active: true,
    is_featured: false,
    highlights: ["👑 Classic serif typography", "🏛️ Bungalow courtyard gallery", "🍽️ Chef-curated dining"],
    sort_order: 14,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: "22222222-2222-4222-8222-222222222215",
    name: "MetroLane Basic PG",
    slug: "metro-lane-pg",
    category: "Budget PG",
    description:
      "Plain, clean white timetable-style PG website with crisp monospace rent numbers, zero distractions, and clear metro distances.",
    preview_image:
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1200&q=80",
    demo_url: "/demos/metro-lane-pg",
    price: 4999,
    is_active: true,
    is_featured: false,
    highlights: ["🚇 Metro-first clean white UI", "📊 Monospace tariff chart", "⚡ Instant WhatsApp call"],
    sort_order: 15,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: "22222222-2222-4222-8222-222222222216",
    name: "Rosewood Girls Villa",
    slug: "rosewood-girls-villa",
    category: "Girls PG",
    description:
      "Graceful plum and soft lavender boutique girls residence website featuring curated interiors, safety logs, and parent reviews.",
    preview_image:
      "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1200&q=80",
    demo_url: "/demos/rosewood-girls-villa",
    price: 15999,
    is_active: true,
    is_featured: false,
    highlights: ["🌷 Boutique serif aesthetic", "🛡️ 24/7 security & CCTV", "🍵 Evening tea & bakery"],
    sort_order: 16,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: "22222222-2222-4222-8222-222222222217",
    name: "HustleHub Co-Dorm",
    slug: "hustle-hub-dorm",
    category: "Student Campus",
    description:
      "High-energy coral and slate student dorm site with community bulletin boards, hackathon nights, and affordable bunk tiers.",
    preview_image:
      "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=1200&q=80",
    demo_url: "/demos/hustle-hub-dorm",
    price: 10999,
    is_active: true,
    is_featured: false,
    highlights: ["⚡ Energetic campus pinboard", "🎮 Game & movie night schedule", "☕ 24/7 coffee pantry"],
    sort_order: 17,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: "22222222-2222-4222-8222-222222222218",
    name: "Shanti Niwas PG",
    slug: "shanti-niwas-pg",
    category: "Budget PG",
    description:
      "Clean white, homely family-run PG website with peaceful olive accents, simple house rules, and transparent electricity billing.",
    preview_image:
      "https://images.unsplash.com/photo-1560185007-cde436f6a4d0?auto=format&fit=crop&w=1200&q=80",
    demo_url: "/demos/shanti-niwas-pg",
    price: 5999,
    is_active: true,
    is_featured: false,
    highlights: ["🪴 Clean white homely design", "🍛 Home-cooked tiffin menu", "📝 Transparent deposit terms"],
    sort_order: 18,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: "22222222-2222-4222-8222-222222222219",
    name: "Skyline Loft Suites",
    slug: "skyline-loft-pg",
    category: "Luxury Studio",
    description:
      "Bold slate and sunset-orange executive loft website built for high-rise serviced PGs with rooftop fitness and valet parking.",
    preview_image:
      "https://images.unsplash.com/photo-1502672023488-70e25813eb80?auto=format&fit=crop&w=1200&q=80",
    demo_url: "/demos/skyline-loft-pg",
    price: 19999,
    is_active: true,
    is_featured: false,
    highlights: ["🌇 Bold modern loft showcase", "🏋️ Rooftop gym & skyline deck", "🚗 Basement EV parking"],
    sort_order: 19,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: "22222222-2222-4222-8222-222222222220",
    name: "Cornerstone Boys & Mess",
    slug: "cornerstone-boys-mess",
    category: "Boys PG",
    description:
      "Warm mustard and espresso-brown notice-board website famous for hearty hostel food, cricket screenings, and clear bed availability.",
    preview_image:
      "https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=1200&q=80",
    demo_url: "/demos/cornerstone-boys-mess",
    price: 8499,
    is_active: true,
    is_featured: false,
    highlights: ["🍛 Mess special notice board", "🏏 Weekend TV lounge", "🛏️ Instant room enquiry"],
    sort_order: 20,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
];

export const DEFAULT_PACKAGES: Package[] = [
  {
    id: "11111111-1111-4111-8111-111111111101",
    name: "Starter",
    slug: "starter",
    price: 7999,
    description: "Essential 5-page PG website with room showcase and direct WhatsApp enquiries.",
    features: [
      "Up to 5 custom pages",
      "Mobile-responsive design",
      "Room & tariff showcase",
      "WhatsApp enquiry button",
      "Google Maps location embed",
      "Basic SEO setup",
    ],
    delivery_days: 5,
    is_popular: false,
    is_active: true,
    created_at: new Date().toISOString(),
  },
  {
    id: "11111111-1111-4111-8111-111111111102",
    name: "Professional",
    slug: "professional",
    price: 14999,
    description:
      "Complete conversion-focused PG website with interactive amenities, meal menu, and lead capture.",
    features: [
      "Up to 10 custom pages",
      "Everything in Starter",
      "Interactive room & bed matrix",
      "Weekly mess & food menu",
      "Photo & video gallery",
      "Tenant visit booking form",
      "Google Reviews integration",
      "1-year technical support",
    ],
    delivery_days: 7,
    is_popular: true,
    is_active: true,
    created_at: new Date().toISOString(),
  },
  {
    id: "11111111-1111-4111-8111-111111111103",
    name: "Premium",
    slug: "premium",
    price: 24999,
    description:
      "Multi-property PG brand platform with virtual tour sections, custom branding, and priority launch.",
    features: [
      "Unlimited property pages",
      "Everything in Professional",
      "Multi-branch property switcher",
      "360 virtual tour embeds",
      "Custom domain & SSL setup",
      "Local SEO & Google Business sync",
      "Priority 4-day delivery",
      "Dedicated account manager",
    ],
    delivery_days: 4,
    is_popular: false,
    is_active: true,
    created_at: new Date().toISOString(),
  },
];

export async function getActiveTemplates(): Promise<{ templates: Template[]; fromDatabase: boolean }> {
  if (!isServerSupabaseConfigured()) {
    return { templates: DEFAULT_TEMPLATES, fromDatabase: false };
  }

  try {
    const supabase = await createServerSupabaseClient();
    const { data, error } = await supabase
      .from("templates")
      .select("*")
      .eq("is_active", true)
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: true });

    if (error || !data || data.length === 0) {
      return { templates: DEFAULT_TEMPLATES, fromDatabase: false };
    }

    return { templates: data as Template[], fromDatabase: true };
  } catch {
    return { templates: DEFAULT_TEMPLATES, fromDatabase: false };
  }
}

export async function getActivePackages(): Promise<{ packages: Package[]; fromDatabase: boolean }> {
  if (!isServerSupabaseConfigured()) {
    return { packages: DEFAULT_PACKAGES, fromDatabase: false };
  }

  try {
    const supabase = await createServerSupabaseClient();
    const { data, error } = await supabase
      .from("packages")
      .select("*")
      .eq("is_active", true)
      .order("price", { ascending: true });

    if (error || !data || data.length === 0) {
      return { packages: DEFAULT_PACKAGES, fromDatabase: false };
    }

    return { packages: data as Package[], fromDatabase: true };
  } catch {
    return { packages: DEFAULT_PACKAGES, fromDatabase: false };
  }
}
