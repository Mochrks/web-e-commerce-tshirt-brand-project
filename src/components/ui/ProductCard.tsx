import { Eye, Heart, ShoppingBag } from "lucide-react";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { addToCart } from "../../store/slices/cartSlice";
import { toggleWishlist } from "../../store/slices/catalogSlice";
import { openQuickView, showToast } from "../../store/slices/uiSlice";
import type { Product } from "../../types";

interface ProductCardProps {
  product: Product;
  surface?: "dark" | "glass";
}

const ProductCard = ({ product, surface = "dark" }: ProductCardProps) => {
  const dispatch = useAppDispatch();
  const isWishlisted = useAppSelector((state) => state.catalog.wishlistIds.includes(product.id));

  const handleQuickAdd = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    dispatch(
      addToCart({
        productId: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        color: product.colors[0],
        size: "M",
        quantity: 1,
      })
    );
    dispatch(
      showToast({
        message: `${product.name} (M) added to your bag`,
        type: "success",
      })
    );
  };

  const handleWishlist = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    dispatch(toggleWishlist(product.id));
    dispatch(
      showToast({
        message: isWishlisted
          ? `Removed ${product.name} from wishlist`
          : `Saved ${product.name} to wishlist`,
        type: "info",
      })
    );
  };

  const handleOpenQuickView = () => {
    dispatch(openQuickView(product.id));
  };

  const cardSurface =
    surface === "glass"
      ? "bg-black/25 backdrop-blur-sm border-white/20 hover:bg-black/35 hover:border-white/40"
      : "bg-white/[0.04] border-white/10 hover:bg-white/[0.07] hover:border-secondary/40";

  return (
    <article
      className={`group relative flex flex-col rounded-2xl border p-4 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-black/40 ${cardSurface}`}
    >
      {/* Top Row: Badge + Wishlist */}
      <div className="flex items-center justify-between gap-2 mb-2 min-h-[28px]">
        {product.badge ? (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-medium tracking-wide bg-white/15 text-white border border-white/15">
            {product.badge}
          </span>
        ) : (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-medium capitalize text-white/75 bg-white/10">
            {product.category}
          </span>
        )}

        <button
          type="button"
          onClick={handleWishlist}
          aria-label={
            isWishlisted
              ? `Remove ${product.name} from wishlist`
              : `Add ${product.name} to wishlist`
          }
          className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary ${
            isWishlisted
              ? "bg-rose-500/20 text-rose-400 border border-rose-400/40"
              : "bg-black/30 text-white/80 hover:text-white hover:bg-black/50 border border-white/10"
          }`}
        >
          <Heart className={`w-4 h-4 ${isWishlisted ? "fill-current" : ""}`} aria-hidden="true" />
        </button>
      </div>

      {/* Product Image */}
      <button
        type="button"
        onClick={handleOpenQuickView}
        aria-label={`Quick view ${product.name}`}
        className="relative aspect-[4/5] w-full flex items-center justify-center overflow-hidden rounded-xl mb-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
      >
        <img
          src={product.image}
          alt={product.alt}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105"
        />
      </button>

      {/* Product Meta */}
      <div className="mt-auto flex flex-col gap-3">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <h3 className="font-poppins font-semibold text-[16px] text-white truncate">
              {product.name}
            </h3>
            <p className="text-[12px] text-white/70 capitalize">
              {product.category}&apos;s Graphic Tee
            </p>
          </div>
          <div className="text-right shrink-0">
            <span className="font-poppins font-semibold text-[16px] text-white">
              ${product.price}
            </span>
            {product.originalPrice && (
              <span className="block text-[11px] text-white/50 line-through">
                ${product.originalPrice}
              </span>
            )}
          </div>
        </div>

        {/* Action Buttons — equal height & width */}
        <div className="grid grid-cols-2 gap-2 pt-1">
          <button
            type="button"
            onClick={handleOpenQuickView}
            className="inline-flex items-center justify-center gap-1.5 h-10 px-2.5 rounded-lg text-[12px] font-medium text-white bg-white/10 hover:bg-white/20 border border-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
          >
            <Eye className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Quick View</span>
          </button>
          <button
            type="button"
            onClick={handleQuickAdd}
            className="inline-flex items-center justify-center gap-1.5 h-10 px-2.5 rounded-lg text-[12px] font-semibold text-primary bg-blue-gradient border border-transparent hover:brightness-105 active:scale-95 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <ShoppingBag className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Add</span>
          </button>
        </div>
      </div>
    </article>
  );
};

export default ProductCard;
