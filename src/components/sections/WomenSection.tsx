import { motion } from "framer-motion";
import { model } from "../../assets";
import { EXTENDED_PRODUCTS, PRODUCTS } from "../../data";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { toggleWomenExpanded } from "../../store/slices/catalogSlice";
import styles from "../../styles/style";
import { fadeIn, staggerContainer, viewportConfig } from "../../utils/motion";
import Button from "../ui/Button";
import ProductCard from "../ui/ProductCard";

const WomenSection = () => {
  const dispatch = useAppDispatch();
  const womenExpanded = useAppSelector((state) => state.catalog.womenExpanded);

  const baseWomen = PRODUCTS.filter((p) => p.category === "women");
  const extraWomen = EXTENDED_PRODUCTS.filter((p) => p.category === "women");
  const displayedProducts = womenExpanded ? [...baseWomen, ...extraWomen] : baseWomen;

  return (
    <section id="women" className={`${styles.marginY} py-8 sm:py-16 relative`}>
      {/* Ambient Cyan/Blue Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute z-[0] w-[85%] h-[220px] left-[7%] top-[42%] rounded-full gradient-01 opacity-25"
      />

      {/* Editorial Model Accent (tastefully framed on md+ only, non-blocking) */}
      <motion.div
        variants={fadeIn("right", "tween", 0.2, 0.7)}
        initial="hidden"
        whileInView="show"
        viewport={viewportConfig}
        aria-hidden="true"
        className="hidden lg:block pointer-events-none absolute -left-24 xl:-left-36 -bottom-12 z-[1] w-[260px] xl:w-[310px] opacity-80"
      >
        <img
          src={model}
          alt=""
          loading="lazy"
          decoding="async"
          className="w-full h-auto object-contain drop-shadow-2xl"
        />
      </motion.div>

      <motion.div
        variants={staggerContainer(0.1, 0.1)}
        initial="hidden"
        whileInView="show"
        viewport={viewportConfig}
        className="w-full flex flex-col relative z-[5]"
      >
        <div className="flex flex-col sm:items-start items-center mb-10">
          <motion.h2
            variants={fadeIn("right", "tween", 0.1, 0.6)}
            className={`${styles.heading2} sm:text-start text-center`}
          >
            Women Product.
          </motion.h2>

          <motion.p
            variants={fadeIn("up", "tween", 0.18, 0.6)}
            className={`${styles.paragraph} max-w-[760px] sm:text-start text-center mt-3`}
          >
            Our t-shirts for women are designed to be stylish and on-trend, with a range of colors,
            designs, and patterns to suit any personal style or fashion taste. Our t-shirts for
            women are built to last, with strong seams and high-quality materials that can withstand
            repeated wear and washing.
          </motion.p>
        </div>

        <motion.div
          variants={fadeIn("up", "tween", 0.22, 0.6)}
          className="grid grid-cols-1 xs:grid-cols-2 md:grid-cols-4 gap-5 sm:gap-6 w-full"
        >
          {displayedProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </motion.div>

        <motion.div
          variants={fadeIn("up", "tween", 0.25, 0.6)}
          className="flex justify-center mt-12"
        >
          <Button onClick={() => dispatch(toggleWomenExpanded())}>
            {womenExpanded ? "Show Less" : "See More"}
          </Button>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default WomenSection;
