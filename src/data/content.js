// Central content + imagery for the EBN Infra site.
// Images are royalty-free Unsplash photography, sized via URL params.
const img = (id, w = 1600) => `https://images.unsplash.com/${id}?q=80&w=${w}&auto=format&fit=crop`;

export const images = {
  heroVideo: img('photo-1600585154340-be6161a56a0c', 2000),
  heroSkyline: img('photo-1574541647051-099cedfb7f8f', 2400),
  about: img('photo-1600607687939-ce8a6c25118c', 1400),
  constructionA: img('photo-1541888946425-d81bb19240f5', 1200),
  constructionB: img('photo-1487958449943-2429e8be8625', 1200),
  safety: img('photo-1541976590-713941681591', 1400),
  gallery: [
    { src: img('photo-1600596542815-ffad4c1539a9', 1200), cap: 'Meridian Residences — Exterior' },
    { src: img('photo-1600210492486-724fe5c67fb0', 1200), cap: 'Skyline Towers — Interiors' },
    { src: img('photo-1416879595882-3373a0480b5b', 1200), cap: 'Green Villas — Landscape' },
    { src: img('photo-1571902943202-507ec2618e8f', 1200), cap: 'Corporate Park — Clubhouse' },
    { src: img('photo-1571896349842-33c89424de2d', 1200), cap: 'Riverside Enclave — Pool' },
    { src: img('photo-1600566753086-00f18fb6b3ea', 1200), cap: 'Heritage Court — Interiors' },
  ],
  amenityBg: img('photo-1560448204-e02f11c3d0e2', 1800),
};

export const projects = [
  {
    slug: 'pristine-city',
    name: 'EBN Pristine City',
    loc: 'Vikarabad, Hyderabad',
    status: 'Booking Open',
    config: 'Residential Plots',
    price: '₹13,999 / sq.yd',
    image: img('photo-1600585154340-be6161a56a0c'),
    brochure: '/brochures/pristine-city.pdf',
    description: 'EBN Pristine City is a DTCP & RERA approved residential plotted development at Vikarabad, Hyderabad — designed for families who want a clean-title, ready-to-build address in a fast-growing corridor.',
    highlights: [
      'Grand Entrance Arch',
      '50 acres mega DTCP approved layout',
      'Clear title & spot registration',
      'Bank loan facility',
      "Parks, children's play area & walking track",
    ],
    nearby: [
      'Nearer to Vikarabad town',
      '100 fts road facing venture',
      '10 minutes drive to Pyramid (yoga centre)',
      '45 minutes to RGI Airport',
      '1 hour drive to L.B. Nagar & Gachibowli',
    ],
  },
  {
    slug: 'harmony-woods',
    name: 'EBN Harmony Woods',
    loc: 'Thummaloor, Hyderabad',
    status: 'Limited Plots',
    config: 'Gated Community Plots',
    price: '₹22,499 / sq.yd',
    image: img('photo-1698442603201-3a51d21d1ab7'),
    brochure: '/brochures/harmony-woods.pdf',
    description: 'EBN Harmony Woods brings tree-lined streets and landscaped open spaces to Thummaloor, Hyderabad — a quieter, greener gated community with only a limited number of plots remaining.',
    highlights: [
      'Landscaped parks & green walking track',
      'Underground drainage',
      'Street light & overhead water tanks',
      'Clear title & spot registration',
      'Bank loan facility',
    ],
    nearby: [
      'Surrounded by residential houses',
      'Close to RRR terminal point',
      '10 minutes drive to Future City Commissionerate, Amazon Data Center, Young India Skill University',
      '30 minutes drive from ORR Exit 13, 14, 15',
      '45 minutes to RGI Airport',
    ],
  },
  {
    slug: 'rubrick',
    name: 'EBN Rubrick',
    loc: 'Tukkuguda, Hyderabad',
    status: 'New Phase Launch',
    config: 'Gated Community Plots',
    price: '₹5,999 / sft',
    image: img('photo-1493809842364-78817add7ffb'),
    brochure: '/brochures/rubrick.pdf',
    description: 'EBN Rubrick is our newest gated community plotted venture at Tukkuguda, Hyderabad, launched with the same DTCP & RERA approvals, wide BT roads, and underground infrastructure that define every EBN Infra project.',
    highlights: [
      'Grand Entrance Arch',
      '60 fts, 33 fts BT roads',
      'Underground drainage',
      'Clear title & spot registration',
      'Bank loan facility',
    ],
    nearby: [
      '100 fts road facing venture',
      '20 minutes drive to Ranga Reddy Commissionerate, Foxconn, Kaynes, Wonderla, Adibatla TCS',
      '30 minutes drive from ORR Exit 13, 14, 15',
      '10 minutes drive to Pyramid (yoga centre)',
      '1 hour drive to L.B. Nagar & Gachibowli',
    ],
  },
  {
    slug: 'kadthal',
    name: 'EBN Kadthal',
    loc: 'Kadthal, Telangana',
    status: 'DTCP & RERA Approved',
    config: 'Residential Plots',
    price: '₹14,899 / sq.yd',
    image: img('photo-1574541647051-099cedfb7f8f'),
    brochure: '/brochures/kadthal.pdf',
    description: 'EBN Kadthal is our namesake phase, right in the heart of the layout — the most established block with the shortest wait to registration.',
    highlights: [
      '50 acres mega DTCP approved layout',
      'Street light & overhead water tanks',
      "Parks, children's play area, harvesting pits",
      'Clear title & spot registration',
      'Bank loan facility',
    ],
    nearby: [
      'Nearer to Kadthal town',
      'Close to RRR terminal point',
      '10 minutes drive to Future City Commissionerate, Amazon Data Center, Young India Skill University',
      '45 minutes to RGI Airport',
      '1 hour drive to L.B. Nagar & Gachibowli',
    ],
  },
];

export const resaleProperties = [
  {
    name: 'EBN Farm Land',
    loc: 'BB Nagar, Telangana',
    status: 'Resale · Available',
    config: 'Farm Land Plot',
    price: '₹6,499 / sft',
    image: img('photo-1499260126922-fbb24624a4e8'),
    brochure: '/brochures/farm-land.pdf',
    availability: 'available',
  },
  {
    name: 'EBN Meadow Enclave',
    loc: 'Kadthal, Telangana',
    status: 'Resale · Booked',
    config: 'Residential Plot',
    price: '₹15,800 / sq.yd',
    area: '267 sq.yd',
    facing: 'North Facing',
    plotNo: 'Plot No. 27',
    image: img('photo-1600596542815-ffad4c1539a9'),
    brochure: '/brochures/meadow-enclave.pdf',
    availability: 'booked',
  },
  {
    name: 'EBN Riverfront Plot',
    loc: 'Kadthal, Telangana',
    status: 'Resale · Sold',
    config: 'Residential Plot',
    price: '₹16,200 / sq.yd',
    area: '300 sq.yd',
    facing: 'East Facing',
    plotNo: 'Plot No. 09',
    image: img('photo-1512917774080-9991f1c4c750'),
    brochure: '/brochures/riverfront-plot.pdf',
    availability: 'sold',
  },
];

export const joinUs = {
  intro: 'Become an EBN INFRA Partner — refer friends and family to our DTCP & RERA approved plots and earn generous rewards on every successful booking.',
  perks: [
    { t: 'Earn on Every Referral', d: 'Get rewarded with a share of the plot value for every successful referral booking.', icon: 'TrendingUp' },
    { t: 'No Limit on Earnings', d: 'Refer as many people as you like — there is no cap on the number of rewards you can earn.', icon: 'Users' },
    { t: 'Fast, Transparent Payouts', d: 'Rewards are processed and paid out promptly after registration, with full visibility at every step.', icon: 'HeartPulse' },
    { t: 'Dedicated Partner Support', d: 'A dedicated relationship manager guides you and your referral through the entire journey.', icon: 'GraduationCap' },
  ],
  steps: [
    { t: 'Refer', d: 'Share EBN INFRA plots with friends, family or colleagues looking to invest.' },
    { t: 'Site Visit', d: 'Your referral visits the layout and our team takes it from there.' },
    { t: 'Booking', d: 'Once they book a plot and complete registration, the referral is confirmed.' },
    { t: 'Get Rewarded', d: 'You receive your reward percentage directly — quick and transparent.' },
  ],
};

export const stats = [
  { num: 4, suffix: '+', label: 'Projects' },
  { num: 100, suffix: '%', label: 'DTCP & RERA Approved' },
  { num: 581, suffix: '+', label: 'Happy Customers' },
  { num: 2, suffix: '+', label: 'Completed Projects' },
];

export const whySection = {
  title: 'Why Choose EBN INFRA?',
  tagline: "Building Trust Today. Creating Tomorrow's Landmarks.",
  introHeading: 'Building Trust. Creating Value. Delivering Excellence.',
  introBody: 'EBN INFRA Developers is a trusted real estate company committed to delivering premium plotted developments with complete transparency, quality, and customer satisfaction. We focus on creating well-planned communities that offer the perfect balance of investment potential and modern living.',
};

export const whyPillars = [
  { t: 'Trusted Real Estate Expertise', d: 'With a commitment to excellence, EBN INFRA develops projects that meet the highest standards of planning, infrastructure, and legal compliance, ensuring every investment is secure and reliable.', icon: 'ShieldCheck' },
  { t: 'Transparency & Integrity', d: 'We believe trust is built through honesty. From clear documentation to transparent pricing and seamless registration, we ensure every customer enjoys a hassle-free buying experience.', icon: 'FileCheck2' },
  { t: 'Customer-Centric Approach', d: 'Our customers are at the heart of everything we do. From the first site visit to post-purchase support, our dedicated team provides professional guidance and personalized assistance at every step.', icon: 'Headset' },
  { t: 'Quality-Driven Development', d: 'Every EBN INFRA project is carefully designed with premium infrastructure, well-planned layouts, modern amenities, and sustainable development practices to create long-term value.', icon: 'Gem' },
  { t: 'Vision for the Future', d: "We don't just develop plots—we create future-ready communities in high-growth locations, helping families build their dream homes and investors achieve excellent returns.", icon: 'Rocket' },
  { t: 'Commitment You Can Trust', d: 'Our foundation is built on quality, transparency, reliability, and customer satisfaction. Every project reflects our dedication to delivering exceptional value and building lasting relationships with our customers.', icon: 'HeartHandshake' },
];

export const whyKeyHighlights = [
  'Trusted Real Estate Developer',
  'Transparent & Ethical Business Practices',
  'Customer-First Service',
  'Premium Quality Developments',
  'Legally Verified Projects',
  'Future-Focused Planning',
  'Reliable Investment Opportunities',
  'Long-Term Customer Relationships',
];

export const constructionPoints = [
  { t: 'Premium Materials', d: 'Sourced from certified suppliers for strength and longevity.', icon: 'Layers' },
  { t: 'Structural Safety', d: 'Engineered with rigorous load and stress analysis at every stage.', icon: 'ShieldCheck' },
  { t: 'Earthquake Resistant Design', d: 'Seismic-conscious structural systems built to current codes.', icon: 'Activity' },
  { t: 'Modern Engineering', d: 'Advanced MEP and structural systems for long-term reliability.', icon: 'Cog' },
  { t: 'Sustainable Construction', d: 'Resource-efficient practices that reduce environmental impact.', icon: 'Leaf' },
  { t: 'Quality Assurance', d: 'Multi-stage inspections from foundation to final finish.', icon: 'CheckCircle2' },
];

export const safetyPoints = [
  { t: 'Structural Safety', d: 'Independent structural audits at every major construction milestone.', icon: 'ShieldCheck' },
  { t: 'Legal Approvals', d: 'Complete municipal, environmental and layout approvals in place.', icon: 'FileCheck2' },
  { t: 'RERA Compliance', d: 'Every project is RERA-registered with public disclosures.', icon: 'BadgeCheck' },
  { t: 'Fire Safety', d: 'NBC-compliant fire detection, suppression and evacuation systems.', icon: 'Flame' },
  { t: 'Environmental Standards', d: 'Sustainable site planning aligned with environmental clearances.', icon: 'Leaf' },
  { t: 'Secure Communities', d: '24×7 surveillance, access control and trained security personnel.', icon: 'Lock' },
];

export const investmentBenefits = [
  { t: 'High ROI', d: 'Prime-location assets with a track record of sustained appreciation.' },
  { t: 'Prime Locations', d: 'Every project is chosen for connectivity, growth corridors and demand.' },
  { t: 'Future Growth', d: 'Positioned ahead of infrastructure and IT-corridor expansion.' },
  { t: 'Excellent Connectivity', d: 'Close to metro, ORR and major employment hubs.' },
  { t: 'Trusted Brand', d: '15+ years of delivery discipline and customer trust.' },
  { t: 'Transparent Documentation', d: 'RERA-aligned paperwork and clear title on every unit.' },
];

export const testimonials = [
  { q: 'EBN Infra delivered exactly what they promised — on time, and beyond our expectations in quality.', n: 'Arjun Rao', r: 'Homeowner, Meridian Residences' },
  { q: 'The transparency through every stage of construction gave us complete confidence in our investment.', n: 'Priya Menon', r: 'Investor, Skyline Towers' },
  { q: 'From site visit to possession, the entire journey felt premium and genuinely stress-free.', n: 'Karthik Iyer', r: 'Homeowner, Green Villas' },
  { q: 'Our office at EBN Corporate Park has elevated how clients perceive our business.', n: 'Sana Sheikh', r: 'Business Owner, Corporate Park' },
];

export const amenities = [
  { t: 'Swimming Pool', icon: 'Waves' },
  { t: 'Gym', icon: 'Dumbbell' },
  { t: 'Club House', icon: 'Building' },
  { t: "Children's Park", icon: 'FerrisWheel' },
  { t: 'Jogging Track', icon: 'Footprints' },
  { t: 'Landscaped Gardens', icon: 'Trees' },
  { t: '24×7 Security', icon: 'ShieldCheck' },
  { t: 'CCTV Surveillance', icon: 'Camera' },
  { t: 'Power Backup', icon: 'Zap' },
  { t: 'Covered Parking', icon: 'ParkingCircle' },
];

export const faqs = [
  { q: 'Why choose EBN Infra?', a: 'EBN Infra combines premium construction quality, transparent pricing and a proven record of on-time delivery across residential and commercial landmarks.' },
  { q: 'Is the project RERA approved?', a: 'Yes — every EBN project is RERA-registered with complete municipal and environmental approvals in place before launch.' },
  { q: 'Is loan assistance available?', a: 'Yes, we partner with leading banks and NBFCs to help you secure pre-approved home loans and flexible EMI plans.' },
  { q: 'How is construction quality ensured?', a: 'Every project goes through multi-stage quality inspections, third-party structural audits and certified material sourcing.' },
  { q: 'What is the possession timeline?', a: 'Timelines vary by project — Meridian Residences and Corporate Park are ready to move, while Skyline Towers is slated for 2027.' },
  { q: 'What are the investment benefits?', a: 'Prime locations, strong historical appreciation, transparent documentation and proximity to major growth corridors.' },
];

export const chatKb = [
  { k: ['project', 'projects', 'landmark'], a: 'We currently have 4 active plot phases — Pristine City, Harmony Woods, Rubrick and Kadthal — all part of EBN Infra Brundavanam. Check the Projects section above for details!' },
  { k: ['price', 'pricing', 'cost', 'budget'], a: 'Plots across our phases range from ₹13,900 to ₹15,500 per sq.yd depending on the phase. Would you like a detailed price sheet for a specific phase?' },
  { k: ['location', 'where', 'address'], a: 'Our office is at EBN Infra Towers, Financial District, Hyderabad. Our live projects span Gachibowli, Kokapet, Shamshabad and Banjara Hills.' },
  { k: ['book', 'booking', 'process', 'how to buy'], a: 'Booking is simple: 1) Site visit, 2) Unit selection, 3) Token payment, 4) Agreement & loan processing, 5) Registration. I can help you schedule a site visit right now!' },
  { k: ['emi', 'loan', 'finance'], a: 'We partner with leading banks for pre-approved home loans and flexible EMI plans. Our advisory team can get you a personalized EMI estimate — want me to connect you?' },
  { k: ['site visit', 'visit', 'tour'], a: 'I\u2019d love to arrange that! Please share your preferred date and project in the Contact form below, and our team will confirm your site visit.' },
  { k: ['office', 'contact number', 'phone'], a: 'You can reach us at +91 90000 00000 or hello@ebninfra.com. Our office is open Mon–Sat, 9:30 AM–7 PM.' },
  { k: ['construction status', 'progress', 'update'], a: 'Construction updates are shared periodically with photos and milestones. Skyline Towers and Green Villas are currently under active construction — Meridian is ready to move!' },
  { k: ['legal', 'document', 'rera', 'title'], a: 'All EBN projects are RERA-registered with clear title and complete municipal approvals. Documentation is shared transparently at the time of booking.' },
  { k: ['amenities', 'facilities'], a: 'Our developments feature clubhouses, landscaped gardens, swimming pools, gyms, 24/7 security and smart-home wiring — amenities vary slightly by project.' },
  { k: ['possession', 'handover', 'delivery date'], a: 'Meridian Residences and Corporate Park are ready to move. Skyline Towers is slated for possession in 2027, and Green Villas launches soon — I can share exact dates on request.' },
];

export const projectHighlights = [
  'Grand Entrance Arch',
  '50 acres mega DTCP approved layout',
  'Clear title & spot registration',
  'Bank loan facility',
  '60 fts, 33 fts BT roads',
  'Underground drainage',
  'Street light, overhead water tanks',
  "Parks, children's play area, landscape, walking track, harvesting pits",
];

export const locationHighlights = [
  'Nearer to Kadthal town',
  'Surrounded by residential houses',
  '100 fts road facing venture',
  '10 minutes drive to Pyramid (yoga centre)',
  'Close to RRR terminal point',
  'Just 30 minutes drive from ORR Exit number 13, 14, 15',
  '10 minutes drive to Future City Commissionerate, Amazon Data Center, Young India Skill University',
  '20 minutes drive to Ranga Reddy Commissionerate, Foxconn, Kaynes, Wonderla, Adibatla TCS',
  '45 minutes to RGI Airport',
  '1 hour drive to L.B. Nagar & Gachibowli',
];

export const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Why Choose Us', href: '/#why-ebn' },
  { label: 'Projects', href: '/projects' },
  { label: 'Resale Properties', href: '/resale-properties' },
  { label: 'About Us', href: '/about' },
  { label: 'Contact', href: '/contact' },
];
