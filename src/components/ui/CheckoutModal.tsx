import { useCallback, useEffect, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Lock, X } from "lucide-react";
import { FREE_SHIPPING_THRESHOLD } from "../../data";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { clearCart } from "../../store/slices/cartSlice";
import { setCheckoutOpen, showToast } from "../../store/slices/uiSlice";
import Button from "./Button";

interface CheckoutFormState {
  fullName: string;
  email: string;
  address: string;
  city: string;
}

const initialForm: CheckoutFormState = {
  fullName: "",
  email: "",
  address: "",
  city: "",
};

const CheckoutModal = () => {
  const dispatch = useAppDispatch();
  const isOpen = useAppSelector((state) => state.ui.isCheckoutOpen);
  const items = useAppSelector((state) => state.cart.items);

  const [form, setForm] = useState<CheckoutFormState>(initialForm);
  const [errors, setErrors] = useState<Partial<CheckoutFormState>>({});
  const [orderNumber, setOrderNumber] = useState<string | null>(null);

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = subtotal >= FREE_SHIPPING_THRESHOLD || subtotal === 0 ? 0 : 6;
  const total = subtotal + shipping;

  const handleClose = useCallback(() => {
    dispatch(setCheckoutOpen(false));
    window.setTimeout(() => {
      setOrderNumber(null);
      setErrors({});
      setForm(initialForm);
    }, 200);
  }, [dispatch]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, handleClose]);

  const validate = (): boolean => {
    const nextErrors: Partial<CheckoutFormState> = {};
    if (!form.fullName.trim()) nextErrors.fullName = "Full name is required";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = "Enter a valid email address";
    }
    if (!form.address.trim() || form.address.trim().length < 6) {
      nextErrors.address = "Enter your full shipping street address";
    }
    if (!form.city.trim()) nextErrors.city = "City is required";

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validate()) return;

    const generatedOrder = `PTC-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrderNumber(generatedOrder);
    dispatch(clearCart());
    dispatch(
      showToast({
        message: `Order ${generatedOrder} confirmed! Thank you for shopping Poetic.`,
        type: "success",
      })
    );
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-[75] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Checkout"
          data-lenis-prevent
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 bg-black/75 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 16 }}
            transition={{ duration: 0.2 }}
            className="relative z-10 w-full max-w-lg rounded-2xl bg-[#0b0e18] border border-white/15 shadow-2xl p-6 sm:p-8 max-h-[90vh] overflow-y-auto"
          >
            <button
              type="button"
              onClick={handleClose}
              aria-label="Close checkout"
              className="absolute top-4 right-4 p-2 rounded-full text-dimWhite hover:text-white hover:bg-white/10 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {orderNumber ? (
              <div className="py-6 text-center flex flex-col items-center">
                <div className="w-16 h-16 rounded-full bg-secondary/15 border border-secondary/40 flex items-center justify-center mb-4">
                  <CheckCircle2 className="w-8 h-8 text-secondary" />
                </div>
                <h2 className="font-poppins font-bold text-[24px] text-white">Order Confirmed</h2>
                <p className="text-dimWhite text-[14px] mt-2 max-w-sm">
                  Thank you, <span className="text-white">{form.fullName}</span>. Your poetic drop
                  is being prepared and a receipt was sent to{" "}
                  <span className="text-white">{form.email}</span>.
                </p>
                <div className="mt-5 px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-[13px] text-secondary font-mono">
                  Order #{orderNumber}
                </div>
                <Button className="mt-6 w-full" onClick={handleClose}>
                  Back to Store
                </Button>
              </div>
            ) : (
              <>
                <div className="flex items-center gap-2 text-secondary text-xs uppercase tracking-wider font-medium mb-1">
                  <Lock className="w-3.5 h-3.5" />
                  <span>Secure Express Checkout</span>
                </div>
                <h2 className="font-poppins font-bold text-[22px] text-white mb-5">
                  Shipping Details
                </h2>

                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  <div>
                    <label
                      htmlFor="checkout-name"
                      className="block text-[13px] text-dimWhite mb-1.5"
                    >
                      Full Name
                    </label>
                    <input
                      id="checkout-name"
                      type="text"
                      value={form.fullName}
                      onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                      placeholder="Alex Rivera"
                      className="w-full rounded-xl bg-white/5 border border-white/15 px-4 py-2.5 text-[14px] text-white placeholder:text-white/35 focus:outline-none focus:border-secondary transition-colors"
                    />
                    {errors.fullName && (
                      <p className="text-rose-400 text-[12px] mt-1">{errors.fullName}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="checkout-email"
                      className="block text-[13px] text-dimWhite mb-1.5"
                    >
                      Email Address
                    </label>
                    <input
                      id="checkout-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="alex@example.com"
                      className="w-full rounded-xl bg-white/5 border border-white/15 px-4 py-2.5 text-[14px] text-white placeholder:text-white/35 focus:outline-none focus:border-secondary transition-colors"
                    />
                    {errors.email && (
                      <p className="text-rose-400 text-[12px] mt-1">{errors.email}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="checkout-address"
                      className="block text-[13px] text-dimWhite mb-1.5"
                    >
                      Shipping Address
                    </label>
                    <input
                      id="checkout-address"
                      type="text"
                      value={form.address}
                      onChange={(e) => setForm({ ...form, address: e.target.value })}
                      placeholder="241 Poetic Avenue, Apt 4B"
                      className="w-full rounded-xl bg-white/5 border border-white/15 px-4 py-2.5 text-[14px] text-white placeholder:text-white/35 focus:outline-none focus:border-secondary transition-colors"
                    />
                    {errors.address && (
                      <p className="text-rose-400 text-[12px] mt-1">{errors.address}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="checkout-city"
                      className="block text-[13px] text-dimWhite mb-1.5"
                    >
                      City & Postal Code
                    </label>
                    <input
                      id="checkout-city"
                      type="text"
                      value={form.city}
                      onChange={(e) => setForm({ ...form, city: e.target.value })}
                      placeholder="Jakarta 10220"
                      className="w-full rounded-xl bg-white/5 border border-white/15 px-4 py-2.5 text-[14px] text-white placeholder:text-white/35 focus:outline-none focus:border-secondary transition-colors"
                    />
                    {errors.city && <p className="text-rose-400 text-[12px] mt-1">{errors.city}</p>}
                  </div>

                  {/* Summary */}
                  <div className="rounded-xl bg-white/[0.04] border border-white/10 p-4 space-y-1.5 text-[13px]">
                    <div className="flex justify-between text-dimWhite">
                      <span>Items ({items.reduce((s, i) => s + i.quantity, 0)})</span>
                      <span className="text-white">${subtotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-dimWhite">
                      <span>Shipping</span>
                      <span className="text-white">
                        {shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}
                      </span>
                    </div>
                    <div className="flex justify-between font-semibold text-[15px] text-white pt-2 border-t border-white/10">
                      <span>Total</span>
                      <span className="text-secondary">${total.toFixed(2)}</span>
                    </div>
                  </div>

                  <Button type="submit" className="w-full py-3.5" disabled={items.length === 0}>
                    Place Order (${total.toFixed(2)})
                  </Button>
                </form>
              </>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default CheckoutModal;
