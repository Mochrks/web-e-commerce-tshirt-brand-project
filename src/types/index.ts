export type ProductCategory = "all" | "men" | "women";

export type GenderCategory = "men" | "women";

export type ShirtSize = "S" | "M" | "L" | "XL";

export interface ColorOption {
  id: string;
  name: string;
  hex: string;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  category: GenderCategory;
  image: string;
  alt: string;
  description: string;
  badge?: string;
  colors: ColorOption[];
  sizes: ShirtSize[];
  rating: number;
  isBestSeller?: boolean;
  isExtended?: boolean;
}

export interface CartItem {
  key: string;
  productId: string;
  name: string;
  price: number;
  image: string;
  color: ColorOption;
  size: ShirtSize;
  quantity: number;
}

export interface FavouriteLook {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  alt: string;
  linkedProductId: string;
}

export interface GalleryItem {
  id: string;
  image: string;
  alt: string;
  caption: string;
  collection: string;
}

export interface NavLink {
  id: string;
  title: string;
}

export interface FooterLinkItem {
  name: string;
  href: string;
  isAnchor?: boolean;
}

export interface FooterColumn {
  title: string;
  links: FooterLinkItem[];
}

export interface SocialLink {
  id: string;
  name: string;
  icon: string;
  link: string;
}

export interface ToastState {
  message: string;
  type: "success" | "info" | "error";
}
