import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Product } from '@/lib/types';
import { mockProducts } from './mockData';

// Define CartItem type
export interface CartItem {
  product: Product;
  quantity: number;
}

interface StoreState {
  products: Product[];
  cart: CartItem[];
  isAdmin: boolean;
  addToCart: (product: Product) => void;
  removeFromCart: (productId: string) => void;
  updateCartQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  login: (email: string, password: string) => boolean;
  logout: () => void;
  addProduct: (product: Product) => void;
  updateProduct: (id: string, product: Partial<Product>) => void;
  deleteProduct: (id: string) => void;
}

export const useStore = create<StoreState>()(
  persist(
    (set, get) => ({
      products: mockProducts,
      cart: [],
      isAdmin: false,

      addToCart: (product: Product) => {
        const cart = get().cart;
        const existingItem = cart.find(item => item.product.id === product.id);

        if (existingItem) {
          set({
            cart: cart.map(item =>
              item.product.id === product.id
                ? { ...item, quantity: item.quantity + 1 }
                : item
            )
          });
        } else {
          set({ cart: [...cart, { product, quantity: 1 }] });
        }
      },

      removeFromCart: (productId: string) => {
        set({ cart: get().cart.filter(item => item.product.id !== productId) });
      },

      updateCartQuantity: (productId: string, quantity: number) => {
        if (quantity <= 0) {
          get().removeFromCart(productId);
        } else {
          set({
            cart: get().cart.map(item =>
              item.product.id === productId ? { ...item, quantity } : item
            )
          });
        }
      },

      clearCart: () => set({ cart: [] }),

      login: (email: string, password: string) => {
        // Seed admin credentials
        if (email === 'admin@bluecircuit.com' && password === 'admin123') {
          set({ isAdmin: true });
          return true;
        }
        return false;
      },

      logout: () => set({ isAdmin: false }),

      addProduct: (product: Product) => {
        set({ products: [...get().products, product] });
      },

      updateProduct: (id: string, updates: Partial<Product>) => {
        set({
          products: get().products.map(p =>
            p.id === id ? { ...p, ...updates } : p
          )
        });
      },

      deleteProduct: (id: string) => {
        set({ products: get().products.filter(p => p.id !== id) });
      }
    }),
    {
      name: 'bluecircuit-store',
      partialize: (state) => ({ 
        cart: state.cart, 
        isAdmin: state.isAdmin,
        products: state.products 
      })
    }
  )
);
