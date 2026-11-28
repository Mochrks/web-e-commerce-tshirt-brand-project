import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Sparkles } from "lucide-react";
import { PRODUCTS } from "../../data";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { setActiveCategory, setBestSellerPage } from "../../store/slices/catalogSlice";
import styles from "../../styles/style";
import type { ProductCategory } from "../../types";
import { fadeIn, viewportConfig } from "../../utils/motion";
import ProductCard from "../ui/ProductCard";

const CATEGORY_TABS: { id: ProductCategory; label: string }[] = [
  { id: "all", label: "All" },
  { id: "men", label: "Men" },
  { id: "women", label: "Women" },
];

const ITEMS_PER_PAGE = 4;

const BestSellers = () => {
  const dispatch = useAppDispatch();
  const activeCategory = useAppSelector((state) => state.catalog.activeCategory);
  const bestSellerPage = useAppSelector((state) => state.catalog.bestSellerPage);

  const filteredProducts =
    activeCategory === "all"
      ? PRODUCTS
      : PRODUCTS.filter((item) => item.category === activeCategory);

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / ITEMS_PER_PAGE));
  const safePage = bestSellerPage >= totalPages ? 0 : bestSellerPage;
  const visibleProducts = filteredProducts.slice(
    safePage * ITEMS_PER_PAGE,
    safePage * ITEMS_PER_PAGE + ITEMS_PER_PAGE
  );

  const handlePrev = () => {
    const prev = ((safePage - 1 + totalPages) % totalPages) as 0 | 1;
    dispatch(setBestSellerPage(prev));
  };

  const handleNext = () => {
    const next = ((safePage + 1) % totalPages) as 0 | 1;
    dispatch(setBestSellerPage(next));
  };

  return (
    <motion.section
      id="tshirt"
      variants={fadeIn("up", "tween", 0.1, 0.65)}
      initial="hidden"
      whileInView="show"
      viewport={viewportConfig}
      className={`${styles.marginY} ${styles.padding} bg-white-gradient rounded-[24px] box-shadow relative overflow-hidden`}
    >
      <div className="flex flex-col w-full">
        {/* Header + Category Filter Pills */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-5 mb-8">
          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-xl bg-white/15 border border-white/25 flex items-center justify-center shrink-0">
              <Sparkles className="w-5 h-5 text-white" aria-hidden="true" />
            </div>
            <div>
              <h2 className="font-poppins font-semibold xs:text-[34px] sm:text-[42px] text-[24px] text-white leading-tight">
                Our best seller product
              </h2>
              <p className="text-[13px] sm:text-[14px] text-white/80 mt-0.5">
                Curated graphic drops loved by our poetic community
              </p>
            </div>
          </div>

          <div
            role="tablist"
            aria-label="Filter best sellers by category"
            className="inline-flex items-center gap-1.5 p-1.5 rounded-full bg-black/25 backdrop-blur-sm border border-white/20 self-start md:self-auto"
          >
            {CATEGORY_TABS.map((tab) => {
              const isSelected = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => dispatch(setActiveCategory(tab.id))}
                  className={`px-4 py-1.5 rounded-full font-poppins text-[13px] font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                    isSelected
                      ? "bg-white text-[#005575] shadow-md"
                      : "text-white/85 hover:text-white hover:bg-white/10"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 xs:grid-cols-2 md:grid-cols-4 gap-5 sm:gap-6">
          {visibleProducts.map((product) => (
            <ProductCard key={product.id} product={product} surface="glass" />
          ))}
        </div>

        {/* Interactive Carousel Pagination Controls */}
        <div className="flex items-center justify-between mt-8 pt-4 border-t border-white/15">
          <button
            type="button"
            onClick={handlePrev}
            disabled={totalPages <= 1}
            aria-label="Previous best seller page"
            className="w-11 h-11 rounded-full bg-black/25 hover:bg-black/45 border border-white/25 text-white flex items-center justify-center transition-all active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <ChevronLeft className="w-5 h-5" aria-hidden="true" />
          </button>

          <div className="flex items-center gap-2.5" role="group" aria-label="Best seller pages">
            {Array.from({ length: totalPages }).map((_, idx) => {
              const isCurrent = idx === safePage;
              return (
                <button
                  key={idx}
                  type="button"
                  aria-label={`Go to page ${idx + 1}`}
                  aria-current={isCurrent ? "page" : undefined}
                  onClick={() => dispatch(setBestSellerPage(idx as 0 | 1))}
                  className={`h-2.5 rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                    isCurrent ? "w-8 bg-white" : "w-2.5 bg-white/40 hover:bg-white/70"
                  }`}
                />
              );
            })}
          </div>

          <button
            type="button"
            onClick={handleNext}
            disabled={totalPages <= 1}
            aria-label="Next best seller page"
            className="w-11 h-11 rounded-full bg-black/25 hover:bg-black/45 border border-white/25 text-white flex items-center justify-center transition-all active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <ChevronRight className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </motion.section>
  );
};

export default BestSellers;
