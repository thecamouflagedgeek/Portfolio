"use client";
import React, { useEffect, useRef, useState } from "react";
import { useScroll, motion, useMotionValueEvent } from "framer-motion";

function cn(...classes) {
  return classes.filter(Boolean).join(" ");
}

export const StickyScroll = ({ content = [], contentClassName = "" }) => {
  // safety check for empty content
  if (!content || content.length === 0) {
    console.warn("StickyScroll: No content provided.");
    return null;
  }

  const [activeCard, setActiveCard] = useState(0);
  const ref = useRef(null);

  const { scrollYProgress } = useScroll({
    container: ref,
    offset: ["start start", "end start"],
  });

  const cardLength = content.length;

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (!Array.isArray(content) || content.length === 0) return;

    const cardsBreakpoints = content.map((_, index) => index / cardLength);
    const closestBreakpointIndex = cardsBreakpoints.reduce(
      (acc, breakpoint, index) => {
        const distance = Math.abs(latest - breakpoint);
        if (distance < Math.abs(latest - cardsBreakpoints[acc])) {
          return index;
        }
        return acc;
      },
      0
    );
    setActiveCard(closestBreakpointIndex);
  });

  const backgroundColors = ["#0f172a", "#000000", "#171717"];
  const linearGradients = [
    "linear-gradient(to bottom right, #06b6d4, #10b981)",
    "linear-gradient(to bottom right, #ec4899, #6366f1)",
    "linear-gradient(to bottom right, #f97316, #eab308)",
  ];

  const [backgroundGradient, setBackgroundGradient] = useState(
    linearGradients[0]
  );

  useEffect(() => {
    setBackgroundGradient(
      linearGradients[activeCard % linearGradients.length]
    );
  }, [activeCard]);

  return (
    <motion.div
      animate={{
        backgroundColor: backgroundColors[activeCard % backgroundColors.length],
      }}
      className="relative flex min-h-screen justify-center space-x-10 overflow-y-auto rounded-md p-10"
      ref={ref}
    >
      {/* Left side: Text sections */}
      <div className="relative flex flex-col items-start px-4 max-w-2xl">
        {content.map((item, index) => (
          <div key={item.title + index} className="my-20">
            <motion.h2
              initial={{ opacity: 0 }}
              animate={{ opacity: activeCard === index ? 1 : 0.3 }}
              className="text-3xl font-bold text-slate-100"
            >
              {item.title}
            </motion.h2>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: activeCard === index ? 1 : 0.3 }}
              className="text-lg mt-6 max-w-md text-slate-300"
            >
              {item.description}
            </motion.p>
          </div>
        ))}
        <div className="h-40" />
      </div>

      {/* Right side: Sticky preview */}
      {content[activeCard] && (
        <div
          style={{ background: backgroundGradient }}
          className={cn(
            "sticky top-20 hidden h-[70vh] w-[30vw] overflow-hidden rounded-2xl shadow-xl lg:block",
            contentClassName
          )}
        >
          {content[activeCard].content}
        </div>
      )}
    </motion.div>
  );
};
