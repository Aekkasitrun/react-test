import { create } from 'zustand';
import { mockProducts } from '../mockData';
import type { Product } from '~/types';


// Define the store interface
interface ProductStore {
    products: Product[];
    loadProducts: () => void;
    getProductsByCategory: (category: string) => Product[];
}

// Create the zustand store
export const useProductStore = create<ProductStore>((set, get) => ({
    products: [],
    loadProducts: () => set({ products: mockProducts }),
    getProductsByCategory: (category: string) =>
        get().products.filter((product) => product.category === category),
}));