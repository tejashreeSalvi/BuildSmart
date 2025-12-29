import fs from 'fs';
import path from 'path';
import { Supplier } from '@/types';

const dataPath = path.join(process.cwd(), 'data', 'suppliers.json');

export const loadSuppliers = (): Supplier[] => {
  try {
    if (fs.existsSync(dataPath)) {
      const data = fs.readFileSync(dataPath, 'utf8');
      return JSON.parse(data);
    }
    return [];
  } catch (error) {
    console.error('Error loading suppliers:', error);
    return [];
  }
};

export const saveSuppliers = (suppliers: Supplier[]): void => {
  try {
    const dir = path.dirname(dataPath);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(dataPath, JSON.stringify(suppliers, null, 2));
  } catch (error) {
    console.error('Error saving suppliers:', error);
  }
};

export const addSupplierToFile = (supplier: Omit<Supplier, 'id' | 'createdAt' | 'updatedAt'>): Supplier => {
  const suppliers = loadSuppliers();
  
  const newSupplier: Supplier = {
    ...supplier,
    id: `sup_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    rating: 0,
    reviewCount: 0,
    verified: false,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  
  suppliers.push(newSupplier);
  saveSuppliers(suppliers);
  
  return newSupplier;
};