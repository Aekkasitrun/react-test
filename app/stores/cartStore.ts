import { create } from 'zustand';
import type { Product } from '~/types';

export interface CartItem extends Product {
    quantity: number;
}

interface CartStore {
    items: CartItem[];
    addToCart: (product: Product) => void;
    removeFromCart: (productId: string) => void;
    updateQuantity: (productId: string, quantity: number) => void;
    clearCart: () => void;
    getTotalItems: () => number;
    getTotalPrice: () => number;
}

export const useCartStore = create<CartStore>((set, get) => ({
    items: [],

    addToCart: (product: Product) => {
        set((state) => {
            const existing = state.items.find(item => item.id === product.id);
            if (existing) {
                return {
                    items: state.items.map(item =>
                        item.id === product.id
                            ? { ...item, quantity: item.quantity + 1 }
                            : item
                    ),
                };
            }
            return {
                items: [...state.items, { ...product, quantity: 1 }],
            };
        });
    },

    removeFromCart: (productId: string) => {
        set((state) => ({
            items: state.items.filter(item => item.id !== productId),
        }));
    },

    updateQuantity: (productId: string, quantity: number) => {
        set((state) => ({
            items: state.items.map(item =>
                item.id === productId
                    ? { ...item, quantity: quantity > 0 ? quantity : 1 }
                    : item
            ),
        }));
    },

    clearCart: () => {
        set({ items: [] });
    },

    getTotalItems: () => {
        return get().items.reduce((total, item) => total + item.quantity, 0);
    },

    getTotalPrice: () => {
        return get().items.reduce((total, item) => total + item.price * item.quantity, 0);
    },
}));