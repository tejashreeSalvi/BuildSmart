'use client';

import React, { useState } from 'react';
import LocationSearch from '@/components/LocationSearch';
import SupplierCard from '@/components/SupplierCard';
import SupplierDetailsModal from '@/components/SupplierDetailsModal';
import { SearchFilters, Supplier } from '@/types';
import { searchSuppliers } from '@/lib/mockData';
import { Building2, MapPin, Users, Shield, UserPlus } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  const [suppliers, setSuppliers] = useState<Supplier[]>([]);
  const [loading, setLoading] = useState(false);
  const [selectedSupplier, setSelectedSupplier] = useState<Supplier | null>(null);
  const [hasSearched, setHasSearched] = useState(false);

  const handleSearch = async (filters: SearchFilters) => {
    setLoading(true);
    try {
      const results = await searchSuppliers(filters);
      setSuppliers(results);
      setHasSearched(true);
    } catch (error) {
      console.error('Search error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleViewDetails = (supplier: Supplier) => {
    setSelectedSupplier(supplier);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Building2 className="text-blue-600" size={32} />
              <div>
                <h1 className="text-2xl font-bold text-gray-900">BuildSmart</h1>
                <p className="text-gray-600">Location-First Construction Marketplace</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Link 
                href="/register"
                className="flex items-center gap-1.5 bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-700 transition-colors shadow-sm"
              >
                <UserPlus size={16} />
                Register as Supplier
              </Link>
              <Link 
                href="/admin/login"
                className="flex items-center gap-1.5 border border-gray-300 text-gray-600 px-3 py-2 rounded-md text-sm font-medium hover:bg-gray-50 hover:text-gray-700 transition-colors"
              >
                Admin
              </Link>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Hero Section */}
        <div className="text-center mb-8">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Find Construction Services & Materials Near You
          </h2>
          <p className="text-xl text-gray-600 mb-6">
            Connect with nearby suppliers for faster delivery, lower costs, and better coordination
          </p>
          
          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <div className="bg-white p-4 rounded-lg shadow">
              <div className="flex items-center justify-center gap-2 text-blue-600 mb-2">
                <MapPin size={24} />
                <span className="text-2xl font-bold">Local First</span>
              </div>
              <p className="text-gray-600 text-sm">Only nearby suppliers</p>
            </div>
            <div className="bg-white p-4 rounded-lg shadow">
              <div className="flex items-center justify-center gap-2 text-green-600 mb-2">
                <Users size={24} />
                <span className="text-2xl font-bold">50+</span>
              </div>
              <p className="text-gray-600 text-sm">Verified suppliers</p>
            </div>
            <div className="bg-white p-4 rounded-lg shadow">
              <div className="flex items-center justify-center gap-2 text-purple-600 mb-2">
                <Building2 size={24} />
                <span className="text-2xl font-bold">15+</span>
              </div>
              <p className="text-gray-600 text-sm">Service categories</p>
            </div>
            <div className="bg-white p-4 rounded-lg shadow">
              <div className="flex items-center justify-center gap-2 text-orange-600 mb-2">
                <Shield size={24} />
                <span className="text-2xl font-bold">24/7</span>
              </div>
              <p className="text-gray-600 text-sm">Support available</p>
            </div>
          </div>
          
          {/* Supplier CTA */}
          <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-lg p-8 text-white text-center mt-8">
            <h3 className="text-2xl font-bold mb-4">Are you a Construction Supplier?</h3>
            <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
              Join our marketplace and connect with local builders and contractors. 
              Get more business opportunities in your area with our location-first approach.
            </p>
            <Link 
              href="/register"
              className="inline-flex items-center gap-2 bg-white text-blue-600 px-8 py-3 rounded-lg hover:bg-gray-100 transition-colors font-semibold"
            >
              <UserPlus size={20} />
              Join as Supplier
            </Link>
          </div>
        </div>

        {/* Search Section */}
        <LocationSearch onSearch={handleSearch} loading={loading} />

        {/* Results Section */}
        {loading && (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
            <p className="mt-4 text-gray-600">Searching for suppliers in your area...</p>
          </div>
        )}

        {hasSearched && !loading && (
          <div className="mb-8">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-semibold text-gray-900">
                {suppliers.length === 0 
                  ? 'No suppliers found in your area' 
                  : `Found ${suppliers.length} supplier${suppliers.length === 1 ? '' : 's'} near you`
                }
              </h3>
              {suppliers.length > 0 && (
                <div className="text-sm text-gray-600">
                  Sorted by verification status and rating
                </div>
              )}
            </div>

            {suppliers.length === 0 ? (
              <div className="bg-white rounded-lg p-8 text-center">
                <MapPin className="mx-auto text-gray-400 mb-4" size={48} />
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  No suppliers found in this location
                </h3>
                <p className="text-gray-600 mb-4">
                  Try expanding your search radius or check nearby areas
                </p>
                <div className="bg-blue-50 p-4 rounded-lg">
                  <h4 className="font-medium text-blue-900 mb-2">Suggestions:</h4>
                  <ul className="text-sm text-blue-800 space-y-1">
                    <li>• Increase the search radius</li>
                    <li>• Try searching in nearby localities</li>
                    <li>• Remove specific service or material filters</li>
                    <li>• Contact us to add suppliers in your area</li>
                  </ul>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {suppliers.map((supplier) => (
                  <SupplierCard
                    key={supplier.id}
                    supplier={supplier}
                    onViewDetails={handleViewDetails}
                  />
                ))}
              </div>
            )}
          </div>
        )}

        {/* Features Section */}
        {!hasSearched && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            <div className="text-center">
              <div className="bg-blue-100 p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <MapPin className="text-blue-600" size={28} />
              </div>
              <h3 className="text-lg font-semibold mb-2">Location-First</h3>
              <p className="text-gray-600">
                Only suppliers within your specified radius for faster delivery and lower logistics cost
              </p>
            </div>
            <div className="text-center">
              <div className="bg-green-100 p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <Shield className="text-green-600" size={28} />
              </div>
              <h3 className="text-lg font-semibold mb-2">Verified Suppliers</h3>
              <p className="text-gray-600">
                All suppliers are verified with proper licenses and documentation for your peace of mind
              </p>
            </div>
            <div className="text-center">
              <div className="bg-purple-100 p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <Users className="text-purple-600" size={28} />
              </div>
              <h3 className="text-lg font-semibold mb-2">Better Coordination</h3>
              <p className="text-gray-600">
                Local suppliers understand the area better and can provide superior on-site coordination
              </p>
            </div>
          </div>
        )}
      </main>

      {/* Supplier Details Modal */}
      <SupplierDetailsModal
        supplier={selectedSupplier!}
        isOpen={!!selectedSupplier}
        onClose={() => setSelectedSupplier(null)}
      />

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8 mt-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Building2 size={24} />
                <span className="text-xl font-bold">BuildSmart</span>
              </div>
              <p className="text-gray-400">
                Location-first construction marketplace connecting builders with nearby suppliers.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Services</h4>
              <ul className="space-y-2 text-gray-400">
                <li>Find Suppliers</li>
                <li>Construction Services</li>
                <li>Material Supply</li>
                <li>Project Management</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">For Suppliers</h4>
              <ul className="space-y-2 text-gray-400">
                <li>Join as Supplier</li>
                <li>Supplier Portal</li>
                <li>Verification Process</li>
                <li>Pricing Plans</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-gray-400">
                <li>Contact Us</li>
                <li>Help Center</li>
                <li>Terms of Service</li>
                <li>Privacy Policy</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2025 BuildSmart. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
