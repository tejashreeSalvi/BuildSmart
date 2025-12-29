'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Supplier } from '@/types';
import { MOCK_SUPPLIERS } from '@/lib/mockData';
import { checkAdminAuth, clearAdminAuth } from '@/lib/auth';
import SupplierForm from '@/components/SupplierForm';
import SupplierDetailsModal from '@/components/SupplierDetailsModal';
import DocumentViewer from '@/components/DocumentViewer';
import { 
  Plus, Edit3, Eye, Search, Filter, Building2, 
  MapPin, Star, Shield, Phone, Mail, Trash2, LogOut, FileText, RefreshCw 
} from 'lucide-react';

export default function AdminPage() {
  const router = useRouter();
  const [suppliers, setSuppliers] = useState<Supplier[]>([]);
  const [filteredSuppliers, setFilteredSuppliers] = useState<Supplier[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterVerified, setFilterVerified] = useState<boolean | null>(null);
  const [selectedSupplier, setSelectedSupplier] = useState<Supplier | null>(null);
  const [editingSupplier, setEditingSupplier] = useState<Supplier | undefined>(undefined);
  const [showForm, setShowForm] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [showDocuments, setShowDocuments] = useState(false);
  const [documentSupplier, setDocumentSupplier] = useState<Supplier | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    // Check authentication on component mount
    if (!checkAdminAuth()) {
      router.push('/admin/login');
    } else {
      setIsAuthenticated(true);
    }
  }, [router]);

  useEffect(() => {
    // Load suppliers (in production this would be an API call)
    if (isAuthenticated) {
      loadSuppliers();
    }
  }, [isAuthenticated]);

  useEffect(() => {
    // Refresh supplier list every 30 seconds to catch new registrations
    if (isAuthenticated) {
      const interval = setInterval(loadSuppliers, 30000);
      return () => clearInterval(interval);
    }
  }, [isAuthenticated]);

  const loadSuppliers = () => {
    const currentCount = suppliers.length;
    const newCount = MOCK_SUPPLIERS.length;
    console.log('Loading suppliers from MOCK_SUPPLIERS:', newCount);
    
    if (newCount > currentCount) {
      console.log(`🎉 New registrations detected! ${newCount - currentCount} new suppliers`);
    }
    
    setSuppliers([...MOCK_SUPPLIERS]);
    setFilteredSuppliers([...MOCK_SUPPLIERS]);
  };

  useEffect(() => {
    // Apply filters
    let filtered = suppliers.filter(supplier => {
      const matchesSearch = 
        supplier.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        supplier.location.area.toLowerCase().includes(searchTerm.toLowerCase()) ||
        supplier.location.city.toLowerCase().includes(searchTerm.toLowerCase()) ||
        supplier.services.some(service => 
          service.toLowerCase().includes(searchTerm.toLowerCase())
        );
      
      const matchesVerified = filterVerified === null || supplier.verified === filterVerified;
      
      return matchesSearch && matchesVerified;
    });

    setFilteredSuppliers(filtered);
  }, [suppliers, searchTerm, filterVerified]);

  const handleAddSupplier = () => {
    setEditingSupplier(undefined);
    setShowForm(true);
  };

  const handleEditSupplier = (supplier: Supplier) => {
    setEditingSupplier(supplier);
    setShowForm(true);
  };

  const handleViewSupplier = (supplier: Supplier) => {
    setSelectedSupplier(supplier);
    setShowDetails(true);
  };

  const handleSupplierSave = (supplier: Supplier) => {
    if (editingSupplier) {
      // Update existing supplier
      setSuppliers(prev => 
        prev.map(s => s.id === supplier.id ? supplier : s)
      );
    } else {
      // Add new supplier
      setSuppliers(prev => [...prev, supplier]);
    }
    setShowForm(false);
    setEditingSupplier(undefined);
  };

  const handleDeleteSupplier = (supplierId: string) => {
    if (confirm('Are you sure you want to delete this supplier?')) {
      setSuppliers(prev => prev.filter(s => s.id !== supplierId));
    }
  };

  const handleFormCancel = () => {
    setShowForm(false);
    setEditingSupplier(undefined);
  };

  const handleLogout = () => {
    clearAdminAuth();
    router.push('/admin/login');
  };

  const handleViewDocuments = (supplier: Supplier) => {
    setDocumentSupplier(supplier);
    setShowDocuments(true);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  // Show loading state while checking authentication
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Checking authentication...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
              <Building2 className="text-blue-600" size={32} />
              <div>
                <h1 className="text-2xl font-bold text-gray-900">BuildSmart Admin</h1>
                <p className="text-gray-600">Manage Suppliers & Test Data Fields</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => router.push('/')}
                className="flex items-center gap-2 px-3 py-2 border border-gray-300 text-gray-700 rounded-md text-sm hover:bg-gray-50"
              >
                Marketplace
              </button>
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 px-3 py-2 border border-gray-300 text-gray-700 rounded-md text-sm hover:bg-gray-50"
              >
                <LogOut size={16} />
                Logout
              </button>
              <button
                onClick={loadSuppliers}
                className="flex items-center gap-2 px-3 py-2 border border-gray-300 text-gray-700 rounded-md text-sm hover:bg-gray-50"
                title="Refresh supplier list"
              >
                <RefreshCw size={16} />
                Refresh
              </button>
              <button
                onClick={handleAddSupplier}
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                <Plus size={20} />
                Add Supplier
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Total Suppliers</p>
                <p className="text-2xl font-bold text-gray-900">{suppliers.length}</p>
              </div>
              <Building2 className="text-blue-600" size={32} />
            </div>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Verified Suppliers</p>
                <p className="text-2xl font-bold text-green-600">
                  {suppliers.filter(s => s.verified).length}
                </p>
              </div>
              <Shield className="text-green-600" size={32} />
            </div>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Service Categories</p>
                <p className="text-2xl font-bold text-purple-600">15</p>
              </div>
              <Star className="text-purple-600" size={32} />
            </div>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Cities Covered</p>
                <p className="text-2xl font-bold text-orange-600">
                  {new Set(suppliers.map(s => s.location.city)).size}
                </p>
              </div>
              <MapPin className="text-orange-600" size={32} />
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white p-4 rounded-lg shadow mb-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-3 text-gray-400" size={16} />
                <input
                  type="text"
                  placeholder="Search suppliers, locations, or services..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
                />
              </div>
            </div>
            
            <div className="flex gap-2">
              <select
                value={filterVerified === null ? 'all' : filterVerified.toString()}
                onChange={(e) => {
                  const value = e.target.value;
                  setFilterVerified(value === 'all' ? null : value === 'true');
                }}
                className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
              >
                <option value="all">All Suppliers</option>
                <option value="true">Verified Only</option>
                <option value="false">Unverified Only</option>
              </select>
            </div>
          </div>
        </div>

        {/* Suppliers Table */}
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b">
                <tr>
                  <th className="text-left px-6 py-3 text-xs font-medium text-gray-500 uppercase">
                    Supplier
                  </th>
                  <th className="text-left px-6 py-3 text-xs font-medium text-gray-500 uppercase">
                    Location
                  </th>
                  <th className="text-left px-6 py-3 text-xs font-medium text-gray-500 uppercase">
                    Services
                  </th>
                  <th className="text-left px-6 py-3 text-xs font-medium text-gray-500 uppercase">
                    Rating
                  </th>
                  <th className="text-left px-6 py-3 text-xs font-medium text-gray-500 uppercase">
                    Status
                  </th>
                  <th className="text-left px-6 py-3 text-xs font-medium text-gray-500 uppercase">
                    Added
                  </th>
                  <th className="text-left px-6 py-3 text-xs font-medium text-gray-500 uppercase">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredSuppliers.map((supplier) => (
                  <tr key={supplier.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                          <Building2 className="text-blue-600" size={16} />
                        </div>
                        <div>
                          <div className="font-medium text-gray-900">{supplier.name}</div>
                          <div className="text-sm text-gray-500 flex items-center gap-4">
                            <span className="flex items-center gap-1">
                              <Phone size={12} />
                              {supplier.phone}
                            </span>
                            <span className="flex items-center gap-1">
                              <Mail size={12} />
                              {supplier.email}
                            </span>
                          </div>
                        </div>
                      </div>
                    </td>
                    
                    <td className="px-6 py-4">
                      <div className="text-sm">
                        <div className="font-medium">{supplier.location.area}</div>
                        <div className="text-gray-500">
                          {supplier.location.city} - {supplier.location.pincode}
                        </div>
                        <div className="text-xs text-gray-400">
                          {supplier.serviceRadius}km radius
                        </div>
                      </div>
                    </td>
                    
                    <td className="px-6 py-4">
                      <div className="flex flex-wrap gap-1">
                        {supplier.services.slice(0, 2).map((service) => (
                          <span
                            key={service}
                            className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs"
                          >
                            {service}
                          </span>
                        ))}
                        {supplier.services.length > 2 && (
                          <span className="text-xs text-gray-500 px-2 py-1">
                            +{supplier.services.length - 2}
                          </span>
                        )}
                      </div>
                    </td>
                    
                    <td className="px-6 py-4">
                      {supplier.rating ? (
                        <div className="flex items-center gap-1">
                          <Star className="text-yellow-400 fill-current" size={14} />
                          <span className="text-sm font-medium">{supplier.rating.toFixed(1)}</span>
                          {supplier.reviewCount && (
                            <span className="text-xs text-gray-500">({supplier.reviewCount})</span>
                          )}
                        </div>
                      ) : (
                        <span className="text-gray-400 text-sm">No rating</span>
                      )}
                    </td>
                    
                    <td className="px-6 py-4">
                      <div className="flex flex-col gap-1">
                        {supplier.verified ? (
                          <span className="flex items-center gap-1 text-green-600 text-sm">
                            <Shield size={12} />
                            Verified
                          </span>
                        ) : (
                          <span className="text-gray-500 text-sm">Unverified</span>
                        )}
                        <span className={`text-xs px-2 py-1 rounded ${
                          supplier.availability === 'immediate' 
                            ? 'bg-green-100 text-green-700'
                            : supplier.availability === 'within-week'
                            ? 'bg-yellow-100 text-yellow-700'
                            : 'bg-orange-100 text-orange-700'
                        }`}>
                          {supplier.availability.replace('-', ' ')}
                        </span>
                      </div>
                    </td>
                    
                    <td className="px-6 py-4">
                      <span className="text-sm text-gray-500">
                        {formatDate(supplier.createdAt)}
                      </span>
                    </td>
                    
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleViewSupplier(supplier)}
                          className="text-blue-600 hover:text-blue-800"
                          title="View Details"
                        >
                          <Eye size={16} />
                        </button>
                        {supplier.documents && supplier.documents.length > 0 && (
                          <button
                            onClick={() => handleViewDocuments(supplier)}
                            className="text-purple-600 hover:text-purple-800"
                            title={`View Documents (${supplier.documents.length})`}
                          >
                            <FileText size={16} />
                          </button>
                        )}
                        <button
                          onClick={() => handleEditSupplier(supplier)}
                          className="text-yellow-600 hover:text-yellow-800"
                          title="Edit Supplier"
                        >
                          <Edit3 size={16} />
                        </button>
                        <button
                          onClick={() => handleDeleteSupplier(supplier.id)}
                          className="text-red-600 hover:text-red-800"
                          title="Delete Supplier"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          {filteredSuppliers.length === 0 && (
            <div className="text-center py-12">
              <Building2 className="mx-auto text-gray-400 mb-4" size={48} />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No suppliers found</h3>
              <p className="text-gray-600 mb-4">
                {searchTerm || filterVerified !== null 
                  ? 'Try adjusting your search filters'
                  : 'Get started by adding your first supplier'
                }
              </p>
              {!searchTerm && filterVerified === null && (
                <button
                  onClick={handleAddSupplier}
                  className="flex items-center gap-2 mx-auto px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                  <Plus size={20} />
                  Add First Supplier
                </button>
              )}
            </div>
          )}
        </div>

        {/* Data Fields Information */}
        <div className="mt-8 bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Current Data Fields Structure
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <h4 className="font-medium text-gray-700 mb-2">Basic Information</h4>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Name (required)</li>
                <li>• Description</li>
                <li>• Email (required)</li>
                <li>• Phone (required)</li>
                <li>• WhatsApp</li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-medium text-gray-700 mb-2">Location Fields</h4>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Area/Locality (required)</li>
                <li>• City (required)</li>
                <li>• State</li>
                <li>• Pincode (required)</li>
                <li>• Service Radius</li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-medium text-gray-700 mb-2">Business Details</h4>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Services (15 categories)</li>
                <li>• Materials (15 categories)</li>
                <li>• Price Range</li>
                <li>• Availability</li>
                <li>• Verification Status</li>
              </ul>
            </div>
          </div>
          
          <div className="mt-4 p-4 bg-blue-50 rounded-lg">
            <h4 className="font-medium text-blue-900 mb-2">Storage Integration Status</h4>
            <ul className="text-sm text-blue-800 space-y-1">
              <li>✅ <strong>Google Sheets:</strong> Ready for data storage integration</li>
              <li>✅ <strong>Google Docs:</strong> Ready for document/photo storage</li>
              <li>📋 <strong>Next Steps:</strong> Set up Google Sheets API and Drive API</li>
            </ul>
          </div>
        </div>
      </main>

      {/* Modals */}
      {showForm && (
        <SupplierForm
          supplier={editingSupplier}
          onSave={handleSupplierSave}
          onCancel={handleFormCancel}
        />
      )}

      {showDetails && selectedSupplier && (
        <SupplierDetailsModal
          supplier={selectedSupplier}
          isOpen={showDetails}
          onClose={() => {
            setShowDetails(false);
            setSelectedSupplier(null);
          }}
        />
      )}

      {/* Document Viewer */}
      {showDocuments && documentSupplier && (
        <DocumentViewer
          documents={documentSupplier.documents || []}
          isOpen={showDocuments}
          onClose={() => {
            setShowDocuments(false);
            setDocumentSupplier(null);
          }}
          supplierName={documentSupplier.name}
        />
      )}
    </div>
  );
}