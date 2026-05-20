import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";

export const SkillHover = ({ items, className = "" }) => {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  return (
    <div
      className={`flex flex-wrap gap-x-4 gap-y-2 py-4 ${className}`}
    >
      {items.map((item, idx) => (
        <span
          key={item}
          onMouseEnter={() => setHoveredIndex(idx)}
          onMouseLeave={() => setHoveredIndex(null)}
          className="relative cursor-default font-medium text-white/75 hover:text-purple-300 transition"
        >
          <AnimatePresence>
            {hoveredIndex === idx && (
              <motion.span
                layoutId="skillHover"
                className="absolute inset-x-0 -bottom-1 h-[2px] bg-gradient-to-r from-purple-400 to-fuchsia-500 rounded-full"
                initial={{ opacity: 0, scaleX: 0 }}
                animate={{ opacity: 1, scaleX: 1 }}
                exit={{ opacity: 0, scaleX: 0 }}
                transition={{ duration: 0.25 }}
              />
            )}
          </AnimatePresence>

          {item}

          {/* separator dot */}
          {idx !== items.length - 1 && (
            <span className="mx-2 text-purple-400/60">•</span>
          )}
        </span>
      ))}
    </div>
  );
};
