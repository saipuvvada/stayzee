-- STAYCRAFT Seed Data
-- 1. Templates (6 live PG website templates) & Packages (Starter, Professional, Premium)
-- 2. Clearly labelled SAMPLE records (is_sample = true) for development previews.
--    Admin analytics can toggle sample records off to view real customer records only.

-- ============================================================================
-- PACKAGES
-- ============================================================================
INSERT INTO public.packages (id, name, slug, price, description, features, delivery_days, is_popular, is_active)
VALUES
  (
    '11111111-1111-4111-8111-111111111101',
    'Starter',
    'starter',
    7999,
    'Essential 5-page PG website with room showcase and direct WhatsApp enquiries.',
    '["Up to 5 custom pages", "Mobile-responsive design", "Room & tariff showcase", "WhatsApp enquiry button", "Google Maps location embed", "Basic SEO setup"]'::jsonb,
    5,
    FALSE,
    TRUE
  ),
  (
    '11111111-1111-4111-8111-111111111102',
    'Professional',
    'professional',
    14999,
    'Complete conversion-focused PG website with interactive amenities, meal menu, and lead capture.',
    '["Up to 10 custom pages", "Everything in Starter", "Interactive room & bed matrix", "Weekly mess & food menu", "Photo & video gallery", "Tenant visit booking form", "Google Reviews integration", "1-year technical support"]'::jsonb,
    7,
    TRUE,
    TRUE
  ),
  (
    '11111111-1111-4111-8111-111111111103',
    'Premium',
    'premium',
    24999,
    'Multi-property PG brand platform with virtual tour sections, custom branding, and priority launch.',
    '["Unlimited property pages", "Everything in Professional", "Multi-branch property switcher", "360 virtual tour embeds", "Custom domain & SSL setup", "Local SEO & Google Business sync", "Priority 4-day delivery", "Dedicated account manager"]'::jsonb,
    4,
    FALSE,
    TRUE
  )
ON CONFLICT (slug) DO UPDATE SET
  name = EXCLUDED.name,
  price = EXCLUDED.price,
  description = EXCLUDED.description,
  features = EXCLUDED.features,
  delivery_days = EXCLUDED.delivery_days,
  is_popular = EXCLUDED.is_popular,
  is_active = EXCLUDED.is_active;

-- ============================================================================
-- 20 LIVE PG TEMPLATES
-- ============================================================================
INSERT INTO public.templates (id, name, slug, category, description, preview_image, demo_url, price, is_active, is_featured, highlights, sort_order)
VALUES
  ('22222222-2222-4222-8222-222222222201', 'UrbanNest Coliving', 'urban-nest-coliving', 'Co-ed / Coliving', 'Sleek contemporary coliving template crafted for IT park professionals with high-speed Wi-Fi specs, workspace lounges, and flexible room tiers.', 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=80', '/demos/urban-nest-coliving', 14999, TRUE, TRUE, '["🏙️ Tech-park commute badges", "💻 Co-working lounge board", "⚡ Instant WhatsApp booking"]'::jsonb, 1),
  ('22222222-2222-4222-8222-222222222202', 'SereneStays Girls PG', 'serene-stays-girls', 'Girls PG', 'Warm, trust-building layout highlighting biometric security, 24/7 warden support, home-style meals, and parent-friendly enquiry workflows.', 'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=1200&q=80', '/demos/serene-stays-girls', 14999, TRUE, TRUE, '["🌸 Safety & warden spotlight", "🍲 Weekly home-food board", "👪 Parent assurance section"]'::jsonb, 2),
  ('22222222-2222-4222-8222-222222222203', 'MetroScholars Boys Hostel', 'metro-scholars-boys', 'Boys PG', 'Crisp student & exam-prep hostel template with study hall hours, library specs, metro distance, and a campus bulletin board.', 'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=1200&q=80', '/demos/metro-scholars-boys', 9999, TRUE, FALSE, '["📚 24/7 library notice board", "🚇 Metro & coaching distance", "🛏️ Quick bed availability"]'::jsonb, 3),
  ('22222222-2222-4222-8222-222222222204', 'LuxeHavens Studio', 'luxe-havens-studio', 'Luxury Studio', 'Editorial hospitality-grade design for serviced PG suites and private studios featuring housekeeping, gym, and concierge perks.', 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80', '/demos/luxe-havens-studio', 24999, TRUE, TRUE, '["✨ Editorial serif styling", "🛎️ Concierge & housekeeping", "🏢 Corporate tie-up enquiry"]'::jsonb, 4),
  ('22222222-2222-4222-8222-222222222205', 'CampusHub Residence', 'campus-hub-residence', 'Student Campus', 'Vibrant multi-sharing student living website built around university campuses with roommate vibes, pinboards, and transparent rules.', 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80', '/demos/campus-hub-residence', 12999, TRUE, FALSE, '["🎓 Campus walk timer", "📌 Hostel events pinboard", "🍕 Evening snacks schedule"]'::jsonb, 5),
  ('22222222-2222-4222-8222-222222222206', 'HeritageComfort PG', 'heritage-comfort-pg', 'Budget PG', 'Clean white, straightforward everyday PG website built for affordability, crystal-clear monthly rent tables, and one-tap WhatsApp calls.', 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1200&q=80', '/demos/heritage-comfort-pg', 5999, TRUE, FALSE, '["🏡 Clean white classic layout", "📋 Simple monthly rent table", "💸 Low-budget friendly"]'::jsonb, 6),
  ('22222222-2222-4222-8222-222222222207', 'SimpleHome PG', 'simple-home-stay', 'Budget PG', 'Ultra-clean white minimal website with zero clutter. Shows room rents, tiffin timings, and owner phone number upfront.', 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80', '/demos/simple-home-stay', 4999, TRUE, FALSE, '["🤍 Pure white minimalist UI", "📞 Direct owner call button", "⚡ Loads super fast on 4G"]'::jsonb, 7),
  ('22222222-2222-4222-8222-222222222208', 'Sunshine Ladies PG', 'sunshine-ladies-nest', 'Girls PG', 'Bright, clean white and warm marigold website tailored for budget-friendly working women and college girls PGs.', 'https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=1200&q=80', '/demos/sunshine-ladies-nest', 6999, TRUE, FALSE, '["🌻 Clean white + warm amber", "🔐 Gate & safety notice board", "🥗 Pure veg mess menu"]'::jsonb, 8),
  ('22222222-2222-4222-8222-222222222209', 'GreenLeaf Eco PG', 'green-leaf-hostel', 'Co-ed / Coliving', 'Fresh white and sage-green calm website ideal for garden-facing PGs, quiet residential streets, and eco-conscious stays.', 'https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1200&q=80', '/demos/green-leaf-hostel', 7499, TRUE, FALSE, '["🌿 Calm white & sage theme", "☀️ Terrace garden showcase", "🧼 Daily hygiene checklist"]'::jsonb, 9),
  ('22222222-2222-4222-8222-222222222210', 'PocketStay Boys PG', 'pocket-stay-boys', 'Boys PG', 'Practical, no-frills clean white and sky-blue website designed for affordable boys PGs near industrial zones and colleges.', 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1200&q=80', '/demos/pocket-stay-boys', 5499, TRUE, FALSE, '["🛏️ Budget rent-first layout", "🚲 Two-wheeler parking info", "🍽️ Simple 3-meal chart"]'::jsonb, 10),
  ('22222222-2222-4222-8222-222222222211', 'TechPod Residency', 'tech-pod-residency', 'Co-ed / Coliving', 'Modern monospace & cyan-accented website crafted for capsule pods, software engineers, and startup founders in IT corridors.', 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80', '/demos/tech-pod-residency', 16999, TRUE, FALSE, '["💻 Monospace tech typography", "🚀 1 Gbps Fiber & UPS specs", "🎧 Soundproof call booths"]'::jsonb, 11),
  ('22222222-2222-4222-8222-222222222212', 'VidyaBhavan Hostel', 'vidya-bhavan-hostel', 'Student Campus', 'Traditional, trustworthy clean white & terracotta website tailored for coaching hubs and disciplined university hostels.', 'https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=1200&q=80', '/demos/vidya-bhavan-hostel', 6499, TRUE, FALSE, '["📝 Clean classic white look", "📖 Quiet study hours board", "👪 Parent fee transparency"]'::jsonb, 12),
  ('22222222-2222-4222-8222-222222222213', 'Breeze Coastal PG', 'breeze-coastal-pg', 'Co-ed / Coliving', 'Airy ocean-blue and crisp white template built for beach-city stays, digital nomads, and relaxed coliving homes.', 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=1200&q=80', '/demos/breeze-coastal-pg', 11999, TRUE, FALSE, '["🌊 Fresh coastal color palette", "🏖️ Balcony & breeze rooms", "☕ Rooftop hangout board"]'::jsonb, 13),
  ('22222222-2222-4222-8222-222222222214', 'Royal Courtyard PG', 'royal-courtyard-pg', 'Luxury Studio', 'Refined cream and deep burgundy serif template for heritage bungalow PGs and premium single-occupancy residences.', 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80', '/demos/royal-courtyard-pg', 21999, TRUE, FALSE, '["👑 Classic serif typography", "🏛️ Bungalow courtyard gallery", "🍽️ Chef-curated dining"]'::jsonb, 14),
  ('22222222-2222-4222-8222-222222222215', 'MetroLane Basic PG', 'metro-lane-pg', 'Budget PG', 'Plain, clean white timetable-style PG website with crisp monospace rent numbers, zero distractions, and clear metro distances.', 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1200&q=80', '/demos/metro-lane-pg', 4999, TRUE, FALSE, '["🚇 Metro-first clean white UI", "📊 Monospace tariff chart", "⚡ Instant WhatsApp call"]'::jsonb, 15),
  ('22222222-2222-4222-8222-222222222216', 'Rosewood Girls Villa', 'rosewood-girls-villa', 'Girls PG', 'Graceful plum and soft lavender boutique girls residence website featuring curated interiors, safety logs, and parent reviews.', 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1200&q=80', '/demos/rosewood-girls-villa', 15999, TRUE, FALSE, '["🌷 Boutique serif aesthetic", "🛡️ 24/7 security & CCTV", "🍵 Evening tea & bakery"]'::jsonb, 16),
  ('22222222-2222-4222-8222-222222222217', 'HustleHub Co-Dorm', 'hustle-hub-dorm', 'Student Campus', 'High-energy coral and slate student dorm site with community bulletin boards, hackathon nights, and affordable bunk tiers.', 'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=1200&q=80', '/demos/hustle-hub-dorm', 10999, TRUE, FALSE, '["⚡ Energetic campus pinboard", "🎮 Game & movie night schedule", "☕ 24/7 coffee pantry"]'::jsonb, 17),
  ('22222222-2222-4222-8222-222222222218', 'Shanti Niwas PG', 'shanti-niwas-pg', 'Budget PG', 'Clean white, homely family-run PG website with peaceful olive accents, simple house rules, and transparent electricity billing.', 'https://images.unsplash.com/photo-1560185007-cde436f6a4d0?auto=format&fit=crop&w=1200&q=80', '/demos/shanti-niwas-pg', 5999, TRUE, FALSE, '["🪴 Clean white homely design", "🍛 Home-cooked tiffin menu", "📝 Transparent deposit terms"]'::jsonb, 18),
  ('22222222-2222-4222-8222-222222222219', 'Skyline Loft Suites', 'skyline-loft-pg', 'Luxury Studio', 'Bold slate and sunset-orange executive loft website built for high-rise serviced PGs with rooftop fitness and valet parking.', 'https://images.unsplash.com/photo-1502672023488-70e25813eb80?auto=format&fit=crop&w=1200&q=80', '/demos/skyline-loft-pg', 19999, TRUE, FALSE, '["🌇 Bold modern loft showcase", "🏋️ Rooftop gym & skyline deck", "🚗 Basement EV parking"]'::jsonb, 19),
  ('22222222-2222-4222-8222-222222222220', 'Cornerstone Boys & Mess', 'cornerstone-boys-mess', 'Boys PG', 'Warm mustard and espresso-brown notice-board website famous for hearty hostel food, cricket screenings, and clear bed availability.', 'https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=1200&q=80', '/demos/cornerstone-boys-mess', 8499, TRUE, FALSE, '["🍛 Mess special notice board", "🏏 Weekend TV lounge", "🛏️ Instant room enquiry"]'::jsonb, 20)
ON CONFLICT (slug) DO UPDATE SET
  name = EXCLUDED.name,
  category = EXCLUDED.category,
  description = EXCLUDED.description,
  preview_image = EXCLUDED.preview_image,
  demo_url = EXCLUDED.demo_url,
  price = EXCLUDED.price,
  is_active = EXCLUDED.is_active,
  is_featured = EXCLUDED.is_featured,
  highlights = EXCLUDED.highlights,
  sort_order = EXCLUDED.sort_order;

-- ============================================================================
-- SAMPLE SEED DATA (is_sample = TRUE) FOR DEVELOPMENT PREVIEW
-- Clearly separated from real customer records in Admin Analytics.
-- ============================================================================
INSERT INTO public.customers (id, name, email, phone, business_name, city, address, is_sample, created_at)
VALUES
  ('33333333-3333-4333-8333-333333333301', 'Rohan Kulkarni', 'rohan@urbannestpg.example', '+91 98450 11223', 'UrbanNest Residences', 'Bengaluru', '14th Main, Indiranagar, Bengaluru 560038', TRUE, NOW() - INTERVAL '42 days'),
  ('33333333-3333-4333-8333-333333333302', 'Meera Deshmukh', 'meera@serenepg.example', '+91 98220 44556', 'Serene Ladies Hostel', 'Pune', 'Paud Road, Kothrud, Pune 411038', TRUE, NOW() - INTERVAL '28 days'),
  ('33333333-3333-4333-8333-333333333303', 'Vikram Sharma', 'vikram@scholarsden.example', '+91 98110 77889', 'Scholars Den Boys PG', 'Delhi', 'Batra Cinema Road, Mukherjee Nagar, Delhi 110009', TRUE, NOW() - INTERVAL '18 days'),
  ('33333333-3333-4333-8333-333333333304', 'Ananya Reddy', 'ananya@luxehavens.example', '+91 98490 33445', 'LuxeHavens Coliving', 'Hyderabad', 'Madhapur Main Rd, Hitech City, Hyderabad 500081', TRUE, NOW() - INTERVAL '9 days'),
  ('33333333-3333-4333-8333-333333333305', 'Suresh Patel', 'suresh@heritagepg.example', '+91 98250 99001', 'Heritage Home PG', 'Ahmedabad', 'CG Road, Navrangpura, Ahmedabad 380009', TRUE, NOW() - INTERVAL '3 days')
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.orders (
  id, order_number, customer_id, template_id, package_id, pg_name,
  business_details, facilities, requirements,
  total_amount, advance_amount, balance_amount,
  status, preview_url, estimated_delivery_date, is_sample, created_at
)
VALUES
  (
    '44444444-4444-4444-8444-444444444401',
    'SC-2026-1001',
    '33333333-3333-4333-8333-333333333301',
    '22222222-2222-4222-8222-222222222201',
    '11111111-1111-4111-8111-111111111103',
    'UrbanNest Residences Indiranagar',
    '{"owner_name":"Rohan Kulkarni","contact_number":"+91 98450 11223","email":"rohan@urbannestpg.example","city":"Bengaluru","full_address":"14th Main, Indiranagar, Bengaluru 560038","property_count":2,"accommodation_type":"Co-ed","preferred_domain":"urbannestpg.in"}'::jsonb,
    '{"room_count":48,"room_types":["Single","Double Sharing","Studio"],"pricing":"Rs 11,500 - Rs 21,000/month","amenities":["Gym","Co-working Lounge","Power Backup"],"food_facilities":"3 meals + evening snacks","wifi":"300 Mbps Fiber","laundry":"Automated washing machines","security":"Biometric + 24/7 CCTV","parking":"Two-wheeler & Car","housekeeping":"Daily room cleaning","property_description":"Modern coliving near Indiranagar Metro."}'::jsonb,
    '{"required_pages":["Home","Rooms","Amenities","Pricing","Contact"],"required_features":["WhatsApp Booking","Room Availability Matrix","Google Maps"],"custom_requirements":"Include branch switcher for Indiranagar & Koramangala","acquisition_source":"Google Search"}'::jsonb,
    24999,
    12500,
    0,
    'launched',
    'https://urbannest-demo.staycraft.in',
    (CURRENT_DATE - INTERVAL '25 days')::date,
    TRUE,
    NOW() - INTERVAL '40 days'
  ),
  (
    '44444444-4444-4444-8444-444444444402',
    'SC-2026-1002',
    '33333333-3333-4333-8333-333333333302',
    '22222222-2222-4222-8222-222222222202',
    '11111111-1111-4111-8111-111111111102',
    'Serene Ladies Hostel',
    '{"owner_name":"Meera Deshmukh","contact_number":"+91 98220 44556","email":"meera@serenepg.example","city":"Pune","full_address":"Paud Road, Kothrud, Pune 411038","property_count":1,"accommodation_type":"Girls","preferred_domain":"sereneladiespg.com"}'::jsonb,
    '{"room_count":32,"room_types":["Double Sharing","Triple Sharing"],"pricing":"Rs 8,500 - Rs 11,500/month","amenities":["Reading Room","RO Water","Induction Pantry"],"food_facilities":"Pure veg home-style meals","wifi":"150 Mbps Wi-Fi","laundry":"Included twice weekly","security":"Female warden + Biometric gate","parking":"Scooter parking","housekeeping":"Daily housekeeping","property_description":"Safe, peaceful girls hostel near MIT College."}'::jsonb,
    '{"required_pages":["Home","Rooms","Safety","Meal Menu","Contact"],"required_features":["WhatsApp Booking","Parent Enquiry Form","Meal Menu"],"custom_requirements":"Highlight parent feedback quotes","acquisition_source":"Instagram"}'::jsonb,
    14999,
    7500,
    7499,
    'awaiting_approval',
    'https://serenestays-preview.staycraft.in',
    (CURRENT_DATE + INTERVAL '3 days')::date,
    TRUE,
    NOW() - INTERVAL '22 days'
  ),
  (
    '44444444-4444-4444-8444-444444444403',
    'SC-2026-1003',
    '33333333-3333-4333-8333-333333333303',
    '22222222-2222-4222-8222-222222222203',
    '11111111-1111-4111-8111-111111111102',
    'Scholars Den Boys PG',
    '{"owner_name":"Vikram Sharma","contact_number":"+91 98110 77889","email":"vikram@scholarsden.example","city":"Delhi","full_address":"Batra Cinema Road, Mukherjee Nagar, Delhi 110009","property_count":1,"accommodation_type":"Boys","preferred_domain":"scholarsdenpg.in"}'::jsonb,
    '{"room_count":60,"room_types":["Single","Double Sharing"],"pricing":"Rs 9,000 - Rs 14,500/month","amenities":["24/7 Library","AC Rooms","Power Backup"],"food_facilities":"Breakfast, Lunch, Dinner","wifi":"200 Mbps Dual-ISP","laundry":"Paid laundry pickup","security":"CCTV + Night guard","parking":"No parking","housekeeping":"Alternate day","property_description":"Dedicated UPSC & SSC prep hostel."}'::jsonb,
    '{"required_pages":["Home","Rooms","Study Hall","Contact"],"required_features":["WhatsApp Booking","Google Maps"],"custom_requirements":"Show walking distance to major coaching centres","acquisition_source":"Referral"}'::jsonb,
    14999,
    7000,
    7999,
    'development',
    NULL,
    (CURRENT_DATE + INTERVAL '6 days')::date,
    TRUE,
    NOW() - INTERVAL '14 days'
  ),
  (
    '44444444-4444-4444-8444-444444444404',
    'SC-2026-1004',
    '33333333-3333-4333-8333-333333333304',
    '22222222-2222-4222-8222-222222222204',
    '11111111-1111-4111-8111-111111111103',
    'LuxeHavens Hitech Studios',
    '{"owner_name":"Ananya Reddy","contact_number":"+91 98490 33445","email":"ananya@luxehavens.example","city":"Hyderabad","full_address":"Madhapur Main Rd, Hitech City, Hyderabad 500081","property_count":3,"accommodation_type":"Co-ed","preferred_domain":"luxehavens.co"}'::jsonb,
    '{"room_count":75,"room_types":["Studio","Single Executive"],"pricing":"Rs 18,000 - Rs 28,000/month","amenities":["Gym","Rooftop Cafe","Smart Locks"],"food_facilities":"Buffet breakfast + dinner","wifi":"500 Mbps Mesh","laundry":"In-room washer","security":"Access card + Guard","parking":"Basement EV parking","housekeeping":"Daily hotel-style","property_description":"Executive studios for tech leads."}'::jsonb,
    '{"required_pages":["Home","Suites","Amenities","Corporate Tie-ups","Contact"],"required_features":["Virtual Tour","WhatsApp Booking","Photo Gallery"],"custom_requirements":"Warm gold & charcoal accent palette","acquisition_source":"Google Ads"}'::jsonb,
    24999,
    10000,
    14999,
    'order_confirmed',
    NULL,
    (CURRENT_DATE + INTERVAL '9 days')::date,
    TRUE,
    NOW() - INTERVAL '6 days'
  ),
  (
    '44444444-4444-4444-8444-444444444405',
    'SC-2026-1005',
    '33333333-3333-4333-8333-333333333305',
    '22222222-2222-4222-8222-222222222206',
    '11111111-1111-4111-8111-111111111101',
    'Heritage Home PG',
    '{"owner_name":"Suresh Patel","contact_number":"+91 98250 99001","email":"suresh@heritagepg.example","city":"Ahmedabad","full_address":"CG Road, Navrangpura, Ahmedabad 380009","property_count":1,"accommodation_type":"Boys","preferred_domain":"heritagehomepg.in"}'::jsonb,
    '{"room_count":22,"room_types":["Double Sharing","Triple Sharing"],"pricing":"Rs 6,500 - Rs 8,500/month","amenities":["AC Option","Dining Hall","TV Lounge"],"food_facilities":"Gujarati & North Indian meals","wifi":"100 Mbps Wi-Fi","laundry":"Weekly ironing & wash","security":"CCTV + Gate lock 11 PM","parking":"Two-wheeler","housekeeping":"Daily","property_description":"Clean budget PG near Gujarat University."}'::jsonb,
    '{"required_pages":["Home","Rooms","Contact"],"required_features":["WhatsApp Booking"],"custom_requirements":"Keep rent table very clear","acquisition_source":"Direct"}'::jsonb,
    7999,
    0,
    7999,
    'new_enquiry',
    NULL,
    NULL,
    TRUE,
    NOW() - INTERVAL '2 days'
  )
ON CONFLICT (order_number) DO NOTHING;

-- Sample Payments (triggers automatically sync advance_amount and balance_amount)
INSERT INTO public.payments (
  id, order_id, amount, payment_type, payment_method, payment_source,
  transaction_reference, payment_date, notes, is_verified_by_gateway, is_sample
)
VALUES
  ('55555555-5555-4555-8555-555555555501', '44444444-4444-4444-8444-444444444401', 12500, 'advance', 'upi', 'manual', 'UPI-SC-401-ADV', (CURRENT_DATE - INTERVAL '39 days')::date, '50% advance via Google Pay', FALSE, TRUE),
  ('55555555-5555-4555-8555-555555555502', '44444444-4444-4444-8444-444444444401', 12499, 'final', 'bank_transfer', 'manual', 'NEFT-SC-401-FIN', (CURRENT_DATE - INTERVAL '25 days')::date, 'Final payment before launch', FALSE, TRUE),
  ('55555555-5555-4555-8555-555555555503', '44444444-4444-4444-8444-444444444402', 7500, 'advance', 'upi', 'manual', 'UPI-SC-402-ADV', (CURRENT_DATE - INTERVAL '20 days')::date, '50% advance recorded manually', FALSE, TRUE),
  ('55555555-5555-4555-8555-555555555504', '44444444-4444-4444-8444-444444444403', 7000, 'advance', 'bank_transfer', 'manual', 'IMPS-SC-403-ADV', (CURRENT_DATE - INTERVAL '12 days')::date, 'Advance received via IMPS', FALSE, TRUE),
  ('55555555-5555-4555-8555-555555555505', '44444444-4444-4444-8444-444444444404', 10000, 'advance', 'upi', 'manual', 'UPI-SC-404-ADV', (CURRENT_DATE - INTERVAL '5 days')::date, 'Initial booking advance', FALSE, TRUE)
ON CONFLICT (id) DO NOTHING;

-- Sample Enquiries
INSERT INTO public.enquiries (
  id, enquiry_code, customer_id, template_id, package_id, pg_name, city,
  message, source, status, follow_up_date, notes, is_sample, created_at
)
VALUES
  (
    '66666666-6666-4666-8666-666666666601',
    'ENQ-2026-101',
    '33333333-3333-4333-8333-333333333305',
    '22222222-2222-4222-8222-222222222206',
    '11111111-1111-4111-8111-111111111101',
    'Heritage Home PG',
    'Ahmedabad',
    'Looking to launch before semester admissions start next month. Can you include Gujarati & English menu toggle?',
    'Website Enquiry Form',
    'new',
    (CURRENT_DATE + INTERVAL '1 day')::date,
    'Call after 4 PM IST',
    TRUE,
    NOW() - INTERVAL '1 day'
  ),
  (
    '66666666-6666-4666-8666-666666666602',
    'ENQ-2026-102',
    '33333333-3333-4333-8333-333333333302',
    '22222222-2222-4222-8222-222222222202',
    '11111111-1111-4111-8111-111111111102',
    'Serene Ladies Hostel Annex',
    'Pune',
    'Planning a second girls PG wing in Baner, want pricing for multi-property upgrade.',
    'WhatsApp',
    'contacted',
    (CURRENT_DATE + INTERVAL '3 days')::date,
    'Sent Professional vs Premium upgrade quote',
    TRUE,
    NOW() - INTERVAL '4 days'
  )
ON CONFLICT (enquiry_code) DO NOTHING;

-- Sample Status History
INSERT INTO public.order_status_history (id, order_id, previous_status, new_status, created_at)
VALUES
  ('77777777-7777-4777-8777-777777777701', '44444444-4444-4444-8444-444444444401', NULL, 'new_enquiry', NOW() - INTERVAL '40 days'),
  ('77777777-7777-4777-8777-777777777702', '44444444-4444-4444-8444-444444444401', 'new_enquiry', 'order_confirmed', NOW() - INTERVAL '38 days'),
  ('77777777-7777-4777-8777-777777777703', '44444444-4444-4444-8444-444444444401', 'order_confirmed', 'launched', NOW() - INTERVAL '25 days'),
  ('77777777-7777-4777-8777-777777777704', '44444444-4444-4444-8444-444444444402', NULL, 'new_enquiry', NOW() - INTERVAL '22 days'),
  ('77777777-7777-4777-8777-777777777705', '44444444-4444-4444-8444-444444444402', 'new_enquiry', 'awaiting_approval', NOW() - INTERVAL '3 days')
ON CONFLICT (id) DO NOTHING;
