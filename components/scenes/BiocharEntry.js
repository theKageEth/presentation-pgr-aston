"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useMemo } from "react";

export default function BiocharEntry() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);
  const bgColor = useTransform(
    scrollYProgress,
    [0, 0.1, 0.3, 0.5, 0.7, 1],
    [
      "rgb(0, 0, 0)", // Pure black at start
      "rgb(15, 15, 15)", // Very dark when particles start
      "rgb(30, 30, 30)", // Dark gray as more particles appear
      "rgb(45, 45, 45)", // Medium dark gray
      "rgb(20, 80, 30)", // Dark green transition
      "rgb(34, 197, 94)", // Final bright green
    ]
  );

  // Zoom out effect at the beginning
  const zoomScale = useTransform(scrollYProgress, [0, 0.15], [3, 1]);
  const zoomOpacity = useTransform(scrollYProgress, [0, 0.1, 0.15], [0, 1, 1]);

  // Generate consistent particle positions using useMemo
  const particles = useMemo(() => {
    return Array.from({ length: 30 }, (_, i) => ({
      initialX: 0, // Start from center
      initialY: 0, // Start from center
      finalX: Math.round(Math.cos(i * 0.4) * 300 + (Math.random() - 0.5) * 200), // Spread to sides with randomness
      finalY: Math.round(Math.sin(i * 0.4) * 200 + (Math.random() - 0.5) * 150), // Spread vertically too
      delay: i * 0.02,
    }));
  }, []);

  return (
    <section ref={ref} className="relative h-[600vh]">
      <motion.div
        style={{ backgroundColor: bgColor }}
        className="sticky top-0 h-screen flex items-center justify-center overflow-hidden"
      >
        {/* Floating particles with exploding effect */}
        {particles.map((particle, i) => {
          // First phase: particles shoot up from center
          const yPhase1 = useTransform(
            scrollYProgress,
            [0.1 + particle.delay, 0.3 + particle.delay],
            [0, -150]
          );

          // Second phase: particles explode outward to sides
          const xPhase2 = useTransform(
            scrollYProgress,
            [0.3 + particle.delay, 0.6 + particle.delay],
            [0, particle.finalX]
          );

          const yPhase2 = useTransform(
            scrollYProgress,
            [0.3 + particle.delay, 0.6 + particle.delay],
            [-150, particle.finalY]
          );

          // Combine phases for final positions
          const finalX = useTransform(
            scrollYProgress,
            [0.05 + particle.delay, 0.2 + particle.delay, 0.5 + particle.delay],
            [0, 0, particle.finalX]
          );

          const finalY = useTransform(
            scrollYProgress,
            [0.05 + particle.delay, 0.2 + particle.delay, 0.5 + particle.delay],
            [0, -150, particle.finalY]
          );

          const particleOpacity = useTransform(
            scrollYProgress,
            [
              0.05 + particle.delay,
              0.1 + particle.delay,
              0.8 + particle.delay,
              0.9 + particle.delay,
            ],
            [0, 1, 1, 0]
          );

          return (
            <motion.div
              key={i}
              style={{
                opacity: particleOpacity,
                x: finalX,
                y: finalY,
              }}
              className="absolute w-3 h-3 bg-green-400 rounded-full shadow-lg"
            />
          );
        })}

        <motion.div
          style={{
            opacity,
            scale: zoomScale,
          }}
          className="relative z-10 text-center px-6"
        >
          <motion.h2
            style={{ opacity: zoomOpacity }}
            initial={{ scale: 0.5 }}
            whileInView={{ scale: 1 }}
            transition={{ duration: 0.8 }}
            className="text-6xl md:text-9xl font-black text-white mb-12"
          >
            Biochar
          </motion.h2>

          <div className="flex flex-col gap-6 text-2xl md:text-4xl font-medium text-white">
            <motion.p
              style={{
                opacity: useTransform(scrollYProgress, [0.15, 0.3], [0, 1]),
              }}
            >
              Carbon-rich.
            </motion.p>
            <motion.p
              style={{
                opacity: useTransform(scrollYProgress, [0.25, 0.4], [0, 1]),
              }}
            >
              Renewable.
            </motion.p>
            <motion.p
              style={{
                opacity: useTransform(scrollYProgress, [0.35, 0.5], [0, 1]),
              }}
            >
              Circular.
            </motion.p>
          </div>

          <motion.p
            style={{
              opacity: useTransform(scrollYProgress, [0.45, 0.6], [0, 1]),
            }}
            className="text-xl md:text-2xl text-white/90 mt-12 max-w-3xl mx-auto"
          >
            A sustainable alternative from agricultural waste
          </motion.p>
        </motion.div>
      </motion.div>
    </section>
  );
}
