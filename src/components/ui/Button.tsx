import type { ButtonHTMLAttributes, ReactNode } from "react";

type ButtonVariant = "primary" | "outline" | "ghost";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: ButtonVariant;
  className?: string;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-blue-gradient text-primary font-semibold hover:brightness-105 hover:shadow-lg hover:shadow-secondary/20",
  outline:
    "bg-transparent text-white border border-white/25 hover:border-secondary hover:text-secondary",
  ghost: "bg-white/5 text-white hover:bg-white/10",
};

const Button = ({
  children,
  variant = "primary",
  className = "",
  type = "button",
  ...rest
}: ButtonProps) => (
  <button
    type={type}
    className={`inline-flex items-center justify-center gap-2 py-3.5 px-7 font-poppins text-[15px] sm:text-[16px] rounded-[10px] transition-all duration-200 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2 focus-visible:ring-offset-primary disabled:opacity-50 disabled:cursor-not-allowed ${variantClasses[variant]} ${className}`}
    {...rest}
  >
    {children}
  </button>
);

export default Button;
