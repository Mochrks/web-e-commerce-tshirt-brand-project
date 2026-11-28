import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Heart, Menu, ShoppingBag, X } from "lucide-react";
import { navLinks } from "../../data";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { toggleCartOpen } from "../../store/slices/cartSlice";
import { setMobileMenuOpen, setWishlistOpen, toggleMobileMenu } from "../../store/slices/uiSlice";
import styles from "../../styles/style";
import { navVariants } from "../../utils/motion";

const Navbar = () => {
  const dispatch = useAppDispatch();
  const [activeId, setActiveId] = useState<string>("home");
  const cartItems = useAppSelector((state) => state.cart.items);
  const wishlistCount = useAppSelector((state) => state.catalog.wishlistIds.length);
  const isMobileMenuOpen = useAppSelector((state) => state.ui.isMobileMenuOpen);

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") dispatch(setMobileMenuOpen(false));
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isMobileMenuOpen, dispatch]);

  const handleNavClick = (id: string) => {
    setActiveId(id);
    dispatch(setMobileMenuOpen(false));
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-primary/85 backdrop-blur-md border-b border-white/[0.06]">
      <div className={`${styles.paddingX} ${styles.flexCenter}`}>
        <div className={styles.boxWidth}>
          <motion.nav
            variants={navVariants}
            initial="hidden"
            animate="show"
            aria-label="Primary navigation"
            className="w-full flex py-4 sm:py-5 justify-between items-center relative"
          >
            {/* Brand */}
            <a
              href="#home"
              onClick={() => handleNavClick("home")}
              className="font-poppins font-semibold text-[22px] tracking-tight text-white hover:text-secondary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary rounded-md px-1"
            >
              Mochrks
              <span className="text-secondary">.</span>
            </a>

            {/* Desktop Nav Links */}
            <ul className="list-none sm:flex hidden justify-center items-center gap-8 lg:gap-10">
              {navLinks.map((nav) => {
                const isActive = activeId === nav.id;
                return (
                  <li key={nav.id}>
                    <a
                      href={`#${nav.id}`}
                      onClick={() => handleNavClick(nav.id)}
                      className={`font-poppins text-[15px] transition-colors relative py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary rounded ${
                        isActive ? "text-white font-medium" : "text-dimWhite hover:text-white"
                      }`}
                    >
                      {nav.title}
                      {isActive && (
                        <span className="absolute left-0 right-0 -bottom-0.5 h-[2px] bg-secondary rounded-full" />
                      )}
                    </a>
                  </li>
                );
              })}
            </ul>

            {/* Right Actions: Wishlist, Cart, Mobile Toggle */}
            <div className="flex items-center gap-2 sm:gap-3">
              <button
                type="button"
                onClick={() => {
                  dispatch(setMobileMenuOpen(false));
                  dispatch(setWishlistOpen(true));
                }}
                aria-label={`Open wishlist (${wishlistCount} saved items)`}
                className="relative p-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-white/90 hover:text-rose-400 hover:border-rose-400/40 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
              >
                <Heart className="w-5 h-5" aria-hidden="true" />
                {wishlistCount > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 min-w-[20px] h-5 px-1 rounded-full bg-rose-500 text-white text-[11px] font-semibold flex items-center justify-center">
                    {wishlistCount}
                  </span>
                )}
              </button>

              <button
                type="button"
                onClick={() => {
                  dispatch(setMobileMenuOpen(false));
                  dispatch(toggleCartOpen());
                }}
                aria-label={`Open shopping bag (${cartCount} items)`}
                className="relative p-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-white/90 hover:text-secondary hover:border-secondary/40 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
              >
                <ShoppingBag className="w-5 h-5" aria-hidden="true" />
                {cartCount > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 min-w-[20px] h-5 px-1 rounded-full bg-secondary text-primary text-[11px] font-bold flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </button>

              {/* Mobile Menu Button */}
              <button
                type="button"
                onClick={() => dispatch(toggleMobileMenu())}
                aria-label={isMobileMenuOpen ? "Close menu" : "Open navigation menu"}
                aria-expanded={isMobileMenuOpen}
                className="sm:hidden p-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-white hover:border-secondary/40 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
              >
                {isMobileMenuOpen ? (
                  <X className="w-5 h-5" aria-hidden="true" />
                ) : (
                  <Menu className="w-5 h-5" aria-hidden="true" />
                )}
              </button>
            </div>

            {/* Mobile Dropdown Menu */}
            {isMobileMenuOpen && (
              <div className="sm:hidden absolute top-[calc(100%+12px)] right-0 left-0 z-50 p-5 rounded-2xl bg-[#0b0e18]/95 backdrop-blur-xl border border-white/15 shadow-2xl shadow-black/80 sidebar">
                <ul className="list-none flex flex-col gap-2">
                  {navLinks.map((nav) => {
                    const isActive = activeId === nav.id;
                    return (
                      <li key={nav.id}>
                        <a
                          href={`#${nav.id}`}
                          onClick={() => handleNavClick(nav.id)}
                          className={`block w-full px-4 py-3 rounded-xl font-poppins text-[16px] transition-colors ${
                            isActive
                              ? "bg-secondary/15 text-secondary font-semibold border border-secondary/30"
                              : "text-white/90 hover:bg-white/5 hover:text-white"
                          }`}
                        >
                          {nav.title}
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}
          </motion.nav>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
