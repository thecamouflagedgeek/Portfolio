import React from "react";
import { motion } from "framer-motion";

const TypewriterEffect = ({ words = [] }) => {
  return (
    <div className="flex flex-wrap justify-center gap-3 text-4xl md:text-6xl font-semibold">
      {words.map((word, i) => {
        const isHighlight = i === 0; // first word only

        return (
          <motion.span
            key={i}
            initial={{ width: 0 }}
            animate={{ width: "auto" }}
            transition={{
              duration: 1 + i * 0.5,
              ease: "easeInOut",
              delay: i * 0.25,
            }}
            className={`
              inline-block overflow-hidden whitespace-nowrap
              ${isHighlight
                ? "text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-500 to-fuchsia-500"
                : "text-white"}
            `}
          >
            {word.text}
          </motion.span>
        );
      })}

      {/* Cursor */}
      <motion.span
        className="inline-block ml-1 w-[10px] h-[1.2em] bg-white rounded-sm"
        animate={{ opacity: [1, 0, 1] }}
        transition={{
          duration: 0.9,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
    </div>
  );
};

export default TypewriterEffect;
