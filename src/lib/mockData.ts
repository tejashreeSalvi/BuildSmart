// Mock data for testing the BuildSmart application
// In production, this would be replaced with Google Sheets API calls

import { Supplier, ConsumerProject, SearchFilters } from '@/types';

// Sample supplier data
export const MOCK_SUPPLIERS: Supplier[] = [
  // Bangalore Suppliers
  {
    id: 'sup_1',
    name: 'Rajesh Constructions',
    description: 'Experienced construction company specializing in residential projects with 15+ years in Bangalore. Expert in modern construction techniques and quality materials.',
    email: 'rajesh@constructions.com',
    phone: '+91-9876543210',
    whatsapp: '+919876543210',
    location: {
      id: 'loc_1',
      area: 'Koramangala',
      locality: 'Koramangala 5th Block',
      city: 'Bangalore',
      state: 'Karnataka',
      pincode: '560034',
      coordinates: { lat: 12.9352, lng: 77.6245 }
    },
    serviceRadius: 25,
    services: ['Civil Construction', 'Plumbing', 'Electrical', 'Painting'],
    materials: ['Cement', 'Steel/Rebar', 'Bricks', 'Paint'],
    rating: 4.6,
    reviewCount: 127,
    verified: true,
    priceRange: 'mid-range',
    availability: 'within-week',
    documents: [
      {
        id: 'doc_1',
        type: 'license',
        name: 'Construction License',
        url: 'https://docs.google.com/document/d/sample1',
        uploadedAt: '2024-01-15'
      },
      {
        id: 'doc_2',
        type: 'insurance',
        name: 'Insurance Certificate',
        url: 'https://docs.google.com/document/d/sample2',
        uploadedAt: '2024-01-15'
      }
    ],
    portfolio: [
      {
        id: 'port_1',
        title: '3BHK Villa Construction',
        description: 'Complete construction of luxury villa with modern amenities',
        images: ['https://drive.google.com/sample1.jpg'],
        projectType: 'Residential Villa',
        location: 'Whitefield, Bangalore',
        completedAt: '2024-11-15'
      }
    ],
    createdAt: '2024-01-15',
    updatedAt: '2024-12-20'
  },
  {
    id: 'sup_2',
    name: 'Modern Materials Hub',
    description: 'Premium building materials supplier with wide range of construction materials. Quick delivery across Bangalore.',
    email: 'info@modernmaterials.com',
    phone: '+91-9876543211',
    location: {
      id: 'loc_2',
      area: 'Electronic City',
      locality: 'Electronic City Phase 1',
      city: 'Bangalore',
      state: 'Karnataka',
      pincode: '560100',
      coordinates: { lat: 12.8456, lng: 77.6603 }
    },
    serviceRadius: 30,
    services: ['Material Supply', 'Delivery Service'],
    materials: ['Cement', 'Steel/Rebar', 'Tiles', 'Doors & Windows', 'Hardware'],
    rating: 4.3,
    reviewCount: 89,
    verified: true,
    priceRange: 'budget',
    availability: 'immediate',
    createdAt: '2024-02-01',
    updatedAt: '2024-12-18'
  },
  {
    id: 'sup_3',
    name: 'Elite Interiors',
    description: 'Luxury interior design and execution company. Specialized in high-end residential and commercial interiors.',
    email: 'contact@eliteinteriors.com',
    phone: '+91-9876543212',
    whatsapp: '+919876543212',
    location: {
      id: 'loc_3',
      area: 'Indiranagar',
      locality: 'Indiranagar 1st Stage',
      city: 'Bangalore',
      state: 'Karnataka',
      pincode: '560038',
      coordinates: { lat: 12.9719, lng: 77.6412 }
    },
    serviceRadius: 20,
    services: ['Interior Design', 'Carpentry', 'Painting', 'Flooring'],
    materials: ['Flooring', 'Paint', 'Hardware', 'Tiles'],
    rating: 4.8,
    reviewCount: 156,
    verified: true,
    priceRange: 'premium',
    availability: 'within-month',
    portfolio: [
      {
        id: 'port_2',
        title: 'Luxury Apartment Interior',
        description: 'Complete interior design for 4BHK apartment',
        images: ['https://drive.google.com/sample2.jpg'],
        projectType: 'Residential Interior',
        location: 'Koramangala, Bangalore',
        completedAt: '2024-10-30'
      }
    ],
    createdAt: '2024-01-20',
    updatedAt: '2024-12-15'
  },
  {
    id: 'sup_4',
    name: 'QuickFix Plumbing Services',
    description: 'Emergency and scheduled plumbing services. Available 24/7 for urgent repairs and new installations.',
    email: 'service@quickfixplumbing.com',
    phone: '+91-9876543213',
    whatsapp: '+919876543213',
    location: {
      id: 'loc_4',
      area: 'Jayanagar',
      locality: 'Jayanagar 4th Block',
      city: 'Bangalore',
      state: 'Karnataka',
      pincode: '560041',
      coordinates: { lat: 12.9249, lng: 77.5917 }
    },
    serviceRadius: 15,
    services: ['Plumbing', 'Waterproofing'],
    materials: ['Plumbing Fittings', 'Bathroom Fixtures'],
    rating: 4.4,
    reviewCount: 203,
    verified: true,
    priceRange: 'budget',
    availability: 'immediate',
    createdAt: '2024-03-10',
    updatedAt: '2024-12-25'
  },
  {
    id: 'sup_5',
    name: 'Green Build Solutions',
    description: 'Eco-friendly construction company focused on sustainable building practices and green materials.',
    email: 'hello@greenbuild.com',
    phone: '+91-9876543214',
    location: {
      id: 'loc_5',
      area: 'HSR Layout',
      locality: 'HSR Layout Sector 2',
      city: 'Bangalore',
      state: 'Karnataka',
      pincode: '560102',
      coordinates: { lat: 12.9116, lng: 77.6473 }
    },
    serviceRadius: 22,
    services: ['Civil Construction', 'Roofing', 'Insulation', 'Landscaping'],
    materials: ['Cement', 'Roofing Materials', 'Insulation'],
    rating: 4.5,
    reviewCount: 74,
    verified: false,
    priceRange: 'mid-range',
    availability: 'within-week',
    createdAt: '2024-04-05',
    updatedAt: '2024-12-10'
  },
  
  // Pune Suppliers
  {
    id: 'sup_6',
    name: 'Pune Premium Builders',
    description: 'Leading construction company in Pune with 20+ years of experience. Specializing in residential and commercial projects across Pune metropolitan area.',
    email: 'info@punepremiumbuilders.com',
    phone: '+91-9823456789',
    whatsapp: '+919823456789',
    location: {
      id: 'loc_6',
      area: 'Koregaon Park',
      locality: 'Koregaon Park Extension',
      city: 'Pune',
      state: 'Maharashtra',
      pincode: '411001',
      coordinates: { lat: 18.5362, lng: 73.8925 }
    },
    serviceRadius: 30,
    services: ['Civil Construction', 'Electrical', 'Plumbing', 'Interior Design'],
    materials: ['Cement', 'Steel/Rebar', 'Bricks', 'Tiles'],
    rating: 4.7,
    reviewCount: 142,
    verified: true,
    priceRange: 'premium',
    availability: 'within-week',
    documents: [
      {
        id: 'doc_6',
        type: 'license',
        name: 'Maharashtra Construction License',
        url: 'https://docs.google.com/document/d/pune_license1',
        uploadedAt: '2024-01-10'
      }
    ],
    portfolio: [
      {
        id: 'port_6',
        title: 'IT Park Commercial Complex',
        description: 'Modern office complex construction in Hinjawadi',
        images: ['https://drive.google.com/pune_project1.jpg'],
        projectType: 'Commercial Complex',
        location: 'Hinjawadi, Pune',
        completedAt: '2024-09-20'
      }
    ],
    createdAt: '2024-01-10',
    updatedAt: '2024-12-22'
  },
  {
    id: 'sup_7',
    name: 'Maharashtra Materials Co.',
    description: 'Largest building materials supplier in Pune. Quick delivery across PCMC and PMC areas with quality assurance.',
    email: 'orders@maharashtramaterials.com',
    phone: '+91-9823456790',
    location: {
      id: 'loc_7',
      area: 'Pimpri',
      locality: 'Pimpri Station Road',
      city: 'Pune',
      state: 'Maharashtra',
      pincode: '411018',
      coordinates: { lat: 18.6298, lng: 73.8131 }
    },
    serviceRadius: 35,
    services: ['Material Supply', 'Delivery Service', 'Warehousing'],
    materials: ['Cement', 'Steel/Rebar', 'Sand', 'Aggregates', 'Bricks', 'Paint'],
    rating: 4.4,
    reviewCount: 98,
    verified: true,
    priceRange: 'budget',
    availability: 'immediate',
    createdAt: '2024-02-15',
    updatedAt: '2024-12-20'
  },
  {
    id: 'sup_8',
    name: 'Deccan Interiors',
    description: 'Premium interior design company serving Pune and surrounding areas. Expert in contemporary and traditional designs.',
    email: 'design@deccaninteriors.com',
    phone: '+91-9823456791',
    whatsapp: '+919823456791',
    location: {
      id: 'loc_8',
      area: 'Camp',
      locality: 'Camp Area',
      city: 'Pune',
      state: 'Maharashtra',
      pincode: '411001',
      coordinates: { lat: 18.5196, lng: 73.8553 }
    },
    serviceRadius: 25,
    services: ['Interior Design', 'Carpentry', 'Painting', 'Flooring', 'Electrical'],
    materials: ['Flooring', 'Paint', 'Hardware', 'Tiles', 'Electrical Fittings'],
    rating: 4.6,
    reviewCount: 87,
    verified: true,
    priceRange: 'mid-range',
    availability: 'within-week',
    portfolio: [
      {
        id: 'port_8',
        title: 'Modern Apartment Renovation',
        description: '3BHK apartment complete renovation with smart home features',
        images: ['https://drive.google.com/pune_interior1.jpg'],
        projectType: 'Residential Renovation',
        location: 'Baner, Pune',
        completedAt: '2024-11-10'
      }
    ],
    createdAt: '2024-02-20',
    updatedAt: '2024-12-18'
  },
  {
    id: 'sup_9',
    name: 'Sahyadri Construction Services',
    description: 'Reliable construction services across Pune. Specialized in residential construction, repairs, and maintenance work.',
    email: 'projects@sahyadriconstruction.com',
    phone: '+91-9823456792',
    location: {
      id: 'loc_9',
      area: 'Kothrud',
      locality: 'Kothrud Depot',
      city: 'Pune',
      state: 'Maharashtra',
      pincode: '411038',
      coordinates: { lat: 18.5074, lng: 73.8077 }
    },
    serviceRadius: 20,
    services: ['Civil Construction', 'Masonry', 'Roofing', 'Waterproofing'],
    materials: ['Cement', 'Bricks', 'Roofing Materials', 'Waterproofing Materials'],
    rating: 4.3,
    reviewCount: 56,
    verified: true,
    priceRange: 'budget',
    availability: 'immediate',
    createdAt: '2024-03-05',
    updatedAt: '2024-12-15'
  },
  {
    id: 'sup_10',
    name: 'Pune Plumbing Experts',
    description: '24/7 plumbing services across Pune metropolitan area. Emergency repairs, new installations, and maintenance.',
    email: 'service@puneplumbingexperts.com',
    phone: '+91-9823456793',
    whatsapp: '+919823456793',
    location: {
      id: 'loc_10',
      area: 'Wakad',
      locality: 'Wakad Main Road',
      city: 'Pune',
      state: 'Maharashtra',
      pincode: '411057',
      coordinates: { lat: 18.5975, lng: 73.7898 }
    },
    serviceRadius: 18,
    services: ['Plumbing', 'Waterproofing', 'Bathroom Renovation'],
    materials: ['Plumbing Fittings', 'Bathroom Fixtures', 'Pipes'],
    rating: 4.5,
    reviewCount: 124,
    verified: true,
    priceRange: 'mid-range',
    availability: 'immediate',
    createdAt: '2024-03-15',
    updatedAt: '2024-12-23'
  },
  {
    id: 'sup_11',
    name: 'Baner BuildMart',
    description: 'One-stop shop for all construction materials in Baner-Balewadi area. Quality materials at competitive prices.',
    email: 'sales@banerbuildmart.com',
    phone: '+91-9823456794',
    location: {
      id: 'loc_11',
      area: 'Baner',
      locality: 'Baner Road',
      city: 'Pune',
      state: 'Maharashtra',
      pincode: '411045',
      coordinates: { lat: 18.5679, lng: 73.7719 }
    },
    serviceRadius: 15,
    services: ['Material Supply', 'Delivery Service'],
    materials: ['Tiles', 'Doors & Windows', 'Hardware', 'Paint', 'Electrical Fittings'],
    rating: 4.2,
    reviewCount: 67,
    verified: false,
    priceRange: 'budget',
    availability: 'within-week',
    createdAt: '2024-04-01',
    updatedAt: '2024-12-12'
  },
  {
    id: 'sup_12',
    name: 'Hadapsar Heavy Construction',
    description: 'Heavy construction and infrastructure projects. Serving industrial and large residential developments in Pune.',
    email: 'info@hadapsarheavy.com',
    phone: '+91-9823456795',
    location: {
      id: 'loc_12',
      area: 'Hadapsar',
      locality: 'Hadapsar Industrial Estate',
      city: 'Pune',
      state: 'Maharashtra',
      pincode: '411028',
      coordinates: { lat: 18.5089, lng: 73.9260 }
    },
    serviceRadius: 40,
    services: ['Civil Construction', 'Steel Work', 'Heavy Machinery'],
    materials: ['Steel/Rebar', 'Cement', 'Aggregates', 'Heavy Construction Materials'],
    rating: 4.4,
    reviewCount: 34,
    verified: true,
    priceRange: 'premium',
    availability: 'within-month',
    portfolio: [
      {
        id: 'port_12',
        title: 'Industrial Warehouse Complex',
        description: 'Large scale warehouse construction for logistics company',
        images: ['https://drive.google.com/pune_warehouse1.jpg'],
        projectType: 'Industrial Construction',
        location: 'Hadapsar, Pune',
        completedAt: '2024-08-15'
      }
    ],
    createdAt: '2024-04-10',
    updatedAt: '2024-12-10'
  }
];

export const MOCK_PROJECTS: ConsumerProject[] = [
  {
    id: 'proj_1',
    title: '2BHK Apartment Renovation',
    description: 'Complete renovation of 2BHK apartment including kitchen, bathrooms, and living areas.',
    type: 'renovation',
    location: {
      id: 'loc_proj_1',
      area: 'Koramangala',
      locality: 'Koramangala 6th Block',
      city: 'Bangalore',
      state: 'Karnataka',
      pincode: '560095'
    },
    budget: {
      min: 300000,
      max: 500000,
      currency: 'INR'
    },
    timeline: {
      start: '2025-02-01',
      expectedCompletion: '2025-05-01'
    },
    requiredServices: ['Interior Design', 'Plumbing', 'Electrical', 'Painting'],
    requiredMaterials: ['Tiles', 'Paint', 'Plumbing Fittings', 'Electrical Fittings'],
    status: 'planning',
    priority: 'medium',
    createdAt: '2024-12-20',
    updatedAt: '2024-12-20'
  },
  {
    id: 'proj_2',
    title: '3BHK Independent House Construction',
    description: 'New construction of 3BHK independent house with modern amenities and garden space.',
    type: 'residential',
    location: {
      id: 'loc_proj_2',
      area: 'Baner',
      locality: 'Baner Hills',
      city: 'Pune',
      state: 'Maharashtra',
      pincode: '411045'
    },
    budget: {
      min: 2500000,
      max: 3500000,
      currency: 'INR'
    },
    timeline: {
      start: '2025-03-01',
      expectedCompletion: '2025-12-01'
    },
    requiredServices: ['Civil Construction', 'Electrical', 'Plumbing', 'Interior Design'],
    requiredMaterials: ['Cement', 'Steel/Rebar', 'Bricks', 'Tiles', 'Paint'],
    status: 'planning',
    priority: 'high',
    createdAt: '2024-12-22',
    updatedAt: '2024-12-22'
  },
  {
    id: 'proj_3',
    title: 'Office Space Interior Design',
    description: 'Modern office interior design for 5000 sq ft commercial space with meeting rooms and open workspace.',
    type: 'commercial',
    location: {
      id: 'loc_proj_3',
      area: 'Kharadi',
      locality: 'Kharadi IT Park',
      city: 'Pune',
      state: 'Maharashtra',
      pincode: '411014'
    },
    budget: {
      min: 800000,
      max: 1200000,
      currency: 'INR'
    },
    timeline: {
      start: '2025-01-15',
      expectedCompletion: '2025-04-15'
    },
    requiredServices: ['Interior Design', 'Electrical', 'Carpentry', 'Painting'],
    requiredMaterials: ['Flooring', 'Paint', 'Hardware', 'Electrical Fittings'],
    status: 'active',
    priority: 'high',
    createdAt: '2024-12-18',
    updatedAt: '2024-12-25'
  }
];

// Mock API functions
export const searchSuppliers = async (filters: SearchFilters): Promise<Supplier[]> => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 800));

  let results = [...MOCK_SUPPLIERS];

  // Location filtering
  if (filters.location?.city) {
    results = results.filter(supplier =>
      supplier.location.city.toLowerCase().includes(filters.location!.city!.toLowerCase())
    );
  }

  if (filters.location?.area) {
    results = results.filter(supplier =>
      supplier.location.area.toLowerCase().includes(filters.location!.area!.toLowerCase())
    );
  }

  if (filters.location?.pincode) {
    results = results.filter(supplier =>
      supplier.location.pincode.includes(filters.location!.pincode!)
    );
  }

  // Service filtering
  if (filters.services && filters.services.length > 0) {
    results = results.filter(supplier =>
      filters.services!.some(service =>
        supplier.services.includes(service)
      )
    );
  }

  // Material filtering
  if (filters.materials && filters.materials.length > 0) {
    results = results.filter(supplier =>
      filters.materials!.some(material =>
        supplier.materials.includes(material)
      )
    );
  }

  // Price range filtering
  if (filters.priceRange) {
    results = results.filter(supplier =>
      supplier.priceRange === filters.priceRange
    );
  }

  // Availability filtering
  if (filters.availability) {
    results = results.filter(supplier =>
      supplier.availability === filters.availability
    );
  }

  // Verified filtering
  if (filters.verified) {
    results = results.filter(supplier => supplier.verified);
  }

  // Rating filtering
  if (filters.rating) {
    results = results.filter(supplier =>
      supplier.rating && supplier.rating >= filters.rating!
    );
  }

  // Sort by rating (highest first) then by verification status
  results.sort((a, b) => {
    if (a.verified && !b.verified) return -1;
    if (!a.verified && b.verified) return 1;
    return (b.rating || 0) - (a.rating || 0);
  });

  return results;
};

export const getSupplierById = async (id: string): Promise<Supplier | null> => {
  await new Promise(resolve => setTimeout(resolve, 300));
  return MOCK_SUPPLIERS.find(supplier => supplier.id === id) || null;
};

export const createSupplier = async (supplier: Omit<Supplier, 'id' | 'createdAt' | 'updatedAt'>): Promise<Supplier> => {
  await new Promise(resolve => setTimeout(resolve, 500));
  
  const newSupplier: Supplier = {
    ...supplier,
    id: `sup_${Date.now()}`,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };

  MOCK_SUPPLIERS.push(newSupplier);
  return newSupplier;
};

export const updateSupplier = async (id: string, updates: Partial<Supplier>): Promise<Supplier | null> => {
  await new Promise(resolve => setTimeout(resolve, 500));
  
  const index = MOCK_SUPPLIERS.findIndex(supplier => supplier.id === id);
  if (index === -1) return null;

  MOCK_SUPPLIERS[index] = {
    ...MOCK_SUPPLIERS[index],
    ...updates,
    updatedAt: new Date().toISOString()
  };

  return MOCK_SUPPLIERS[index];
};

// Functions to manage suppliers dynamically
export const addSupplier = (supplierData: Omit<Supplier, 'id' | 'createdAt' | 'updatedAt'>): Supplier => {
  const newSupplier: Supplier = {
    ...supplierData,
    id: `sup_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    rating: 0,
    reviewCount: 0,
    verified: false, // New suppliers start unverified
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  
  MOCK_SUPPLIERS.push(newSupplier);
  return newSupplier;
};

export const getAllSuppliers = (): Supplier[] => {
  return [...MOCK_SUPPLIERS];
};