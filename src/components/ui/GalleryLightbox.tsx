import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { GALLERY_IMAGES } from "../../data";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { closeLightbox, setLightboxIndex } from "../../store/slices/uiSlice";

const GalleryLightbox = () => {
  const dispatch = useAppDispatch();
  const lightboxIndex = useAppSelector((state) => state.ui.lightboxIndex);

  const total = GALLERY_IMAGES.length;
  const activeItem = lightboxIndex !== null ? GALLERY_IMAGES[lightboxIndex] : null;

  const handlePrev = () => {
    if (lightboxIndex === null) return;
    dispatch(setLightboxIndex((lightboxIndex - 1 + total) % total));
  };

  const handleNext = () => {
    if (lightboxIndex === null) return;
    dispatch(setLightboxIndex((lightboxIndex + 1) % total));
  };

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") dispatch(closeLightbox());
      if (e.key === "ArrowLeft") {
        dispatch(setLightboxIndex((lightboxIndex - 1 + total) % total));
      }
      if (e.key === "ArrowRight") {
        dispatch(setLightboxIndex((lightboxIndex + 1) % total));
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxIndex, total, dispatch]);

  return (
    <AnimatePresence>
      {activeItem && lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.caption}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => dispatch(closeLightbox())}
            className="fixed inset-0 bg-black/90 backdrop-blur-md"
          />

          {/* Top Bar */}
          <div className="fixed top-4 left-4 right-4 z-20 flex items-center justify-between max-w-5xl mx-auto">
            <span className="px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-[13px] font-medium text-white">
              {lightboxIndex + 1} / {total}
            </span>
            <button
              type="button"
              onClick={() => dispatch(closeLightbox())}
              aria-label="Close gallery lightbox"
              className="p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/15 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Prev Button */}
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous image"
            className="fixed left-3 sm:left-6 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-white flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          {/* Image Stage */}
          <motion.figure
            key={activeItem.id}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className="relative z-10 flex flex-col items-center max-w-3xl w-full"
          >
            <img
              src={activeItem.image}
              alt={activeItem.alt}
              className="max-h-[72vh] w-auto object-contain rounded-2xl shadow-2xl"
            />
            <figcaption className="mt-4 text-center">
              <span className="text-[11px] uppercase tracking-[0.2em] text-secondary">
                {activeItem.collection}
              </span>
              <p className="font-poppins font-semibold text-[18px] text-white mt-0.5">
                {activeItem.caption}
              </p>
            </figcaption>
          </motion.figure>

          {/* Next Button */}
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next image"
            className="fixed right-3 sm:right-6 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-white flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
      )}
    </AnimatePresence>
  );
};

export default GalleryLightbox;
