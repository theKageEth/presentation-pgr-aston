"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function Summary() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);
  const titleOpacity = useTransform(scrollYProgress, [0, 0.3], [0, 1]);
  const subtitleOpacity = useTransform(scrollYProgress, [0.1, 0.4], [0, 1]);
  const authorOpacity = useTransform(scrollYProgress, [0.2, 0.5], [0, 1]);
  const contactOpacity = useTransform(scrollYProgress, [0.3, 0.6], [0, 1]);

  return (
    <section ref={ref} className="relative h-[200vh]">
      <div className="sticky top-0 h-screen flex items-center justify-center overflow-hidden bg-white">
        {/* Floating Star Shapes and Concrete Elements */}
        <motion.div
          style={{ opacity }}
          className="absolute inset-0 pointer-events-none"
        >
          {/* Stars */}
          <motion.div
            animate={{
              y: [0, -30, 0],
              rotate: [0, 360],
            }}
            transition={{
              duration: 15,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute top-[15%] left-[10%] text-4xl text-green-400/30"
          >
            ⭐
          </motion.div>

          <motion.div
            animate={{
              y: [0, 40, 0],
              rotate: [0, -360],
            }}
            transition={{
              duration: 18,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute top-[25%] right-[8%] text-3xl text-green-500/40"
          >
            ✨
          </motion.div>

          <motion.div
            animate={{
              y: [0, -25, 0],
              x: [0, 20, 0],
              rotate: [0, 180],
            }}
            transition={{
              duration: 12,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute bottom-[20%] left-[15%] text-5xl text-green-300/30"
          >
            🌟
          </motion.div>

          <motion.div
            animate={{
              y: [0, 35, 0],
              rotate: [0, 360],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute bottom-[30%] right-[12%] text-3xl text-green-400/40"
          >
            ⭐
          </motion.div>

          {/* Concrete/Construction Elements */}
          <motion.div
            animate={{
              y: [0, -20, 0],
              rotate: [0, 10, 0],
            }}
            transition={{
              duration: 14,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute top-[40%] left-[5%] text-4xl text-gray-400/30"
          >
            🏗️
          </motion.div>

          <motion.div
            animate={{
              y: [0, 30, 0],
              x: [0, -15, 0],
              rotate: [0, 270],
            }}
            transition={{
              duration: 16,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute top-[60%] right-[5%] text-4xl text-green-300/40"
          >
            ⭐
          </motion.div>

          <motion.div
            animate={{
              y: [0, 25, 0],
              rotate: [0, -360],
            }}
            transition={{
              duration: 19,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute top-[35%] right-[20%] text-3xl text-green-400/30"
          >
            ✨
          </motion.div>

          <motion.div
            animate={{
              y: [0, -40, 0],
              x: [0, 10, 0],
              rotate: [0, 180],
            }}
            transition={{
              duration: 22,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute bottom-[40%] right-[25%] text-4xl text-green-500/30"
          >
            🌟
          </motion.div>

          <motion.div
            animate={{
              y: [0, -35, 0],
              rotate: [0, -15, 0],
            }}
            transition={{
              duration: 13,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute bottom-[50%] left-[3%] text-4xl text-gray-400/30"
          >
            🏢
          </motion.div>

          <motion.div
            animate={{
              y: [0, 25, 0],
              rotate: [0, 20, 0],
            }}
            transition={{
              duration: 17,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute top-[10%] right-[25%] text-3xl text-gray-500/30"
          >
            ⚙️
          </motion.div>
        </motion.div>

        <motion.div
          style={{ opacity }}
          className="relative z-10 text-center px-6 max-w-6xl w-full"
        >
          {/* Main Title */}
          <motion.h1
            style={{ opacity: titleOpacity }}
            className="text-4xl md:text-6xl lg:text-7xl font-black text-gray-800 mb-6 leading-tight"
          >
            Biochar modified refractory cementitious composites
          </motion.h1>

          {/* Subtitle */}
          <motion.h2
            style={{ opacity: subtitleOpacity }}
            className="text-xl md:text-2xl lg:text-3xl text-green-600 font-semibold mb-12"
          >
            From composition to microstructure and performance
          </motion.h2>

          {/* Author Information */}
          <motion.div style={{ opacity: authorOpacity }} className="mb-12">
            <h3 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2">
              Mohammad Mohammad
            </h3>
            <p className="text-lg md:text-xl text-gray-600">PhD Researcher</p>
            <p className="text-lg md:text-xl text-green-600 font-semibold">
              Net Zero & Sustainable Construction
            </p>
          </motion.div>

          {/* Contact Information */}
          <motion.div
            style={{ opacity: contactOpacity }}
            className="bg-green-50 rounded-2xl p-8 border border-green-200"
          >
            <h4 className="text-xl font-bold text-gray-800 mb-4"></h4>
            <div className="space-y-2 text-gray-700">
              <p className="flex items-center justify-center gap-2">
                <span>📧</span>
                <span>250383087@aston.ac.uk</span>
              </p>
              <p className="flex items-center justify-center gap-2">
                <span>🏫</span>
                <span>Aston University</span>
              </p>
              <p className="flex items-center justify-center gap-2">
                <span>🌍</span>
                <span>Contributing to Net Zero Construction</span>
              </p>
            </div>
          </motion.div>

          {/* Thank You Message */}
          <motion.p
            style={{ opacity: contactOpacity }}
            className="text-lg text-gray-600 mt-8"
          ></motion.p>
        </motion.div>
      </div>
    </section>
  );
}
