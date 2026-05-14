import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

interface CartItem {
  id: string;
  name: string;
  price: number;
}

interface CartStore {
  items: CartItem[];
  addItem: (data: CartItem) => void;
  removeItem: (id: string) => void;
  removeAll: () => void;
}

export const useCart = create<CartStore>()(
  persist((set, get) => ({
    items: [],
    addItem: (data: CartItem) => {
      const currentItems = get().items;
      const existingItem = currentItems.find((item) => item.id === data.id);
      
      if (existingItem) {
        return alert("این محصول در سبد خرید شما هست!");
      }

      set({ items: [...get().items, data] });
    },
    removeItem: (id: string) => {
      set({ items: [...get().items.filter((item) => item.id !== id)] });
    },
    removeAll: () => set({ items: [] }),
  }), {
    name: 'cart-storage', // این باعث می‌شه با رفرش شدن صفحه، سبد خرید خالی نشه!
    storage: createJSONStorage(() => localStorage),
  })
);