import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Heart, Minus, Plus, RefreshCw, ShieldCheck, Sparkles, Star, Truck, X } from "lucide-react";
import { ALL_PRODUCTS, HERO_COLORS } from "../../data";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { addToCart } from "../../store/slices/cartSlice";
import { toggleWishlist } from "../../store/slices/catalogSlice";
import { closeQuickView, showToast } from "../../store/slices/uiSlice";
import type { ColorOption, Product, ShirtSize } from "../../types";
import AddToCartButton from "./AddToCartButton";
import ColorSwatches from "./ColorSwatches";

interface QuickViewContentProps {
  product: Product;
}

const QuickViewContent = ({ product }: QuickViewContentProps) => {
  const dispatch = useAppDispatch();
  const wishlistIds = useAppSelector((state) => state.catalog.wishlistIds);

  const [selectedColor, setSelectedColor] = useState<ColorOption>(
    product.colors[0] ?? HERO_COLORS[1]
  );
  const [selectedSize, setSelectedSize] = useState<ShirtSize>("M");
  const [quantity, setQuantity] = useState(1);

  const isWishlisted = wishlistIds.includes(product.id);
  const savings =
    product.originalPrice && product.originalPrice > product.price
      ? product.originalPrice - product.price
      : 0;

  const handleAdd = () => {
    dispatch(
      addToCart({
        productId: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        color: selectedColor,
        size: selectedSize,
        quantity,
      })
    );
    dispatch(
      showToast({
        message: `Added ${quantity}x ${product.name} (${selectedColor.name}, ${selectedSize})`,
        type: "success",
      })
    );
    dispatch(closeQuickView());
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.92, y: 24 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.94, y: 16 }}
      transition={{ type: "spring", stiffness: 280, damping: 26 }}
      className="relative z-10 w-full max-w-4xl lg:max-w-5xl rounded-3xl bg-[#090c15]/95 backdrop-blur-xl border border-white/15 shadow-[0_28px_90px_rgba(0,0,0,0.85)] overflow-hidden max-h-[92vh] overflow-y-auto"
    >
      {/* Top gradient accent hairline */}
      <div
        aria-hidden="true"
        className="h-[2px] w-full bg-gradient-to-r from-transparent via-secondary to-p1nk opacity-80"
      />

      {/* Dedicated Close Button (never overlaps rating/badges) */}
      <button
        type="button"
        onClick={() => dispatch(closeQuickView())}
        aria-label="Close quick view"
        className="absolute top-5 right-5 z-20 w-10 h-10 rounded-full flex items-center justify-center bg-white/[0.08] border border-white/15 text-white/80 hover:text-white hover:bg-secondary/20 hover:border-secondary/50 hover:rotate-90 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
      >
        <X className="w-5 h-5" />
      </button>

      <div className="grid grid-cols-1 md:grid-cols-12">
        {/* Left Visual Showcase Stage */}
        <div className="md:col-span-6 relative bg-gradient-to-br from-[#131a30] via-[#0b0f1c] to-[#05070d] p-8 sm:p-12 flex flex-col items-center justify-center min-h-[340px] sm:min-h-[480px] overflow-hidden border-b md:border-b-0 md:border-r border-white/10">
          {/* Dynamic color aura behind shirt */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute w-64 h-64 sm:w-80 sm:h-80 rounded-full opacity-35 blur-[95px] transition-colors duration-500"
            style={{ backgroundColor: selectedColor.hex }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute w-72 h-72 sm:w-96 sm:h-96 rounded-full border border-white/[0.07]"
          />

          {/* Floating top-left authenticity badge */}
          <div className="absolute top-5 left-5 z-10 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/50 backdrop-blur-md border border-white/10 text-[11px] font-medium text-white/90">
            <Sparkles className="w-3.5 h-3.5 text-secondary" aria-hidden="true" />
            <span>Poetic Studio Edition</span>
          </div>

          <motion.img
            src={product.image}
            alt={product.alt}
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.35 }}
            className="relative z-10 max-h-[360px] sm:max-h-[420px] w-full object-contain drop-shadow-[0_24px_38px_rgba(0,0,0,0.8)] rounded-xl"
          />
        </div>

        {/* Right Info & Actions Column */}
        <div className="md:col-span-6 p-7 sm:p-10 flex flex-col gap-6">
          {/* Badges & Rating — pr-12 guarantees clear gap from close button */}
          <div>
            <div className="flex items-center flex-wrap gap-2 pr-12 mb-3">
              <span className="px-3 py-1 rounded-full text-[11px] font-semibold uppercase tracking-wider bg-secondary/15 text-secondary border border-secondary/30">
                {product.category}
              </span>
              {product.badge && (
                <span className="px-3 py-1 rounded-full text-[11px] font-medium bg-p1nk/15 text-purple-200 border border-p1nk/30">
                  {product.badge}
                </span>
              )}
              <span className="ml-auto inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-400/10 border border-amber-400/25 text-[13px] font-semibold text-amber-300">
                <Star className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                {product.rating.toFixed(1)}
              </span>
            </div>

            <h2 className="font-poppins font-bold text-[30px] sm:text-[36px] text-white leading-tight tracking-tight">
              {product.name}
            </h2>

            <div className="flex items-center gap-3 mt-2.5">
              <span className="font-poppins font-bold text-[28px] sm:text-[32px] text-gradient">
                ${product.price}
              </span>
              {product.originalPrice && (
                <span className="text-[16px] text-white/40 line-through">
                  ${product.originalPrice}
                </span>
              )}
              {savings > 0 && (
                <span className="px-2.5 py-0.5 rounded-md text-[11px] font-semibold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                  Save ${savings}
                </span>
              )}
            </div>
          </div>

          <p className="text-[15px] leading-relaxed text-dimWhite">{product.description}</p>

          {/* Divider */}
          <div className="h-px bg-white/10" />

          {/* Color Selection */}
          <ColorSwatches
            colors={product.colors}
            selectedColor={selectedColor}
            onSelect={setSelectedColor}
          />

          {/* Size Selection */}
          <div className="flex flex-col gap-2.5">
            <div className="flex items-center justify-between">
              <span className="font-poppins text-xs tracking-wide text-dimWhite">
                Size: <span className="text-white font-semibold">{selectedSize}</span>
              </span>
              <span className="text-[11px] text-dimWhite/80">Relaxed Streetwear Fit</span>
            </div>
            <div className="grid grid-cols-4 gap-2.5">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  type="button"
                  onClick={() => setSelectedSize(size)}
                  className={`h-11 rounded-xl font-poppins text-[14px] font-medium border transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary ${
                    selectedSize === size
                      ? "bg-secondary/20 border-secondary text-white shadow-md shadow-secondary/15"
                      : "bg-white/[0.04] border-white/15 text-dimWhite hover:text-white hover:border-white/35"
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Trust & Quality Highlights */}
          <div className="grid grid-cols-3 gap-2.5 pt-1">
            <div className="flex items-center gap-2 p-2.5 rounded-xl bg-white/[0.03] border border-white/10">
              <ShieldCheck className="w-4 h-4 text-secondary shrink-0" aria-hidden="true" />
              <span className="text-[11px] text-white/85 leading-tight">240 GSM Cotton</span>
            </div>
            <div className="flex items-center gap-2 p-2.5 rounded-xl bg-white/[0.03] border border-white/10">
              <Truck className="w-4 h-4 text-secondary shrink-0" aria-hidden="true" />
              <span className="text-[11px] text-white/85 leading-tight">Free Ship $50+</span>
            </div>
            <div className="flex items-center gap-2 p-2.5 rounded-xl bg-white/[0.03] border border-white/10">
              <RefreshCw className="w-4 h-4 text-secondary shrink-0" aria-hidden="true" />
              <span className="text-[11px] text-white/85 leading-tight">30-Day Return</span>
            </div>
          </div>

          {/* Quantity & Actions — single aligned row (exact h-12 parity) */}
          <div className="flex items-center gap-3 pt-2 mt-auto">
            <div className="inline-flex items-center h-12 rounded-full border border-white/15 bg-white/[0.05] px-1.5 shrink-0">
              <button
                type="button"
                aria-label="Decrease quantity"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="w-9 h-9 rounded-full flex items-center justify-center text-white/80 hover:bg-white/10 hover:text-white transition-colors"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="w-9 text-center text-[15px] font-semibold text-white">
                {quantity}
              </span>
              <button
                type="button"
                aria-label="Increase quantity"
                onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                className="w-9 h-9 rounded-full flex items-center justify-center text-white/80 hover:bg-white/10 hover:text-white transition-colors"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>

            <AddToCartButton
              onClick={handleAdd}
              label={`Add to Cart • $${product.price * quantity}`}
              className="flex-1 whitespace-nowrap"
            />

            <button
              type="button"
              aria-label={isWishlisted ? "Remove from wishlist" : "Save to wishlist"}
              onClick={() => {
                dispatch(toggleWishlist(product.id));
                dispatch(
                  showToast({
                    message: isWishlisted
                      ? `Removed ${product.name} from wishlist`
                      : `Saved ${product.name} to wishlist`,
                    type: "info",
                  })
                );
              }}
              className={`w-12 h-12 shrink-0 rounded-full flex items-center justify-center border transition-all duration-200 hover:scale-105 ${
                isWishlisted
                  ? "bg-rose-500/20 border-rose-400/50 text-rose-400 shadow-md shadow-rose-500/20"
                  : "bg-white/[0.05] border-white/15 text-white/80 hover:text-white hover:border-white/35 hover:bg-white/10"
              }`}
            >
              <Heart className={`w-5 h-5 ${isWishlisted ? "fill-current" : ""}`} />
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const QuickViewModal = () => {
  const dispatch = useAppDispatch();
  const productId = useAppSelector((state) => state.ui.quickViewProductId);

  const product = ALL_PRODUCTS.find((p) => p.id === productId) ?? null;

  useEffect(() => {
    if (!product) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") dispatch(closeQuickView());
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [product, dispatch]);

  return (
    <AnimatePresence>
      {product && (
        <div
          className="fixed inset-0 z-[75] flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={`${product.name} details`}
          data-lenis-prevent
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => dispatch(closeQuickView())}
            className="fixed inset-0 bg-black/80 backdrop-blur-md"
          />

          <QuickViewContent key={product.id} product={product} />
        </div>
      )}
    </AnimatePresence>
  );
};

export default QuickViewModal;
