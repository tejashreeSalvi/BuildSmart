// Types for BuildSmart Construction Marketplace

export interface Location {
  id: string;
  area: string;
  locality: string;
  city: string;
  state: string;
  pincode: string;
  coordinates?: {
    lat: number;
    lng: number;
  };
}

export interface Supplier {
  id: string;
  name: string;
  description?: string;
  email: string;
  phone: string;
  whatsapp?: string;
  location: Location;
  serviceRadius: number; // in kilometers
  services: string[];
  materials: string[];
  rating?: number;
  reviewCount?: number;
  verified: boolean;
  documents?: SupplierDocument[];
  portfolio?: PortfolioItem[];
  priceRange?: 'budget' | 'mid-range' | 'premium';
  availability: 'immediate' | 'within-week' | 'within-month';
  createdAt: string;
  updatedAt: string;
}

export interface SupplierDocument {
  id: string;
  type: 'license' | 'insurance' | 'certificate' | 'portfolio' | 'other';
  name: string;
  url?: string; // Google Drive/Docs link (for production)
  dataUrl?: string; // Base64 data URL (for demo)
  size?: number; // File size in bytes
  uploadedAt: string;
}

export interface PortfolioItem {
  id: string;
  title: string;
  description?: string;
  images: string[]; // Google Drive image links
  projectType: string;
  location: string;
  completedAt: string;
}

export interface ConsumerProject {
  id: string;
  title: string;
  description: string;
  type: 'residential' | 'commercial' | 'renovation' | 'repair';
  location: Location;
  budget: {
    min: number;
    max: number;
    currency: 'INR' | 'USD';
  };
  timeline: {
    start: string;
    expectedCompletion: string;
  };
  requiredServices: string[];
  requiredMaterials: string[];
  status: 'planning' | 'active' | 'completed' | 'cancelled';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  documents?: ConsumerDocument[];
  createdAt: string;
  updatedAt: string;
}

export interface ConsumerDocument {
  id: string;
  type: 'plan' | 'permit' | 'estimate' | 'contract' | 'other';
  name: string;
  url: string;
  uploadedAt: string;
}

// Search filters
export interface SearchFilters {
  location?: {
    area?: string;
    city?: string;
    pincode?: string;
    radius?: number; // search radius in km
  };
  services?: string[];
  materials?: string[];
  priceRange?: 'budget' | 'mid-range' | 'premium';
  availability?: 'immediate' | 'within-week' | 'within-month';
  rating?: number; // minimum rating
  verified?: boolean;
}

// Service and Material categories
export const SERVICE_CATEGORIES = [
  // Complete Project Services (for companies)
  'Complete House Construction',
  'Renovation & Remodeling',
  'Commercial Construction',
  'Project Management',
  
  // Individual Specialist Services
  'Civil Construction',
  'Plumbing',
  'Electrical',
  'Painting',
  'Flooring',
  'Roofing',
  'Interior Design',
  'Landscaping',
  'Waterproofing',
  'HVAC',
  'Carpentry',
  'Masonry',
  'Steel Work',
  'Glass Work',
  'Tile Work',
  'Kitchen Installation',
  'Bathroom Renovation',
  'False Ceiling',
  'Pest Control',
  'Security Systems'
] as const;

export const MATERIAL_CATEGORIES = [
  'Cement',
  'Steel/Rebar',
  'Bricks',
  'Sand',
  'Aggregates',
  'Tiles',
  'Paint',
  'Electrical Fittings',
  'Plumbing Fittings',
  'Doors & Windows',
  'Roofing Materials',
  'Insulation',
  'Hardware',
  'Flooring',
  'Bathroom Fixtures'
] as const;

export type ServiceCategory = typeof SERVICE_CATEGORIES[number];
export type MaterialCategory = typeof MATERIAL_CATEGORIES[number];