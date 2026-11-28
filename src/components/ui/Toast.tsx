import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Info, AlertCircle, X } from "lucide-react";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { clearToast } from "../../store/slices/uiSlice";

const Toast = () => {
  const dispatch = useAppDispatch();
  const toast = useAppSelector((state) => state.ui.toast);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => {
      dispatch(clearToast());
    }, 3200);
    return () => window.clearTimeout(timer);
  }, [toast, dispatch]);

  return (
    <div
      aria-live="polite"
      className="fixed bottom-5 right-5 z-[80] pointer-events-none max-w-[calc(100vw-2.5rem)]"
    >
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.message}
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="pointer-events-auto flex items-center gap-3 px-4 py-3 rounded-xl bg-[#0e121e]/95 backdrop-blur-md border border-white/15 shadow-2xl shadow-black/60 text-white"
          >
            {toast.type === "success" && (
              <CheckCircle2 className="w-5 h-5 text-secondary shrink-0" aria-hidden="true" />
            )}
            {toast.type === "info" && (
              <Info className="w-5 h-5 text-blue-400 shrink-0" aria-hidden="true" />
            )}
            {toast.type === "error" && (
              <AlertCircle className="w-5 h-5 text-rose-400 shrink-0" aria-hidden="true" />
            )}
            <span className="font-poppins text-[13px] sm:text-[14px] leading-snug">
              {toast.message}
            </span>
            <button
              type="button"
              onClick={() => dispatch(clearToast())}
              aria-label="Dismiss notification"
              className="p-1 text-white/60 hover:text-white transition-colors rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Toast;
