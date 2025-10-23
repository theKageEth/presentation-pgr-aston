"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useMemo } from "react";

export default function CementMortarConcrete() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  // Create particles for rain effect - deterministic to avoid hydration errors
  const particles = useMemo(() => {
    return Array.from({ length: 50 }, (_, i) => ({
      id: i,
      x: (i * 17.3 + i * i * 3.7) % 100, // More random-looking distribution
      delay: (i * 2.7 + i * 0.13) % 4, // Pseudo-random delays
      duration: 2 + ((i * 1.3 + i * i * 0.07) % 3), // Varying fall speeds
      size: 3 + ((i * 4.1 + i * 0.23) % 6), // More varied sizes
    }));
  }, []);

  const opacity = useTransform(scrollYProgress, [0, 0.1, 0.9, 1], [0, 1, 1, 0]);

  // Particle rain animation - stays active throughout the entire slide
  const particleOpacity = useTransform(
    scrollYProgress,
    [0, 0.05, 0.95, 1],
    [0, 1, 1, 0]
  );

  // Title animation - hide when steps begin
  const titleOpacity = useTransform(
    scrollYProgress,
    [0, 0.05, 0.15, 0.2],
    [0, 1, 1, 0]
  );
  const titleScale = useTransform(scrollYProgress, [0.15, 0.2], [1, 0.8]);

  // Step 1: Traditional concrete ingredients (delayed start)
  const step1Opacity = useTransform(
    scrollYProgress,
    [0.2, 0.25, 0.4, 0.45],
    [0, 1, 1, 0]
  );
  const step1Scale = useTransform(scrollYProgress, [0.2, 0.25], [0.8, 1]);

  // Step 2: Traditional concrete cube 100% cement
  const step2Opacity = useTransform(
    scrollYProgress,
    [0.45, 0.5, 0.65, 0.7],
    [0, 1, 1, 0]
  );
  const step2Scale = useTransform(scrollYProgress, [0.45, 0.5], [0.8, 1]);

  // Step 3: Biochar-modified concrete cube
  const step3Opacity = useTransform(
    scrollYProgress,
    [0.7, 0.75, 0.9, 0.95],
    [0, 1, 1, 0]
  );
  const step3Scale = useTransform(scrollYProgress, [0.7, 0.75], [0.8, 1]);

  // Step 4: Final comparison
  const step4Opacity = useTransform(scrollYProgress, [0.95, 1], [0, 1]);
  const step4Scale = useTransform(scrollYProgress, [0.95, 1], [0.8, 1]);

  return (
    <section ref={ref} className="relative h-[400vh]">
      <div className="sticky top-0 h-screen flex items-center justify-center overflow-hidden bg-linear-to-b from-gray-100 to-white">
        {/* Particle Rain Effect */}
        <motion.div
          style={{ opacity: particleOpacity }}
          className="absolute inset-0 pointer-events-none z-20"
        >
          {particles.map((particle) => (
            <motion.div
              key={particle.id}
              className="absolute bg-green-500 rounded-full"
              style={{
                left: `${particle.x}%`,
                width: `${particle.size}px`,
                height: `${particle.size}px`,
                top: "-20px",
              }}
              animate={{
                y: ["0px", "100vh"],
                opacity: [0, 1, 1, 0],
              }}
              transition={{
                duration: particle.duration,
                delay: particle.delay,
                ease: "linear",
                repeat: Infinity,
                repeatDelay: 3,
              }}
            />
          ))}
        </motion.div>

        <motion.div
          style={{ opacity }}
          className="relative z-10 text-center px-6 max-w-6xl"
        >
          <motion.h2
            style={{ opacity: titleOpacity, scale: titleScale }}
            className="text-4xl md:text-6xl font-bold text-black mb-12"
          >
            How Biochar Works in Concrete
          </motion.h2>

          {/* Step 1: Traditional Concrete Ingredients */}
          <motion.div
            style={{ opacity: step1Opacity, scale: step1Scale }}
            className=" flex flex-col items-center justify-center"
          >
            <h3 className="text-2xl md:text-3xl font-semibold text-black mb-8">
              Traditional Concrete Mix
            </h3>
            <h3 className="text-2xl md:text-3xl font-semibold text-white mb-8 opacity-0">
              Traditional Concrete Mix
            </h3>
            <div className="flex items-center gap-6 mb-8">
              <div className="flex flex-col items-center">
                <div className="w-20 h-20 bg-green-400 rounded-lg flex items-center justify-center mb-2">
                  <span className="text-2xl">💧</span>
                </div>
                <p className="text-black font-semibold">Water</p>
              </div>
              <span className="text-black text-2xl">+</span>
              <div className="flex flex-col items-center">
                <div className="w-20 h-20 bg-gray-600 rounded-lg flex items-center justify-center mb-2">
                  <span className="text-2xl">🪨</span>
                </div>
                <p className="text-black font-semibold">Stone</p>
              </div>
              <span className="text-black text-2xl">+</span>
              <div className="flex flex-col items-center">
                <div className="w-20 h-20 bg-amber-600 rounded-lg flex items-center justify-center mb-2">
                  <span className="text-2xl">�️</span>
                </div>
                <p className="text-black font-semibold">Sand</p>
              </div>
              <span className="text-black text-2xl">+</span>
              <div className="flex flex-col items-center">
                <div className="w-20 h-20 bg-gray-800 rounded-lg flex items-center justify-center mb-2">
                  <span className="text-2xl">🏭</span>
                </div>
                <p className="text-black font-semibold">Cement</p>
              </div>
            </div>
          </motion.div>

          {/* Step 2: Traditional Concrete Cube */}
          <motion.div
            style={{ opacity: step2Opacity, scale: step2Scale }}
            className="absolute inset-0 flex flex-col items-center justify-center gap-24"
          >
            <h3 className="text-2xl md:text-3xl font-semibold text-black mb-8 ">
              Traditional Concrete
            </h3>
            <div className="w-48 h-48 bg-gray-700 rounded-2xl border-4 border-gray-800 shadow-2xl flex flex-col items-center justify-center mb-6">
              <div className="text-white font-bold text-lg">100% Cement</div>
              <div className="text-white/80 text-sm">High CO₂ Impact</div>
            </div>
            <p className="text-xl text-white/90">Strong but carbon-intensive</p>
          </motion.div>

          {/* Step 3: Biochar-Modified Concrete Cube */}
          <motion.div
            style={{ opacity: step3Opacity, scale: step3Scale }}
            className="absolute inset-0 flex flex-col items-center justify-center"
          >
            <h3 className="text-2xl md:text-3xl font-semibold text-black mb-8">
              Biochar-Modified Concrete
            </h3>
            <h3 className="text-2xl md:text-3xl font-semibold text-white mb-8 opacity-0">
              Biochar-Modified Concrete
            </h3>
            <div className="flex items-center gap-8">
              <div className="flex flex-col items-center">
                <div className="w-20 h-20 bg-blue-400 rounded-lg flex items-center justify-center mb-2">
                  <span className="text-2xl">💧</span>
                </div>
                <p className="text-black font-semibold">Water</p>
              </div>
              <span className="text-black text-2xl">+</span>
              <div className="flex flex-col items-center">
                <div className="w-20 h-20 bg-gray-600 rounded-lg flex items-center justify-center mb-2">
                  <span className="text-2xl">🪨</span>
                </div>
                <p className="text-black font-semibold">Stone</p>
              </div>
              <span className="text-black text-2xl">+</span>
              <div className="flex flex-col items-center">
                <div className="w-20 h-20 bg-amber-600 rounded-lg flex items-center justify-center mb-2">
                  <span className="text-2xl">🏖️</span>
                </div>
                <p className="text-black font-semibold">Sand</p>
              </div>
              <span className="text-black text-2xl">+</span>
              <div className="flex flex-col items-center">
                <div className="w-20 h-20 bg-gray-700 rounded-lg flex items-center justify-center mb-2">
                  <span className="text-2xl">🏭</span>
                </div>
                <p className="text-black font-semibold">Cement</p>
                <p className="text-xs text-black/80">(90%)</p>
              </div>
              <span className="text-black text-2xl">+</span>
              <div className="flex flex-col items-center">
                <div className="w-20 h-20 bg-gray-600 rounded-lg flex items-center justify-center mb-2">
                  <span className="text-2xl">🌱</span>
                </div>
                <p className="text-black font-semibold">Biochar</p>
                <p className="text-xs text-black/80">(10%)</p>
              </div>
            </div>
            <div className="w-48 h-48 bg-green-800 rounded-2xl border-4 border-green-900 shadow-2xl flex flex-col items-center justify-center mt-8 mb-6">
              <div className="text-6xl mb-2">🌿</div>
              <div className="text-white font-bold text-lg">90% Cement</div>
              <div className="text-white font-bold text-lg">10% Biochar</div>
              <div className="text-white/80 text-sm">Carbon Negative</div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
