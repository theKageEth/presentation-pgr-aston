"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function FlyAshGGBS() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  // Main wrapper fade + scale for parallax feel
  const opacity = useTransform(scrollYProgress, [0, 0.1, 0.9, 1], [0, 1, 1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1.05, 1]);

  // Title animations - fade out and shrink as we scroll
  const titleOpacity = useTransform(
    scrollYProgress,
    [0, 0.15, 0.3],
    [1, 0.5, 0]
  );
  const titleScale = useTransform(
    scrollYProgress,
    [0, 0.15, 0.3],
    [1, 0.8, 0.6]
  );

  // Element-level fades - staggered reveals
  const flyAshOpacity = useTransform(scrollYProgress, [0.2, 0.35], [0, 1]);
  const ggbsOpacity = useTransform(scrollYProgress, [0.3, 0.45], [0, 1]);
  const problemsOpacity = useTransform(scrollYProgress, [0.5, 0.65], [0, 1]);
  const fadeTextOpacity = useTransform(scrollYProgress, [0.75, 0.9], [0, 1]);

  return (
    <section
      ref={ref}
      className="relative h-[500vh] bg-linear-to-b from-white via-gray-50 to-white"
      aria-label="Fly ash and GGBS overview"
    >
      <div className="sticky top-0 h-screen flex items-center justify-center overflow-hidden">
        {/* Floating green shapes */}
        <motion.div
          style={{ opacity }}
          className="absolute inset-0 pointer-events-none"
        >
          <motion.div
            animate={{
              y: [0, -30, 0],
              rotate: [0, 10, 0],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute top-[15%] left-[8%] w-20 h-20 rounded-full bg-green-400/20"
          />
          <motion.div
            animate={{
              y: [0, 40, 0],
              rotate: [0, -15, 0],
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute top-[25%] right-[12%] w-16 h-16 rounded-lg bg-emerald-400/20"
          />
          <motion.div
            animate={{
              y: [0, -25, 0],
              x: [0, 15, 0],
            }}
            transition={{
              duration: 9,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute bottom-[20%] left-[15%] w-24 h-24 rounded-full bg-green-500/15"
          />
          <motion.div
            animate={{
              y: [0, 35, 0],
              rotate: [0, 20, 0],
            }}
            transition={{
              duration: 11,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute bottom-[30%] right-[10%] w-20 h-20 rounded-lg bg-emerald-500/20"
          />
        </motion.div>

        <motion.div
          style={{ opacity, scale }}
          className="relative z-10 w-full flex items-center justify-center py-12"
        >
          <div className="text-center px-6 md:px-12 max-w-7xl mx-auto">
            {/* Title */}
            <motion.h2
              style={{
                opacity: titleOpacity,
                scale: titleScale,
              }}
              className="text-4xl md:text-6xl font-black bg-linear-to-r from-green-600 via-green-700 to-emerald-700 bg-clip-text text-transparent mb-24"
            >
              Current Cement Replacements
            </motion.h2>

            {/* Two columns */}
            <div className="grid md:grid-cols-2 gap-20 mb-32 items-stretch">
              {/* PFA */}
              <motion.div
                style={{ opacity: flyAshOpacity }}
                className="transition-transform duration-700 text-center hover:scale-105 p-12 rounded-2xl shadow-sm bg-white/60 backdrop-blur flex flex-col justify-between"
              >
                <div>
                  <div className="text-6xl mb-8" aria-hidden>
                    🏭
                  </div>
                  <h3 className="text-3xl font-bold text-green-700 mb-4">
                    PFA (Fly Ash)
                  </h3>
                  <p className="text-lg text-gray-700 font-semibold mb-6">
                    Pulverised Fuel Ash
                  </p>
                  <p className="text-gray-600 text-base mb-8">
                    A byproduct of coal power plants, used as a supplementary
                    cementitious material.
                  </p>
                </div>
                <p className="text-green-600 font-semibold text-base">
                  ✓ Reduces cement content by up to 30%
                </p>
              </motion.div>

              {/* GGBS */}
              <motion.div
                style={{ opacity: ggbsOpacity }}
                className="transition-transform duration-700 text-center hover:scale-105 p-12 rounded-2xl shadow-sm bg-white/60 backdrop-blur flex flex-col justify-between"
              >
                <div>
                  <div className="text-6xl mb-8" aria-hidden>
                    ⚙️
                  </div>
                  <h3 className="text-3xl font-bold text-green-700 mb-4">
                    GGBS
                  </h3>
                  <p className="text-lg text-gray-700 font-semibold mb-6">
                    Ground Granulated Blast Furnace Slag
                  </p>
                  <p className="text-gray-600 text-base mb-8">
                    A byproduct of steel manufacturing, offering high strength
                    and durability.
                  </p>
                </div>
                <p className="text-green-600 font-semibold text-base">
                  ✓ Improves long-term performance
                </p>
              </motion.div>
            </div>

            {/* Problem Section */}
            <motion.div
              style={{ opacity: problemsOpacity }}
              className="mb-32 flex flex-col items-center"
            >
              <h3 className="text-3xl font-bold text-green-700 mb-12 text-center opacity-0">
                Supply Challenges for PFA and GGBS
              </h3>
              <div className="grid md:grid-cols-2 gap-20 max-w-5xl">
                {/* PFA Shortage */}
                <div className="text-center">
                  <h4 className="text-2xl font-bold text-red-900 mb-8">
                    PFA Shortage
                  </h4>
                  <ul className="space-y-6 text-gray-700 text-base mx-auto inline-block text-left">
                    <li>• UK coal power plants shutting down</li>
                    <li>• Net Zero policies phasing out coal</li>
                    <li>• Limited PFA supply remaining</li>
                  </ul>
                </div>

                {/* GGBS Shortage */}
                <div className="text-center">
                  <h4 className="text-2xl font-bold text-red-900 mb-8">
                    GGBS Shortage
                  </h4>
                  <ul className="space-y-6 text-gray-700 text-base mx-auto inline-block text-left">
                    <li>
                      • Steel industry shifting to Electric Arc Furnaces (EAF)
                    </li>
                    <li>• EAF produces no GGBS byproduct</li>
                    <li>• UK steel transformation reducing supply</li>
                  </ul>
                </div>
              </div>
            </motion.div>

            {/* Final Fade Message */}
            <motion.div
              style={{ opacity: fadeTextOpacity }}
              className="flex justify-center pt-16"
            >
              <p className="text-2xl md:text-3xl font-semibold text-gray-800 leading-relaxed max-w-4xl text-center">
                <span className="text-green-700 font-bold">Biochar</span> is a
                renewable alternative to address SCM shortages in future
                materials.
              </p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
