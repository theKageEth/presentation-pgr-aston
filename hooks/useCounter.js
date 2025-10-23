"use client";

import { useEffect, useState } from "react";
import { useMotionValue, useSpring, useTransform } from "framer-motion";

export function useCounter(target, shouldStart = true, duration = 2) {
  const [displayValue, setDisplayValue] = useState(0);
  const count = useMotionValue(0);
  const rounded = useTransform(count, Math.round);
  const springCount = useSpring(count, {
    stiffness: 50,
    damping: 30,
    duration: duration * 1000,
  });

  useEffect(() => {
    if (shouldStart) {
      count.set(target);
    }
  }, [shouldStart, target, count]);

  useEffect(() => {
    const unsubscribe = rounded.on("change", (latest) => {
      setDisplayValue(latest);
    });
    return unsubscribe;
  }, [rounded]);

  return displayValue;
}
