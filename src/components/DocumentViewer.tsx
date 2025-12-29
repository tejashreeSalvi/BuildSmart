'use client';

import React, { useState } from 'react';
import { SupplierDocument } from '@/types';
import { X, Download, FileText, Image, File, Eye } from 'lucide-react';

interface DocumentViewerProps {
  documents: SupplierDocument[];
  isOpen: boolean;
  onClose: () => void;
  supplierName: string;
}

export default function DocumentViewer({ documents, isOpen, onClose, supplierName }: DocumentViewerProps) {
  const [selectedDoc, setSelectedDoc] = useState<SupplierDocument | null>(null);

  if (!isOpen) return null;

  const getFileIcon = (type: string) => {
    if (type.includes('image')) return <Image className="w-5 h-5" />;
    if (type.includes('pdf')) return <FileText className="w-5 h-5" />;
    return <File className="w-5 h-5" />;
  };

  const formatFileSize = (bytes?: number) => {
    if (!bytes || bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const downloadFile = (doc: SupplierDocument) => {
    const link = document.createElement('a');
    link.href = doc.dataUrl || doc.url || '';
    link.download = doc.name;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const openFileInNewTab = (doc: SupplierDocument) => {
    const fileUrl = doc.dataUrl || doc.url || '';
    const newWindow = window.open();
    if (newWindow && fileUrl) {
      if (doc.type.includes('image')) {
        newWindow.document.write(`
          <html>
            <head><title>${doc.name}</title></head>
            <body style="margin:0; display:flex; justify-content:center; align-items:center; min-height:100vh; background:#f3f4f6;">
              <img src="${fileUrl}" style="max-width:100%; max-height:100vh; object-fit:contain;" alt="${doc.name}">
            </body>
          </html>
        `);
      } else if (doc.type.includes('pdf')) {
        newWindow.document.write(`
          <html>
            <head><title>${doc.name}</title></head>
            <body style="margin:0;">
              <iframe src="${fileUrl}" width="100%" height="100vh" style="border:none;"></iframe>
            </body>
          </html>
        `);
      } else {
        newWindow.location.href = fileUrl;
      }
      newWindow.document.close();
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900">
            Documents - {supplierName}
          </h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        <div className="flex h-96">
          {/* Document List */}
          <div className="w-1/3 border-r border-gray-200 overflow-y-auto">
            <div className="p-4">
              <h3 className="text-sm font-medium text-gray-700 mb-3">
                Documents ({documents.length})
              </h3>
              
              {documents.length === 0 ? (
                <div className="text-center text-gray-500 py-8">
                  <FileText className="w-12 h-12 mx-auto mb-2 opacity-50" />
                  <p>No documents uploaded</p>
                </div>
              ) : (
                <div className="space-y-2">
                  {documents.map((doc) => (
                    <div
                      key={doc.id}
                      className={`p-3 rounded-lg border cursor-pointer transition-colors ${
                        selectedDoc?.id === doc.id
                          ? 'border-blue-300 bg-blue-50'
                          : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                      }`}
                      onClick={() => setSelectedDoc(doc)}
                    >
                      <div className="flex items-center space-x-3">
                        <div className="text-gray-500">
                          {getFileIcon(doc.type)}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-gray-900 truncate">
                            {doc.name}
                          </p>
                          <p className="text-xs text-gray-500">
                            {formatFileSize(doc.size)}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Document Preview */}
          <div className="flex-1 p-4">
            {selectedDoc ? (
              <div className="h-full flex flex-col">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="font-medium text-gray-900">{selectedDoc.name}</h3>
                    <p className="text-sm text-gray-500">
                      {formatFileSize(selectedDoc.size)} • Uploaded {new Date(selectedDoc.uploadedAt).toLocaleString()}
                    </p>
                  </div>
                  <div className="flex space-x-2">
                    <button
                      onClick={() => openFileInNewTab(selectedDoc)}
                      className="flex items-center space-x-2 px-3 py-2 bg-blue-100 text-blue-700 rounded-md hover:bg-blue-200 transition-colors"
                    >
                      <Eye className="w-4 h-4" />
                      <span>Open</span>
                    </button>
                    <button
                      onClick={() => downloadFile(selectedDoc)}
                      className="flex items-center space-x-2 px-3 py-2 bg-green-100 text-green-700 rounded-md hover:bg-green-200 transition-colors"
                    >
                      <Download className="w-4 h-4" />
                      <span>Download</span>
                    </button>
                  </div>
                </div>

                {/* File Preview */}
                <div className="flex-1 border border-gray-200 rounded-lg overflow-hidden bg-gray-50">
                  {(selectedDoc.type.includes('image') && (selectedDoc.dataUrl || selectedDoc.url)) ? (
                    <div className="h-full flex items-center justify-center p-4">
                      <img
                        src={selectedDoc.dataUrl || selectedDoc.url}
                        alt={selectedDoc.name}
                        className="max-h-full max-w-full object-contain"
                      />
                    </div>
                  ) : (selectedDoc.type.includes('pdf') && (selectedDoc.dataUrl || selectedDoc.url)) ? (
                    <iframe
                      src={selectedDoc.dataUrl || selectedDoc.url}
                      className="w-full h-full"
                      title={selectedDoc.name}
                    />
                  ) : (
                    <div className="h-full flex items-center justify-center text-gray-500">
                      <div className="text-center">
                        <File className="w-16 h-16 mx-auto mb-4 opacity-50" />
                        <p className="text-lg font-medium">Preview not available</p>
                        <p className="text-sm">Click "Open" to view in new tab</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className="h-full flex items-center justify-center text-gray-500">
                <div className="text-center">
                  <FileText className="w-16 h-16 mx-auto mb-4 opacity-50" />
                  <p className="text-lg font-medium">Select a document to preview</p>
                  <p className="text-sm">Choose a file from the left panel</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}