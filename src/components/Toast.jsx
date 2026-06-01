import { AnimatePresence, motion } from "framer-motion";

const Toast = ({ toast }) => (
  <AnimatePresence>
    {toast && (
      <motion.div
        role="status"
        aria-live="polite"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 20 }}
        className={`fixed bottom-6 right-6 z-[70] rounded-2xl border px-4 py-3 text-sm font-medium shadow-glow ${
          toast.type === "success"
            ? "border-success/60 bg-success/15 text-success"
            : "border-red-500/60 bg-red-500/15 text-red-200"
        }`}
      >
        {toast.message}
      </motion.div>
    )}
  </AnimatePresence>
);

export default Toast;
