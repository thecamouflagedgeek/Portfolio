import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export const Tooltip = ({ children, content }) => {
  const [visible, setVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const handleScroll = () => setVisible(false);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <span
      ref={ref}
      className="relative inline-block"
      onMouseEnter={() => setVisible(true)}
      onMouseLeave={() => setVisible(false)}
    >
      {children}

      <AnimatePresence>
        {visible && (
          <motion.div
            initial={{ opacity: 0, y: 6, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.96 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="absolute left-1/2 top-full mt-3 w-max max-w-xs 
                       -translate-x-1/2 rounded-xl 
                       bg-black/80 backdrop-blur-md 
                       border border-white/10 
                       px-4 py-2 text-sm text-white/90 
                       shadow-xl z-50"
          >
            {content}
          </motion.div>
        )}
      </AnimatePresence>
    </span>
  );
};
