import {
  angel,
  baju,
  eufo,
  facebook,
  fav1,
  fav2,
  fav3,
  gal1,
  gal2,
  gal3,
  gal4,
  gal5,
  gal6,
  gal7,
  gal8,
  gal9,
  hypo,
  instagram,
  linkedin,
  selena,
  sv,
  t1,
  throne,
  tv,
  twitter,
} from "../assets";
import type {
  ColorOption,
  FavouriteLook,
  FooterColumn,
  GalleryItem,
  NavLink,
  Product,
  ShirtSize,
  SocialLink,
} from "../types";

export const HERO_COLORS: ColorOption[] = [
  { id: "off-white", name: "Off-White", hex: "#D9D9D9" },
  { id: "charcoal", name: "Charcoal", hex: "#353538" },
  { id: "crimson", name: "Crimson", hex: "#A41A1A" },
  { id: "royal-blue", name: "Royal Blue", hex: "#1A59B8" },
  { id: "olive-gold", name: "Olive Gold", hex: "#998621" },
  { id: "forest-green", name: "Forest Green", hex: "#17B91E" },
];

export const SIZES: ShirtSize[] = ["S", "M", "L", "XL"];

export const HERO_PRODUCT: Product = {
  id: "dark-soul",
  name: "Dark Soul",
  price: 11,
  originalPrice: 18,
  category: "men",
  image: baju,
  alt: "Dark Soul poetic graphic t-shirt",
  description:
    "Dark souls often spend a lot of time reflecting on their own thoughts and emotions, seeking to understand the darker aspects of themselves. A sense of sadness or melancholy can often be associated with a dark soul, as they tend to be more introspective and reflective.",
  badge: "Signature Drop",
  colors: HERO_COLORS,
  sizes: SIZES,
  rating: 4.9,
};

export const PRODUCTS: Product[] = [
  {
    id: "throne",
    name: "Throne",
    price: 22,
    originalPrice: 28,
    category: "men",
    image: throne,
    alt: "Throne men's poetic graphic t-shirt",
    description:
      "Heavyweight combed cotton tee featuring sovereign monochrome linework inspired by solitude, ambition, and nocturnal poetry.",
    badge: "Best Seller",
    colors: [HERO_COLORS[1], HERO_COLORS[0], HERO_COLORS[3]],
    sizes: SIZES,
    rating: 4.9,
    isBestSeller: true,
  },
  {
    id: "selena",
    name: "Selena",
    price: 20,
    category: "men",
    image: selena,
    alt: "Selena men's graphic t-shirt",
    description:
      "Relaxed streetwear silhouette printed with moonlit graphic portraiture and crisp typographic accents for everyday layering.",
    badge: "Limited",
    colors: [HERO_COLORS[1], HERO_COLORS[2], HERO_COLORS[0]],
    sizes: SIZES,
    rating: 4.8,
    isBestSeller: true,
  },
  {
    id: "tv-static",
    name: "TV Static",
    price: 19,
    category: "men",
    image: tv,
    alt: "TV Static men's retro graphic t-shirt",
    description:
      "Analog nostalgia meets modern minimalism. Soft-washed jersey fabric finished with high-definition retro static artwork.",
    colors: [HERO_COLORS[1], HERO_COLORS[3], HERO_COLORS[5]],
    sizes: SIZES,
    rating: 4.7,
    isBestSeller: true,
  },
  {
    id: "sv-poetic",
    name: "SV Poetic",
    price: 24,
    originalPrice: 30,
    category: "men",
    image: sv,
    alt: "SV Poetic men's signature t-shirt",
    description:
      "Signature verse edition crafted from breathable 240gsm cotton with bold emblem detailing across the chest.",
    badge: "Top Rated",
    colors: [HERO_COLORS[1], HERO_COLORS[0], HERO_COLORS[4]],
    sizes: SIZES,
    rating: 4.9,
    isBestSeller: true,
  },
  {
    id: "hypo",
    name: "Hypo",
    price: 21,
    category: "women",
    image: hypo,
    alt: "Hypo women's poetic graphic t-shirt",
    description:
      "Tailored relaxed drape with surreal typographic illustration. Ultra-soft ring-spun cotton built for effortless all-day comfort.",
    badge: "Best Seller",
    colors: [HERO_COLORS[0], HERO_COLORS[1], HERO_COLORS[2]],
    sizes: SIZES,
    rating: 4.9,
    isBestSeller: true,
  },
  {
    id: "angel",
    name: "Angel",
    price: 23,
    originalPrice: 29,
    category: "women",
    image: angel,
    alt: "Angel women's ethereal graphic t-shirt",
    description:
      "Ethereal monochrome artwork paired with reinforced collar stitching and a flattering drop-shoulder cut.",
    badge: "Trending",
    colors: [HERO_COLORS[0], HERO_COLORS[1], HERO_COLORS[3]],
    sizes: SIZES,
    rating: 4.8,
    isBestSeller: true,
  },
  {
    id: "t1-minimal",
    name: "T1 Minimal",
    price: 18,
    category: "women",
    image: t1,
    alt: "T1 Minimal women's minimalist t-shirt",
    description:
      "Clean geometric minimalism designed to pair seamlessly with denim, tailored outerwear, or casual monochrome fits.",
    colors: [HERO_COLORS[1], HERO_COLORS[0], HERO_COLORS[4]],
    sizes: SIZES,
    rating: 4.7,
    isBestSeller: true,
  },
  {
    id: "eufo",
    name: "Eufo",
    price: 22,
    category: "women",
    image: eufo,
    alt: "Eufo women's euphoria edition t-shirt",
    description:
      "Inspired by fleeting euphoria and midnight city lights. Pre-shrunk cotton with fade-resistant screen print artwork.",
    badge: "New Drop",
    colors: [HERO_COLORS[1], HERO_COLORS[2], HERO_COLORS[5]],
    sizes: SIZES,
    rating: 4.9,
    isBestSeller: true,
  },
];

export const EXTENDED_PRODUCTS: Product[] = [
  {
    id: "dark-soul-oversized",
    name: "Dark Soul Heavy",
    price: 25,
    category: "men",
    image: baju,
    alt: "Dark Soul Heavy oversized men's t-shirt",
    description:
      "Boxy 280gsm heavyweight cut of our iconic Dark Soul print with dropped shoulders and ribbed mock neckline.",
    badge: "Archive",
    colors: HERO_COLORS,
    sizes: SIZES,
    rating: 5.0,
    isExtended: true,
  },
  {
    id: "nocturne-edition",
    name: "Nocturne Verse",
    price: 26,
    category: "men",
    image: fav1,
    alt: "Nocturne Verse men's streetwear t-shirt",
    description:
      "Editorial street capsule piece uniting stark graphic contrast with breathable organic cotton jersey.",
    badge: "Capsule",
    colors: [HERO_COLORS[1], HERO_COLORS[0], HERO_COLORS[3]],
    sizes: SIZES,
    rating: 4.8,
    isExtended: true,
  },
  {
    id: "velvet-verse",
    name: "Velvet Verse",
    price: 24,
    category: "women",
    image: fav2,
    alt: "Velvet Verse women's editorial t-shirt",
    description:
      "Soft brushed finish with poetic back-print detailing, made for layered monochrome styling from day to dusk.",
    badge: "Capsule",
    colors: [HERO_COLORS[0], HERO_COLORS[1], HERO_COLORS[2]],
    sizes: SIZES,
    rating: 4.9,
    isExtended: true,
  },
  {
    id: "solstice-tee",
    name: "Solstice Drift",
    price: 23,
    category: "women",
    image: fav3,
    alt: "Solstice Drift women's poetic t-shirt",
    description:
      "Relaxed silhouette capturing warm dusk tones and minimalist typography in breathable combed cotton.",
    badge: "Archive",
    colors: [HERO_COLORS[1], HERO_COLORS[4], HERO_COLORS[0]],
    sizes: SIZES,
    rating: 4.8,
    isExtended: true,
  },
];

export const ALL_PRODUCTS: Product[] = [HERO_PRODUCT, ...PRODUCTS, ...EXTENDED_PRODUCTS];

export const FAVOURITE_LOOKS: FavouriteLook[] = [
  {
    id: "fav-1",
    title: "Monochrome Pulse",
    subtitle: "Street Essential",
    image: fav1,
    alt: "Monochrome Pulse streetwear lookbook",
    linkedProductId: "throne",
  },
  {
    id: "fav-2",
    title: "Poetic Minimal",
    subtitle: "Signature Silhouette",
    image: fav2,
    alt: "Poetic Minimal signature lookbook",
    linkedProductId: "angel",
  },
  {
    id: "fav-3",
    title: "Midnight Muse",
    subtitle: "Editorial Layering",
    image: fav3,
    alt: "Midnight Muse editorial lookbook",
    linkedProductId: "eufo",
  },
];

export const GALLERY_IMAGES: GalleryItem[] = [
  {
    id: "gal-1",
    image: gal1,
    alt: "Poetic Lookbook 01 — Dark Minimalism",
    caption: "Shadow & Silhouette",
    collection: "Winter Verse",
  },
  {
    id: "gal-2",
    image: gal2,
    alt: "Poetic Lookbook 02 — Urban Monochrome",
    caption: "Urban Quietude",
    collection: "Dark Soul Drop",
  },
  {
    id: "gal-3",
    image: gal3,
    alt: "Poetic Lookbook 03 — Modern Streetwear",
    caption: "Midnight Cadence",
    collection: "Men Capsule",
  },
  {
    id: "gal-4",
    image: gal4,
    alt: "Poetic Lookbook 04 — Contrast Studio",
    caption: "Stark Contrast",
    collection: "Studio Series",
  },
  {
    id: "gal-5",
    image: gal5,
    alt: "Poetic Lookbook 05 — Ethereal Print",
    caption: "Ethereal Lines",
    collection: "Women Capsule",
  },
  {
    id: "gal-6",
    image: gal6,
    alt: "Poetic Lookbook 06 — Street Editorial",
    caption: "Concrete Poetry",
    collection: "Archive 09",
  },
  {
    id: "gal-7",
    image: gal7,
    alt: "Poetic Lookbook 07 — Raw Texture",
    caption: "Cotton & Ink",
    collection: "Craft Series",
  },
  {
    id: "gal-8",
    image: gal8,
    alt: "Poetic Lookbook 08 — After Hours",
    caption: "After Hours",
    collection: "Nocturne",
  },
  {
    id: "gal-9",
    image: gal9,
    alt: "Poetic Lookbook 09 — Poetic Essence",
    caption: "Poetic Essence",
    collection: "Signature Line",
  },
];

export const navLinks: NavLink[] = [
  { id: "home", title: "Home" },
  { id: "tshirt", title: "Best Sellers" },
  { id: "men", title: "Men" },
  { id: "women", title: "Women" },
  { id: "gallery", title: "Gallery" },
];

export const footerLinks: FooterColumn[] = [
  {
    title: "Useful Links",
    links: [
      { name: "Dark Soul Drop", href: "#home", isAnchor: true },
      { name: "Best Sellers", href: "#tshirt", isAnchor: true },
      { name: "Favourite Picks", href: "#favourite", isAnchor: true },
      { name: "Lookbook Gallery", href: "#gallery", isAnchor: true },
    ],
  },
  {
    title: "Collections",
    links: [
      { name: "Men Collection", href: "#men", isAnchor: true },
      { name: "Women Collection", href: "#women", isAnchor: true },
      { name: "Shipping & Returns", href: "#shipping", isAnchor: false },
      { name: "Care Guide", href: "#care", isAnchor: false },
    ],
  },
];

export const socialMedia: SocialLink[] = [
  {
    id: "social-media-1",
    name: "Instagram",
    icon: instagram,
    link: "https://www.instagram.com/",
  },
  {
    id: "social-media-2",
    name: "Facebook",
    icon: facebook,
    link: "https://www.facebook.com/",
  },
  {
    id: "social-media-3",
    name: "Twitter",
    icon: twitter,
    link: "https://www.twitter.com/",
  },
  {
    id: "social-media-4",
    name: "LinkedIn",
    icon: linkedin,
    link: "https://www.linkedin.com/",
  },
];

export const FREE_SHIPPING_THRESHOLD = 50;
