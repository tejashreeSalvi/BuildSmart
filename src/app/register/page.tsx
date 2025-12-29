'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, CheckCircle, Building, Users, TrendingUp } from 'lucide-react';
import SupplierForm from '@/components/SupplierForm';
import { Supplier } from '@/types';
import { addSupplier } from '@/lib/mockData';

export default function RegisterPage() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (supplierData: Omit<Supplier, 'id' | 'createdAt' | 'updatedAt'>) => {
    setIsSubmitting(true);
    
    try {
      // Save to mock data
      const newSupplier = addSupplier(supplierData);
      console.log('New supplier registered:', newSupplier);
      
      // Simulate some processing time
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      setIsSubmitted(true);
    } catch (error) {
      console.error('Registration failed:', error);
      alert('Registration failed. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white rounded-lg shadow-lg p-8 text-center">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="text-green-600" size={32} />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Registration Submitted!</h2>
          <p className="text-gray-600 mb-6">
            Thank you for registering with BuildSmart. Your application is under review and we'll contact you within 2-3 business days.
          </p>
          <div className="space-y-3">
            <button
              onClick={() => router.push('/')}
              className="w-full bg-blue-600 text-white py-3 px-4 rounded-md hover:bg-blue-700"
            >
              Back to Marketplace
            </button>
            <button
              onClick={() => {
                setIsSubmitted(false);
                setIsSubmitting(false);
              }}
              className="w-full border border-gray-300 text-gray-700 py-3 px-4 rounded-md hover:bg-gray-50"
            >
              Submit Another Registration
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center gap-4">
            <button
              onClick={() => router.push('/')}
              className="flex items-center gap-2 text-gray-600 hover:text-gray-900"
            >
              <ArrowLeft size={20} />
              Back to Marketplace
            </button>
            <div className="h-6 w-px bg-gray-300" />
            <h1 className="text-2xl font-bold text-gray-900">Register as Supplier</h1>
          </div>
        </div>
      </div>

      {/* Benefits Section */}
      <div className="bg-blue-50 border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Join BuildSmart's Local Network
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Connect with home builders and construction projects in your local area. 
              Get more business with our location-first marketplace approach.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Building className="text-white" size={24} />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Local Projects</h3>
              <p className="text-gray-600">Get matched with construction projects in your service area</p>
            </div>
            
            <div className="text-center">
              <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Users className="text-white" size={24} />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Direct Connections</h3>
              <p className="text-gray-600">Connect directly with home builders and project managers</p>
            </div>
            
            <div className="text-center">
              <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="text-white" size={24} />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Grow Business</h3>
              <p className="text-gray-600">Increase your revenue with verified, local opportunities</p>
            </div>
          </div>
        </div>
      </div>

      {/* Registration Form */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-lg shadow-lg p-6">
          <div className="mb-6">
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              Supplier Registration Form
            </h3>
            <p className="text-gray-600">
              Fill out your details below. All information will be verified before approval.
            </p>
          </div>
          
          <SupplierForm
            onSubmit={handleSubmit}
            onCancel={() => router.push('/')}
            submitText={isSubmitting ? "Submitting Registration..." : "Submit for Approval"}
            isLoading={isSubmitting}
          />
        </div>
      </div>

      {/* Footer Note */}
      <div className="bg-gray-100 border-t">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="text-center text-sm text-gray-600">
            <p className="mb-2">
              <strong>Registration Process:</strong> Submit your details → Document verification → Profile approval → Start receiving project inquiries
            </p>
            <p>
              Need help? Contact us at <a href="mailto:support@buildsmart.com" className="text-blue-600 hover:underline">support@buildsmart.com</a> or call +91-XXXX-XXXX
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}