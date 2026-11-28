import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Heart, Minus, Plus, Star, X } from "lucide-react";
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
      initial={{ opacity: 0, scale: 0.94, y: 16 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.94, y: 16 }}
      transition={{ duration: 0.2 }}
      className="relative z-10 w-full max-w-3xl rounded-2xl bg-[#0b0e18] border border-white/15 shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto"
    >
      <button
        type="button"
        onClick={() => dispatch(closeQuickView())}
        aria-label="Close quick view"
        className="absolute top-4 right-4 z-20 p-2 rounded-full bg-black/50 text-white/80 hover:text-white hover:bg-black/80 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
      >
        <X className="w-5 h-5" />
      </button>

      <div className="grid grid-cols-1 md:grid-cols-2">
        {/* Visual Column */}
        <div className="relative bg-gradient-to-br from-[#141a2e] via-[#0c101b] to-primary p-8 flex items-center justify-center min-h-[280px]">
          <div
            className="absolute w-48 h-48 rounded-full opacity-25 blur-3xl pointer-events-none"
            style={{ backgroundColor: selectedColor.hex }}
          />
          <img
            src={product.image}
            alt={product.alt}
            className="relative z-10 max-h-[320px] w-full object-contain drop-shadow-2xl"
          />
        </div>

        {/* Info Column */}
        <div className="p-6 sm:p-8 flex flex-col gap-5">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-medium uppercase tracking-wider bg-secondary/15 text-secondary border border-secondary/30">
                {product.category}
              </span>
              {product.badge && (
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-white/10 text-white/85">
                  {product.badge}
                </span>
              )}
              <span className="ml-auto inline-flex items-center gap-1 text-[13px] text-amber-300">
                <Star className="w-3.5 h-3.5 fill-current" />
                {product.rating.toFixed(1)}
              </span>
            </div>

            <h2 className="font-poppins font-bold text-[26px] text-white leading-tight">
              {product.name}
            </h2>

            <div className="flex items-baseline gap-2.5 mt-2">
              <span className="font-poppins font-semibold text-[24px] text-secondary">
                ${product.price}
              </span>
              {product.originalPrice && (
                <span className="text-[15px] text-white/40 line-through">
                  ${product.originalPrice}
                </span>
              )}
            </div>
          </div>

          <p className="text-[14px] leading-relaxed text-dimWhite">{product.description}</p>

          {/* Color Selection */}
          <ColorSwatches
            colors={product.colors}
            selectedColor={selectedColor}
            onSelect={setSelectedColor}
          />

          {/* Size Selection */}
          <div className="flex flex-col gap-2">
            <span className="font-poppins text-xs tracking-wide text-dimWhite">
              Size: <span className="text-white font-medium">{selectedSize}</span>
            </span>
            <div className="flex items-center gap-2">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  type="button"
                  onClick={() => setSelectedSize(size)}
                  className={`min-w-[44px] h-10 rounded-lg font-poppins text-[13px] font-medium border transition-all ${
                    selectedSize === size
                      ? "bg-secondary/20 border-secondary text-white"
                      : "bg-white/5 border-white/15 text-dimWhite hover:text-white hover:border-white/30"
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Quantity & Actions */}
          <div className="flex flex-wrap items-center gap-3 pt-2 mt-auto">
            <div className="inline-flex items-center rounded-full border border-white/15 bg-white/5 px-1 py-1">
              <button
                type="button"
                aria-label="Decrease quantity"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="w-8 h-8 rounded-full flex items-center justify-center text-white/80 hover:bg-white/10"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <span className="w-8 text-center text-[14px] font-semibold text-white">
                {quantity}
              </span>
              <button
                type="button"
                aria-label="Increase quantity"
                onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                className="w-8 h-8 rounded-full flex items-center justify-center text-white/80 hover:bg-white/10"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>

            <AddToCartButton onClick={handleAdd} className="flex-1 min-w-[160px]" />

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
              className={`w-11 h-11 rounded-full flex items-center justify-center border transition-colors ${
                isWishlisted
                  ? "bg-rose-500/20 border-rose-400/50 text-rose-400"
                  : "bg-white/5 border-white/15 text-white/80 hover:text-white hover:bg-white/10"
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
          className="fixed inset-0 z-[75] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={`${product.name} details`}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => dispatch(closeQuickView())}
            className="fixed inset-0 bg-black/75 backdrop-blur-sm"
          />

          <QuickViewContent key={product.id} product={product} />
        </div>
      )}
    </AnimatePresence>
  );
};

export default QuickViewModal;
