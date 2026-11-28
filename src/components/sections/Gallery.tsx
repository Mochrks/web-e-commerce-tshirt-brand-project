import { motion } from "framer-motion";
import { Expand } from "lucide-react";
import { GALLERY_IMAGES } from "../../data";
import { useAppDispatch } from "../../store/hooks";
import { openLightbox } from "../../store/slices/uiSlice";
import styles from "../../styles/style";
import { fadeIn, staggerContainer, viewportConfig } from "../../utils/motion";

const Gallery = () => {
  const dispatch = useAppDispatch();

  return (
    <section id="gallery" className={`${styles.marginY} py-8 sm:py-16 relative`}>
      <motion.div
        variants={staggerContainer(0.08, 0.08)}
        initial="hidden"
        whileInView="show"
        viewport={viewportConfig}
        className="w-full flex flex-col items-center"
      >
        <motion.div variants={fadeIn("down", "tween", 0.1, 0.6)} className="text-center mb-12">
          <h2 className={`${styles.heading2} text-center`}>Gallery</h2>
          <p className={`${styles.paragraph} max-w-[540px] mx-auto mt-2`}>
            Visual stories from the Poetic studio. Select any look to view it fullscreen.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-3 gap-6 w-full max-w-[1060px] pb-6">
          {GALLERY_IMAGES.map((item, index) => {
            const isMiddleColumn = index % 3 === 1;
            return (
              <motion.button
                key={item.id}
                type="button"
                variants={fadeIn("up", "tween", 0.06 * (index % 3), 0.55)}
                onClick={() => dispatch(openLightbox(index))}
                aria-label={`View ${item.caption} fullscreen`}
                className={`group relative rounded-2xl overflow-hidden bg-white/[0.03] border border-white/10 p-3 text-left transition-all duration-300 hover:border-secondary/50 hover:-translate-y-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary ${
                  isMiddleColumn ? "sm:translate-y-6" : ""
                }`}
              >
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-black/40 flex items-center justify-center">
                  <img
                    src={item.image}
                    alt={item.alt}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105"
                  />

                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-4">
                    <span className="self-end w-9 h-9 rounded-full bg-white/15 backdrop-blur-sm text-white flex items-center justify-center border border-white/20">
                      <Expand className="w-4 h-4" aria-hidden="true" />
                    </span>
                    <div>
                      <span className="text-[11px] uppercase tracking-widest text-secondary">
                        {item.collection}
                      </span>
                      <p className="font-poppins font-semibold text-[15px] text-white">
                        {item.caption}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
};

export default Gallery;
