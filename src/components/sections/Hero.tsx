import { motion } from "framer-motion";
import { Sparkles, Star } from "lucide-react";
import { baju } from "../../assets";
import { HERO_COLORS, HERO_PRODUCT, SIZES } from "../../data";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { addToCart } from "../../store/slices/cartSlice";
import { setHeroColor, setHeroSize } from "../../store/slices/catalogSlice";
import { showToast } from "../../store/slices/uiSlice";
import styles from "../../styles/style";
import { fadeIn, staggerContainer, textVariant, viewportConfig } from "../../utils/motion";
import AddToCartButton from "../ui/AddToCartButton";
import ColorSwatches from "../ui/ColorSwatches";

const Hero = () => {
  const dispatch = useAppDispatch();
  const heroColor = useAppSelector((state) => state.catalog.heroColor);
  const heroSize = useAppSelector((state) => state.catalog.heroSize);

  const handleAddHeroToCart = () => {
    dispatch(
      addToCart({
        productId: HERO_PRODUCT.id,
        name: HERO_PRODUCT.name,
        price: HERO_PRODUCT.price,
        image: HERO_PRODUCT.image,
        color: heroColor,
        size: heroSize,
        quantity: 1,
      })
    );
    dispatch(
      showToast({
        message: `${HERO_PRODUCT.name} (${heroColor.name}, Size ${heroSize}) added to your bag`,
        type: "success",
      })
    );
  };

  return (
    <section
      id="home"
      className="relative flex md:flex-row flex-col items-center gap-12 md:gap-10 py-10 sm:py-16"
    >
      {/* Left Content Column */}
      <motion.div
        variants={staggerContainer(0.08, 0.05)}
        initial="hidden"
        whileInView="show"
        viewport={viewportConfig}
        className="flex-1 flex flex-col items-start relative z-[10] w-full"
      >
        <motion.div
          variants={textVariant(0.05)}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-secondary/10 border border-secondary/25 mb-4"
        >
          <span className="w-2 h-2 rounded-full bg-secondary animate-pulse" aria-hidden="true" />
          <span className="font-poppins font-medium text-[12px] sm:text-[13px] uppercase tracking-[0.2em] text-secondary">
            Choose product
          </span>
        </motion.div>

        <motion.p variants={textVariant(0.1)} className={`${styles.paragraph} max-w-[440px] mb-6`}>
          Choose a t-shirt that matches your personal style and complements your wardrobe.
        </motion.p>

        {/* Interactive Color Swatches */}
        <motion.div variants={fadeIn("right", "tween", 0.15, 0.55)} className="mb-5">
          <ColorSwatches
            colors={HERO_COLORS}
            selectedColor={heroColor}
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

        {/* Price + Single Page H1 */}
        <motion.div variants={textVariant(0.25)} className="flex items-baseline gap-4 flex-wrap">
          <h1 className="font-poppins font-bold text-[42px] xs:text-[52px] sm:text-[64px] text-white leading-[1.08] tracking-tight">
            {HERO_PRODUCT.name}
          </h1>
          <span className="font-poppins font-semibold text-[28px] sm:text-[34px] text-gradient">
            ${HERO_PRODUCT.price}
          </span>
        </motion.div>

        {/* Poetic Description */}
        <motion.p
          variants={textVariant(0.3)}
          className={`${styles.paragraph} max-w-[540px] mt-4 text-left`}
        >
          {HERO_PRODUCT.description}
        </motion.p>

        {/* Action CTA */}
        <motion.div
          variants={fadeIn("up", "tween", 0.35, 0.55)}
          className="flex flex-wrap items-center gap-4 mt-8"
        >
          <AddToCartButton onClick={handleAddHeroToCart} />
          <a
            href="#tshirt"
            className="font-poppins text-[14px] font-medium text-dimWhite hover:text-secondary transition-colors px-3 py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary rounded-lg"
          >
            Explore Best Sellers &rarr;
          </a>
        </motion.div>
      </motion.div>

      {/* Right Animated Product Showcase Column */}
      <motion.div
        variants={staggerContainer(0.1, 0.1)}
        initial="hidden"
        whileInView="show"
        viewport={viewportConfig}
        className="flex-1 flex justify-center items-center relative w-full min-h-[360px] sm:min-h-[480px]"
      >
        {/* Breathing Ambient Glows */}
        <motion.div
          aria-hidden="true"
          animate={{ scale: [1, 1.08, 1], opacity: [0.45, 0.65, 0.45] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute z-[0] w-[70%] h-[70%] rounded-full white__gradient"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute z-[0] w-[75%] h-[75%] -right-[15%] top-[25%] rounded-full gradient-02 opacity-40"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute z-[0] w-[80%] h-[65%] -left-[20%] -top-[15%] rounded-full gradient-07 opacity-35"
        />

        {/* Dynamic Color-Reactive Spotlight Aura */}
        <motion.div
          aria-hidden="true"
          animate={{ scale: [0.95, 1.12, 0.95], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute z-[1] w-[240px] h-[240px] sm:w-[320px] sm:h-[320px] rounded-full blur-[95px] transition-colors duration-500"
          style={{ backgroundColor: heroColor.hex }}
        />

        {/* Animated Concentric Orbital Rings */}
        <motion.div
          aria-hidden="true"
          animate={{ rotate: 360 }}
          transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
          className="pointer-events-none absolute z-[1] border border-dashed border-secondary/25 w-[260px] h-[260px] sm:w-[350px] sm:h-[350px] rounded-full"
        >
          <span className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-secondary shadow-[0_0_12px_#00f6ff]" />
        </motion.div>

        <motion.div
          aria-hidden="true"
          animate={{ rotate: -360 }}
          transition={{ duration: 42, repeat: Infinity, ease: "linear" }}
          className="pointer-events-none absolute z-[1] border border-white/10 w-[330px] h-[330px] sm:w-[445px] sm:h-[445px] rounded-full"
        >
          <span className="absolute top-1/2 -right-1.5 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-p1nk shadow-[0_0_12px_#C75AF6]" />
        </motion.div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute z-[1] border border-white/[0.06] w-[420px] h-[420px] sm:w-[535px] sm:h-[535px] rounded-full hidden xs:block"
        />

        {/* Floating Glass Badge — Top Right */}
        <motion.div
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
          className="hidden sm:flex items-center gap-2 absolute top-8 right-2 lg:right-4 z-[8] px-3.5 py-2 rounded-2xl bg-[#0d1222]/80 backdrop-blur-md border border-white/15 shadow-xl"
        >
          <Sparkles className="w-4 h-4 text-secondary" aria-hidden="true" />
          <div className="flex flex-col leading-tight">
            <span className="text-[11px] font-semibold text-white">Signature Drop</span>
            <span className="text-[10px] text-dimWhite">240 GSM Combed Cotton</span>
          </div>
        </motion.div>

        {/* Floating Glass Badge — Bottom Left */}
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
          className="hidden sm:flex items-center gap-2.5 absolute bottom-10 left-0 lg:left-2 z-[8] px-3.5 py-2 rounded-2xl bg-[#0d1222]/80 backdrop-blur-md border border-white/15 shadow-xl"
        >
          <span
            className="w-3.5 h-3.5 rounded-full border border-white/40 shrink-0 transition-colors duration-300"
            style={{ backgroundColor: heroColor.hex }}
            aria-hidden="true"
          />
          <div className="flex flex-col leading-tight">
            <span className="text-[11px] font-semibold text-white flex items-center gap-1">
              {heroColor.name}
              <Star className="w-3 h-3 text-amber-300 fill-current" aria-hidden="true" />
              <span className="text-amber-300">4.9</span>
            </span>
            <span className="text-[10px] text-dimWhite">Size {heroSize} • Ready to Ship</span>
          </div>
        </motion.div>

        {/* Continuously Floating Hero T-Shirt + Ground Shadow */}
        <motion.div
          variants={fadeIn("left", "tween", 0.2, 0.7)}
          className="relative z-[5] flex flex-col items-center"
        >
          <motion.img
            src={baju}
            alt={HERO_PRODUCT.alt}
            fetchPriority="high"
            animate={{ y: [0, -14, 0], rotate: [0, 1.4, -1.2, 0] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
            whileHover={{ scale: 1.05, rotate: 0 }}
            className="w-full max-w-[340px] sm:max-w-[440px] h-auto object-contain drop-shadow-[0_32px_45px_rgba(0,0,0,0.85)] cursor-pointer select-none"
          />
          {/* Subtle animated ground shadow synced with floating motion */}
          <motion.div
            aria-hidden="true"
            animate={{ scaleX: [1, 0.82, 1], opacity: [0.5, 0.28, 0.5] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
            className="w-44 sm:w-56 h-5 -mt-4 rounded-full bg-black/80 blur-md pointer-events-none"
          />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
