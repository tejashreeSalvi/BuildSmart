'use client';

import React, { useState } from 'react';
import { Supplier, SERVICE_CATEGORIES, MATERIAL_CATEGORIES, SupplierDocument } from '@/types';
import { createSupplier, updateSupplier, addSupplier, MOCK_SUPPLIERS } from '@/lib/mockData';
import { convertFileToDataUrl, validateFile, UploadedFile, saveFileToDemo } from '@/lib/fileUtils';
import { X, Save, Plus, MapPin, Shield, AlertCircle, Upload, FileText, CheckCircle } from 'lucide-react';

interface SupplierFormProps {
  supplier?: Supplier;
  onSave?: (supplier: Supplier) => void;
  onCancel?: () => void;
  onSubmit?: (supplierData: Omit<Supplier, 'id' | 'createdAt' | 'updatedAt'>) => Promise<void>;
  submitText?: string;
  isLoading?: boolean;
}

export default function SupplierForm({ 
  supplier, 
  onSave, 
  onCancel, 
  onSubmit, 
  submitText = "Save Supplier", 
  isLoading = false 
}: SupplierFormProps) {
  const [formData, setFormData] = useState({
    name: supplier?.name || '',
    description: supplier?.description || '',
    email: supplier?.email || '',
    phone: supplier?.phone || '',
    whatsapp: supplier?.whatsapp || '',
    location: {
      area: supplier?.location.area || '',
      locality: supplier?.location.locality || '',
      city: supplier?.location.city || '',
      state: supplier?.location.state || 'Karnataka',
      pincode: supplier?.location.pincode || ''
    },
    serviceRadius: supplier?.serviceRadius || 10,
    services: supplier?.services || [],
    materials: supplier?.materials || [],
    priceRange: supplier?.priceRange || 'mid-range',
    availability: supplier?.availability || 'within-week',
    verified: supplier?.verified || false,
    supplierType: 'individual' as 'individual' | 'company'
  });

  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [uploadedFiles, setUploadedFiles] = useState<UploadedFile[]>([]);
  const [fileUploading, setFileUploading] = useState(false);

  // Update service radius default when supplier type changes
  React.useEffect(() => {
    if (formData.supplierType === 'individual' && formData.serviceRadius > 20) {
      setFormData(prev => ({ ...prev, serviceRadius: 10 }));
    } else if (formData.supplierType === 'company' && formData.serviceRadius < 15) {
      setFormData(prev => ({ ...prev, serviceRadius: 25 }));
    }
  }, [formData.supplierType]);

  // File upload handlers
  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>, documentType: string) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setFileUploading(true);
    try {
      const newFiles: UploadedFile[] = [];
      
      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        const validation = validateFile(file);
        
        if (!validation.valid) {
          setErrors(prev => ({
            ...prev,
            [`file_${documentType}`]: validation.error!
          }));
          continue;
        }

        const uploadedFile = await convertFileToDataUrl(file);
        saveFileToDemo(uploadedFile); // Save to demo storage
        newFiles.push(uploadedFile);
      }

      setUploadedFiles(prev => [...prev, ...newFiles]);
      // Clear any previous file errors
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[`file_${documentType}`];
        return newErrors;
      });
    } catch (error) {
      console.error('File upload error:', error);
      setErrors(prev => ({
        ...prev,
        [`file_${documentType}`]: 'Failed to upload file. Please try again.'
      }));
    } finally {
      setFileUploading(false);
    }
  };

  const removeFile = (fileId: string) => {
    setUploadedFiles(prev => prev.filter(f => f.id !== fileId));
  };

  const getFilesByType = (type: string) => {
    return uploadedFiles.filter(f => f.name.toLowerCase().includes(type.toLowerCase()));
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    if (!formData.phone.trim()) newErrors.phone = 'Phone is required';
    if (!formData.location.area.trim()) newErrors.area = 'Area is required';
    if (!formData.location.city.trim()) newErrors.city = 'City is required';
    if (!formData.location.pincode.trim()) newErrors.pincode = 'Pincode is required';
    if (formData.services.length === 0) newErrors.services = 'At least one service is required';

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (formData.email && !emailRegex.test(formData.email)) {
      newErrors.email = 'Invalid email format';
    }

    // Phone validation
    const phoneRegex = /^[+]?[\d\s-()]+$/;
    if (formData.phone && !phoneRegex.test(formData.phone)) {
      newErrors.phone = 'Invalid phone format';
    }

    // Pincode validation
    const pincodeRegex = /^\d{6}$/;
    if (formData.location.pincode && !pincodeRegex.test(formData.location.pincode)) {
      newErrors.pincode = 'Pincode must be 6 digits';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    setLoading(true);
    try {
      // Convert uploaded files to supplier documents
      const documents: SupplierDocument[] = uploadedFiles.map(file => ({
        id: file.id,
        type: file.name.toLowerCase().includes('license') ? 'license' :
              file.name.toLowerCase().includes('insurance') ? 'insurance' :
              file.name.toLowerCase().includes('certificate') ? 'certificate' : 'other',
        name: file.name,
        dataUrl: file.dataUrl, // Store as dataUrl for demo mode
        size: file.size, // Include file size
        uploadedAt: file.uploadedAt
      }));

      const supplierData = {
        ...formData,
        location: {
          ...formData.location,
          id: supplier?.location.id || `loc_${Date.now()}`
        },
        documents
      };

      // If onSubmit is provided (registration mode), use that
      if (onSubmit) {
        await onSubmit(supplierData as Omit<Supplier, 'id' | 'createdAt' | 'updatedAt'>);
      } else if (onSave) {
        // Original admin mode
        let savedSupplier: Supplier;
        
        if (supplier?.id) {
          const updated = await updateSupplier(supplier.id, supplierData as any);
          if (updated) {
            savedSupplier = updated;
          } else {
            throw new Error('Failed to update supplier');
          }
        } else {
          // For new registrations without onSubmit, save to mock data directly
          const newSupplier = addSupplier(supplierData as Omit<Supplier, 'id' | 'createdAt' | 'updatedAt'>);
          savedSupplier = newSupplier;
        }

        onSave(savedSupplier);
      } else {
        // Direct registration without callbacks - save to mock data
        const newSupplier = addSupplier(supplierData as Omit<Supplier, 'id' | 'createdAt' | 'updatedAt'>);
        console.log('New supplier registered with documents:', newSupplier);
        console.log('Total suppliers now:', MOCK_SUPPLIERS.length);
        alert('Registration successful! Your application is being reviewed.');
      }
    } catch (error) {
      console.error('Save error:', error);
      alert('Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleServiceToggle = (service: string) => {
    setFormData(prev => ({
      ...prev,
      services: prev.services.includes(service)
        ? prev.services.filter(s => s !== service)
        : [...prev.services, service]
    }));
  };

  const handleMaterialToggle = (material: string) => {
    setFormData(prev => ({
      ...prev,
      materials: prev.materials.includes(material)
        ? prev.materials.filter(m => m !== material)
        : [...prev.materials, material]
    }));
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b px-6 py-4 flex justify-between items-center">
          <h2 className="text-xl font-bold text-gray-900">
            {supplier ? 'Edit Supplier' : 'Add New Supplier'}
          </h2>
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              onCancel?.();
            }}
            className="text-gray-400 hover:text-gray-600 p-2 rounded-full hover:bg-gray-100 transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Supplier Type */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Supplier Type</h3>
            
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="border rounded-lg p-4 hover:bg-gray-50 transition-colors bg-white">
                  <label className="flex items-start space-x-3 cursor-pointer">
                    <input
                      type="radio"
                      name="supplierType"
                      value="individual"
                      checked={formData.supplierType === 'individual'}
                      onChange={(e) => setFormData(prev => ({
                        ...prev,
                        supplierType: e.target.value as 'individual' | 'company'
                      }))}
                      className="mt-1 text-blue-600 focus:ring-blue-500"
                    />
                    <div>
                      <h4 className="font-medium text-gray-900">Individual Specialist</h4>
                      <p className="text-sm text-gray-600 mt-1">
                        Skilled individual contractor specializing in specific services (plumber, electrician, painter, etc.)
                      </p>
                      <div className="mt-2">
                        <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded">
                          Quick Response • Lower Cost • Specialized Skills
                        </span>
                      </div>
                    </div>
                  </label>
                </div>

                <div className="border rounded-lg p-4 hover:bg-gray-50 transition-colors bg-white">
                  <label className="flex items-start space-x-3 cursor-pointer">
                    <input
                      type="radio"
                      name="supplierType"
                      value="company"
                      checked={formData.supplierType === 'company'}
                      onChange={(e) => setFormData(prev => ({
                        ...prev,
                        supplierType: e.target.value as 'individual' | 'company'
                      }))}
                      className="mt-1 text-blue-600 focus:ring-blue-500"
                    />
                    <div>
                      <h4 className="font-medium text-gray-900">Construction Company</h4>
                      <p className="text-sm text-gray-600 mt-1">
                        Full-service construction firm that can handle complete projects and multiple service categories
                      </p>
                      <div className="mt-2">
                        <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded">
                          Full Projects • Team Management • Complete Solutions
                        </span>
                      </div>
                    </div>
                  </label>
                </div>
              </div>
            </div>
          </div>

          {/* Basic Information */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">
                Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900 ${
                  errors.name ? 'border-red-500' : 'border-gray-300'
                }`}
                placeholder="Enter supplier name"
              />
              {errors.name && (
                <p className="text-red-500 text-xs flex items-center gap-1">
                  <AlertCircle size={12} />
                  {errors.name}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">
                Email <span className="text-red-500">*</span>
              </label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900 ${
                  errors.email ? 'border-red-500' : 'border-gray-300'
                }`}
                placeholder="supplier@example.com"
              />
              {errors.email && (
                <p className="text-red-500 text-xs flex items-center gap-1">
                  <AlertCircle size={12} />
                  {errors.email}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">
                Phone <span className="text-red-500">*</span>
              </label>
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900 ${
                  errors.phone ? 'border-red-500' : 'border-gray-300'
                }`}
                placeholder="+91-9876543210"
              />
              {errors.phone && (
                <p className="text-red-500 text-xs flex items-center gap-1">
                  <AlertCircle size={12} />
                  {errors.phone}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">WhatsApp</label>
              <input
                type="tel"
                value={formData.whatsapp}
                onChange={(e) => setFormData(prev => ({ ...prev, whatsapp: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
                placeholder="+919876543210"
              />
            </div>
          </div>

          {/* Description */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">Description</label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
              rows={3}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
              placeholder="Brief description of the supplier..."
            />
          </div>

          {/* Location Information */}
          <div className="border-t pt-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <MapPin size={20} />
              Location Information
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">
                  Area <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.location.area}
                  onChange={(e) => setFormData(prev => ({
                    ...prev,
                    location: { ...prev.location, area: e.target.value }
                  }))}
                  className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900 ${
                    errors.area ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="e.g., Koramangala"
                />
                {errors.area && (
                  <p className="text-red-500 text-xs flex items-center gap-1">
                    <AlertCircle size={12} />
                    {errors.area}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Locality</label>
                <input
                  type="text"
                  value={formData.location.locality}
                  onChange={(e) => setFormData(prev => ({
                    ...prev,
                    location: { ...prev.location, locality: e.target.value }
                  }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
                  placeholder="e.g., 5th Block"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">
                  City <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.location.city}
                  onChange={(e) => setFormData(prev => ({
                    ...prev,
                    location: { ...prev.location, city: e.target.value }
                  }))}
                  className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900 ${
                    errors.city ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="e.g., Bangalore"
                />
                {errors.city && (
                  <p className="text-red-500 text-xs flex items-center gap-1">
                    <AlertCircle size={12} />
                    {errors.city}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">State</label>
                <select
                  value={formData.location.state}
                  onChange={(e) => setFormData(prev => ({
                    ...prev,
                    location: { ...prev.location, state: e.target.value }
                  }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
                >
                  <option value="Karnataka">Karnataka</option>
                  <option value="Maharashtra">Maharashtra</option>
                  <option value="Tamil Nadu">Tamil Nadu</option>
                  <option value="Delhi">Delhi</option>
                  <option value="Gujarat">Gujarat</option>
                  <option value="Rajasthan">Rajasthan</option>
                  <option value="West Bengal">West Bengal</option>
                  <option value="Uttar Pradesh">Uttar Pradesh</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">
                  Pincode <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.location.pincode}
                  onChange={(e) => setFormData(prev => ({
                    ...prev,
                    location: { ...prev.location, pincode: e.target.value }
                  }))}
                  className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900 ${
                    errors.pincode ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="560034"
                />
                {errors.pincode && (
                  <p className="text-red-500 text-xs flex items-center gap-1">
                    <AlertCircle size={12} />
                    {errors.pincode}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">
                  {formData.supplierType === 'individual' 
                    ? 'How far will you travel for projects?' 
                    : 'Service Coverage Area (km)'
                  }
                </label>
                <select
                  value={formData.serviceRadius}
                  onChange={(e) => setFormData(prev => ({
                    ...prev,
                    serviceRadius: parseInt(e.target.value)
                  }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
                >
                  {formData.supplierType === 'individual' ? (
                    // Individual Specialists - Smaller local radius
                    <>
                      <option value={5}>5 km - Same neighborhood</option>
                      <option value={10}>10 km - Local area (Recommended)</option>
                      <option value={15}>15 km - Extended local</option>
                      <option value={20}>20 km - City-wide</option>
                    </>
                  ) : (
                    // Construction Companies - Larger project radius
                    <>
                      <option value={15}>15 km - Local projects</option>
                      <option value={25}>25 km - City-wide (Recommended)</option>
                      <option value={35}>35 km - Metropolitan area</option>
                      <option value={50}>50 km - Regional coverage</option>
                    </>
                  )}
                </select>
                <p className="text-xs text-gray-500">
                  {formData.supplierType === 'individual' 
                    ? 'Consider travel time and transportation costs when setting your radius'
                    : 'Larger radius helps you reach more projects but may increase logistics costs'
                  }
                </p>
              </div>
            </div>
          </div>

          {/* Services */}
          <div className="border-t pt-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Services <span className="text-red-500">*</span>
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
              {SERVICE_CATEGORIES.map(service => (
                <label key={service} className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.services.includes(service)}
                    onChange={() => handleServiceToggle(service)}
                    className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="text-sm text-gray-900">{service}</span>
                </label>
              ))}
            </div>
            {errors.services && (
              <p className="text-red-500 text-xs flex items-center gap-1 mt-2">
                <AlertCircle size={12} />
                {errors.services}
              </p>
            )}
          </div>

          {/* Materials - Only for Construction Companies */}
          {formData.supplierType === 'company' && (
            <div className="border-t pt-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Materials Supplied</h3>
              <p className="text-sm text-gray-600 mb-4">
                Select the construction materials your company can supply to customers.
              </p>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                {MATERIAL_CATEGORIES.map(material => (
                  <label key={material} className="flex items-center space-x-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.materials.includes(material)}
                      onChange={() => handleMaterialToggle(material)}
                      className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                    />
                    <span className="text-sm text-gray-900">{material}</span>
                  </label>
                ))}
              </div>
            </div>
          )}

          {/* Business Details */}
          <div className="border-t pt-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Business Details</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Price Range</label>
                <select
                  value={formData.priceRange}
                  onChange={(e) => setFormData(prev => ({
                    ...prev,
                    priceRange: e.target.value as any
                  }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
                >
                  <option value="budget">Budget</option>
                  <option value="mid-range">Mid-range</option>
                  <option value="premium">Premium</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Availability</label>
                <select
                  value={formData.availability}
                  onChange={(e) => setFormData(prev => ({
                    ...prev,
                    availability: e.target.value as any
                  }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
                >
                  <option value="immediate">Immediate</option>
                  <option value="within-week">Within Week</option>
                  <option value="within-month">Within Month</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.verified}
                    onChange={(e) => setFormData(prev => ({
                      ...prev,
                      verified: e.target.checked
                    }))}
                    className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                  <Shield size={16} className="text-blue-600" />
                  <span className="text-sm font-medium text-gray-900">Verified Supplier</span>
                </label>
              </div>
            </div>
          </div>

          {/* Document Upload */}
          <div className="border-t pt-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <Shield size={20} />
              Documents & Certifications
            </h3>
            
            <div className="space-y-4">
              <p className="text-sm text-gray-600">
                Upload relevant documents to build trust with customers. All documents will be verified before approval.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Documents for Individual Specialists */}
                {formData.supplierType === 'individual' && (
                  <>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-700">Aadhaar Card <span className="text-red-500">*</span></label>
                      <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center hover:border-gray-400 transition-colors">
                        <input
                          type="file"
                          accept=".pdf,.jpg,.jpeg,.png"
                          className="hidden"
                          id="aadhaar-card"
                          onChange={(e) => handleFileUpload(e, 'aadhaar')}
                        />
                        <label htmlFor="aadhaar-card" className="cursor-pointer">
                          <div className="text-gray-500 mb-2">
                            {fileUploading ? (
                              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
                            ) : (
                              <Upload className="mx-auto h-8 w-8" />
                            )}
                          </div>
                          <p className="text-sm text-gray-600">Upload Aadhaar Card</p>
                          <p className="text-xs text-gray-500">PDF, JPG, PNG (max 5MB)</p>
                        </label>
                      </div>
                      {getFilesByType('aadhaar').map(file => (
                        <div key={file.id} className="flex items-center justify-between p-2 bg-green-50 rounded border">
                          <div className="flex items-center gap-2">
                            <CheckCircle size={16} className="text-green-600" />
                            <span className="text-sm text-gray-700">{file.name}</span>
                          </div>
                          <button type="button" onClick={() => removeFile(file.id)} className="text-red-600 hover:text-red-800">
                            <X size={16} />
                          </button>
                        </div>
                      ))}
                      {errors.file_aadhaar && <p className="text-red-600 text-sm">{errors.file_aadhaar}</p>}
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-700">Professional Certification (Optional)</label>
                      <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center hover:border-gray-400 transition-colors">
                        <input
                          type="file"
                          accept=".pdf,.jpg,.jpeg,.png"
                          className="hidden"
                          id="individual-certification"
                          onChange={(e) => handleFileUpload(e, 'certification')}
                        />
                        <label htmlFor="individual-certification" className="cursor-pointer">
                          <div className="text-gray-500 mb-2">
                            {fileUploading ? (
                              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
                            ) : (
                              <Upload className="mx-auto h-8 w-8" />
                            )}
                          </div>
                          <p className="text-sm text-gray-600">Upload trade certificates</p>
                          <p className="text-xs text-gray-500">PDF, JPG, PNG (max 5MB)</p>
                        </label>
                      </div>
                      {getFilesByType('certification').map(file => (
                        <div key={file.id} className="flex items-center justify-between p-2 bg-green-50 rounded border">
                          <div className="flex items-center gap-2">
                            <CheckCircle size={16} className="text-green-600" />
                            <span className="text-sm text-gray-700">{file.name}</span>
                          </div>
                          <button type="button" onClick={() => removeFile(file.id)} className="text-red-600 hover:text-red-800">
                            <X size={16} />
                          </button>
                        </div>
                      ))}
                      {errors.file_certification && <p className="text-red-600 text-sm">{errors.file_certification}</p>}
                    </div>

                    <div className="md:col-span-2 space-y-2">
                      <label className="text-sm font-medium text-gray-700">Work Portfolio Photos</label>
                      <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center hover:border-gray-400 transition-colors">
                        <input
                          type="file"
                          accept=".jpg,.jpeg,.png"
                          multiple
                          className="hidden"
                          id="individual-portfolio"
                          onChange={(e) => handleFileUpload(e, 'portfolio')}
                        />
                        <label htmlFor="individual-portfolio" className="cursor-pointer">
                          <div className="text-gray-500 mb-2">
                            {fileUploading ? (
                              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
                            ) : (
                              <Upload className="mx-auto h-8 w-8" />
                            )}
                          </div>
                          <p className="text-sm text-gray-600">Upload your best work photos</p>
                          <p className="text-xs text-gray-500">JPG, PNG (max 10 files, 5MB each)</p>
                        </label>
                      </div>
                      {getFilesByType('portfolio').map(file => (
                        <div key={file.id} className="flex items-center justify-between p-2 bg-green-50 rounded border">
                          <div className="flex items-center gap-2">
                            <CheckCircle size={16} className="text-green-600" />
                            <span className="text-sm text-gray-700">{file.name}</span>
                          </div>
                          <button type="button" onClick={() => removeFile(file.id)} className="text-red-600 hover:text-red-800">
                            <X size={16} />
                          </button>
                        </div>
                      ))}
                      {errors.file_portfolio && <p className="text-red-600 text-sm">{errors.file_portfolio}</p>}
                    </div>
                  </>
                )}

                {/* Documents for Construction Companies */}
                {formData.supplierType === 'company' && (
                  <>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-700">Business License <span className="text-red-500">*</span></label>
                      <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center hover:border-gray-400 transition-colors">
                        <input
                          type="file"
                          accept=".pdf,.jpg,.jpeg,.png"
                          className="hidden"
                          id="business-license"
                          onChange={(e) => handleFileUpload(e, 'license')}
                        />
                        <label htmlFor="business-license" className="cursor-pointer">
                          <div className="text-gray-500 mb-2">
                            {fileUploading ? (
                              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
                            ) : (
                              <Upload className="mx-auto h-8 w-8" />
                            )}
                          </div>
                          <p className="text-sm text-gray-600">Upload business license</p>
                          <p className="text-xs text-gray-500">PDF, JPG, PNG (max 5MB)</p>
                        </label>
                      </div>
                      {getFilesByType('license').map(file => (
                        <div key={file.id} className="flex items-center justify-between p-2 bg-green-50 rounded border">
                          <div className="flex items-center gap-2">
                            <CheckCircle size={16} className="text-green-600" />
                            <span className="text-sm text-gray-700">{file.name}</span>
                          </div>
                          <button type="button" onClick={() => removeFile(file.id)} className="text-red-600 hover:text-red-800">
                            <X size={16} />
                          </button>
                        </div>
                      ))}
                      {errors.file_license && <p className="text-red-600 text-sm">{errors.file_license}</p>}
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-700">Insurance Certificate <span className="text-red-500">*</span></label>
                      <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center hover:border-gray-400 transition-colors">
                        <input
                          type="file"
                          accept=".pdf,.jpg,.jpeg,.png"
                          className="hidden"
                          id="company-insurance"
                          onChange={(e) => handleFileUpload(e, 'insurance')}
                        />
                        <label htmlFor="company-insurance" className="cursor-pointer">
                          <div className="text-gray-500 mb-2">
                            {fileUploading ? (
                              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
                            ) : (
                              <Upload className="mx-auto h-8 w-8" />
                            )}
                          </div>
                          <p className="text-sm text-gray-600">Upload insurance certificate</p>
                          <p className="text-xs text-gray-500">PDF, JPG, PNG (max 5MB)</p>
                        </label>
                      </div>
                      {getFilesByType('insurance').map(file => (
                        <div key={file.id} className="flex items-center justify-between p-2 bg-green-50 rounded border">
                          <div className="flex items-center gap-2">
                            <CheckCircle size={16} className="text-green-600" />
                            <span className="text-sm text-gray-700">{file.name}</span>
                          </div>
                          <button type="button" onClick={() => removeFile(file.id)} className="text-red-600 hover:text-red-800">
                            <X size={16} />
                          </button>
                        </div>
                      ))}
                      {errors.file_insurance && <p className="text-red-600 text-sm">{errors.file_insurance}</p>}
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-700">Professional Certification</label>
                      <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center hover:border-gray-400 transition-colors">
                        <input
                          type="file"
                          accept=".pdf,.jpg,.jpeg,.png"
                          className="hidden"
                          id="company-certification"
                          onChange={(e) => handleFileUpload(e, 'certification')}
                        />
                        <label htmlFor="company-certification" className="cursor-pointer">
                          <div className="text-gray-500 mb-2">
                            {fileUploading ? (
                              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
                            ) : (
                              <Upload className="mx-auto h-8 w-8" />
                            )}
                          </div>
                          <p className="text-sm text-gray-600">Upload company certifications</p>
                          <p className="text-xs text-gray-500">PDF, JPG, PNG (max 5MB)</p>
                        </label>
                      </div>
                      {getFilesByType('certification').map(file => (
                        <div key={file.id} className="flex items-center justify-between p-2 bg-green-50 rounded border">
                          <div className="flex items-center gap-2">
                            <CheckCircle size={16} className="text-green-600" />
                            <span className="text-sm text-gray-700">{file.name}</span>
                          </div>
                          <button type="button" onClick={() => removeFile(file.id)} className="text-red-600 hover:text-red-800">
                            <X size={16} />
                          </button>
                        </div>
                      ))}
                      {errors.file_certification && <p className="text-red-600 text-sm">{errors.file_certification}</p>}
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-700">Project Portfolio</label>
                      <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center hover:border-gray-400 transition-colors">
                        <input
                          type="file"
                          accept=".jpg,.jpeg,.png"
                          multiple
                          className="hidden"
                          id="company-portfolio"
                          onChange={(e) => handleFileUpload(e, 'portfolio')}
                        />
                        <label htmlFor="company-portfolio" className="cursor-pointer">
                          <div className="text-gray-500 mb-2">
                            {fileUploading ? (
                              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
                            ) : (
                              <Upload className="mx-auto h-8 w-8" />
                            )}
                          </div>
                          <p className="text-sm text-gray-600">Upload completed project photos</p>
                          <p className="text-xs text-gray-500">JPG, PNG (max 15 files, 5MB each)</p>
                        </label>
                      </div>
                      {getFilesByType('portfolio').map(file => (
                        <div key={file.id} className="flex items-center justify-between p-2 bg-green-50 rounded border">
                          <div className="flex items-center gap-2">
                            <CheckCircle size={16} className="text-green-600" />
                            <span className="text-sm text-gray-700">{file.name}</span>
                          </div>
                          <button type="button" onClick={() => removeFile(file.id)} className="text-red-600 hover:text-red-800">
                            <X size={16} />
                          </button>
                        </div>
                      ))}
                      {errors.file_portfolio && <p className="text-red-600 text-sm">{errors.file_portfolio}</p>}
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="border-t pt-6 flex justify-end gap-3">
            {onCancel && (
              <button
                type="button"
                onClick={onCancel}
                className="px-6 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50"
              >
                Cancel
              </button>
            )}
            <button
              type="submit"
              disabled={loading || isLoading}
              className="flex items-center gap-2 px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50"
            >
              <Save size={16} />
              {(loading || isLoading) ? 'Submitting...' : submitText}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}