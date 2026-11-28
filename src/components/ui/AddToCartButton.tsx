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
    className={`group relative isolate overflow-hidden inline-flex items-center justify-center gap-2.5 rounded-full bg-gradient-to-b from-white via-zinc-200 to-[#605955] text-[#0b0e18] font-poppins font-semibold text-[15px] px-8 py-3.5 shadow-lg shadow-black/40 transition-all duration-300 ease-out hover:-translate-y-0.5 hover:shadow-[0_0_28px_rgba(0,246,255,0.5)] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2 focus-visible:ring-offset-primary disabled:opacity-50 disabled:cursor-not-allowed ${className}`}
  >
    {/* Animated vibrant color sweep on hover */}
    <span
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-r from-[#00f6ff] via-[#38bdf8] to-[#C75AF6]"
    />

    {/* Diagonal light sheen sweep on hover */}
    <span
      aria-hidden="true"
      className="pointer-events-none absolute inset-y-0 -left-full w-2/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/45 to-transparent transition-all duration-700 ease-out group-hover:left-[130%]"
    />

    <ShoppingBag
      className="w-4 h-4 shrink-0 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-12 group-hover:text-primary"
      aria-hidden="true"
    />
    <span className="relative z-10 transition-colors duration-300 group-hover:text-primary">
      {label}
    </span>
  </button>
);

export default AddToCartButton;
