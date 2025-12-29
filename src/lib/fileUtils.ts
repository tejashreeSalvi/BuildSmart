// File handling utilities for demo purposes
// In production, these would upload to Google Drive/cloud storage

export interface UploadedFile {
  id: string;
  name: string;
  type: string;
  size: number;
  dataUrl: string; // base64 data URL for demo storage
  uploadedAt: string;
}

export const convertFileToDataUrl = (file: File): Promise<UploadedFile> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    
    reader.onload = () => {
      const uploadedFile: UploadedFile = {
        id: `file_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        name: file.name,
        type: file.type,
        size: file.size,
        dataUrl: reader.result as string,
        uploadedAt: new Date().toISOString()
      };
      resolve(uploadedFile);
    };
    
    reader.onerror = () => {
      reject(new Error('Failed to read file'));
    };
    
    reader.readAsDataURL(file);
  });
};

export const processMultipleFiles = async (files: FileList | File[]): Promise<UploadedFile[]> => {
  const fileArray = Array.from(files);
  const uploadPromises = fileArray.map(convertFileToDataUrl);
  
  try {
    return await Promise.all(uploadPromises);
  } catch (error) {
    console.error('Error processing files:', error);
    throw error;
  }
};

export const validateFile = (file: File, maxSizeMB: number = 5): { valid: boolean; error?: string } => {
  const maxSizeBytes = maxSizeMB * 1024 * 1024;
  
  // Check file size
  if (file.size > maxSizeBytes) {
    return { valid: false, error: `File size must be less than ${maxSizeMB}MB` };
  }
  
  // Check file type
  const allowedTypes = ['image/png', 'image/jpeg', 'image/jpg', 'application/pdf'];
  if (!allowedTypes.includes(file.type)) {
    return { valid: false, error: 'Only PNG, JPG, and PDF files are allowed' };
  }
  
  return { valid: true };
};

// Demo storage - in production, this would be handled by backend/database
export const demoFileStorage = new Map<string, UploadedFile>();

export const saveFileToDemo = (file: UploadedFile): string => {
  demoFileStorage.set(file.id, file);
  return file.id;
};

export const getFileFromDemo = (fileId: string): UploadedFile | null => {
  return demoFileStorage.get(fileId) || null;
};