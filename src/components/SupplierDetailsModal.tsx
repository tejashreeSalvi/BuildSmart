'use client';

import React, { useState } from 'react';
import { Supplier } from '@/types';
import DocumentViewer from './DocumentViewer';
import { 
  X, MapPin, Star, Shield, Phone, Mail, ExternalLink, 
  FileText, Image, Calendar, Award, CheckCircle, Eye 
} from 'lucide-react';

interface SupplierDetailsModalProps {
  supplier: Supplier;
  isOpen: boolean;
  onClose: () => void;
}

export default function SupplierDetailsModal({ supplier, isOpen, onClose }: SupplierDetailsModalProps) {
  const [showDocuments, setShowDocuments] = useState(false);
  
  if (!isOpen) return null;

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <h2 className="text-2xl font-bold text-gray-900">{supplier.name}</h2>
            {supplier.verified && (
              <div className="flex items-center gap-1 text-blue-600 bg-blue-100 px-2 py-1 rounded">
                <Shield size={16} />
                <span className="text-sm">Verified</span>
              </div>
            )}
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 p-2"
          >
            <X size={24} />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Basic Information */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-lg font-semibold mb-3">Contact Information</h3>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <Phone className="text-gray-400" size={18} />
                  <a href={`tel:${supplier.phone}`} className="text-blue-600 hover:underline">
                    {supplier.phone}
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="text-gray-400" size={18} />
                  <a href={`mailto:${supplier.email}`} className="text-blue-600 hover:underline">
                    {supplier.email}
                  </a>
                </div>
                {supplier.whatsapp && (
                  <div className="flex items-center gap-3">
                    <ExternalLink className="text-gray-400" size={18} />
                    <a 
                      href={`https://wa.me/${supplier.whatsapp}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-green-600 hover:underline"
                    >
                      WhatsApp: {supplier.whatsapp}
                    </a>
                  </div>
                )}
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-3">Location & Service Area</h3>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <MapPin className="text-gray-400" size={18} />
                  <div>
                    <p className="font-medium">{supplier.location.area}, {supplier.location.locality}</p>
                    <p className="text-sm text-gray-600">
                      {supplier.location.city}, {supplier.location.state} - {supplier.location.pincode}
                    </p>
                  </div>
                </div>
                <div className="bg-blue-50 p-3 rounded-lg">
                  <p className="text-sm text-blue-800">
                    <strong>Service Radius:</strong> {supplier.serviceRadius} km from base location
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Description */}
          {supplier.description && (
            <div>
              <h3 className="text-lg font-semibold mb-3">About</h3>
              <p className="text-gray-700 leading-relaxed">{supplier.description}</p>
            </div>
          )}

          {/* Rating & Reviews */}
          {supplier.rating && (
            <div>
              <h3 className="text-lg font-semibold mb-3">Rating</h3>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <div className="flex">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        size={20}
                        className={star <= supplier.rating! ? 'text-yellow-400 fill-current' : 'text-gray-300'}
                      />
                    ))}
                  </div>
                  <span className="text-xl font-bold">{supplier.rating.toFixed(1)}</span>
                </div>
                {supplier.reviewCount && (
                  <span className="text-gray-600">Based on {supplier.reviewCount} reviews</span>
                )}
              </div>
            </div>
          )}

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold mb-3">Services Offered</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
              {supplier.services.map((service) => (
                <div
                  key={service}
                  className="flex items-center gap-2 p-3 bg-blue-50 rounded-lg"
                >
                  <CheckCircle className="text-blue-600" size={16} />
                  <span className="text-sm text-gray-900">{service}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Materials */}
          {supplier.materials.length > 0 && (
            <div>
              <h3 className="text-lg font-semibold mb-3">Materials Supplied</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                {supplier.materials.map((material) => (
                  <div
                    key={material}
                    className="flex items-center gap-2 p-3 bg-green-50 rounded-lg"
                  >
                    <CheckCircle className="text-green-600" size={16} />
                    <span className="text-sm text-gray-900">{material}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Business Details */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {supplier.priceRange && (
              <div className="bg-gray-50 p-4 rounded-lg">
                <h4 className="font-semibold mb-2">Price Range</h4>
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                  supplier.priceRange === 'budget' 
                    ? 'text-green-700 bg-green-100'
                    : supplier.priceRange === 'mid-range'
                    ? 'text-yellow-700 bg-yellow-100'
                    : 'text-purple-700 bg-purple-100'
                }`}>
                  {supplier.priceRange.replace('-', ' ')}
                </span>
              </div>
            )}
            
            <div className="bg-gray-50 p-4 rounded-lg">
              <h4 className="font-semibold mb-2">Availability</h4>
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                supplier.availability === 'immediate'
                  ? 'text-green-700 bg-green-100'
                  : supplier.availability === 'within-week'
                  ? 'text-yellow-700 bg-yellow-100'
                  : 'text-orange-700 bg-orange-100'
              }`}>
                {supplier.availability.replace('-', ' ')}
              </span>
            </div>
            
            <div className="bg-gray-50 p-4 rounded-lg">
              <h4 className="font-semibold mb-2">Member Since</h4>
              <p className="text-sm text-gray-600">
                {formatDate(supplier.createdAt)}
              </p>
            </div>
          </div>

          {/* Documents */}
          {supplier.documents && supplier.documents.length > 0 && (
            <div>
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-lg font-semibold">Documents</h3>
                <button
                  onClick={() => setShowDocuments(true)}
                  className="flex items-center space-x-2 px-4 py-2 bg-blue-100 text-blue-700 rounded-md hover:bg-blue-200 transition-colors"
                >
                  <Eye className="w-4 h-4" />
                  <span>View Documents ({supplier.documents.length})</span>
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {supplier.documents.slice(0, 4).map((doc) => (
                  <div
                    key={doc.id}
                    className="flex items-center gap-3 p-3 border rounded-lg bg-gray-50"
                  >
                    <FileText className="text-gray-400" size={20} />
                    <div className="flex-1">
                      <p className="font-medium text-gray-900">{doc.name}</p>
                      <p className="text-sm text-gray-500">{(doc.size / 1024).toFixed(1)} KB</p>
                    </div>
                  </div>
                ))}
                {supplier.documents.length > 4 && (
                  <div className="flex items-center justify-center p-3 border rounded-lg bg-gray-100 text-gray-600">
                    <span className="text-sm">+{supplier.documents.length - 4} more files</span>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Portfolio */}
          {supplier.portfolio && supplier.portfolio.length > 0 && (
            <div>
              <h3 className="text-lg font-semibold mb-3">Portfolio</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {supplier.portfolio.map((item) => (
                  <div key={item.id} className="border rounded-lg p-4">
                    <h4 className="font-semibold mb-2">{item.title}</h4>
                    {item.description && (
                      <p className="text-sm text-gray-600 mb-3">{item.description}</p>
                    )}
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-500">Type:</span>
                        <span className="text-gray-900">{item.projectType}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-500">Location:</span>
                        <span className="text-gray-900">{item.location}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-500">Completed:</span>
                        <span className="text-gray-900">{formatDate(item.completedAt)}</span>
                      </div>
                    </div>
                    {item.images && item.images.length > 0 && (
                      <div className="mt-3">
                        <a
                          href={item.images[0]}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 text-blue-600 hover:underline text-sm"
                        >
                          <Image size={16} />
                          View Images ({item.images.length})
                        </a>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex gap-4 pt-6 border-t">
            <a
              href={`tel:${supplier.phone}`}
              className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              <Phone size={20} />
              Call Now
            </a>
            <a
              href={`mailto:${supplier.email}`}
              className="flex items-center gap-2 px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <Mail size={20} />
              Send Email
            </a>
            {supplier.whatsapp && (
              <a
                href={`https://wa.me/${supplier.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
              >
                <ExternalLink size={20} />
                WhatsApp
              </a>
            )}
          </div>
        </div>
      </div>
      
      {/* Document Viewer */}
      <DocumentViewer
        documents={supplier.documents || []}
        isOpen={showDocuments}
        onClose={() => setShowDocuments(false)}
        supplierName={supplier.name}
      />
    </div>
  );
}