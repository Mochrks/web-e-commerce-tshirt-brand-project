import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { CartItem, ColorOption, ShirtSize } from "../../types";

export interface CartState {
  items: CartItem[];
  isOpen: boolean;
}

interface AddToCartPayload {
  productId: string;
  name: string;
  price: number;
  image: string;
  color: ColorOption;
  size: ShirtSize;
  quantity?: number;
}

const initialState: CartState = {
  items: [],
  isOpen: false,
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (state, action: PayloadAction<AddToCartPayload>) => {
      const { productId, name, price, image, color, size, quantity = 1 } = action.payload;
      const key = `${productId}__${color.id}__${size}`;
      const existing = state.items.find((item) => item.key === key);

      if (existing) {
        existing.quantity += quantity;
      } else {
        state.items.push({
          key,
          productId,
          name,
          price,
          image,
          color,
          size,
          quantity,
        });
      }
    },
    removeFromCart: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter((item) => item.key !== action.payload);
    },
    updateQuantity: (state, action: PayloadAction<{ key: string; quantity: number }>) => {
      const { key, quantity } = action.payload;
      if (quantity <= 0) {
        state.items = state.items.filter((item) => item.key !== key);
        return;
      }
      const target = state.items.find((item) => item.key === key);
      if (target) {
        target.quantity = quantity;
      }
    },
    clearCart: (state) => {
      state.items = [];
    },
    setCartOpen: (state, action: PayloadAction<boolean>) => {
      state.isOpen = action.payload;
    },
    toggleCartOpen: (state) => {
      state.isOpen = !state.isOpen;
    },
  },
});

export const { addToCart, removeFromCart, updateQuantity, clearCart, setCartOpen, toggleCartOpen } =
  cartSlice.actions;

export default cartSlice.reducer;
