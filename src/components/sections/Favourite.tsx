import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { FAVOURITE_LOOKS } from "../../data";
import { useAppDispatch } from "../../store/hooks";
import { openQuickView } from "../../store/slices/uiSlice";
import styles from "../../styles/style";
import { fadeIn, staggerContainer, viewportConfig } from "../../utils/motion";

const Favourite = () => {
  const dispatch = useAppDispatch();

  return (
    <section id="favourite" className={`${styles.flexCenter} ${styles.marginY} py-8 sm:py-16`}>
      <motion.div
        variants={staggerContainer(0.1, 0.1)}
        initial="hidden"
        whileInView="show"
        viewport={viewportConfig}
        className="w-full flex flex-col items-center"
      >
        <motion.h2
          variants={fadeIn("down", "tween", 0.1, 0.6)}
          className={`${styles.heading2} text-center max-w-[720px]`}
        >
          Looking for your favourite t-shirt?
        </motion.h2>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 md:gap-8 w-full max-w-[1040px] mt-10 sm:mt-14 items-start">
          {FAVOURITE_LOOKS.map((look, index) => {
            const direction = index === 0 ? "right" : index === 1 ? "up" : "left";
            return (
              <motion.button
                key={look.id}
                type="button"
                variants={fadeIn(direction, "tween", 0.12 * (index + 1), 0.6)}
                onClick={() => dispatch(openQuickView(look.linkedProductId))}
                className={`group relative flex flex-col items-center rounded-2xl overflow-hidden bg-white/[0.03] border border-white/10 p-4 text-left transition-all duration-300 hover:border-secondary/40 hover:-translate-y-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary ${
                  index === 1 ? "sm:mt-12" : ""
                }`}
              >
                <div className="w-full aspect-[4/5] overflow-hidden rounded-xl bg-black/40 flex items-center justify-center">
                  <img
                    src={look.image}
                    alt={look.alt}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="w-full flex items-center justify-between mt-4 px-1">
                  <div>
                    <p className="text-[11px] uppercase tracking-widest text-secondary">
                      {look.subtitle}
                    </p>
                    <h3 className="font-poppins font-semibold text-[16px] text-white">
                      {look.title}
                    </h3>
                  </div>
                  <span className="w-9 h-9 rounded-full bg-white/10 group-hover:bg-blue-gradient group-hover:text-primary text-white flex items-center justify-center transition-all">
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </span>
                </div>
              </motion.button>
            );
          })}
        </div>

        <motion.p
          variants={fadeIn("up", "tween", 0.25, 0.6)}
          className={`${styles.paragraph} max-w-[700px] mt-10 sm:mt-12 text-center`}
        >
          Look for a design that is unique and original, reflecting your individuality and
          personality. Choose a design that can be worn with a variety of outfits and in a range of
          settings, whether it&apos;s for casual wear or a special occasion.
        </motion.p>
      </motion.div>
    </section>
  );
};

export default Favourite;
