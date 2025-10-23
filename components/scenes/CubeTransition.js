"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState, useEffect } from "react";

export default function CubeTransition() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  const [counter, setCounter] = useState(0);

  // Zoom into the center cube, stay zoomed, then zoom out at very end
  const cubeScale = useTransform(
    scrollYProgress,
    [0, 0.3, 0.9, 1],
    [1, 5, 20, 1]
  );
  const cubeRotate = useTransform(
    scrollYProgress,
    [0, 0.25, 0.4, 0.9, 1],
    [0, 180, 360, 360, 540]
  );
  const cubeOpacity = useTransform(
    scrollYProgress,
    [0, 0.2, 0.5, 0.9, 1],
    [1, 1, 1, 0, 1]
  );

  // Background transition
  const bgOpacity = useTransform(scrollYProgress, [0, 0.6, 1], [0, 0, 1]);

  // Problem reveal animations - content fades out before cube zoom out
  const problemOpacity = useTransform(
    scrollYProgress,
    [0.4, 0.5, 0.85, 0.9],
    [0, 1, 1, 0]
  );
  const problemScale = useTransform(scrollYProgress, [0.4, 0.5], [2, 1]);
  const targetProgress = useTransform(scrollYProgress, [0.45, 0.6], [0, 8]);

  // Counter color transitions: green -> orange -> red
  const counterColor = useTransform(
    scrollYProgress,
    [0.45, 0.52, 0.6],
    ["#16a34a", "#ea580c", "#7f1d1d"]
  );

  // Sequential card reveals - show after counter finishes, fade out before cube zoom
  const card1Opacity = useTransform(
    scrollYProgress,
    [0.62, 0.65, 0.85, 0.9],
    [0, 1, 1, 0]
  );
  const card2Opacity = useTransform(
    scrollYProgress,
    [0.67, 0.7, 0.85, 0.9],
    [0, 1, 1, 0]
  );
  const card3Opacity = useTransform(
    scrollYProgress,
    [0.72, 0.75, 0.85, 0.9],
    [0, 1, 1, 0]
  );

  useEffect(() => {
    const unsubscribe = targetProgress.on("change", (v) => {
      setCounter(Math.round(v * 10) / 10);
    });
    return unsubscribe;
  }, [targetProgress]);

  return (
    <section ref={ref} className="relative h-[800vh]">
      <div className="sticky top-0 h-screen flex items-center justify-center overflow-hidden bg-white">
        {/* White background that fades in */}
        <motion.div
          style={{ opacity: bgOpacity }}
          className="absolute inset-0 bg-white z-0"
        />

        {/* Center cube that zooms and rotates */}
        <motion.div
          style={{
            scale: cubeScale,
            rotate: cubeRotate,
            opacity: cubeOpacity,
          }}
          className="relative z-10 w-24 h-24 bg-gray-400/60 rounded-lg border-2 border-gray-400/70 shadow-2xl"
        >
          {/* Inner glow effect as it zooms */}
          <motion.div
            style={{
              opacity: useTransform(scrollYProgress, [0.5, 0.8], [0, 0.5]),
            }}
            className="absolute inset-0 bg-gray-300/50 rounded-lg blur-xl"
          />
        </motion.div>

        {/* Subtle grid lines that fade in during zoom */}
        <motion.div
          style={{
            opacity: useTransform(scrollYProgress, [0.6, 0.9], [0, 0.3]),
          }}
          className="absolute inset-0 z-5"
        >
          <svg className="w-full h-full">
            <defs>
              <pattern
                id="grid"
                width="40"
                height="40"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M 40 0 L 0 0 0 40"
                  fill="none"
                  stroke="rgba(156, 163, 175, 0.3)"
                  strokeWidth="0.5"
                />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </motion.div>

        {/* Cement Problem Content */}
        <motion.div
          style={{ opacity: problemOpacity, scale: problemScale }}
          className="absolute inset-0 flex items-center justify-center z-20 px-6 overflow-y-auto"
        >
          <div className="text-center max-w-4xl my-auto py-8">
            <motion.h1 className="text-4xl md:text-6xl font-black text-gray-900 mb-6">
              The Cement Problem
            </motion.h1>

            {/* Counter Display */}
            <motion.div className="flex items-center justify-center gap-3 mb-4">
              <motion.span
                className="text-7xl md:text-8xl font-black"
                style={{ color: counterColor }}
              >
                {counter.toFixed(1)}
              </motion.span>
              <motion.span className="text-4xl md:text-5xl font-bold text-gray-900">
                %
              </motion.span>
            </motion.div>

            <motion.p className="text-xl md:text-2xl text-gray-700 font-semibold mb-12">
              of global CO₂ emissions
            </motion.p>

            {/* Explanation Cards - Sequential Reveal */}
            <div className="space-y-6 max-w-xl mx-auto">
              <motion.div
                style={{ opacity: card1Opacity }}
                className="bg-white/95 backdrop-blur-sm rounded-lg p-4 md:p-5 shadow-lg"
              >
                <div className="text-2xl mb-2">🔥</div>
                <h3 className="text-base md:text-lg font-bold text-gray-900 mb-2">
                  Clinker Production
                </h3>
                <p className="text-sm md:text-base text-gray-700 leading-relaxed">
                  Heating{" "}
                  <span className="font-semibold">limestone (CaCO₃)</span> to
                  ~1450°C breaks it down, releasing CO₂ as a direct chemical
                  byproduct. This process alone accounts for most of cement's
                  carbon footprint.
                </p>
              </motion.div>

              <motion.div
                style={{ opacity: card2Opacity }}
                className="bg-white/95 backdrop-blur-sm rounded-lg p-4 md:p-5 shadow-lg"
              >
                <div className="text-2xl mb-2">⚡</div>
                <h3 className="text-base md:text-lg font-bold text-gray-900 mb-2">
                  Energy Consumption
                </h3>
                <p className="text-sm md:text-base text-gray-700 leading-relaxed">
                  The extreme heat required for clinker production demands
                  massive amounts of energy, typically from burning{" "}
                  <span className="font-semibold">fossil fuels</span>, adding
                  even more CO₂ emissions.
                </p>
              </motion.div>

              <motion.div
                style={{ opacity: card3Opacity }}
                className="bg-white/95 backdrop-blur-sm rounded-lg p-4 md:p-5 shadow-lg"
              >
                <div className="text-2xl mb-2">🌍</div>
                <h3 className="text-base md:text-lg font-bold text-gray-900 mb-2">
                  Global Impact
                </h3>
                <p className="text-sm md:text-base text-gray-700 leading-relaxed">
                  With over{" "}
                  <span className="font-bold text-red-900">
                    4.4 billion tonnes
                  </span>{" "}
                  of cement produced annually worldwide, this 8% makes the
                  cement industry one of the{" "}
                  <span className="font-semibold">
                    largest industrial contributors to climate change
                  </span>
                  .
                </p>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
