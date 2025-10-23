"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useEffect, useState } from "react";

export default function CementProblem() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  // Start from zoomed in (continuing from cube transition) then normalize
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.7, 1], [0, 1, 1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.3, 0.6, 1], [3, 1, 1, 1.1]);
  const rotate = useTransform(scrollYProgress, [0, 0.2], [360, 0]);
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -50]);
  const y3 = useTransform(scrollYProgress, [0, 1], [0, -150]);

  const [counter, setCounter] = useState(0);
  const targetProgress = useTransform(scrollYProgress, [0.2, 0.6], [0, 8]);

  useEffect(() => {
    const unsubscribe = targetProgress.on("change", (v) => {
      setCounter(Math.round(v * 10) / 10);
    });
    return unsubscribe;
  }, [targetProgress]);

  return (
    <section ref={ref} className="relative h-[200vh]">
      <div className="sticky top-0 h-screen flex items-center justify-center overflow-hidden bg-linear-to-b from-gray-50 via-gray-100 to-gray-200">
        {/* Parallax smoke/cloud layers */}
        <motion.div
          style={{ y: y1, opacity }}
          className="absolute inset-0 bg-linear-to-br from-gray-300/40 to-transparent"
        />
        <motion.div
          style={{ y: y2, opacity }}
          className="absolute inset-0 bg-linear-to-tl from-gray-300/30 to-transparent"
        />
        <motion.div
          style={{ y: y3, opacity }}
          className="absolute inset-0 bg-linear-to-br from-gray-400/30 to-transparent"
        />

        {/* Content - emerges from inside the cube */}
        <motion.div
          style={{ opacity, scale, rotate }}
          className="relative z-10 text-center px-6"
        >
          <motion.h1 className="text-6xl md:text-8xl font-bold text-gray-900 mb-8">
            The Cement Problem
          </motion.h1>

          <motion.div className="flex items-center justify-center gap-4">
            <motion.span className="text-9xl md:text-[12rem] font-black text-red-500">
              {counter.toFixed(1)}
            </motion.span>
            <motion.span className="text-6xl md:text-8xl font-bold text-gray-900">
              %
            </motion.span>
          </motion.div>

          <motion.p className="text-2xl md:text-3xl text-gray-700 mt-6">
            of global CO₂ emissions
          </motion.p>

          <motion.p className="text-lg md:text-xl text-gray-600 mt-8 max-w-2xl mx-auto">
            Cement production is one of the largest industrial sources of carbon
            emissions worldwide
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}
