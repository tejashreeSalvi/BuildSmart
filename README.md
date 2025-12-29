# BuildSmart - Location-First Construction Marketplace

## Overview

BuildSmart is a **location-first construction marketplace** that connects home builders (consumers) with nearby construction service providers and material suppliers. All suggestions are strictly based on locality for faster availability, lower logistics cost, better site coordination, and higher trust & feasibility.

## 🎯 Core Features

### Location-Based Filtering
- **Area/Locality** - Specific neighborhood targeting
- **City** - Municipal area coverage  
- **Pincode** - Precise postal code matching
- **Service Radius** - Configurable supplier coverage area

📌 **No global listings** — only nearby, relevant matches.

### Admin Interface (Testing & Data Management)
- **Supplier Management** - Add, edit, view, and delete suppliers
- **Data Field Testing** - Validate component structure and field requirements
- **Search & Filter Testing** - Test location-based search functionality
- **Statistics Dashboard** - Monitor platform usage and supplier metrics

### Supplier Portal Features
- **Detailed Profiles** - Complete business information and service catalogs
- **Document Management** - License, insurance, portfolio storage via Google Docs
- **Location-Based Visibility** - Service radius configuration
- **Verification System** - Trust badges and verification status

## 🛠 Technology Stack

- **Frontend:** Next.js 16 with TypeScript
- **Styling:** Tailwind CSS for responsive design
- **Icons:** Lucide React for consistent iconography
- **Data Storage:** Google Sheets API (planned)
- **Document Storage:** Google Docs/Drive API (planned)
- **Location Services:** Google Maps API (planned)

## 📁 Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── page.tsx           # Main marketplace interface
│   └── admin/page.tsx     # Admin interface for data management
├── components/            # Reusable UI components
│   ├── LocationSearch.tsx # Location-based search interface
│   ├── SupplierCard.tsx   # Supplier listing card component
│   ├── SupplierDetailsModal.tsx # Detailed supplier view modal
│   └── SupplierForm.tsx   # Add/edit supplier form
├── types/                 # TypeScript type definitions
│   └── index.ts          # Core data types and interfaces
└── lib/                   # Utility functions and mock data
    └── mockData.ts       # Sample data for testing
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18 or later
- npm

### Installation & Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start development server:**
   ```bash
   npm run dev
   ```

3. **Access the application:**
   - **Main Marketplace:** http://localhost:3001
   - **Admin Interface:** http://localhost:3001/admin

### Development Commands

```bash
npm run dev      # Start development server
npm run build    # Build production version
npm run start    # Start production server
npm run lint     # Run ESLint
```

## 🎯 Data Models

### Core Types

#### Supplier
- **Basic Info:** Name, description, contact details
- **Location:** Area, city, pincode, coordinates, service radius
- **Services:** Construction services offered (15 categories)
- **Materials:** Building materials supplied (15 categories)
- **Business:** Price range, availability, verification status
- **Documents:** Licenses, insurance, portfolio items

#### Location
- **Geographic:** Area, locality, city, state, pincode
- **Coordinates:** Latitude and longitude for mapping
- **Filtering:** Service radius for coverage area

#### Search Filters
- **Location-based:** Area, city, pincode, radius
- **Service-based:** Required services and materials
- **Business-based:** Price range, availability, verification

## 📋 Current Features

### ✅ Completed
- [x] Project scaffolding and setup
- [x] Core type definitions
- [x] Location-based search interface
- [x] Supplier card components
- [x] Detailed supplier modal view
- [x] Admin interface for supplier management
- [x] Add/edit supplier form
- [x] Mock data for testing
- [x] Responsive design implementation

### 🔄 In Progress
- [ ] Google Sheets API integration
- [ ] Google Docs/Drive API for documents
- [ ] Google Maps API integration
- [ ] Enhanced filtering and sorting

### 📅 Planned
- [ ] Consumer project management
- [ ] Real-time availability updates
- [ ] Review and rating system
- [ ] SMS/WhatsApp integration
- [ ] Advanced analytics dashboard

## 🎯 Business Benefits

### For Home Builders
- **Faster Delivery:** Local suppliers reduce logistics time
- **Lower Costs:** Reduced transportation and coordination costs
- **Better Communication:** Local presence enables better site visits
- **Higher Trust:** Community-based recommendations and reviews

### For Suppliers
- **Targeted Visibility:** Show only to relevant local customers
- **Reduced Competition:** Compete within service radius, not globally
- **Better Coordination:** Understand local requirements and regulations
- **Higher Conversion:** Local presence increases trust and feasibility

## 🔧 Configuration

### Service Categories (15 types)
- Civil Construction, Plumbing, Electrical, Painting, Flooring
- Roofing, Interior Design, Landscaping, Waterproofing, HVAC
- Carpentry, Masonry, Steel Work, Glass Work, Tile Work

### Material Categories (15 types)
- Cement, Steel/Rebar, Bricks, Sand, Aggregates, Tiles
- Paint, Electrical Fittings, Plumbing Fittings, Doors & Windows
- Roofing Materials, Insulation, Hardware, Flooring, Bathroom Fixtures

### Location Coverage
- **Current:** Bangalore metro area
- **Planned:** Major Indian cities (Delhi, Mumbai, Chennai, Hyderabad, Pune)

## 📊 Testing Strategy

### Admin Interface Testing
1. **Data Field Validation:** Test all required and optional fields
2. **Search Functionality:** Verify location-based filtering works correctly
3. **CRUD Operations:** Test create, read, update, delete for suppliers
4. **Filter Performance:** Ensure fast filtering with multiple criteria

### User Interface Testing
1. **Search Experience:** Test location search with various inputs
2. **Mobile Responsiveness:** Verify mobile-first design works across devices
3. **Performance:** Ensure fast loading and smooth interactions
4. **Accessibility:** Test keyboard navigation and screen reader compatibility

## 🚀 Deployment

### Production Build
```bash
npm run build
```

### Environment Variables (when integrating APIs)
```bash
GOOGLE_SHEETS_API_KEY=your_api_key
GOOGLE_DRIVE_API_KEY=your_api_key
GOOGLE_MAPS_API_KEY=your_api_key
```

## 🤝 Contributing

1. Review current data field structure in admin interface
2. Test location-based search functionality
3. Validate component responsiveness
4. Suggest improvements for user experience

## 📞 Support

For questions or issues:
- Review the admin interface at `/admin`
- Check the main marketplace functionality
- Test data field validation
- Verify location-based search features

## 📄 License

This project is developed as a marketplace solution for the construction industry.

---

**Location-First Approach:** BuildSmart prioritizes nearby suppliers to ensure faster delivery, lower costs, and better coordination for all construction projects.
