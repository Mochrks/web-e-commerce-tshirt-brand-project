import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { ToastState } from "../../types";

export interface UiState {
  quickViewProductId: string | null;
  lightboxIndex: number | null;
  isWishlistOpen: boolean;
  isCheckoutOpen: boolean;
  isMobileMenuOpen: boolean;
  toast: ToastState | null;
}

const initialState: UiState = {
  quickViewProductId: null,
  lightboxIndex: null,
  isWishlistOpen: false,
  isCheckoutOpen: false,
  isMobileMenuOpen: false,
  toast: null,
};

const uiSlice = createSlice({
  name: "ui",
  initialState,
  reducers: {
    openQuickView: (state, action: PayloadAction<string>) => {
      state.quickViewProductId = action.payload;
    },
    closeQuickView: (state) => {
      state.quickViewProductId = null;
    },
    openLightbox: (state, action: PayloadAction<number>) => {
      state.lightboxIndex = action.payload;
    },
    closeLightbox: (state) => {
      state.lightboxIndex = null;
    },
    setLightboxIndex: (state, action: PayloadAction<number>) => {
      state.lightboxIndex = action.payload;
    },
    setWishlistOpen: (state, action: PayloadAction<boolean>) => {
      state.isWishlistOpen = action.payload;
    },
    setCheckoutOpen: (state, action: PayloadAction<boolean>) => {
      state.isCheckoutOpen = action.payload;
    },
    setMobileMenuOpen: (state, action: PayloadAction<boolean>) => {
      state.isMobileMenuOpen = action.payload;
    },
    toggleMobileMenu: (state) => {
      state.isMobileMenuOpen = !state.isMobileMenuOpen;
    },
    showToast: (state, action: PayloadAction<ToastState>) => {
      state.toast = action.payload;
    },
    clearToast: (state) => {
      state.toast = null;
    },
  },
});

export const {
  openQuickView,
  closeQuickView,
  openLightbox,
  closeLightbox,
  setLightboxIndex,
  setWishlistOpen,
  setCheckoutOpen,
  setMobileMenuOpen,
  toggleMobileMenu,
  showToast,
  clearToast,
} = uiSlice.actions;

export default uiSlice.reducer;
