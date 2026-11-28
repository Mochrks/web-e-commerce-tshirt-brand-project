import { combineReducers, configureStore } from "@reduxjs/toolkit";
import { HERO_COLORS } from "../data";
import type { CartItem } from "../types";
import cartReducer from "./slices/cartSlice";
import catalogReducer from "./slices/catalogSlice";
import uiReducer from "./slices/uiSlice";

const STORAGE_KEY = "poetic_store_v1";

interface PersistedData {
  cartItems: CartItem[];
  wishlistIds: string[];
}

const rootReducer = combineReducers({
  cart: cartReducer,
  catalog: catalogReducer,
  ui: uiReducer,
});

export type RootState = ReturnType<typeof rootReducer>;

function loadPersistedState(): Partial<RootState> | undefined {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return undefined;
    const parsed = JSON.parse(raw) as Partial<PersistedData>;

    const cartItems = Array.isArray(parsed.cartItems) ? parsed.cartItems : [];
    const wishlistIds = Array.isArray(parsed.wishlistIds) ? parsed.wishlistIds : [];

    return {
      cart: {
        items: cartItems,
        isOpen: false,
      },
      catalog: {
        activeCategory: "all",
        bestSellerPage: 0,
        wishlistIds,
        heroColor: HERO_COLORS[1],
        heroSize: "M",
        menExpanded: false,
        womenExpanded: false,
      },
    };
  } catch {
    return undefined;
  }
}

export const store = configureStore({
  reducer: rootReducer,
  preloadedState: loadPersistedState(),
});

let lastSerialized = "";
store.subscribe(() => {
  try {
    const state = store.getState();
    const payload: PersistedData = {
      cartItems: state.cart.items,
      wishlistIds: state.catalog.wishlistIds,
    };
    const serialized = JSON.stringify(payload);
    if (serialized !== lastSerialized) {
      lastSerialized = serialized;
      localStorage.setItem(STORAGE_KEY, serialized);
    }
  } catch {
    // Ignore storage quota or private-mode errors
  }
});

export type AppDispatch = typeof store.dispatch;
