'use client';

import React, { useState } from 'react';
import { Supplier } from '@/types';
import { MapPin, Star, Shield, Phone, Mail, ExternalLink, Eye } from 'lucide-react';

interface SupplierCardProps {
  supplier: Supplier;
  onViewDetails: (supplier: Supplier) => void;
}

export default function SupplierCard({ supplier, onViewDetails }: SupplierCardProps) {
  const [showContact, setShowContact] = useState(false);

  const formatDistance = (radius: number) => {
    if (radius < 1) return `${(radius * 1000).toFixed(0)}m`;
    return `${radius}km radius`;
  };

  const getPriceRangeColor = (range: string) => {
    switch (range) {
      case 'budget': return 'text-green-600 bg-green-100';
      case 'mid-range': return 'text-yellow-600 bg-yellow-100';
      case 'premium': return 'text-purple-600 bg-purple-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getAvailabilityColor = (availability: string) => {
    switch (availability) {
      case 'immediate': return 'text-green-600 bg-green-100';
      case 'within-week': return 'text-yellow-600 bg-yellow-100';
      case 'within-month': return 'text-orange-600 bg-orange-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
      {/* Header */}
      <div className="flex justify-between items-start mb-4">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <h3 className="text-lg font-semibold text-gray-900">{supplier.name}</h3>
            {supplier.verified && (
              <div className="flex items-center gap-1 text-blue-600">
                <Shield size={16} />
                <span className="text-xs">Verified</span>
              </div>
            )}
          </div>
          
          {supplier.rating && (
            <div className="flex items-center gap-2 mb-2">
              <div className="flex items-center gap-1">
                <Star className="text-yellow-400 fill-current" size={16} />
                <span className="font-medium">{supplier.rating.toFixed(1)}</span>
              </div>
              {supplier.reviewCount && (
                <span className="text-gray-500 text-sm">({supplier.reviewCount} reviews)</span>
              )}
            </div>
          )}
        </div>
        
        <div className="text-right">
          {supplier.priceRange && (
            <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPriceRangeColor(supplier.priceRange)}`}>
              {supplier.priceRange}
            </span>
          )}
        </div>
      </div>

      {/* Description */}
      {supplier.description && (
        <p className="text-gray-600 text-sm mb-4 line-clamp-2">{supplier.description}</p>
      )}

      {/* Location */}
      <div className="flex items-center gap-2 mb-4 text-gray-600">
        <MapPin size={16} />
        <span className="text-sm">
          {supplier.location.area}, {supplier.location.city} - {supplier.location.pincode}
        </span>
        <span className="text-xs bg-gray-100 px-2 py-1 rounded">
          {formatDistance(supplier.serviceRadius)}
        </span>
      </div>

      {/* Services */}
      <div className="mb-4">
        <h4 className="text-sm font-medium text-gray-900 mb-2">Services:</h4>
        <div className="flex flex-wrap gap-1">
          {supplier.services.slice(0, 3).map((service) => (
            <span
              key={service}
              className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs"
            >
              {service}
            </span>
          ))}
          {supplier.services.length > 3 && (
            <span className="text-xs text-gray-500 px-2 py-1">
              +{supplier.services.length - 3} more
            </span>
          )}
        </div>
      </div>

      {/* Materials */}
      {supplier.materials.length > 0 && (
        <div className="mb-4">
          <h4 className="text-sm font-medium text-gray-900 mb-2">Materials:</h4>
          <div className="flex flex-wrap gap-1">
            {supplier.materials.slice(0, 3).map((material) => (
              <span
                key={material}
                className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs"
              >
                {material}
              </span>
            ))}
            {supplier.materials.length > 3 && (
              <span className="text-xs text-gray-500 px-2 py-1">
                +{supplier.materials.length - 3} more
              </span>
            )}
          </div>
        </div>
      )}

      {/* Availability */}
      <div className="mb-4">
        <span className={`px-2 py-1 rounded text-xs font-medium ${getAvailabilityColor(supplier.availability)}`}>
          {supplier.availability.replace('-', ' ')}
        </span>
      </div>

      {/* Actions */}
      <div className="flex gap-2 pt-4 border-t">
        <button
          onClick={() => onViewDetails(supplier)}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors"
        >
          <Eye size={16} />
          View Details
        </button>
        
        <button
          onClick={() => setShowContact(!showContact)}
          className="flex items-center gap-2 px-4 py-2 border border-gray-300 text-gray-700 rounded hover:bg-gray-50 transition-colors"
        >
          <Phone size={16} />
          Contact
        </button>
      </div>

      {/* Contact Details */}
      {showContact && (
        <div className="mt-4 p-3 bg-gray-50 rounded border-t">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Phone size={14} />
              <a href={`tel:${supplier.phone}`} className="text-blue-600 hover:underline">
                {supplier.phone}
              </a>
            </div>
            <div className="flex items-center gap-2">
              <Mail size={14} />
              <a href={`mailto:${supplier.email}`} className="text-blue-600 hover:underline">
                {supplier.email}
              </a>
            </div>
            {supplier.whatsapp && (
              <div className="flex items-center gap-2">
                <ExternalLink size={14} />
                <a 
                  href={`https://wa.me/${supplier.whatsapp}`} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-green-600 hover:underline"
                >
                  WhatsApp
                </a>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}