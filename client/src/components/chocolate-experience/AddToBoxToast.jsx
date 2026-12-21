import { AnimatePresence, motion } from "framer-motion";

function AddToBoxToast({ toast }) {
  return (
    <div className="ce-toast-wrap" aria-live="polite" aria-atomic="true">
      <AnimatePresence>
        {toast ? (
          <motion.div
            key={toast.id}
            className={`ce-toast ce-toast-${toast.tone}`}
            role="status"
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.97 }}
            transition={{ duration: 0.26, ease: [0.2, 0.7, 0.2, 1] }}
          >
            <span className="ce-toast-mark" aria-hidden="true" />
            <span>{toast.message}</span>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

export default AddToBoxToast;
