import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { HERO_COLORS } from "../../data";
import type { ColorOption, ProductCategory, ShirtSize } from "../../types";

export interface CatalogState {
  activeCategory: ProductCategory;
  bestSellerPage: 0 | 1;
  wishlistIds: string[];
  heroColor: ColorOption;
  heroSize: ShirtSize;
  menExpanded: boolean;
  womenExpanded: boolean;
}

const initialState: CatalogState = {
  activeCategory: "all",
  bestSellerPage: 0,
  wishlistIds: [],
  heroColor: HERO_COLORS[1], // Charcoal (#353538) matches original default checkmark
  heroSize: "M",
  menExpanded: false,
  womenExpanded: false,
};

const catalogSlice = createSlice({
  name: "catalog",
  initialState,
  reducers: {
    setActiveCategory: (state, action: PayloadAction<ProductCategory>) => {
      state.activeCategory = action.payload;
      state.bestSellerPage = 0;
    },
    setBestSellerPage: (state, action: PayloadAction<0 | 1>) => {
      state.bestSellerPage = action.payload;
    },
    toggleWishlist: (state, action: PayloadAction<string>) => {
      const id = action.payload;
      if (state.wishlistIds.includes(id)) {
        state.wishlistIds = state.wishlistIds.filter((item) => item !== id);
      } else {
        state.wishlistIds.push(id);
      }
    },
    setHeroColor: (state, action: PayloadAction<ColorOption>) => {
      state.heroColor = action.payload;
    },
    setHeroSize: (state, action: PayloadAction<ShirtSize>) => {
      state.heroSize = action.payload;
    },
    toggleMenExpanded: (state) => {
      state.menExpanded = !state.menExpanded;
    },
    toggleWomenExpanded: (state) => {
      state.womenExpanded = !state.womenExpanded;
    },
  },
});

export const {
  setActiveCategory,
  setBestSellerPage,
  toggleWishlist,
  setHeroColor,
  setHeroSize,
  toggleMenExpanded,
  toggleWomenExpanded,
} = catalogSlice.actions;

export default catalogSlice.reducer;
