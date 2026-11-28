import { motion } from "framer-motion";
import { EXTENDED_PRODUCTS, PRODUCTS } from "../../data";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { toggleMenExpanded } from "../../store/slices/catalogSlice";
import styles from "../../styles/style";
import { fadeIn, staggerContainer, viewportConfig } from "../../utils/motion";
import Button from "../ui/Button";
import ProductCard from "../ui/ProductCard";

const MenSection = () => {
  const dispatch = useAppDispatch();
  const menExpanded = useAppSelector((state) => state.catalog.menExpanded);

  const baseMen = PRODUCTS.filter((p) => p.category === "men");
  const extraMen = EXTENDED_PRODUCTS.filter((p) => p.category === "men");
  const displayedProducts = menExpanded ? [...baseMen, ...extraMen] : baseMen;

  return (
    <section id="men" className={`${styles.marginY} py-8 sm:py-16 relative`}>
      <motion.div
        variants={staggerContainer(0.1, 0.1)}
        initial="hidden"
        whileInView="show"
        viewport={viewportConfig}
        className="w-full flex flex-col"
      >
        <div className="flex flex-col sm:items-end items-center mb-10">
          <motion.h2
            variants={fadeIn("left", "tween", 0.1, 0.6)}
            className={`${styles.heading2} sm:text-end text-center`}
          >
            Men Product.
          </motion.h2>

          <motion.p
            variants={fadeIn("up", "tween", 0.18, 0.6)}
            className={`${styles.paragraph} max-w-[760px] sm:text-end text-center mt-3`}
          >
            Our t-shirts for men are designed to be stylish and on-trend, offering a range of
            designs to suit any personal style or fashion taste. Our t-shirts for men offer great
            value for money, with high-quality materials, stylish designs, and durable construction,
            all at an affordable price.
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
          <Button onClick={() => dispatch(toggleMenExpanded())}>
            {menExpanded ? "Show Less" : "See More"}
          </Button>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default MenSection;
