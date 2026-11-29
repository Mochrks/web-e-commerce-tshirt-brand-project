import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Heart, ShoppingBag, Trash2, X } from "lucide-react";
import { ALL_PRODUCTS } from "../../data";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { addToCart } from "../../store/slices/cartSlice";
import { toggleWishlist } from "../../store/slices/catalogSlice";
import { openQuickView, setWishlistOpen, showToast } from "../../store/slices/uiSlice";
import Button from "./Button";

const WishlistDrawer = () => {
  const dispatch = useAppDispatch();
  const isOpen = useAppSelector((state) => state.ui.isWishlistOpen);
  const wishlistIds = useAppSelector((state) => state.catalog.wishlistIds);

  const wishlistProducts = ALL_PRODUCTS.filter((p) => wishlistIds.includes(p.id));

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") dispatch(setWishlistOpen(false));
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, dispatch]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-[70] flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Saved wishlist"
          data-lenis-prevent
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => dispatch(setWishlistOpen(false))}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm"
          />

          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 32 }}
            className="relative z-10 w-full max-w-md bg-[#0a0c14] border-l border-white/10 h-full flex flex-col shadow-2xl"
          >
            <div className="flex items-center justify-between px-6 py-5 border-b border-white/10">
              <div className="flex items-center gap-2.5">
                <Heart className="w-5 h-5 text-rose-400 fill-rose-400" />
                <h2 className="font-poppins font-semibold text-[18px] text-white">
                  Wishlist{" "}
                  <span className="text-dimWhite text-[14px] font-normal">
                    ({wishlistProducts.length})
                  </span>
                </h2>
              </div>
              <button
                type="button"
                onClick={() => dispatch(setWishlistOpen(false))}
                aria-label="Close wishlist"
                className="p-2 rounded-lg text-dimWhite hover:text-white hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
              {wishlistProducts.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <div className="w-16 h-16 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mb-4">
                    <Heart className="w-7 h-7 text-dimWhite" />
                  </div>
                  <p className="font-poppins font-medium text-white text-[16px]">
                    No saved tees yet
                  </p>
                  <p className="text-dimWhite text-[14px] mt-1 max-w-[240px]">
                    Tap the heart icon on any shirt to save it here for later.
                  </p>
                  <Button
                    variant="outline"
                    className="mt-6 py-2.5 px-5 text-[14px]"
                    onClick={() => dispatch(setWishlistOpen(false))}
                  >
                    Explore Collection
                  </Button>
                </div>
              ) : (
                wishlistProducts.map((product) => (
                  <div
                    key={product.id}
                    className="flex gap-4 p-3.5 rounded-xl bg-white/[0.04] border border-white/10"
                  >
                    <button
                      type="button"
                      onClick={() => {
                        dispatch(setWishlistOpen(false));
                        dispatch(openQuickView(product.id));
                      }}
                      className="w-20 h-20 rounded-lg bg-black/40 p-2 flex items-center justify-center shrink-0 hover:bg-black/60 transition-colors"
                    >
                      <img
                        src={product.image}
                        alt={product.alt}
                        className="w-full h-full object-contain"
                      />
                    </button>

                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h3 className="font-poppins font-semibold text-[15px] text-white truncate">
                            {product.name}
                          </h3>
                          <span className="text-[14px] font-medium text-secondary">
                            ${product.price}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            dispatch(toggleWishlist(product.id));
                            dispatch(
                              showToast({
                                message: `Removed ${product.name} from wishlist`,
                                type: "info",
                              })
                            );
                          }}
                          aria-label={`Remove ${product.name} from wishlist`}
                          className="text-white/50 hover:text-rose-400 transition-colors p-1"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => {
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
                          dispatch(toggleWishlist(product.id));
                          dispatch(
                            showToast({
                              message: `Moved ${product.name} to your bag`,
                              type: "success",
                            })
                          );
                        }}
                        className="mt-3 inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg text-[12px] font-semibold text-primary bg-blue-gradient hover:brightness-105 active:scale-95 transition-all"
                      >
                        <ShoppingBag className="w-3.5 h-3.5" />
                        <span>Move to Bag</span>
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
};

export default WishlistDrawer;
