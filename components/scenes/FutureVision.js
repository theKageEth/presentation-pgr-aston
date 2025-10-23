"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useMemo } from "react";

export default function FutureVision() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  // Create liquid particles for sea effect
  const liquidParticles = useMemo(() => {
    return Array.from({ length: 80 }, (_, i) => ({
      id: i,
      x: (i * 1.25) % 100, // Spread across width
      delay: (i * 0.05) % 3, // Staggered timing
      duration: 4 + ((i * 0.1) % 4), // Varying speeds
      size: 6 + ((i * 0.2) % 12), // Different sizes
      waveOffset: (i * 0.3) % (Math.PI * 2), // Wave phase offset
    }));
  }, []);

  // Title fade out
  const titleOpacity = useTransform(
    scrollYProgress,
    [0, 0.1, 0.15, 0.2],
    [0, 1, 1, 0]
  );

  // Image appears when title disappears
  const imageOpacity = useTransform(
    scrollYProgress,
    [0.15, 0.25, 0.9, 1],
    [0, 1, 1, 1]
  );
  const imageScale = useTransform(scrollYProgress, [0.15, 0.25], [0.8, 1]);

  // Falling particles animation - starts early
  const particleOpacity = useTransform(
    scrollYProgress,
    [0.3, 0.4, 1],
    [0, 1, 1]
  );

  // Liquid sea animation - appears at the end
  const liquidOpacity = useTransform(
    scrollYProgress,
    [0.85, 0.9, 1],
    [0, 1, 1]
  );
  const liquidHeight = useTransform(
    scrollYProgress,
    [0.85, 1],
    ["0vh", "30vh"]
  );

  // Particle multiplication effect at the end
  const particleMultiplyOpacity = useTransform(
    scrollYProgress,
    [0.75, 0.8, 1],
    [0, 1, 1]
  );
  const particleMultiplyScale = useTransform(
    scrollYProgress,
    [0.75, 0.85, 1],
    [0.5, 1, 1]
  );

  // Circle size controlled by scroll
  const circleScale = useTransform(scrollYProgress, [0.75, 1], [1, 50]);
  const circleContentScale = useTransform(scrollYProgress, [0.75, 1], [50, 1]);

  // Individual bullet point animations from bottom to up (increased scroll duration)
  const point1Opacity = useTransform(
    scrollYProgress,
    [0.3, 0.4, 0.9, 1],
    [0, 1, 1, 1]
  );
  const point1Y = useTransform(scrollYProgress, [0.3, 0.4], [150, 0]);

  const point2Opacity = useTransform(
    scrollYProgress,
    [0.45, 0.55, 0.9, 1],
    [0, 1, 1, 1]
  );
  const point2Y = useTransform(scrollYProgress, [0.45, 0.55], [150, 0]);

  const point3Opacity = useTransform(
    scrollYProgress,
    [0.6, 0.7, 0.9, 1],
    [0, 1, 1, 1]
  );
  const point3Y = useTransform(scrollYProgress, [0.6, 0.7], [150, 0]);

  const point4Opacity = useTransform(
    scrollYProgress,
    [0.75, 0.85, 0.9, 1],
    [0, 1, 1, 1]
  );
  const point4Y = useTransform(scrollYProgress, [0.75, 0.85], [150, 0]);

  return (
    <section ref={ref} className="relative h-[800vh]">
      <div className="sticky top-0 h-screen flex items-center justify-center overflow-hidden bg-white">
        {/* Accumulated Particles at Bottom - Natural water-like structure */}
        <div className="absolute bottom-0 left-0 right-0 pointer-events-none z-5">
          {liquidParticles.map((particle) => {
            // Create more natural, scattered positioning like water molecules
            const baseX = (particle.id * 13.7) % 95; // More spread out horizontal positioning
            const baseY = ((particle.id * 3.2) % 60) + (particle.id % 5) * 12; // Spread up more vertically
            const randomOffsetX = ((particle.id * 7.1) % 20) - 10; // Random-like X offset
            const randomOffsetY = ((particle.id * 5.3) % 20) - 10; // Slightly more Y variation

            return (
              <motion.div
                key={particle.id}
                className="absolute bg-green-500 rounded-full opacity-70"
                style={{
                  left: `${Math.max(2, Math.min(95, baseX + randomOffsetX))}%`,
                  width: `${10 + (particle.id % 4) * 3}px`, // More size variation
                  height: `${10 + (particle.id % 4) * 3}px`, // Consistent circles
                  bottom: `${Math.max(5, baseY + randomOffsetY)}px`, // Natural clustering at bottom
                }}
                animate={{
                  x: [0, 1.5, -1.5, 0], // Gentler wobble
                  y: [0, -0.5, 0.5, 0], // Subtle vertical movement
                  scale: [1, 1.05, 0.95, 1], // Gentle breathing effect
                }}
                transition={{
                  duration: 4 + (particle.id % 3), // Slower, more natural movement
                  delay: particle.id * 0.15, // More staggered timing
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
            );
          })}
        </div>
        {/* Pouring particles from both sides */}
        <div className="absolute inset-0 pointer-events-none z-5">
          {/* Left side pouring particles */}
          {liquidParticles.slice(0, 15).map((particle) => (
            <motion.div
              key={`pour-left-${particle.id}`}
              className="absolute bg-green-500 rounded-full opacity-60"
              style={{
                left: `${2 + (particle.id % 3) * 3}%`, // Left side positioning (2-10%)
                width: `${8 + (particle.id % 3) * 2}px`,
                height: `${8 + (particle.id % 3) * 2}px`,
                top: "-10px",
              }}
              animate={{
                y: ["0px", "110vh"],
                x: [0, 5, 10, 15], // Slight rightward drift as it falls
                opacity: [0, 0.6, 0.6, 0],
              }}
              transition={{
                duration: 3 + (particle.id % 2),
                delay: particle.id * 0.2,
                ease: "easeIn",
                repeat: Infinity,
                repeatDelay: 1,
              }}
            />
          ))}

          {/* Right side pouring particles */}
          {liquidParticles.slice(15, 30).map((particle) => (
            <motion.div
              key={`pour-right-${particle.id}`}
              className="absolute bg-green-500 rounded-full opacity-60"
              style={{
                right: `${2 + (particle.id % 3) * 3}%`, // Right side positioning (2-10%)
                width: `${8 + (particle.id % 3) * 2}px`,
                height: `${8 + (particle.id % 3) * 2}px`,
                top: "-10px",
              }}
              animate={{
                y: ["0px", "110vh"],
                x: [0, -5, -10, -15], // Slight leftward drift as it falls
                opacity: [0, 0.6, 0.6, 0],
              }}
              transition={{
                duration: 3 + (particle.id % 2),
                delay: particle.id * 0.2,
                ease: "easeIn",
                repeat: Infinity,
                repeatDelay: 1,
              }}
            />
          ))}
        </div>
        {/* Circular reveal effect with new content */}
        <motion.div
          style={{
            opacity: particleMultiplyOpacity,
          }}
          className="absolute inset-0 pointer-events-none z-20 flex items-center justify-center"
        >
          <motion.div
            style={{
              width: "100px",
              height: "100px",
              scale: circleScale, // Controlled by scroll
            }}
            className="bg-green-600 rounded-full"
          />
        </motion.div>{" "}
        <div className="relative max-w-6xl w-full px-6 z-10">
          {/* Title (fades out early) */}
          <motion.h2
            style={{ opacity: titleOpacity }}
            className="text-5xl md:text-7xl font-black text-gray-900 mb-12 text-center"
          >
            About Biochar
          </motion.h2>

          {/* Large Biochar Image - appears when title disappears */}
          <motion.div
            style={{ opacity: imageOpacity, scale: imageScale }}
            className="flex justify-center mb-12"
          >
            <img
              src="/biochar.png"
              alt="Biochar material"
              className="w-full max-w-3xl "
            />
          </motion.div>

          {/* Invisible spacer div to create gap */}
          <div className="opacity-0 mb-8">Spacer</div>

          {/* Animated Bullet Points */}
          <div className="space-y-6 max-w-4xl mx-auto">
            <motion.div
              style={{ opacity: point1Opacity, y: point1Y }}
              className=""
            >
              <div className="flex items-start gap-4">
                <span className="text-green-600 font-bold text-2xl">•</span>
                <span className="text-xl text-gray-900">
                  Carbon-rich material produced by pyrolysis of organic biomass
                </span>
              </div>
            </motion.div>

            <motion.div
              style={{ opacity: point2Opacity, y: point2Y }}
              className=""
            >
              <div className="flex items-start gap-4">
                <span className="text-green-600 font-bold text-2xl">•</span>
                <span className="text-xl text-gray-900">
                  Acts as a carbon sink, locking carbon for long periods
                </span>
              </div>
            </motion.div>

            <motion.div
              style={{ opacity: point3Opacity, y: point3Y }}
              className=""
            >
              <div className="flex items-start gap-4">
                <span className="text-green-600 font-bold text-2xl">•</span>
                <span className="text-xl text-gray-900">
                  Improves durability and reduces carbon footprint in
                  construction applications
                </span>
              </div>
            </motion.div>

            <motion.div
              style={{ opacity: point4Opacity, y: point4Y }}
              className=""
            ></motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
