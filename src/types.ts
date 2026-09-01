export interface Property {
  id: string;
  title: string;
  slug: string;
  tagline?: string;
  developer: string;
  developerSlug?: string;
  community: string;
  communitySlug?: string;
  type: 'Apartment' | 'Penthouse' | 'Villa' | 'Townhouse' | 'Duplex' | 'Studio' | 'Mansion' | 'Plot' | string;
  status: 'Off-Plan' | 'Ready' | 'Handover Soon' | 'Sold Out' | 'Ready to Move' | 'Under Construction' | 'Pre-Launch' | string;
  price: number; // in AED / Currency
  priceStartingFrom: string; // e.g. "AED 2.45M"
  customPriceDisplayLabel?: string; // e.g. "AED 8.5M" or "Price on Request"
  bedrooms: string; // e.g. "4" or "1, 2 & 3 BR"
  bathrooms?: string | number; // e.g. "4"
  area: string; // e.g. "4,200 sq.ft."
  builtUpArea?: string; // e.g. "4,200 sq.ft."
  plotSize?: string; // e.g. "550 sq.mtrs" or "6,500 sq.ft."
  plotArea?: string; // e.g. "2.5 ACRES ORGANIC ESTATE"
  titleStatus?: string; // e.g. "Clear Freehold" or "Freehold Title"
  nearbyLandmarks?: {
    name: string;
    distance: string;
    category?: string;
  }[];
  location: string; // e.g. "Badem Road, Assagao, North Goa" or "Palm Jumeirah, Dubai"
  coordinates?: { lat: number; lng: number };
  handoverDate: string; // e.g. "Ready to Move" or "Q4 2027"
  possessionTimeline?: string; // e.g. "Ready to Move"
  reraNumber?: string;
  reraRegistrationNo?: string;
  reraPermitNumber?: string;
  inventoryStatus?: string;
  publishVisibility?: 'Published (Live)' | 'Draft (Private)' | 'Published' | 'Draft';
  isFeatured: boolean;
  isNewLaunch?: boolean;
  heroImage: string;
  images: string[];
  shortDescription?: string;
  description: string;
  amenities: string[];
  paymentPlan?: {
    milestone: string;
    percentage: string | number;
    period?: string;
    description?: string;
  }[];
  floorPlans?: {
    title: string;
    type: string;
    size: string;
    image: string;
  }[];
  brochureUrl?: string;
  videoUrl?: string;
  seoTitle?: string;
  seoDescription?: string;
  createdAt: string;
}

export interface Community {
  id: string;
  name: string;
  slug: string;
  tagline: string;
  description: string;
  coverImage: string;
  gallery: string[];
  lifestyle: string;
  avgROI: string;
  startingPrice: string;
  propertyCount: number;
  nearbyLandmarks: {
    name: string;
    distance: string;
  }[];
}

export interface Developer {
  id: string;
  name: string;
  slug: string;
  logo: string;
  coverImage: string;
  description: string;
  establishedYear: number;
  trackRecord: string;
  deliveredUnits: string;
  ongoingProjects: string;
  headquarters: string;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImage: string;
  category: 'Market Trends' | 'Golden Visa' | 'Investment Guide' | 'Area Spotlight' | 'Off-Plan Tips';
  readTime: string;
  author:
    | {
        name: string;
        role?: string;
        avatar?: string;
      }
    | string;
  publishedAt: string;
  status: 'Published' | 'Draft';
  seo?: {
    metaTitle: string;
    metaDescription: string;
    keywords: string[];
  };
}

export interface LeadNote {
  id: string;
  text: string;
  addedAt: string;
  author: string;
}

export interface Lead {
  id: string;
  name: string;
  email: string;
  countryCode: string;
  phone: string;
  interestedIn: 'Off-Plan' | 'Ready Property' | 'Investment' | 'Rental' | 'Golden Visa';
  budget: string;
  message?: string;
  source: string; // e.g. "Homepage Hero", "Sobha SeaHaven Detail", "Exit Intent Popup"
  status: 'New' | 'Contacted' | 'Qualified' | 'Lost';
  propertySlug?: string;
  propertyTitle?: string;
  notes: LeadNote[];
  createdAt: string;
}

export interface SiteSettings {
  companyName: string;
  phone: string;
  whatsapp: string;
  email: string;
  officeAddress: string;
  reraNumber: string;
  tradeLicense: string;
  heroTitle: string;
  heroSubtitle: string;
  heroBackgroundUrl: string;
  popupEnabled: boolean;
  popupDelaySeconds: number;
  socials: {
    instagram: string;
    linkedin: string;
    facebook: string;
    youtube: string;
  };
}

export interface User {
  id: string;
  email: string;
  name: string;
  role: 'admin' | 'editor';
}

export interface CountryCode {
  code: string;
  name: string;
  flag: string;
  dialCode: string;
}
