import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";
import { HERO_PRODUCT, PRODUCTS, SIZES } from "../../data";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { addToCart } from "../../store/slices/cartSlice";
import { setHeroColor, setHeroSize } from "../../store/slices/catalogSlice";
import { showToast } from "../../store/slices/uiSlice";
import styles from "../../styles/style";
import { fadeIn, staggerContainer, textVariant, viewportConfig } from "../../utils/motion";
import AddToCartButton from "../ui/AddToCartButton";
import ColorSwatches from "../ui/ColorSwatches";
import HeroDesignPreview from "../ui/HeroDesignPreview";

const HERO_DESIGNS = [HERO_PRODUCT, ...PRODUCTS];

const Hero = () => {
  const dispatch = useAppDispatch();
  const heroColor = useAppSelector((state) => state.catalog.heroColor);
  const heroSize = useAppSelector((state) => state.catalog.heroSize);
  const [designIndex, setDesignIndex] = useState(0);

  const currentProduct = HERO_DESIGNS[designIndex];
  const activeColor = currentProduct.colors.some((c) => c.id === heroColor.id)
    ? heroColor
    : currentProduct.colors[0];

  const selectDesign = (nextIndex: number) => {
    const wrapped = (nextIndex + HERO_DESIGNS.length) % HERO_DESIGNS.length;
    setDesignIndex(wrapped);
    const nextProduct = HERO_DESIGNS[wrapped];
    if (!nextProduct.colors.some((c) => c.id === heroColor.id)) {
      dispatch(setHeroColor(nextProduct.colors[0]));
    }
  };

  const handleAddHeroToCart = () => {
    dispatch(
      addToCart({
        productId: currentProduct.id,
        name: currentProduct.name,
        price: currentProduct.price,
        image: currentProduct.image,
        color: activeColor,
        size: heroSize,
        quantity: 1,
      })
    );
    dispatch(
      showToast({
        message: `${currentProduct.name} (${activeColor.name}, Size ${heroSize}) added to your bag`,
        type: "success",
      })
    );
  };

  return (
    <section
      id="home"
      className="relative flex md:flex-row flex-col items-center justify-between gap-10 lg:gap-14 py-8 sm:py-14"
    >
      {/* Left Content Column */}
      <motion.div
        variants={staggerContainer(0.08, 0.05)}
        initial="hidden"
        whileInView="show"
        viewport={viewportConfig}
        className="w-full md:w-[48%] flex flex-col items-start relative z-[10]"
      >
        <motion.p
          variants={textVariant(0.05)}
          className="font-poppins font-medium text-[13px] sm:text-[14px] uppercase tracking-[0.22em] text-secondary mb-2"
        >
          Choose product
        </motion.p>

        <motion.p variants={textVariant(0.1)} className={`${styles.paragraph} max-w-[440px] mb-6`}>
          Choose a t-shirt that matches your personal style and complements your wardrobe.
        </motion.p>

        {/* Interactive Color Swatches */}
        <motion.div variants={fadeIn("right", "tween", 0.15, 0.55)} className="mb-5">
          <ColorSwatches
            colors={currentProduct.colors}
            selectedColor={activeColor}
            onSelect={(color) => dispatch(setHeroColor(color))}
          />
        </motion.div>

        {/* Compact Size Selector */}
        <motion.div
          variants={fadeIn("right", "tween", 0.2, 0.55)}
          className="flex items-center gap-2.5 mb-7"
          role="radiogroup"
          aria-label="Select shirt size"
        >
          <span className="font-poppins text-xs text-dimWhite mr-1">Size:</span>
          {SIZES.map((size) => {
            const isSelected = heroSize === size;
            return (
              <button
                key={size}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => dispatch(setHeroSize(size))}
                className={`min-w-[38px] h-9 px-2.5 rounded-lg font-poppins text-[13px] font-medium border transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary ${
                  isSelected
                    ? "bg-secondary/20 border-secondary text-white shadow-sm shadow-secondary/20"
                    : "bg-white/[0.04] border-white/15 text-dimWhite hover:text-white hover:border-white/35"
                }`}
              >
                {size}
              </button>
            );
          })}
        </motion.div>

        {/* Price + Single Page H1 + Poetic Description (Fade Transition on Design Change) */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentProduct.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="w-full"
          >
            <div className="flex items-baseline gap-4 flex-wrap">
              <h1 className="font-poppins font-bold text-[42px] xs:text-[52px] sm:text-[62px] text-white leading-[1.08] tracking-tight">
                {currentProduct.name}
              </h1>
              <span className="font-poppins font-semibold text-[28px] sm:text-[34px] text-gradient">
                ${currentProduct.price}
              </span>
            </div>

            <p className={`${styles.paragraph} max-w-[520px] mt-4 text-left`}>
              {currentProduct.description}
            </p>
          </motion.div>
        </AnimatePresence>

        {/* Action CTA */}
        <motion.div
          variants={fadeIn("up", "tween", 0.35, 0.55)}
          className="flex flex-wrap items-center gap-5 mt-8"
        >
          <AddToCartButton onClick={handleAddHeroToCart} />
          <a
            href="#tshirt"
            className="font-poppins text-[14px] font-medium text-dimWhite hover:text-secondary transition-colors px-2 py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary rounded-lg"
          >
            Explore Best Sellers &rarr;
          </a>
        </motion.div>
      </motion.div>

      {/* Right Product Showcase Column — Dynamic Color-Tinted 3D T-Shirt & Design Switcher */}
      <div className="w-full md:w-[52%] flex flex-col justify-center items-center relative min-h-[400px] sm:min-h-[520px]">
        {/* Subtle Ambient Glows */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute z-[0] w-[70%] h-[70%] rounded-full white__gradient opacity-45"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute z-[0] w-[75%] h-[75%] -right-[15%] top-[20%] rounded-full gradient-02 opacity-35"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute z-[1] w-[260px] h-[260px] sm:w-[340px] sm:h-[340px] rounded-full blur-[95px] opacity-25 transition-colors duration-500"
          style={{ backgroundColor: activeColor.hex }}
        />

        {/* Static Concentric Circles */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute z-[1] border border-gray-300/10 w-[280px] h-[280px] sm:w-[390px] sm:h-[390px] rounded-full"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute z-[1] border border-gray-300/10 w-[360px] h-[360px] sm:w-[490px] sm:h-[490px] rounded-full"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute z-[1] border border-gray-300/[0.06] w-[440px] h-[440px] sm:w-[590px] sm:h-[590px] rounded-full hidden xs:block"
        />

        {/* Showcase with Left / Right Controls & Fade Animation */}
        <div className="relative z-[5] w-full flex items-center justify-center">
          <button
            type="button"
            onClick={() => selectDesign(designIndex - 1)}
            aria-label="Previous design"
            className="absolute left-0 sm:left-2 z-[15] w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white/[0.06] hover:bg-secondary/20 border border-white/15 hover:border-secondary text-white flex items-center justify-center backdrop-blur-md transition-all duration-200 hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" aria-hidden="true" />
          </button>

          <AnimatePresence mode="wait">
            <motion.div
              key={currentProduct.id}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.35, ease: "easeInOut" }}
              className="w-full flex justify-center items-center px-10 sm:px-12"
            >
              <HeroDesignPreview product={currentProduct} color={activeColor} />
            </motion.div>
          </AnimatePresence>

          <button
            type="button"
            onClick={() => selectDesign(designIndex + 1)}
            aria-label="Next design"
            className="absolute right-0 sm:right-2 z-[15] w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white/[0.06] hover:bg-secondary/20 border border-white/15 hover:border-secondary text-white flex items-center justify-center backdrop-blur-md transition-all duration-200 hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Design Pagination Dots */}
        <div className="relative z-[10] flex items-center gap-2 mt-4">
          {HERO_DESIGNS.map((design, idx) => {
            const isActive = idx === designIndex;
            return (
              <button
                key={design.id}
                type="button"
                onClick={() => selectDesign(idx)}
                aria-label={`Select ${design.name} design`}
                aria-current={isActive ? "true" : undefined}
                className={`h-2 rounded-full transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary ${
                  isActive ? "w-6 bg-secondary" : "w-2 bg-white/25 hover:bg-white/50"
                }`}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Hero;
