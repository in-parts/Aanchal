/**
 * Aanchal - Independent Clothing Donation Awareness Initiative
 * Sample Directory Dataset
 *
 * TRUST & SAFETY NOTICE:
 * All entries below are categorized transparently. Records referencing publicly known
 * charitable organizations are provided strictly as informational public directory references.
 * Aanchal is an independent student awareness project and does NOT claim formal partnership,
 * endorsement, or operational collaboration with any entity listed.
 * Fictional demonstration examples are explicitly labelled as "[Prototype Sample Record]".
 */

const INITIATIVES_DATA = [
  {
    id: "init-01",
    name: "Goonj (Cloth for Work & Not Just Piece of Cloth)",
    isDemoSample: false,
    verificationStatus: "Public Directory Reference",
    verificationBadgeClass: "status-public",
    type: "Public NGO / Social Enterprise",
    city: "Pan-India",
    serviceArea: "Delhi NCR, Mumbai, Bengaluru, Kolkata, Chennai, Hyderabad, Pune + 20+ Hubs",
    tagline: "Channeling urban surplus to spark grassroots development and dignity across rural India.",
    description: "One of India's most recognized initiatives using underutilized urban clothing as a resource and currency for rural infrastructure and dignity, rather than mere charity.",
    acceptedItems: [
      "Wearable Everyday Clothes (Adults & Kids)",
      "Woollens, Jackets & Blankets",
      "Cotton Sarees & Dhotis",
      "School Bags & Dry Footwear",
      "Clean Bed Linen & Towels"
    ],
    unacceptedItems: [
      "Soiled, wet or unwashed clothes",
      "Torn rags",
      "Undergarments",
      "Damaged leather items"
    ],
    donationMethods: ["Drop-off Center", "Courier", "Seasonal Collection Drives"],
    addressNotes: "Operates regular dropped-off collection camps and nationwide processing centers.",
    contactInfo: {
      website: "https://goonj.org",
      emailNotice: "Check official website for nearest collection camp schedule",
      verifiedUrl: true
    },
    operatingHours: "Centers typically open Mon–Sat 10:00 AM – 5:00 PM (Check regional center)",
    prepChecklist: [
      "Wash and sun-dry thoroughly before packing",
      "Label packs clearly (e.g., 'Winter Woollens', 'Kids Clothes')",
      "Avoid single-use plastic wrapping where feasible"
    ],
    transparencyNote: "Informational public record. Please verify current collection camp dates directly on goonj.org before visiting."
  },
  {
    id: "init-02",
    name: "Robin Hood Army (RHA Winter Warmth Drives)",
    isDemoSample: false,
    verificationStatus: "Public Directory Reference",
    verificationBadgeClass: "status-public",
    type: "Volunteer Citizen Network",
    city: "Pan-India",
    serviceArea: "Active in 400+ cities including Delhi, Mumbai, Bengaluru, Hyderabad, Jaipur, Chandigarh",
    tagline: "Hyper-local zero-funds volunteer collective organizing community winter clothing drives.",
    description: "Volunteer-driven chapter network that organizes decentralized warm clothing drives every autumn/winter for pavement dwellers, night shelters, and low-income settlements.",
    acceptedItems: [
      "Jackets, Sweaters & Cardigans",
      "Warm Shawls, Blankets & Quilts",
      "Thermal Inners (Clean & in good shape)",
      "Children's Winter Wear"
    ],
    unacceptedItems: [
      "Faded or torn everyday clothes during winter-specific drives",
      "Household waste"
    ],
    donationMethods: ["Collection Drive", "Drop-off Center"],
    addressNotes: "Collection points are activated seasonally in residential societies, cafes, and parks.",
    contactInfo: {
      website: "https://robinhoodarmy.com",
      emailNotice: "Contact via local city chapter on official website",
      verifiedUrl: true
    },
    operatingHours: "Weekend collection drives (seasonal schedules announced via local city chapters)",
    prepChecklist: [
      "Winter drives require immediate wearability (no missing buttons or broken zippers)",
      "Bundle blankets separately from apparel"
    ],
    transparencyNote: "Volunteer-led network. Check local city chapter announcements on their verified channels."
  },
  {
    id: "init-03",
    name: "Clothes Box Foundation",
    isDemoSample: false,
    verificationStatus: "Public Directory Reference",
    verificationBadgeClass: "status-public",
    type: "Social Impact Organisation",
    city: "Delhi NCR",
    serviceArea: "Gurugram, New Delhi, Noida (with courier programs pan-India)",
    tagline: "Transparent redistribution of clean apparel and upcycled school kits.",
    description: "Focuses on dignified clothing redistribution to remote rural belts and migrant worker settlements, complemented by upcycling programs for unusable textiles.",
    acceptedItems: [
      "Men's Casual & Formal Wear (Clean & intact)",
      "Women's Kurtas, Sarees & Salwars",
      "Children's School & Play Clothes",
      "Winter Wear & Stoles"
    ],
    unacceptedItems: [
      "Undergarments",
      "Wet garments",
      "Single shoes without pair"
    ],
    donationMethods: ["Drop-off Center", "Doorstep Pickup", "Courier"],
    addressNotes: "Headquarters & sorting facility based in Gurugram, Haryana.",
    contactInfo: {
      website: "https://clothesboxfoundation.org",
      emailNotice: "Online pickup booking available on their official portal",
      verifiedUrl: true
    },
    operatingHours: "Mon–Fri 10:00 AM – 6:00 PM",
    prepChecklist: [
      "Pack into reusable cardboard boxes or cloth sacks",
      "Ensure garments are clean and mended"
    ],
    transparencyNote: "Informational public record. Doorstep pickup nominal courier fee may apply per their site policies."
  },
  {
    id: "init-04",
    name: "Uday Foundation (Winter & Care Relief)",
    isDemoSample: false,
    verificationStatus: "Public Directory Reference",
    verificationBadgeClass: "status-public",
    type: "Registered Public Charitable Trust",
    city: "Delhi NCR",
    serviceArea: "New Delhi (relieving families outside government hospitals like AIIMS, Safdarjung)",
    tagline: "Providing dignity and warmth to outstation patient families sleeping outside major hospitals.",
    description: "Organizes compassionate relief for impoverished families accompanying loved ones undergoing long-term medical treatments at Delhi public hospitals.",
    acceptedItems: [
      "New or Gently Used Blankets & Quilts",
      "Men's & Women's Warm Woollens",
      "Children's Sweaters & Caps",
      "Socks and Mufflers (Gently used or new)"
    ],
    unacceptedItems: [
      "Synthetic partywear",
      "Worn out, stained rags",
      "Open food or used hygiene items"
    ],
    donationMethods: ["Drop-off Center", "Courier"],
    addressNotes: "Drop-off center located in Sri Aurobindo Marg, New Delhi.",
    contactInfo: {
      website: "https://www.udayfoundation.org",
      emailNotice: "Refer to official website for hospital relief camp schedules",
      verifiedUrl: true
    },
    operatingHours: "Mon–Sat 9:30 AM – 5:30 PM",
    prepChecklist: [
      "Warmth is critical: Heavy blankets and durable sweaters have highest demand",
      "Drop off in sturdy sealed bags to protect from dust"
    ],
    transparencyNote: "Public directory reference. Aanchal does not collect donations on Uday Foundation's behalf."
  },
  {
    id: "init-05",
    name: "SADS Foundation (Share At Door Step)",
    isDemoSample: false,
    verificationStatus: "Public Directory Reference",
    verificationBadgeClass: "status-public",
    type: "Logistics & Donation Aggregator",
    city: "Bengaluru",
    serviceArea: "Bengaluru, Mumbai, Pune, Delhi NCR, Hyderabad, Chennai",
    tagline: "Connecting households with verified local partner NGOs through scheduled doorstep pickups.",
    description: "A social logistics platform that matches donor items with the specific verified wishlists of local orphanages, elderly care shelters, and women's centers.",
    acceptedItems: [
      "Gently used everyday clothes",
      "Kids clothing & infant wear",
      "Winter coats & shawls",
      "Books and toys"
    ],
    unacceptedItems: [
      "Torn or stained clothing",
      "Non-functional items"
    ],
    donationMethods: ["Doorstep Pickup"],
    addressNotes: "Digital booking; partner couriers pick up from home addresses.",
    contactInfo: {
      website: "https://sadsindia.org",
      emailNotice: "Bookings managed via official portal",
      verifiedUrl: true
    },
    operatingHours: "Online pickup booking 24/7; pickups scheduled Mon–Sat",
    prepChecklist: [
      "Sort into separate boxes by category",
      "Label box with your booking confirmation number"
    ],
    transparencyNote: "Third-party platform charging convenience logistics fees. Always confirm their current NGO partner roster."
  },
  {
    id: "init-06",
    name: "Goonj Bengaluru Processing Center",
    isDemoSample: false,
    verificationStatus: "Public Directory Reference",
    verificationBadgeClass: "status-public",
    type: "Public NGO Hub",
    city: "Bengaluru",
    serviceArea: "Hosur Road, Bengaluru & surrounding Karnataka rural outreach",
    tagline: "Karnataka chapter collection and sorting facility.",
    description: "Regional hub coordinating collection drives across residential societies, tech parks, and schools in Bengaluru for distribution to rural communities.",
    acceptedItems: [
      "Cotton clothing (shirts, pants, kurtis)",
      "Sarees & lungis",
      "Kids garments & school kits",
      "Dry footwear"
    ],
    unacceptedItems: [
      "Torn rags",
      "Wet items",
      "Single shoes"
    ],
    donationMethods: ["Drop-off Center", "Collection Drive"],
    addressNotes: "Kudlu Gate / Hosur Road Hub, Bengaluru.",
    contactInfo: {
      website: "https://goonj.org",
      emailNotice: "Check regional contacts on official website",
      verifiedUrl: true
    },
    operatingHours: "Mon–Sat 10:00 AM – 5:00 PM",
    prepChecklist: [
      "Ensure all buttons and zippers work",
      "Tie footwear pairs together with string"
    ],
    transparencyNote: "Public directory reference. Verify timings before travel."
  },
  {
    id: "init-07",
    name: "[Sample Record] South Campus Student Winter Shield",
    isDemoSample: true,
    verificationStatus: "Demonstration Sample Record",
    verificationBadgeClass: "status-sample",
    type: "College Collective / Sample Prototype",
    city: "Delhi NCR",
    serviceArea: "South Campus, New Delhi (Demonstration record for student drive organizers)",
    tagline: "Illustrative model of a student-union led clothing drive coordinated with local shelter homes.",
    description: "SAMPLE RECORD: This entry demonstrates how university clubs and student bodies can structure and publish verified drive dates, sorting guidelines, and handover partners on Aanchal.",
    acceptedItems: [
      "Heavy Jackets & Sweaters",
      "Warm Hoodies & Sweatshirts",
      "Woollen Caps & Gloves",
      "Sturdy Walking Shoes"
    ],
    unacceptedItems: [
      "Summer shorts",
      "Stained clothes",
      "Unwashed garments"
    ],
    donationMethods: ["Collection Drive", "Drop-off Center"],
    addressNotes: "Prototype sample: College union foyer, Arts Faculty area.",
    contactInfo: {
      website: "#prototype-sample-link",
      emailNotice: "Demonstration record: for illustration only",
      verifiedUrl: false
    },
    operatingHours: "Annual November Drive (Sample Schedule: 10:00 AM – 4:00 PM)",
    prepChecklist: [
      "Students wash clothes in hostel laundries prior to drop-off",
      "Volunteer quality check at desk before boxing"
    ],
    transparencyNote: "This is a demonstration mockup record designed to test directory filtering and formatting. It does not represent an active live drive."
  },
  {
    id: "init-08",
    name: "[Sample Record] Green Meadows RWA Eco-Cloth Drive",
    isDemoSample: true,
    verificationStatus: "Demonstration Sample Record",
    verificationBadgeClass: "status-sample",
    type: "Housing Society RWA / Sample Prototype",
    city: "Pune",
    serviceArea: "Kothrud & Baner, Pune (Demonstration record for residential societies)",
    tagline: "Illustrative model of a gated society bi-annual responsible wardrobe clearance.",
    description: "SAMPLE RECORD: Demonstrating how housing societies can partner with vetted regional NGOs, setting clear standards to prevent the society clubhouse from becoming a dumping ground.",
    acceptedItems: [
      "Clean cotton daily wear",
      "Curtains & bed sheets",
      "Children's outgrown clothing",
      "Traditional wear in wearable condition"
    ],
    unacceptedItems: [
      "Undergarments",
      "Torn socks",
      "Moldy or damp textiles"
    ],
    donationMethods: ["Collection Drive"],
    addressNotes: "Prototype sample: Community Clubhouse, Pune.",
    contactInfo: {
      website: "#prototype-sample-link",
      emailNotice: "Demonstration record: for illustration only",
      verifiedUrl: false
    },
    operatingHours: "Weekend Drive (Demonstration Prototype)",
    prepChecklist: [
      "Pack separately for Men, Women, and Children",
      "Pre-screen items against the dignity criteria"
    ],
    transparencyNote: "This is a demonstration mockup record. It is clearly labelled to test directory UX and RWA drive coordination workflows."
  },
  {
    id: "init-09",
    name: "Goonj Kolkata Hub",
    isDemoSample: false,
    verificationStatus: "Public Directory Reference",
    verificationBadgeClass: "status-public",
    type: "Public NGO Hub",
    city: "Kolkata",
    serviceArea: "Kolkata & Sundarbans rural relief network",
    tagline: "Eastern India processing center and disaster relief clothing network.",
    description: "Coordinates regular clothing drop-offs across Kolkata for distribution during seasonal rural hardship and disaster-affected riverine communities.",
    acceptedItems: [
      "Cotton Dhotis, Sarees & Kurtas",
      "Children's wear",
      "Light woollens & Blankets",
      "Footwear (pairs tied)"
    ],
    unacceptedItems: [
      "Torn rags",
      "Soiled textiles",
      "Damaged zippers"
    ],
    donationMethods: ["Drop-off Center", "Collection Drive"],
    addressNotes: "Jodhpur Park / Lake Gardens area hub.",
    contactInfo: {
      website: "https://goonj.org",
      emailNotice: "Official contact listed on goonj.org/kolkata-hub",
      verifiedUrl: true
    },
    operatingHours: "Mon–Fri 10:30 AM – 5:00 PM",
    prepChecklist: [
      "Fold clothes neatly to minimize transit creasing",
      "Label package with estimated count and clothing type"
    ],
    transparencyNote: "Public directory reference for informational purposes."
  },
  {
    id: "init-10",
    name: "Annamrita & Seva Kitchen Clothing Box Initiatives",
    isDemoSample: false,
    verificationStatus: "Public Directory Reference",
    verificationBadgeClass: "status-public",
    type: "Community Welfare Network",
    city: "Mumbai",
    serviceArea: "Navi Mumbai, Dadar, Bandra, Thane",
    tagline: "Community clothing drops facilitating assistance for day laborers and shelter residents.",
    description: "Public drop-off kiosks and neighborhood partnerships that collect clean wearable shirts, trousers, and blankets for unhoused night shelter guests.",
    acceptedItems: [
      "Men's durable shirts and trousers",
      "Shawls and bed rolls",
      "Children's seasonal wear"
    ],
    unacceptedItems: [
      "Partywear or fancy dresses",
      "Torn or stained garments"
    ],
    donationMethods: ["Drop-off Center"],
    addressNotes: "Various partner community centers across Mumbai metropolitan area.",
    contactInfo: {
      website: "https://sevakitchen.org",
      emailNotice: "See official channels for active drop point locations",
      verifiedUrl: true
    },
    operatingHours: "Daily 9:00 AM – 7:00 PM",
    prepChecklist: [
      "Prioritize durable cottons and modest work clothes",
      "Washed and folded"
    ],
    transparencyNote: "Public directory reference. Verify local drop point status."
  }
];

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { INITIATIVES_DATA };
}
