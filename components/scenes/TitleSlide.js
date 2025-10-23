"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function TitleSlide() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const opacity = useTransform(
    scrollYProgress,
    [0, 0.5, 0.8, 1],
    [1, 1, 0.5, 0]
  );
  // More dramatic zoom out effect as user scrolls
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.3]);
  const y = useTransform(scrollYProgress, [0, 1], [0, -150]);

  // Generate deterministic floating shapes - Positioned on sides only (avoid center)
  const greyCubes = [
    // Left side cubes
    { id: 0, x: 8, y: 20, size: 70, duration: 22, delay: 0 },
    { id: 1, x: 15, y: 65, size: 55, duration: 25, delay: 2 },
    // Right side cubes
    { id: 2, x: 85, y: 25, size: 60, duration: 20, delay: 1.5 },
    { id: 3, x: 88, y: 70, size: 75, duration: 24, delay: 3 },
  ];

  // Fewer green plants for cleaner look
  const greenShapes = Array.from({ length: 6 }, (_, i) => ({
    id: i,
    x: ((i * 19 + 13) % 88) + 6, // Better spread: 6-94%
    y: ((i * 29 + 17) % 83) + 7, // Better spread: 7-90%
    size: 45 + ((i * 13) % 45), // 45-90px
    duration: 14 + ((i * 4) % 11),
    delay: i * 1.2,
    rotation: (i * 37) % 360,
  }));

  return (
    <section ref={ref} className="relative h-[150vh]">
      <div className="sticky top-0 h-screen flex items-center justify-center overflow-hidden bg-white">
        {/* Floating Grey Cubes (representing concrete) - More visible */}
        {greyCubes.map((cube) => (
          <motion.div
            key={`cube-${cube.id}`}
            className="absolute bg-gray-400/40 rounded-lg border-2 border-gray-400/50 shadow-lg"
            style={{
              width: cube.size,
              height: cube.size,
              left: `${cube.x}%`,
              top: `${cube.y}%`,
            }}
            animate={{
              y: [0, -30, 0],
              x: [0, 15, 0],
              rotate: [0, 90, 180, 270, 360],
            }}
            transition={{
              duration: cube.duration,
              repeat: Infinity,
              delay: cube.delay,
              ease: "easeInOut",
            }}
          />
        ))}

        {/* Floating Green Shapes (representing environment/plants) - More visible */}
        {greenShapes.map((shape) => (
          <motion.div
            key={`green-${shape.id}`}
            className="absolute text-green-500/50 drop-shadow-md"
            style={{
              left: `${shape.x}%`,
              top: `${shape.y}%`,
              fontSize: shape.size,
            }}
            animate={{
              y: [0, -40, 0],
              x: [0, -20, 0],
              rotate: [shape.rotation, shape.rotation + 360],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: shape.duration,
              repeat: Infinity,
              delay: shape.delay,
              ease: "easeInOut",
            }}
          >
            🌿
          </motion.div>
        ))}

        <motion.div
          style={{ opacity, scale, y }}
          className="relative z-10 text-center px-6 max-w-6xl"
        >
          {/* Main Title */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-gray-900 mb-8 leading-tight">
              Biochar modified refractory cementitious composites:
              <br />
              <span className="bg-linear-to-r from-green-500 via-green-600 to-emerald-600 bg-clip-text text-transparent">
                From composition to microstructure and performance
              </span>
            </h1>
          </motion.div>

          {/* Divider */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="w-32 h-1 bg-linear-to-r from-green-500 via-green-600 to-emerald-600 mx-auto mb-8"
          />

          {/* CDT Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1 }}
            className="mb-12"
          >
            <p className="text-lg md:text-xl lg:text-2xl text-gray-700 font-semibold">
              Centre for Doctoral Training in Negative Emission Technologies for
              Net Zero
            </p>
            <p className="text-xl md:text-2xl lg:text-3xl font-bold mt-2">
              <span className="bg-linear-to-r from-green-500 via-green-600 to-emerald-600 bg-clip-text text-transparent">
                Net²Zero
              </span>
            </p>
          </motion.div>

          {/* Author Info */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.3 }}
            className="space-y-2"
          >
            <p className="text-xl md:text-2xl font-semibold text-gray-900">
              Mohammad Mohammad
            </p>
            <p className="text-base md:text-lg text-gray-600">PhD Researcher</p>
            <p className="text-base md:text-lg text-gray-600">
              Aston University
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
