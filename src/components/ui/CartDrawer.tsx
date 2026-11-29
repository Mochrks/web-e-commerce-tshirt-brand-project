import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus, ShoppingBag, Trash2, Truck, X } from "lucide-react";
import { FREE_SHIPPING_THRESHOLD } from "../../data";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import {
  clearCart,
  removeFromCart,
  setCartOpen,
  updateQuantity,
} from "../../store/slices/cartSlice";
import { setCheckoutOpen, showToast } from "../../store/slices/uiSlice";
import Button from "./Button";

const CartDrawer = () => {
  const dispatch = useAppDispatch();
  const { items, isOpen } = useAppSelector((state) => state.cart);

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const shippingProgress = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") dispatch(setCartOpen(false));
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, dispatch]);

  const handleCheckout = () => {
    dispatch(setCartOpen(false));
    dispatch(setCheckoutOpen(true));
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-[70] flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Shopping bag"
          data-lenis-prevent
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => dispatch(setCartOpen(false))}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm"
          />

          {/* Panel */}
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 32 }}
            className="relative z-10 w-full max-w-md bg-[#0a0c14] border-l border-white/10 h-full flex flex-col shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-white/10">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="w-5 h-5 text-secondary" />
                <h2 className="font-poppins font-semibold text-[18px] text-white">
                  Your Bag{" "}
                  <span className="text-dimWhite text-[14px] font-normal">({totalCount})</span>
                </h2>
              </div>
              <button
                type="button"
                onClick={() => dispatch(setCartOpen(false))}
                aria-label="Close shopping bag"
                className="p-2 rounded-lg text-dimWhite hover:text-white hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Free Shipping Progress */}
            <div className="px-6 py-3.5 bg-white/[0.03] border-b border-white/10">
              <div className="flex items-center gap-2 text-[13px] text-white/85 mb-2">
                <Truck className="w-4 h-4 text-secondary shrink-0" />
                {remainingForFreeShipping === 0 ? (
                  <span className="text-secondary font-medium">
                    You unlocked Free Express Shipping!
                  </span>
                ) : (
                  <span>
                    Add{" "}
                    <strong className="text-white">${remainingForFreeShipping.toFixed(0)}</strong>{" "}
                    more for Free Express Shipping
                  </span>
                )}
              </div>
              <div className="w-full h-1.5 rounded-full bg-white/10 overflow-hidden">
                <div
                  className="h-full bg-blue-gradient transition-all duration-300 rounded-full"
                  style={{ width: `${shippingProgress}%` }}
                />
              </div>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <div className="w-16 h-16 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mb-4">
                    <ShoppingBag className="w-7 h-7 text-dimWhite" />
                  </div>
                  <p className="font-poppins font-medium text-white text-[16px]">
                    Your bag is empty
                  </p>
                  <p className="text-dimWhite text-[14px] mt-1 max-w-[240px]">
                    Explore our poetic graphic tees and add your favourite drop.
                  </p>
                  <Button
                    variant="outline"
                    className="mt-6 py-2.5 px-5 text-[14px]"
                    onClick={() => dispatch(setCartOpen(false))}
                  >
                    Continue Shopping
                  </Button>
                </div>
              ) : (
                items.map((item) => (
                  <div
                    key={item.key}
                    className="flex gap-4 p-3.5 rounded-xl bg-white/[0.04] border border-white/10"
                  >
                    <div className="w-20 h-20 rounded-lg bg-black/40 p-2 flex items-center justify-center shrink-0">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-poppins font-semibold text-[15px] text-white truncate">
                          {item.name}
                        </h3>
                        <button
                          type="button"
                          onClick={() => dispatch(removeFromCart(item.key))}
                          aria-label={`Remove ${item.name}`}
                          className="text-white/50 hover:text-rose-400 transition-colors p-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary rounded"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="flex items-center gap-2 mt-1 text-[12px] text-dimWhite">
                        <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-white/5 border border-white/10">
                          <span
                            className="w-2.5 h-2.5 rounded-full border border-white/30"
                            style={{ backgroundColor: item.color.hex }}
                          />
                          {item.color.name}
                        </span>
                        <span className="px-2 py-0.5 rounded-full bg-white/5 border border-white/10">
                          Size {item.size}
                        </span>
                      </div>

                      <div className="flex items-center justify-between mt-3">
                        <div className="inline-flex items-center rounded-lg border border-white/15 bg-black/30">
                          <button
                            type="button"
                            aria-label="Decrease quantity"
                            onClick={() =>
                              dispatch(
                                updateQuantity({
                                  key: item.key,
                                  quantity: item.quantity - 1,
                                })
                              )
                            }
                            className="p-1.5 text-white/80 hover:text-white transition-colors"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="px-3 text-[13px] font-medium text-white">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            aria-label="Increase quantity"
                            onClick={() =>
                              dispatch(
                                updateQuantity({
                                  key: item.key,
                                  quantity: item.quantity + 1,
                                })
                              )
                            }
                            className="p-1.5 text-white/80 hover:text-white transition-colors"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <span className="font-poppins font-semibold text-white text-[15px]">
                          ${(item.price * item.quantity).toFixed(2)}
                        </span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="p-6 border-t border-white/10 bg-[#0d101b] space-y-4">
                <div className="space-y-1.5 text-[14px]">
                  <div className="flex justify-between text-dimWhite">
                    <span>Shipping</span>
                    <span className="text-white">
                      {remainingForFreeShipping === 0 ? "Free" : "$6.00"}
                    </span>
                  </div>
                  <div className="flex justify-between text-[16px] font-semibold text-white pt-1 border-t border-white/10">
                    <span>Subtotal</span>
                    <span>${subtotal.toFixed(2)}</span>
                  </div>
                </div>

                <Button className="w-full py-3.5" onClick={handleCheckout}>
                  Proceed to Checkout
                </Button>

                <button
                  type="button"
                  onClick={() => {
                    dispatch(clearCart());
                    dispatch(showToast({ message: "Shopping bag cleared", type: "info" }));
                  }}
                  className="w-full text-center text-[12px] text-dimWhite hover:text-rose-400 transition-colors"
                >
                  Clear Bag
                </button>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
};

export default CartDrawer;
