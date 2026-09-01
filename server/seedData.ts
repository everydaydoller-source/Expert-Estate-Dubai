import { Property, Community, Developer, BlogPost, Lead, SiteSettings, User } from '../src/types';

export const initialDevelopers: Developer[] = [
  {
    id: 'dev-1',
    name: 'Emaar Properties',
    slug: 'emaar-properties',
    logo: 'https://images.unsplash.com/photo-1541888946425-d0fbb18086f6?auto=format&fit=crop&w=300&q=80',
    coverImage: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1200&q=80',
    description: 'Emaar Properties is Dubai’s premier master developer, responsible for global icons like Burj Khalifa, Dubai Mall, Downtown Dubai, and Dubai Marina. Renowned for impeccable quality and master-planned waterfront and golf communities.',
    establishedYear: 1997,
    trackRecord: 'Delivered over 105,000 residential units worldwide with landmark master communities.',
    deliveredUnits: '105,000+',
    ongoingProjects: '34 Master Developments',
    headquarters: 'Downtown Dubai, UAE'
  },
  {
    id: 'dev-2',
    name: 'Sobha Realty',
    slug: 'sobha-realty',
    logo: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=300&q=80',
    coverImage: 'https://images.unsplash.com/photo-1582407947304-fd86f028f716?auto=format&fit=crop&w=1200&q=80',
    description: 'Sobha Realty is an international luxury real estate developer known for backward-integrated craftsmanship, ultra-luxury finishing, and iconic communities like Sobha Hartland and Sobha SeaHaven.',
    establishedYear: 1976,
    trackRecord: 'Flawless 100% in-house design, engineering, and manufacturing delivering unmatched precision.',
    deliveredUnits: '42,000+',
    ongoingProjects: '18 Ultra-Luxury Projects',
    headquarters: 'Sobha Hartland, Dubai, UAE'
  },
  {
    id: 'dev-3',
    name: 'DAMAC Properties',
    slug: 'damac-properties',
    logo: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=300&q=80',
    coverImage: 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=1200&q=80',
    description: 'DAMAC Properties shapes luxury living with branded designer collaborations including Cavalli, de GRISOGONO, Versace Home, and master lagoon communities across Dubai.',
    establishedYear: 2002,
    trackRecord: 'Over 46,000 homes delivered with premier branded residential towers and golf estates.',
    deliveredUnits: '46,000+',
    ongoingProjects: '29 Active Developments',
    headquarters: 'DIFC, Dubai, UAE'
  },
  {
    id: 'dev-4',
    name: 'Binghatti Developers',
    slug: 'binghatti-developers',
    logo: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=300&q=80',
    coverImage: 'https://images.unsplash.com/photo-1565008447742-97f6f38c985c?auto=format&fit=crop&w=1200&q=80',
    description: 'Binghatti is an award-winning visionary Emirati developer renowned for revolutionary hyper-towers in partnership with Bugatti, Mercedes-Benz, and Jacob & Co.',
    establishedYear: 2008,
    trackRecord: 'Pioneering automotive & horological branded hyper-towers defining the Dubai skyline.',
    deliveredUnits: '25,000+',
    ongoingProjects: '15 Hyper-Towers',
    headquarters: 'Business Bay, Dubai, UAE'
  },
  {
    id: 'dev-5',
    name: 'Nakheel',
    slug: 'nakheel',
    logo: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=300&q=80',
    coverImage: 'https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?auto=format&fit=crop&w=1200&q=80',
    description: 'Nakheel is the world-renowned developer behind Palm Jumeirah, Dubai Islands, and Palm Jebel Ali, adding more than 300 kilometers to Dubai’s coastline.',
    establishedYear: 2000,
    trackRecord: 'Created world-famous eighth wonder Palm Jumeirah and premier beachfront destinations.',
    deliveredUnits: '60,000+',
    ongoingProjects: '12 Coastal Projects',
    headquarters: 'Al Sufouh, Dubai, UAE'
  },
  {
    id: 'dev-6',
    name: 'Ellington Properties',
    slug: 'ellington-properties',
    logo: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=300&q=80',
    coverImage: 'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1200&q=80',
    description: 'Ellington Properties is Dubai’s leading boutique design-led developer, creating artful bespoke residences in Palm Jumeirah, Downtown, JVC, and MBR City.',
    establishedYear: 2014,
    trackRecord: 'Design-centric boutique residences with resort-style amenities and high rental appreciation.',
    deliveredUnits: '9,500+',
    ongoingProjects: '11 Boutique Residences',
    headquarters: 'Business Bay, Dubai, UAE'
  },
  {
    id: 'dev-7',
    name: 'Omniyat',
    slug: 'omniyat',
    logo: 'https://images.unsplash.com/photo-1577495508048-b635879837f1?auto=format&fit=crop&w=300&q=80',
    coverImage: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80',
    description: 'Omniyat elevates ultra-high-net-worth real estate as living canvases of art, managing collaborations with Zaha Hadid, Foster + Partners, and Dorchester Collection.',
    establishedYear: 2005,
    trackRecord: 'Record-setting penthouse transactions and Dorchester Collection-managed masterpieces.',
    deliveredUnits: '6,200+',
    ongoingProjects: '7 Ultra-Exclusive Projects',
    headquarters: 'One by Omniyat, Business Bay, UAE'
  },
  {
    id: 'dev-8',
    name: 'Azizi Developments',
    slug: 'azizi-developments',
    logo: 'https://images.unsplash.com/photo-1541888946425-d0fbb18086f6?auto=format&fit=crop&w=300&q=80',
    coverImage: 'https://images.unsplash.com/photo-1518684079-3c830dcef090?auto=format&fit=crop&w=1200&q=80',
    description: 'Azizi Developments is a powerhouse private developer delivering thousands of premium residential and commercial units across Meydan, Palm Jumeirah, and Dubai South.',
    establishedYear: 2007,
    trackRecord: 'Major master communities with crystalline lagoons and fast-paced construction timelines.',
    deliveredUnits: '35,000+',
    ongoingProjects: '22 Active Projects',
    headquarters: 'Conrad Hotel, Sheikh Zayed Road, Dubai'
  }
];

export const initialCommunities: Community[] = [
  {
    id: 'com-1',
    name: 'Palm Jumeirah',
    slug: 'palm-jumeirah',
    tagline: 'World-Renowned Island of Palatial Mansions & Beachfront Penthouses',
    description: 'The world’s most prestigious artificial archipelago, offering private beachfront villas, Michelin-starred dining at Atlantis The Royal, and spectacular Arabian Gulf views.',
    coverImage: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1582407947304-fd86f028f716?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?auto=format&fit=crop&w=800&q=80'
    ],
    lifestyle: 'Ultra-Luxury Waterfront Living',
    avgROI: '7.8% Net Yield',
    startingPrice: 'AED 3.8M',
    propertyCount: 18,
    nearbyLandmarks: [
      { name: 'Atlantis The Royal', distance: '3 mins' },
      { name: 'Nakheel Mall', distance: '5 mins' },
      { name: 'Dubai Marina', distance: '10 mins' },
      { name: 'DXB International Airport', distance: '28 mins' }
    ]
  },
  {
    id: 'com-2',
    name: 'Downtown Dubai',
    slug: 'downtown-dubai',
    tagline: 'The Centre of Now, Home to Burj Khalifa and Dubai Mall',
    description: 'The vibrant cosmopolitan heart of Dubai featuring world-class shopping, Dubai Opera, scenic fountains, and high-rise luxury towers with direct Burj Khalifa panoramas.',
    coverImage: 'https://images.unsplash.com/photo-1580674684081-7617fbf3d745?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1546412414-e1885259563a?auto=format&fit=crop&w=800&q=80'
    ],
    lifestyle: 'Cosmopolitan & Cultural Epicenter',
    avgROI: '8.2% Net Yield',
    startingPrice: 'AED 2.1M',
    propertyCount: 24,
    nearbyLandmarks: [
      { name: 'Burj Khalifa', distance: '1 min' },
      { name: 'Dubai Mall & Fountains', distance: '2 mins' },
      { name: 'DIFC Financial District', distance: '5 mins' },
      { name: 'Dubai Opera', distance: '2 mins' }
    ]
  },
  {
    id: 'com-3',
    name: 'Dubai Marina & Harbour',
    slug: 'dubai-marina',
    tagline: 'Vibrant Riviera Promenade with Superyacht Berths & Golden Beaches',
    description: 'Dubai’s most iconic coastal metropolis lined with alfresco cafes, luxury superyacht marinas, beachfront towers, and easy access to JBR The Walk and BlueWaters Island.',
    coverImage: 'https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1582407947304-fd86f028f716?auto=format&fit=crop&w=800&q=80'
    ],
    lifestyle: 'Superyacht & Riviera Beach Lifestyle',
    avgROI: '8.9% Net Yield',
    startingPrice: 'AED 1.95M',
    propertyCount: 21,
    nearbyLandmarks: [
      { name: 'Marina Walk & Promenade', distance: '1 min' },
      { name: 'JBR Beach', distance: '5 mins' },
      { name: 'Ain Dubai / Bluewaters', distance: '7 mins' },
      { name: 'Al Maktoum Airport', distance: '25 mins' }
    ]
  },
  {
    id: 'com-4',
    name: 'Business Bay',
    slug: 'business-bay',
    tagline: 'The Manhattan of Dubai with Waterfront Canals & Sky Lounges',
    description: 'A dynamic central hub situated along the Dubai Water Canal, bordering Downtown Dubai with cutting-edge hyper-towers, Michelin dining, and fast rental capital growth.',
    coverImage: 'https://images.unsplash.com/photo-1565008447742-97f6f38c985c?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80'
    ],
    lifestyle: 'High-Energy Canal & Financial Hub',
    avgROI: '9.3% Net Yield',
    startingPrice: 'AED 1.6M',
    propertyCount: 29,
    nearbyLandmarks: [
      { name: 'Dubai Water Canal Boardwalk', distance: '1 min' },
      { name: 'Downtown Dubai & Mall', distance: '4 mins' },
      { name: 'DIFC', distance: '6 mins' },
      { name: 'SZR Highway Access', distance: '2 mins' }
    ]
  },
  {
    id: 'com-5',
    name: 'Dubai Hills Estate',
    slug: 'dubai-hills-estate',
    tagline: 'The Green Heart of Dubai with Championship 18-Hole Golf Course',
    description: 'A serene master-planned green sanctuary by Emaar featuring championship golf courses, Dubai Hills Mall, international schools, kings hospital, and family luxury villas.',
    coverImage: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=800&q=80'
    ],
    lifestyle: 'Family Golf & Wellness Sanctuary',
    avgROI: '7.5% Net Yield',
    startingPrice: 'AED 2.3M',
    propertyCount: 16,
    nearbyLandmarks: [
      { name: 'Dubai Hills Golf Club', distance: '2 mins' },
      { name: 'Dubai Hills Mall', distance: '3 mins' },
      { name: 'Downtown Dubai', distance: '12 mins' },
      { name: 'Dubai International Airport', distance: '20 mins' }
    ]
  },
  {
    id: 'com-6',
    name: 'MBR City & Sobha Hartland',
    slug: 'mbr-city',
    tagline: 'Lagoon Luxury & Lush Green Forest Living Close to Downtown',
    description: 'Mohammed Bin Rashid City is a billion-dollar mega-community featuring crystal lagoons, lush forest reserves, premier international schools, and prime proximity to Downtown Dubai.',
    coverImage: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1582407947304-fd86f028f716?auto=format&fit=crop&w=800&q=80'
    ],
    lifestyle: 'Crystal Lagoon & Forest Living',
    avgROI: '8.6% Net Yield',
    startingPrice: 'AED 1.75M',
    propertyCount: 15,
    nearbyLandmarks: [
      { name: 'Crystal Lagoon & Boardwalk', distance: '1 min' },
      { name: 'Meydan Racecourse', distance: '4 mins' },
      { name: 'Downtown Dubai', distance: '8 mins' },
      { name: 'Ras Al Khor Wildlife Sanctuary', distance: '5 mins' }
    ]
  },
  {
    id: 'com-7',
    name: 'Jumeirah Village Circle (JVC)',
    slug: 'jvc',
    tagline: 'Dubai’s Highest Yielding Investment Hotspot with Urban Parks',
    description: 'One of Dubai’s top transacting residential communities, popular among young professionals and expats for high capital appreciation, 30+ parks, and Circle Mall.',
    coverImage: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1565008447742-97f6f38c985c?auto=format&fit=crop&w=800&q=80'
    ],
    lifestyle: 'High ROI & Suburban Urban Harmony',
    avgROI: '9.8% Net Yield',
    startingPrice: 'AED 790,000',
    propertyCount: 22,
    nearbyLandmarks: [
      { name: 'Circle Mall', distance: '2 mins' },
      { name: 'Dubai Marina & JBR', distance: '14 mins' },
      { name: 'Mall of the Emirates', distance: '15 mins' },
      { name: 'Al Maktoum Int Airport (DWC)', distance: '22 mins' }
    ]
  },
  {
    id: 'com-8',
    name: 'Dubai Creek Harbour',
    slug: 'dubai-creek-harbour',
    tagline: 'The Future of Dubai with Historic Creek Views & Skyline Sunsets',
    description: 'An expansive eco-conscious waterfront district twice the size of Downtown Dubai, boasting marina yacht clubs, pristine parks, Creek Beach, and scenic sunset views over the Dubai skyline.',
    coverImage: 'https://images.unsplash.com/photo-1518684079-3c830dcef090?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=800&q=80'
    ],
    lifestyle: 'Future Waterfront & Marina Living',
    avgROI: '8.5% Net Yield',
    startingPrice: 'AED 1.85M',
    propertyCount: 14,
    nearbyLandmarks: [
      { name: 'Creek Marina & Promenade', distance: '1 min' },
      { name: 'Creek Beach', distance: '2 mins' },
      { name: 'Downtown Dubai', distance: '10 mins' },
      { name: 'DXB Airport', distance: '12 mins' }
    ]
  }
];

export const initialProperties: Property[] = [
  {
    id: 'prop-1',
    title: 'Sobha SeaHaven Tower B',
    slug: 'sobha-seahaven-tower-b',
    tagline: 'Ultra-Luxury Maritime Living Overlooking Palm Jumeirah & Ain Dubai',
    developer: 'Sobha Realty',
    developerSlug: 'sobha-realty',
    community: 'Dubai Marina & Harbour',
    communitySlug: 'dubai-marina',
    type: 'Apartment',
    status: 'Off-Plan',
    price: 3450000,
    priceStartingFrom: 'AED 3.45M',
    bedrooms: '1, 2 & 3 BR',
    area: '920 - 2,850 sq.ft',
    location: 'Dubai Harbour, Dubai Marina',
    coordinates: { lat: 25.092, lng: 55.143 },
    handoverDate: 'Q4 2026',
    reraNumber: 'RERA Project #2681',
    isFeatured: true,
    heroImage: 'https://images.unsplash.com/photo-1582407947304-fd86f028f716?auto=format&fit=crop&w=1200&q=80',
    images: [
      'https://images.unsplash.com/photo-1582407947304-fd86f028f716?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'Sobha SeaHaven is an ultra-luxury maritime master development positioned at Dubai Harbour. Offering 360-degree unobstructed panoramas of Palm Jumeirah, Dubai Marina skyline, and the Arabian Gulf. Designed with yacht-inspired craftsmanship, high-end Miele appliances, private balconies, and an infinity sky pool on the 58th floor.',
    amenities: [
      'Infinity Sky Pool (58th Floor)',
      'Direct Private Beach & Marina Berth Access',
      'State-of-the-Art Health Club & Spa',
      'Valet Concierge & Butler Services',
      'Private Cinema & Executive Lounge',
      'Smart Home Yacht-Grade Automation',
      'Kids Aquatics Splash Area',
      'High-Speed Private Elevators'
    ],
    paymentPlan: [
      { milestone: 'Booking Deposit', percentage: '20%', description: 'On signing purchase reservation agreement' },
      { milestone: 'Construction Phase', percentage: '60%', description: 'Linked to construction progress milestones (10% every 6 months)' },
      { milestone: 'On Handover', percentage: '20%', description: '100% completion in Q4 2026' }
    ],
    floorPlans: [
      { title: '1 Bedroom Luxury Suite', type: '1 BR', size: '920 sq.ft', image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=600&q=80' },
      { title: '2 Bedroom Waterfront Residence', type: '2 BR', size: '1,540 sq.ft', image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=600&q=80' },
      { title: '3 Bedroom Sky Penthouse Suite', type: '3 BR', size: '2,850 sq.ft', image: 'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=600&q=80' }
    ],
    createdAt: new Date().toISOString()
  },
  {
    id: 'prop-2',
    title: 'Bugatti Residences by Binghatti',
    slug: 'bugatti-residences-by-binghatti',
    tagline: 'The World’s First Bugatti Hyper-Form Residences in Business Bay',
    developer: 'Binghatti Developers',
    developerSlug: 'binghatti-developers',
    community: 'Business Bay',
    communitySlug: 'business-bay',
    type: 'Penthouse',
    status: 'Off-Plan',
    price: 19800000,
    priceStartingFrom: 'AED 19.8M',
    bedrooms: '2, 3 & 4 BR + Sky Mansions',
    area: '2,400 - 11,200 sq.ft',
    location: 'Dubai Water Canal, Business Bay',
    coordinates: { lat: 25.185, lng: 55.267 },
    handoverDate: 'Q4 2026',
    reraNumber: 'RERA Project #2904',
    isFeatured: true,
    heroImage: 'https://images.unsplash.com/photo-1565008447742-97f6f38c985c?auto=format&fit=crop&w=1200&q=80',
    images: [
      'https://images.unsplash.com/photo-1565008447742-97f6f38c985c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'Inspired by the aerodynamic contours of the legendary French hypercar marque Bugatti and the French Riviera lifestyle. Features private vehicular car-lifts straight into your penthouse living room, private indoor swimming pools, and bespoke Riviera beach pools.',
    amenities: [
      'Private Car Lift to Sky Penthouse Suites',
      'Private Jacuzzi & Pool on Every Balcony',
      'Riviera-Inspired Private Sand Beach Pool',
      'VIP Valet & Supercar Chauffeur Service',
      'Private Chef & Sommelier Dining Room',
      'Dorchester-Trained Concierge Service',
      'Hyper-Luxury Spa & Cryotherapy Suites',
      'Unobstructed Dubai Canal & Burj Khalifa Views'
    ],
    paymentPlan: [
      { milestone: 'Down Payment', percentage: '25%', description: 'Immediate reservation and SPA registration' },
      { milestone: 'During Construction', percentage: '45%', description: 'Split into equal quarterly installments' },
      { milestone: 'On Handover', percentage: '30%', description: 'Upon completion in Q4 2026' }
    ],
    floorPlans: [
      { title: 'Cannes 2-Bedroom Sky Mansion', type: '2 BR', size: '2,450 sq.ft', image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=600&q=80' },
      { title: 'Saint-Tropez 3-Bedroom Penthouse', type: '3 BR', size: '4,100 sq.ft', image: 'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=600&q=80' },
      { title: 'Sky Mansion with Vehicular Elevator', type: 'Sky Mansion', size: '11,200 sq.ft', image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=600&q=80' }
    ],
    createdAt: new Date().toISOString()
  },
  {
    id: 'prop-3',
    title: 'Burj Crown by Emaar',
    slug: 'burj-crown-by-emaar',
    tagline: 'Prestigious Living in the Direct Center of Downtown Dubai',
    developer: 'Emaar Properties',
    developerSlug: 'emaar-properties',
    community: 'Downtown Dubai',
    communitySlug: 'downtown-dubai',
    type: 'Apartment',
    status: 'Ready',
    price: 2450000,
    priceStartingFrom: 'AED 2.45M',
    bedrooms: '1, 2 & 3 BR',
    area: '780 - 1,890 sq.ft',
    location: 'Downtown Dubai, Boulevard Walk',
    coordinates: { lat: 25.197, lng: 55.274 },
    handoverDate: 'Ready for Occupancy',
    reraNumber: 'RERA Project #2345',
    isFeatured: true,
    heroImage: 'https://images.unsplash.com/photo-1580674684081-7617fbf3d745?auto=format&fit=crop&w=1200&q=80',
    images: [
      'https://images.unsplash.com/photo-1580674684081-7617fbf3d745?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1546412414-e1885259563a?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'Burj Crown by Emaar is the crowning jewel of Downtown Dubai. Positioned on Sheikh Mohammed bin Rashid Boulevard, steps from Dubai Mall, Dubai Opera, and Burj Khalifa. Features direct front-row vistas of the world’s tallest tower and Dubai Fountain.',
    amenities: [
      'Burj Khalifa Observation Deck Lounge',
      'Leisure & Lap Pools with Sunken Deck',
      'Direct Footbridge to Dubai Opera & Dubai Mall',
      'Rooftop BBQ & Social Gathering Area',
      'Equipped Technogym Fitness Suite',
      'Children Play Pavilions & Daycare',
      '24/7 Monitored Security & Valet'
    ],
    paymentPlan: [
      { milestone: 'Ready Handover', percentage: '20%', description: 'Immediate key handover' },
      { milestone: 'Post-Handover', percentage: '80%', description: '2-Year post-handover payment plan (10% every quarter)' }
    ],
    createdAt: new Date().toISOString()
  },
  {
    id: 'prop-4',
    title: 'Palm Beach Towers 3 by Nakheel',
    slug: 'palm-beach-towers-3-by-nakheel',
    tagline: 'Private Waterfront Luxury at the Entrance to Palm Jumeirah',
    developer: 'Nakheel',
    developerSlug: 'nakheel',
    community: 'Palm Jumeirah',
    communitySlug: 'palm-jumeirah',
    type: 'Penthouse',
    status: 'Off-Plan',
    price: 4950000,
    priceStartingFrom: 'AED 4.95M',
    bedrooms: '1, 2, 3 & 4 BR Penthouses',
    area: '1,150 - 4,200 sq.ft',
    location: 'Palm Jumeirah Gateway, Dubai',
    coordinates: { lat: 25.105, lng: 55.148 },
    handoverDate: 'Q1 2027',
    reraNumber: 'RERA Project #2719',
    isFeatured: true,
    heroImage: 'https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?auto=format&fit=crop&w=1200&q=80',
    images: [
      'https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1582407947304-fd86f028f716?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'Palm Beach Towers is a waterfront residential trilogy combining resort tranquility with city vibrancy. Features panoramic views of the Palm crescent, direct monorail access, private beach club, and Michelin dining concepts.',
    amenities: [
      'Private Residents Beach Club',
      'Infinity Pool with Palm Panoramas',
      'Boat Jetty & Superyacht Marina Access',
      'Hydrotherapy Wellness Spa',
      'Tennis & Padel Courts',
      'Yoga & Pilates Open-Air Deck',
      'Fine Dining Restaurants On-Site'
    ],
    paymentPlan: [
      { milestone: 'Down Payment', percentage: '15%', description: 'On reservation' },
      { milestone: 'During Construction', percentage: '65%', description: 'Construction linked milestones' },
      { milestone: 'On Handover', percentage: '20%', description: 'Q1 2027 handover' }
    ],
    createdAt: new Date().toISOString()
  },
  {
    id: 'prop-5',
    title: 'DAMAC Bay 2 by Cavalli',
    slug: 'damac-bay-2-by-cavalli',
    tagline: 'High-Fashion Waterfront Residences at Dubai Harbour',
    developer: 'DAMAC Properties',
    developerSlug: 'damac-properties',
    community: 'Dubai Marina & Harbour',
    communitySlug: 'dubai-marina',
    type: 'Apartment',
    status: 'Off-Plan',
    price: 3200000,
    priceStartingFrom: 'AED 3.2M',
    bedrooms: '1, 2, 3 BR & Duplexes',
    area: '860 - 3,100 sq.ft',
    location: 'Dubai Harbour Waterfront',
    coordinates: { lat: 25.093, lng: 55.139 },
    handoverDate: 'Q1 2028',
    reraNumber: 'RERA Project #3011',
    isFeatured: true,
    heroImage: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80',
    images: [
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'Co-designed with high-fashion house Roberto Cavalli, DAMAC Bay 2 brings surrealist maritime luxury to Dubai Harbour. Featuring sky pools, floating pods, Cavalli haute couture museum, and private rooftop opera pavilions.',
    amenities: [
      'Cavalli Haute Couture Fashion Lounge',
      'Infinity Rooftop Sky Pools',
      'Floating Work & Relaxation Pods',
      'Tropical Island Forest Garden',
      'Private Beachfront Access',
      'Spa with Hydrotherapy & Floating Baths'
    ],
    paymentPlan: [
      { milestone: 'Down Payment', percentage: '20%', description: 'Immediate booking' },
      { milestone: 'Construction Phase', percentage: '60%', description: 'Spread across 48 months' },
      { milestone: 'On Handover', percentage: '20%', description: 'Q1 2028 completion' }
    ],
    createdAt: new Date().toISOString()
  },
  {
    id: 'prop-6',
    title: 'Dubai Hills Vista by Emaar',
    slug: 'dubai-hills-vista-by-emaar',
    tagline: 'Ultra-Exclusive Golf Mansions Designed by Automobili Lamborghini',
    developer: 'Emaar Properties',
    developerSlug: 'emaar-properties',
    community: 'Dubai Hills Estate',
    communitySlug: 'dubai-hills-estate',
    type: 'Villa',
    status: 'Ready',
    price: 28500000,
    priceStartingFrom: 'AED 28.5M',
    bedrooms: '6 BR Standalone Mansions',
    area: '8,800 - 14,500 sq.ft',
    location: 'Dubai Hills Estate Fairway',
    coordinates: { lat: 25.112, lng: 55.253 },
    handoverDate: 'Ready to Move In',
    reraNumber: 'RERA Project #2190',
    isFeatured: true,
    heroImage: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
    images: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'An ultra-exclusive enclave of 40 standalone golf villas designed in collaboration with Automobili Lamborghini. Direct fairway views over the 18-hole championship golf course, private infinity swimming pools, rooftop sunset terraces, and subterranean show garages.',
    amenities: [
      'Direct Championship Golf Course Frontage',
      'Lamborghini-Designed Architecture & Interiors',
      'Private Heated Infinity Pool & Jacuzzi',
      'Underground Multi-Supercar Gallery Garage',
      'Private Elevator & Rooftop Sky Lounge',
      'Smart Home Creston Automation',
      'Staff Quarters & Chef Show Kitchen'
    ],
    paymentPlan: [
      { milestone: 'Immediate Handover', percentage: '100%', description: 'Title Deed Ready upon payment' }
    ],
    createdAt: new Date().toISOString()
  },
  {
    id: 'prop-7',
    title: 'Ellington Beach House',
    slug: 'ellington-beach-house',
    tagline: 'Artful Boutique Beachside Residences on Palm Jumeirah East Crescent',
    developer: 'Ellington Properties',
    developerSlug: 'ellington-properties',
    community: 'Palm Jumeirah',
    communitySlug: 'palm-jumeirah',
    type: 'Apartment',
    status: 'Off-Plan',
    price: 6800000,
    priceStartingFrom: 'AED 6.8M',
    bedrooms: '1, 2, 3 BR & Penthouses',
    area: '1,100 - 3,800 sq.ft',
    location: 'East Crescent, Palm Jumeirah',
    coordinates: { lat: 25.132, lng: 55.161 },
    handoverDate: 'Q3 2026',
    reraNumber: 'RERA Project #2844',
    isFeatured: false,
    heroImage: 'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1200&q=80',
    images: [
      'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'Ellington Beach House reimagines luxury residential design with contemporary art curation, resort club amenities, private beach cabanas, padel court, and curated dining.',
    amenities: [
      'Private 400m Pristine White Beach',
      'Padel Tennis Court & Fitness Studio',
      'Outdoor Cigar Terrace & Library',
      'Hydrotherapy Pool & Sauna Suites',
      'Boutique Art Gallery Lobby'
    ],
    paymentPlan: [
      { milestone: 'Down Payment', percentage: '20%', description: 'On booking' },
      { milestone: 'During Construction', percentage: '50%', description: 'Quarterly milestones' },
      { milestone: 'On Handover', percentage: '30%', description: 'Q3 2026 completion' }
    ],
    createdAt: new Date().toISOString()
  },
  {
    id: 'prop-8',
    title: 'Azizi Riviera Crystal Lagoons',
    slug: 'azizi-riviera-crystal-lagoons',
    tagline: 'French Mediterranean Waterfront Living at Meydan MBR City',
    developer: 'Azizi Developments',
    developerSlug: 'azizi-developments',
    community: 'MBR City & Sobha Hartland',
    communitySlug: 'mbr-city',
    type: 'Studio',
    status: 'Off-Plan',
    price: 890000,
    priceStartingFrom: 'AED 890K',
    bedrooms: 'Studio, 1 & 2 BR',
    area: '420 - 1,150 sq.ft',
    location: 'Meydan One, MBR City',
    coordinates: { lat: 25.163, lng: 55.308 },
    handoverDate: 'Q2 2026',
    reraNumber: 'RERA Project #2512',
    isFeatured: false,
    heroImage: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80',
    images: [
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1518684079-3c830dcef090?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'Riviera combines the best of French Mediterranean design with modern architecture, featuring an expansive crystal lagoon, bustling boulevard, cinema, and lush gardens.',
    amenities: [
      'Crystal Blue Lagoon & Sandy Beach',
      'Boulevard Dining & Artisan Cafes',
      'Infinity Swimming Pools & BBQ Decks',
      'Outdoor Cinema & Zen Gardens'
    ],
    paymentPlan: [
      { milestone: 'Down Payment', percentage: '10%', description: 'On booking' },
      { milestone: 'During Construction', percentage: '40%', description: '10% every 6 months' },
      { milestone: 'On Handover', percentage: '50%', description: 'Q2 2026' }
    ],
    createdAt: new Date().toISOString()
  },
  {
    id: 'prop-9',
    title: 'Quinta Dos Coqueiros - South Goa Plantation Farmhouse',
    slug: 'quinta-dos-coqueiros-south-goa-plantation-farmhouse',
    tagline: 'Portuguese Colonial Heritage 2.5 Acre Organic Plantation Farmhouse in South Goa',
    developer: 'Bespoke Heritage Estates',
    developerSlug: 'bespoke-heritage-estates',
    community: 'Colva & Benaulim',
    communitySlug: 'colva-benaulim',
    type: 'Farmhouse',
    status: 'Available',
    price: 145000000,
    priceStartingFrom: '₹14.50 CR',
    customPriceDisplayLabel: '₹14.50 CR',
    bedrooms: '6 BHK Suites',
    bathrooms: '7 Ensuites',
    area: '7,500 sq.ft.',
    builtUpArea: '7,500 sq.ft.',
    plotSize: '2.5 Acres Organic Estate',
    plotArea: '2.5 Acres Organic Estate',
    location: 'Benaulim Countryside, South Goa 403716',
    coordinates: { lat: 15.253, lng: 73.931 },
    handoverDate: 'Immediate Possession',
    possessionTimeline: 'Immediate Possession',
    titleStatus: 'Clear Freehold',
    reraNumber: 'PRGO12211874',
    reraRegistrationNo: 'PRGO12211874',
    isFeatured: true,
    isNewLaunch: true,
    heroImage: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1600&q=80',
    images: [
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1582407947304-fd86f028f716?auto=format&fit=crop&w=1200&q=80'
    ],
    nearbyLandmarks: [
      { name: 'Benaulim Beach & Sunset Shoreline', distance: '5 Mins', category: 'Beach' },
      { name: 'Colva Beach & Heritage Shacks', distance: '8 Mins', category: 'Beach' },
      { name: 'Margao City Center & Market', distance: '10 Mins', category: 'City' },
      { name: 'Madgaon Central Railway Station', distance: '12 Mins', category: 'Transit' },
      { name: 'Dabolim International Airport', distance: '35 Mins', category: 'Airport' },
      { name: 'Mopa International Airport (GOX)', distance: '65 Mins', category: 'Airport' },
      { name: 'Sernabatim Beach & Luxury Resorts', distance: '6 Mins', category: 'Resort' },
      { name: 'Apollo Victor Multi-Specialty Hospital', distance: '12 Mins', category: 'Healthcare' }
    ],
    shortDescription: 'Exclusive Portuguese colonial plantation farmhouse estate set on 2.5 acres of lush organic coconut groves, featuring 6 luxury ensuite bedrooms, private infinity swimming pool, heritage courtyard, double-height ceilings, and 100% clear freehold title.',
    description: `Quinta Dos Coqueiros is a mastercrafted private sanctuary and plantation farmhouse representing the pinnacle of Portuguese colonial elegance and tropical architectural sophistication in the serene countryside of Benaulim, South Goa.

Set across an expansive 2.5 acres of private organic coconut orchards and lush landscaped groves, this bespoke 6 BHK luxury estate features soaring high-pitched terracotta tiled ceilings, expansive wraparound verandas, a sun-drenched central courtyard, and handcrafted teakwood French doors that seamlessly dissolve indoor and outdoor realms.

The grand ground pavilion opens to an opulent double-height living hall lined with imported Italian marble and hand-laid Portuguese azulejo tile accents. The primary lounge connects directly to an azure 25-meter private infinity pool surrounded by teakwood sun-decks, private cabanas, an outdoor barbecue pavilion, and manicured tropical gardens.

Each of the 6 bedroom suites serves as an independent private sanctuary with walk-in dressing rooms, artisanal stone bathtubs, private outdoor rain showers, and bespoke furnishings crafted from seasoned Burmese teak. The property features 100% sustainable solar and DG power backup, integrated smart home climate automation, 24/7 private gated security, staff quarters, and 100% certified clear freehold title with RERA registration PRGO12211874.`,
    amenities: [
      'Private 25m Infinity Pool',
      '2.5 Acres Private Organic Orchard',
      'Portuguese Heritage Courtyard',
      '7 Luxury Ensuites with Stone Bathtubs',
      '24/7 Gated Concierge & Security',
      'Smart Home Automation',
      '100% Power Backup (Solar + DG)',
      'Private Rooftop Sunset Terrace',
      'Covered Parking for 8 Vehicles & EV Charging',
      'RERA Approved & Clear Freehold Title',
      'Fully Furnished Designer Interiors',
      'Artisanal Outdoor Rain Showers & Spa Bathtubs',
      'Staff Quarters & Gourmet Chef Kitchen'
    ],
    floorPlans: [
      {
        title: 'Ground Level - Courtyard & Pool Deck Suite',
        type: 'Ground Floor',
        size: '4,250 sq.ft',
        image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80'
      },
      {
        title: 'First Level - Master Sunset Terrace & Suites',
        type: 'First Floor',
        size: '3,250 sq.ft',
        image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80'
      }
    ],
    paymentPlan: [
      { milestone: 'Initial Reservation Deposit', percentage: '10%', description: 'On signing agreement of sale' },
      { milestone: 'Agreement Execution & Verification', percentage: '40%', description: 'Upon title verification & registration' },
      { milestone: 'Final Handover & Possession', percentage: '50%', description: '100% immediate possession & key handover' }
    ],
    brochureUrl: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1600&q=80',
    seoTitle: 'Quinta Dos Coqueiros - South Goa Plantation Farmhouse for Sale',
    seoDescription: 'Discover Quinta Dos Coqueiros, a 6 BHK Portuguese heritage plantation farmhouse on 2.5 acres in Benaulim, South Goa for sale at ₹14.50 Cr.',
    createdAt: new Date().toISOString()
  }
];

export const initialBlogPosts: BlogPost[] = [
  {
    id: 'blog-1',
    title: 'Dubai Real Estate Market Forecast 2025–2026: Why Capital Inflows Are Breaking Records',
    slug: 'dubai-real-estate-market-forecast-2025-2026',
    excerpt: 'Comprehensive data analysis on Dubai prime property yields, capital appreciation rates across Palm Jumeirah, Business Bay, and off-plan high ROI hotspots.',
    content: `## The Unstoppable Ascent of Dubai Real Estate

Dubai continues to cement its reputation as the world's most attractive luxury real estate and wealth destination. Driven by progressive government reforms, 0% personal income and capital gains tax, and high standard of living, international high-net-worth investors (HNWIs) are shifting long-term capital into Dubai freehold property.

### Key Drivers of the 2025–2026 Bull Market

1. **Golden Visa Incentives**: Investors purchasing property valued at AED 2 Million ($545,000 USD) or more qualify for a renewable 10-year Golden Visa without sponsor restrictions.
2. **Superior Rental Yields**: Average gross rental yields in Dubai range between **7.5% and 10.2%**, far outperforming London (3.2%), New York (3.8%), and Singapore (2.9%).
3. **Escrow Account Protections (RERA)**: 100% of investor funds for off-plan purchases are safeguarded in government-regulated escrow accounts, released only upon verified construction milestones.
4. **0% Tax Regime**: Zero property tax, zero stamp duty, and zero inheritance tax.

### Top Performing Communities for Capital Growth
- **Palm Jumeirah & Dubai Harbour**: Waterfront scarcity driving double-digit YoY appreciation.
- **Business Bay & Downtown**: Prime rental yields fueled by high corporate and expat executive demand.
- **MBR City & Dubai Hills**: High family lifestyle demand with top British and American curriculum schools.`,
    coverImage: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1200&q=80',
    category: 'Market Trends',
    readTime: '5 min read',
    author: {
      name: 'Tariq Al-Mansoor',
      role: 'Head of Global Advisory',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80'
    },
    publishedAt: '2025-01-15',
    status: 'Published',
    seo: {
      metaTitle: 'Dubai Real Estate Market Forecast 2025–2026 | PropZilla',
      metaDescription: 'In-depth analysis of Dubai luxury property price trends, rental yields, Golden Visa eligibility, and off-plan investment strategies.',
      keywords: ['dubai real estate market', 'dubai property forecast 2025', 'buy off plan dubai', 'dubai golden visa']
    }
  },
  {
    id: 'blog-2',
    title: 'The Ultimate Guide to Dubai UAE Golden Visa Through Real Estate Investment',
    slug: 'dubai-golden-visa-real-estate-guide',
    excerpt: 'Step-by-step walkthrough of the 10-Year Golden Visa requirements, off-plan eligibility, family sponsorship, and document checklist for foreign buyers.',
    content: `## Securing Your 10-Year Dubai Golden Visa

The UAE Golden Visa is a long-term residency visa designed to attract global investors, entrepreneurs, and top talent. For real estate buyers, it offers unprecedented stability and freedom to reside in Dubai year-round.

### Eligibility Criteria
- **Minimum Property Value**: Minimum investment of **AED 2,000,000** (approx. $545,000 USD).
- **Off-Plan or Ready**: Can be applied on off-plan properties if the developer payment threshold is met and registered on Oqood.
- **Combined Properties**: You can combine multiple properties (e.g. two apartments of AED 1M each) to satisfy the AED 2M requirement.
- **Mortgage Support**: Mortgages from local UAE banks are eligible provided the equity contribution meets the minimum threshold.

### Benefits of the 10-Year Residency
- 100% foreign business ownership.
- Ability to sponsor spouse, children of any age, and domestic staff.
- No requirement to enter the UAE every 6 months to maintain validity.
- Access to premier UAE healthcare, banking, and driving license conversion.`,
    coverImage: 'https://images.unsplash.com/photo-1580674684081-7617fbf3d745?auto=format&fit=crop&w=1200&q=80',
    category: 'Golden Visa',
    readTime: '6 min read',
    author: {
      name: 'Elena Rostova',
      role: 'VIP Concierge & Legal Specialist',
      avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=200&q=80'
    },
    publishedAt: '2025-01-20',
    status: 'Published',
    seo: {
      metaTitle: 'Complete Dubai UAE Golden Visa Property Guide | PropZilla',
      metaDescription: 'Learn how to secure a 10-Year UAE Golden Visa through real estate investment in Dubai. Eligibility, paperwork, and off-plan guidelines.',
      keywords: ['uae golden visa', 'dubai golden visa real estate', 'dubai property residency']
    }
  },
  {
    id: 'blog-3',
    title: 'Off-Plan vs. Ready Property in Dubai: Which Delivers Higher ROI in 2025?',
    slug: 'off-plan-vs-ready-property-dubai-roi-comparison',
    excerpt: 'Detailed financial comparison between off-plan payment plans and ready properties generating immediate rental income.',
    content: `## Off-Plan vs. Ready Property: Making the Right Move

When investing in Dubai, one of the most crucial decisions is choosing between purchasing an off-plan property (under construction) or a secondary market / ready property.

### Off-Plan Properties: The Capital Growth Play
- **Lower Entry Prices**: Developers typically price initial phases 15–25% below completed market value.
- **Flexible Payment Plans**: Attractive milestones such as 60/40, 80/20, or even 5-year post-handover payment plans.
- **Brand New High Specs**: Contemporary smart home features, modern lifestyle amenities, and full developer defect warranties.

### Ready Properties: The Immediate Cash Flow Play
- **Instant Rental Income**: Start earning 8-10% net yield from Day 1.
- **Physical Inspection**: Inspect the actual view, finish quality, and tenant profile.
- **Mortgage Readily Available**: Up to 80% LTV for residents and 50–60% for non-residents.`,
    coverImage: 'https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?auto=format&fit=crop&w=1200&q=80',
    category: 'Investment Guide',
    readTime: '4 min read',
    author: {
      name: 'Marcus Vance',
      role: 'Senior Investment Strategist',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80'
    },
    publishedAt: '2025-01-28',
    status: 'Published',
    seo: {
      metaTitle: 'Off-Plan vs Ready Property Dubai ROI | PropZilla',
      metaDescription: 'Compare returns, risks, payment plans, and cash flow between off-plan and ready properties in Dubai.',
      keywords: ['off plan vs ready dubai', 'dubai real estate roi', 'dubai property investment strategy']
    }
  }
];

export const initialLeads: Lead[] = [
  {
    id: 'lead-1',
    name: 'Alexander Wright',
    email: 'alexander.w@vanguardcap.co.uk',
    countryCode: '+44',
    phone: '7700900123',
    interestedIn: 'Off-Plan',
    budget: 'AED 5M+',
    message: 'Looking for a 3BR penthouse in Palm Jumeirah or Dubai Harbour with full sea view. Cash buyer.',
    source: 'Homepage Hero Lead Form',
    status: 'Qualified',
    propertySlug: 'sobha-seahaven-tower-b',
    propertyTitle: 'Sobha SeaHaven Tower B',
    notes: [
      {
        id: 'note-1',
        text: 'Client contacted via WhatsApp. Requested private floor plans and video walkthrough of 58th floor units.',
        addedAt: new Date(Date.now() - 3600000 * 24).toISOString(),
        author: 'Admin'
      }
    ],
    createdAt: new Date(Date.now() - 3600000 * 48).toISOString()
  },
  {
    id: 'lead-2',
    name: 'Dr. Fatima Al-Sabah',
    email: 'fatima.sabah@medkuwait.org',
    countryCode: '+965',
    phone: '99887766',
    interestedIn: 'Investment',
    budget: 'AED 2M - 5M',
    message: 'Interested in high yield off-plan units with post-handover payment plan in Business Bay.',
    source: 'Property Detail: Bugatti Residences',
    status: 'Contacted',
    propertySlug: 'bugatti-residences-by-binghatti',
    propertyTitle: 'Bugatti Residences by Binghatti',
    notes: [
      {
        id: 'note-2',
        text: 'Sent brochure and payment schedule for 2BR Cannes residence. Scheduled call for Tuesday.',
        addedAt: new Date(Date.now() - 3600000 * 12).toISOString(),
        author: 'Admin'
      }
    ],
    createdAt: new Date(Date.now() - 3600000 * 18).toISOString()
  },
  {
    id: 'lead-3',
    name: 'Jean-Pierre Dubois',
    email: 'jp.dubois@monaco-invest.mc',
    countryCode: '+33',
    phone: '612345678',
    interestedIn: 'Golden Visa',
    budget: 'AED 5M+',
    message: 'Require Golden Visa assistance for family of 4 through luxury villa purchase in Dubai Hills.',
    source: 'Exit Intent Popup',
    status: 'New',
    propertySlug: 'dubai-hills-vista-by-emaar',
    propertyTitle: 'Dubai Hills Vista by Emaar',
    notes: [],
    createdAt: new Date(Date.now() - 3600000 * 4).toISOString()
  }
];

export const initialSiteSettings: SiteSettings = {
  companyName: 'PropZilla Real Estate LLC',
  phone: '+971 4 582 9900',
  whatsapp: '+971 50 892 7722',
  email: 'contact@propzilla.ae',
  officeAddress: 'Suite 1804, The Binary Tower, Marasi Drive, Business Bay, Dubai, United Arab Emirates',
  reraNumber: 'ORN 24890',
  tradeLicense: 'DED License #982341',
  heroTitle: 'Discover Dubai’s Most Exclusive Luxury Real Estate & Off-Plan Developments',
  heroSubtitle: 'Official channel partner with Emaar, Sobha, DAMAC, Binghatti & Nakheel. 0% Property Tax & High Rental Yields with RERA-licensed advisors.',
  heroBackgroundUrl: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1920&q=80',
  popupEnabled: true,
  popupDelaySeconds: 15,
  socials: {
    instagram: 'https://instagram.com/propzilla.ae',
    linkedin: 'https://linkedin.com/company/propzilla-real-estate',
    facebook: 'https://facebook.com/propzilladubai',
    youtube: 'https://youtube.com/@propzilladubai'
  }
};

export const initialUsers: User[] = [
  {
    id: 'user-1',
    name: 'Chief Administrator',
    email: 'admin@propzilla.ae',
    role: 'admin'
  },
  {
    id: 'user-2',
    name: 'Content Editor',
    email: 'editor@propzilla.ae',
    role: 'editor'
  }
];
