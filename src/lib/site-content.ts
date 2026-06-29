export const navItems = [
  { href: "/services", label: "Services" },
  { href: "/pricing", label: "Pricing" },
  { href: "/service-area", label: "Service Area" },
  { href: "/faq", label: "FAQ" },
  { href: "/about", label: "About" }
];

export const contactEmail = "tim.dinosmobileautorepair@gmail.com";

export const serviceCategories = [
  {
    slug: "brake-service",
    name: "Brake Service",
    summary:
      "Front and rear brake pads and rotors, inspections, brake noise checks, brake hoses, and wheel speed sensors.",
    scopeTier: "advertise",
    startingPriceCents: 13000,
    pricingNote: "Per axle labor starting point; parts not included.",
    requiresAlignmentAck: false
  },
  {
    slug: "suspension-steering",
    name: "Suspension & Steering",
    summary:
      "Shocks, struts, sway bar links, wheel studs, lug nuts, and related suspension concerns reviewed honestly.",
    scopeTier: "advertise",
    startingPriceCents: null,
    pricingNote: "Quoted after vehicle details; alignments are not included.",
    requiresAlignmentAck: true
  },
  {
    slug: "oil-maintenance",
    name: "Oil Changes & Maintenance",
    summary:
      "Conventional, synthetic blend, and synthetic oil changes plus basic filters and routine maintenance.",
    scopeTier: "advertise",
    startingPriceCents: 4500,
    pricingNote: "Labor starting point; oil, filter, and specialty requirements vary.",
    requiresAlignmentAck: false
  },
  {
    slug: "batteries-bulbs-filters",
    name: "Batteries, Bulbs & Filters",
    summary:
      "Battery testing and replacement, headlight and taillight bulbs, wipers, engine filters, and cabin filters.",
    scopeTier: "advertise",
    startingPriceCents: 2500,
    pricingNote: "Access can change the final price.",
    requiresAlignmentAck: false
  },
  {
    slug: "tire-help-rotations",
    name: "Tire Help & Rotations",
    summary:
      "Tire rotations, spare tire installation, and flat tire help where the wheel is taken to a tire shop.",
    scopeTier: "advertise",
    startingPriceCents: 4500,
    pricingNote: "Flat tire help is quoted with travel and wait time.",
    requiresAlignmentAck: false
  },
  {
    slug: "diagnostics-code-reading",
    name: "Basic Diagnostics & Code Reading",
    summary:
      "Check engine light scans and plain-language explanations. A code is a clue, not a guaranteed diagnosis.",
    scopeTier: "case_by_case",
    startingPriceCents: 4500,
    pricingNote: "Basic code scan and explanation.",
    requiresAlignmentAck: false
  },
  {
    slug: "tune-ups-misfire-basics",
    name: "Tune-Ups & Misfire Basics",
    summary:
      "Spark plugs, ignition coils, and serpentine belts when vehicle access makes the job practical mobile.",
    scopeTier: "case_by_case",
    startingPriceCents: null,
    pricingNote: "Quoted after review because access varies.",
    requiresAlignmentAck: false
  },
  {
    slug: "cleaning-headlight-restoration",
    name: "Light Cleaning & Headlight Restoration",
    summary:
      "Basic wash, basic interior cleanup, and headlight restoration as add-ons or bundled work.",
    scopeTier: "advertise",
    startingPriceCents: 7000,
    pricingNote: "Headlight restoration per pair; results vary by lens condition.",
    requiresAlignmentAck: false
  },
  {
    slug: "pre-trip-used-car-checkovers",
    name: "Pre-Trip / Used-Car Checkovers",
    summary:
      "Basic visual and functional check before a road trip or used-car purchase.",
    scopeTier: "case_by_case",
    startingPriceCents: 7000,
    pricingNote: "Used-car lookover starts at $85.",
    requiresAlignmentAck: false
  }
] as const;

export const serviceAreas = [
  {
    city: "Searcy",
    zone: "zone_1",
    label: "Zone 1 - Searcy Local",
    travelFeeCents: 4500,
    minimumJobTotalCents: 7500
  },
  {
    city: "Beebe",
    zone: "zone_1",
    label: "Zone 1 - Core Area",
    travelFeeCents: 4500,
    minimumJobTotalCents: 7500
  },
  {
    city: "Judsonia",
    zone: "zone_2",
    label: "Zone 2 - Near Towns",
    travelFeeCents: 8000,
    minimumJobTotalCents: 12500
  },
  {
    city: "Bald Knob",
    zone: "zone_2",
    label: "Zone 2 - Near Towns",
    travelFeeCents: 8000,
    minimumJobTotalCents: 12500
  },
  {
    city: "Kensett",
    zone: "zone_2",
    label: "Zone 2 - Near Towns",
    travelFeeCents: 8000,
    minimumJobTotalCents: 12500
  },
  {
    city: "Higginson",
    zone: "zone_2",
    label: "Zone 2 - Near Towns",
    travelFeeCents: 8000,
    minimumJobTotalCents: 12500
  },
  {
    city: "Ward",
    zone: "zone_2",
    label: "Zone 2 - Near Towns",
    travelFeeCents: 8000,
    minimumJobTotalCents: 12500
  },
  {
    city: "McRae",
    zone: "zone_2",
    label: "Zone 2 - Near Towns",
    travelFeeCents: 8000,
    minimumJobTotalCents: 12500
  },
  {
    city: "El Paso",
    zone: "zone_2",
    label: "Zone 2 - Near Towns",
    travelFeeCents: 8000,
    minimumJobTotalCents: 12500
  },
  {
    city: "Austin",
    zone: "zone_2",
    label: "Zone 2 - Near Towns",
    travelFeeCents: 8000,
    minimumJobTotalCents: 12500
  },
  {
    city: "Cabot",
    zone: "zone_3",
    label: "Zone 3 - Extended Area",
    travelFeeCents: 14000,
    minimumJobTotalCents: 20000
  },
  {
    city: "Jacksonville",
    zone: "zone_3",
    label: "Zone 3 - Extended Area",
    travelFeeCents: 14000,
    minimumJobTotalCents: 20000
  },
  {
    city: "Conway",
    zone: "zone_3",
    label: "Zone 3 - Extended Area",
    travelFeeCents: 14000,
    minimumJobTotalCents: 20000
  },
  {
    city: "Little Rock",
    zone: "zone_3",
    label: "Zone 3 - Extended Area",
    travelFeeCents: 14000,
    minimumJobTotalCents: 20000
  },
  {
    city: "Other / Not Sure",
    zone: "unknown",
    label: "Manual Review",
    travelFeeCents: 0,
    minimumJobTotalCents: 0
  }
] as const;

export const pricingRows = [
  ["Brake pads & rotors", "$130 starting labor", "Parts not included", "Per axle; final price by vehicle"],
  ["Oil change", "$45 starting labor", "Oil/filter not included", "Synthetic and European vehicles priced higher"],
  ["Battery replacement", "$45 starting labor", "Battery not included", "Core fee may apply"],
  ["Tire rotation", "$45 starting", "Included", "Mobile convenience reflected in price"],
  ["Bulbs, filters, wipers", "$25 starting", "Parts not included", "Varies by access"],
  ["Code scan", "$45 starting", "Included", "Plain-language explanation, not a guaranteed diagnosis"],
  ["Pre-trip checkover", "$70 starting", "Included", "Basic mobile-friendly check"],
  ["Used-car lookover", "$85 starting", "Included", "Not a substitute for a full shop inspection"],
  ["Headlight restoration", "$70 starting", "Included", "Per pair; results vary by lens condition"],
  ["Struts, shocks, flat tire help", "Quoted after review", "Parts if applicable", "Vehicle and location dependent"]
];

export const faqItems = [
  {
    question: "Are you a full repair shop?",
    answer:
      "No. This is a mobile maintenance and light repair service for jobs like brakes, suspension parts, oil changes, batteries, bulbs, filters, and similar work that can be done safely without a lift."
  },
  {
    question: "Do you come to me?",
    answer:
      "Yes. We come to your home, workplace, church, campus, or another place where it is safe and practical to work on your vehicle."
  },
  {
    question: "What areas do you serve?",
    answer:
      "We serve Searcy, Beebe, Judsonia, Bald Knob, Kensett, Higginson, and select larger jobs or bundled visits in places like Cabot, Jacksonville, Conway, and Little Rock."
  },
  {
    question: "Do you charge a travel fee?",
    answer:
      "For areas outside the core service area, yes. We confirm travel fees before anything is scheduled so there are no surprises."
  },
  {
    question: "Can I supply parts?",
    answer:
      "Yes, but the labor rate is higher because the job no longer includes parts sourcing margin. We may decline to install parts that are incorrect, low quality, or unsafe."
  },
  {
    question: "Can you diagnose my check engine light?",
    answer:
      "We can scan codes and explain what they usually point to. A code is a clue, not a guaranteed diagnosis, and we will be honest if a full shop is the better fit."
  },
  {
    question: "Do you work in apartment parking lots?",
    answer:
      "Sometimes. We need clear permission from the property and a flat, safe place with enough room to work."
  },
  {
    question: "What jobs do you not do?",
    answer:
      "Transmission repair, internal engine repair, head gaskets, timing belts or chains, AC repair, brake line replacement, ABS module repair, alignments, tire mounting or balancing, exhaust work, or anything requiring a lift."
  }
];

export const outOfScopeServices = [
  "Transmission repair",
  "Internal engine repair",
  "Head gaskets",
  "Timing belts or chains",
  "AC repair",
  "Hydraulic brake line replacement",
  "ABS module repair",
  "Wheel alignments",
  "Tire mounting or balancing",
  "Exhaust work",
  "Anything requiring a lift"
];
