"use client";

import { useMotionValueEvent, useScroll, useSpring } from "framer-motion";
import { useState } from "react";

export function useScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    restDelta: 0.001,
  });
  const [scrolled, setScrolled] = useState(false);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    setScrolled(latest > 0.01);
  });

  return { scaleX, scrolled };
}
