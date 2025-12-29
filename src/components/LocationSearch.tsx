'use client';

import React, { useState } from 'react';
import { SearchFilters, SERVICE_CATEGORIES, MATERIAL_CATEGORIES } from '@/types';
import { Search, MapPin, Filter, X } from 'lucide-react';

interface LocationSearchProps {
  onSearch: (filters: SearchFilters) => void;
  loading?: boolean;
}

export default function LocationSearch({ onSearch, loading = false }: LocationSearchProps) {
  const [filters, setFilters] = useState<SearchFilters>({
    location: {
      radius: 10
    }
  });
  const [showFilters, setShowFilters] = useState(false);

  const handleLocationChange = (field: string, value: string) => {
    setFilters(prev => ({
      ...prev,
      location: {
        ...prev.location,
        [field]: value
      }
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(filters);
  };

  const clearFilters = () => {
    setFilters({
      location: {
        radius: 10
      }
    });
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-6">
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Primary Location Search */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">Area/Locality</label>
            <input
              type="text"
              placeholder="e.g., Koramangala"
              value={filters.location?.area || ''}
              onChange={(e) => handleLocationChange('area', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
            />
          </div>
          
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">City</label>
            <input
              type="text"
              placeholder="e.g., Bangalore"
              value={filters.location?.city || ''}
              onChange={(e) => handleLocationChange('city', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
            />
          </div>
          
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">Pincode</label>
            <input
              type="text"
              placeholder="e.g., 560034"
              value={filters.location?.pincode || ''}
              onChange={(e) => handleLocationChange('pincode', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
            />
          </div>
          
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">Radius (km)</label>
            <select
              value={filters.location?.radius || 10}
              onChange={(e) => handleLocationChange('radius', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
            >
              <option value={5}>5 km</option>
              <option value={10}>10 km</option>
              <option value={20}>20 km</option>
              <option value={50}>50 km</option>
            </select>
          </div>
        </div>

        {/* Filter Toggle */}
        <div className="flex justify-between items-center">
          <button
            type="button"
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center gap-2 text-blue-600 hover:text-blue-800"
          >
            <Filter size={18} />
            {showFilters ? 'Hide Filters' : 'Show More Filters'}
          </button>
          
          {Object.keys(filters).some(key => 
            key !== 'location' || Object.keys(filters.location || {}).some(locKey => 
              locKey !== 'radius' && filters.location?.[locKey as keyof typeof filters.location]
            )
          ) && (
            <button
              type="button"
              onClick={clearFilters}
              className="flex items-center gap-2 text-gray-500 hover:text-gray-700"
            >
              <X size={16} />
              Clear Filters
            </button>
          )}
        </div>

        {/* Advanced Filters */}
        {showFilters && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t">
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">Services Needed</label>
              <select
                multiple
                value={filters.services || []}
                onChange={(e) => {
                  const selected = Array.from(e.target.selectedOptions, option => option.value);
                  setFilters(prev => ({ ...prev, services: selected }));
                }}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 h-32 text-gray-900"
              >
                {SERVICE_CATEGORIES.map(service => (
                  <option key={service} value={service}>{service}</option>
                ))}
              </select>
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">Materials Needed</label>
              <select
                multiple
                value={filters.materials || []}
                onChange={(e) => {
                  const selected = Array.from(e.target.selectedOptions, option => option.value);
                  setFilters(prev => ({ ...prev, materials: selected }));
                }}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 h-32 text-gray-900"
              >
                {MATERIAL_CATEGORIES.map(material => (
                  <option key={material} value={material}>{material}</option>
                ))}
              </select>
            </div>
            
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Price Range</label>
                <select
                  value={filters.priceRange || ''}
                  onChange={(e) => setFilters(prev => ({ 
                    ...prev, 
                    priceRange: e.target.value as any || undefined 
                  }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
                >
                  <option value="">Any</option>
                  <option value="budget">Budget</option>
                  <option value="mid-range">Mid-range</option>
                  <option value="premium">Premium</option>
                </select>
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Availability</label>
                <select
                  value={filters.availability || ''}
                  onChange={(e) => setFilters(prev => ({ 
                    ...prev, 
                    availability: e.target.value as any || undefined 
                  }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
                >
                  <option value="">Any</option>
                  <option value="immediate">Immediate</option>
                  <option value="within-week">Within Week</option>
                  <option value="within-month">Within Month</option>
                </select>
              </div>
              
              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="verified"
                  checked={filters.verified || false}
                  onChange={(e) => setFilters(prev => ({ 
                    ...prev, 
                    verified: e.target.checked || undefined 
                  }))}
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                />
                <label htmlFor="verified" className="ml-2 text-sm text-gray-700">
                  Verified Suppliers Only
                </label>
              </div>
            </div>
          </div>
        )}

        {/* Search Button */}
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 text-white py-3 px-6 rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          <Search size={20} />
          {loading ? 'Searching...' : 'Find Local Suppliers'}
        </button>
      </form>
      
      {/* Location Note */}
      <div className="mt-4 p-3 bg-blue-50 rounded-md">
        <div className="flex items-start gap-2">
          <MapPin className="text-blue-600 mt-0.5" size={16} />
          <p className="text-sm text-blue-800">
            <strong>Location-First Search:</strong> We only show suppliers and services available in your area for faster delivery, lower costs, and better coordination.
          </p>
        </div>
      </div>
    </div>
  );
}