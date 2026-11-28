import { ShoppingBag } from "lucide-react";

interface AddToCartButtonProps {
  onClick: () => void;
  label?: string;
  className?: string;
  disabled?: boolean;
}

const AddToCartButton = ({
  onClick,
  label = "Add to Cart",
  className = "",
  disabled = false,
}: AddToCartButtonProps) => (
  <button
    type="button"
    onClick={onClick}
    disabled={disabled}
    className={`inline-flex items-center justify-center gap-2.5 rounded-full bg-gradient-to-b from-white to-[#605955] text-white font-poppins font-semibold text-[15px] px-8 py-3 shadow-lg shadow-black/40 hover:brightness-110 active:scale-95 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2 focus-visible:ring-offset-primary disabled:opacity-50 disabled:cursor-not-allowed [text-shadow:0_1px_2px_rgba(0,0,0,0.45)] ${className}`}
  >
    <ShoppingBag className="w-4 h-4 shrink-0" aria-hidden="true" />
    <span>{label}</span>
  </button>
);

export default AddToCartButton;
