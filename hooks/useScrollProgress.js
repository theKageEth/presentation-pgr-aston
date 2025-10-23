"use client";

import { useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export function useScrollProgress() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  return { ref, scrollYProgress };
}

export function useScrollTransform(scrollYProgress, inputRange, outputRange) {
  return useTransform(scrollYProgress, inputRange, outputRange);
}
