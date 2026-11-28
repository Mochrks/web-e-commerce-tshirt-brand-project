import { motion } from "framer-motion";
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
      className="relative flex md:flex-row flex-col items-center gap-10 md:gap-8 py-10 sm:py-16"
    >
      {/* Left Content Column */}
      <motion.div
        variants={staggerContainer(0.08, 0.05)}
        initial="hidden"
        whileInView="show"
        viewport={viewportConfig}
        className="flex-1 flex flex-col items-start relative z-[10] w-full"
      >
        <motion.p
          variants={textVariant(0.05)}
          className="font-poppins font-medium text-[14px] sm:text-[16px] uppercase tracking-[0.22em] text-secondary mb-2"
        >
          Choose product
        </motion.p>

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
          <h1 className="font-poppins font-bold text-[40px] xs:text-[50px] sm:text-[60px] text-white leading-[1.1] tracking-tight">
            {HERO_PRODUCT.name}
          </h1>
          <span className="font-poppins font-semibold text-[26px] sm:text-[32px] text-gradient">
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

      {/* Right Product Showcase Column */}
      <motion.div
        variants={staggerContainer(0.1, 0.1)}
        initial="hidden"
        whileInView="show"
        viewport={viewportConfig}
        className="flex-1 flex justify-center items-center relative w-full min-h-[320px] sm:min-h-[440px]"
      >
        {/* Ambient Glows */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute z-[0] w-[70%] h-[70%] rounded-full white__gradient opacity-55"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute z-[0] w-[75%] h-[75%] -right-[15%] top-[25%] rounded-full gradient-02 opacity-40"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute z-[0] w-[80%] h-[65%] -left-[20%] -top-[15%] rounded-full gradient-07 opacity-35"
        />
        {/* Dynamic subtle color tint matching selected swatch */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute z-[1] w-[220px] h-[220px] sm:w-[280px] sm:h-[280px] rounded-full blur-[90px] opacity-30 transition-colors duration-500"
          style={{ backgroundColor: heroColor.hex }}
        />

        {/* Decorative Concentric Circles */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute z-[1] border border-gray-300/10 w-[260px] h-[260px] sm:w-[340px] sm:h-[340px] rounded-full"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute z-[1] border border-gray-300/10 w-[340px] h-[340px] sm:w-[440px] sm:h-[440px] rounded-full"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute z-[1] border border-gray-300/[0.06] w-[420px] h-[420px] sm:w-[540px] sm:h-[540px] rounded-full hidden xs:block"
        />

        <motion.img
          variants={fadeIn("left", "tween", 0.2, 0.7)}
          src={baju}
          alt={HERO_PRODUCT.alt}
          fetchPriority="high"
          className="w-full max-w-[360px] sm:max-w-[460px] h-auto object-contain relative z-[5] drop-shadow-[0_28px_40px_rgba(0,0,0,0.75)]"
        />
      </motion.div>
    </section>
  );
};

export default Hero;
