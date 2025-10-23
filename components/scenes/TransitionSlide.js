"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState } from "react";

export default function TransitionSlide() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  // State for tracking which cards are flipped
  const [flippedCards, setFlippedCards] = useState({
    card1: false,
    card2: false,
    card3: false,
  });

  // Function to toggle card flip
  const toggleCard = (cardKey) => {
    setFlippedCards((prev) => ({
      ...prev,
      [cardKey]: !prev[cardKey],
    }));
  };

  // Title animation - hide before cards appear
  const titleOpacity = useTransform(
    scrollYProgress,
    [0, 0.15, 0.25, 0.3],
    [0, 1, 1, 0]
  );
  const titleScale = useTransform(scrollYProgress, [0, 0.15], [0.8, 1]);

  // Background transition animation - only white circle
  const whiteCircleScale = useTransform(
    scrollYProgress,
    [0.25, 0.3, 0.35],
    [0, 1, 30]
  );

  // Card animations with parallax effect
  const card1Opacity = useTransform(
    scrollYProgress,
    [0.4, 0.45, 0.8, 0.9],
    [0, 1, 1, 0]
  );
  const card1Y = useTransform(
    scrollYProgress,
    [0.4, 0.45, 0.8, 0.9],
    [100, 0, 0, -100]
  );

  const card2Opacity = useTransform(
    scrollYProgress,
    [0.5, 0.55, 0.8, 0.9],
    [0, 1, 1, 0]
  );
  const card2Y = useTransform(
    scrollYProgress,
    [0.5, 0.55, 0.8, 0.9],
    [100, 0, 0, -100]
  );

  const card3Opacity = useTransform(
    scrollYProgress,
    [0.6, 0.65, 0.8, 0.9],
    [0, 1, 1, 0]
  );
  const card3Y = useTransform(
    scrollYProgress,
    [0.6, 0.65, 0.8, 0.9],
    [100, 0, 0, -100]
  );

  return (
    <section ref={ref} className="relative h-[600vh]">
      <div className="sticky top-0 h-screen flex items-center justify-center overflow-hidden bg-green-600">
        {/* White Circle Transition */}
        <motion.div
          className="absolute w-32 h-32 bg-white rounded-full"
          style={{
            scale: whiteCircleScale,
            left: "50%",
            top: "50%",
            transform: "translate(-50%, -50%)",
            transformOrigin: "center",
          }}
        />

        <div className="relative z-10 text-center px-6 max-w-7xl w-full">
          {/* Title */}
          <motion.h2
            style={{ opacity: titleOpacity, scale: titleScale }}
            className="text-5xl md:text-8xl font-black text-white mb-16"
          >
            Why This PhD?
          </motion.h2>

          {/* Cards Container */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {/* Card 1: Civil Engineering + Computer Science */}
            <motion.div
              style={{ opacity: card1Opacity, y: card1Y }}
              className="perspective-1000"
            >
              <motion.div
                className="relative w-full h-80 preserve-3d cursor-pointer"
                animate={{ rotateY: flippedCards.card1 ? 180 : 0 }}
                transition={{ duration: 0.6 }}
                onClick={() => toggleCard("card1")}
              >
                {/* Front of card */}
                <div className="absolute inset-0 w-full h-full bg-green-600/90 backdrop-blur-sm rounded-2xl border border-green-500/30 flex flex-col items-center justify-center backface-hidden shadow-xl">
                  <div className="text-6xl mb-4">🏗️💻</div>
                  <h3 className="text-2xl font-bold text-white">
                    Interdisciplinary
                  </h3>
                  <p className="text-white/80 mt-2">Click to learn more</p>
                </div>

                {/* Back of card */}
                <div className="absolute inset-0 w-full h-full bg-white rounded-2xl flex flex-col items-center justify-center p-6 backface-hidden rotate-y-180 shadow-xl border border-gray-200">
                  <div className="text-4xl mb-4">🔬</div>
                  <p className="text-gray-800 text-center leading-relaxed">
                    Opportunity to combine civil engineering and Computer
                    Science expertise
                  </p>
                </div>
              </motion.div>
            </motion.div>

            {/* Card 2: Practical Placements */}
            <motion.div
              style={{ opacity: card2Opacity, y: card2Y }}
              className="perspective-1000"
            >
              <motion.div
                className="relative w-full h-80 preserve-3d cursor-pointer"
                animate={{ rotateY: flippedCards.card2 ? 180 : 0 }}
                transition={{ duration: 0.6 }}
                onClick={() => toggleCard("card2")}
              >
                {/* Front of card */}
                <div className="absolute inset-0 w-full h-full bg-green-600/90 backdrop-blur-sm rounded-2xl border border-green-500/30 flex flex-col items-center justify-center backface-hidden shadow-xl">
                  <div className="text-6xl mb-4">🔗</div>
                  <h3 className="text-2xl font-bold text-white">Application</h3>
                  <p className="text-white/80 mt-2">Click to learn more</p>
                </div>

                {/* Back of card */}
                <div className="absolute inset-0 w-full h-full bg-white rounded-2xl flex flex-col items-center justify-center p-6 backface-hidden rotate-y-180 shadow-xl border border-gray-200">
                  <div className="text-4xl mb-4">🏭</div>
                  <p className="text-gray-800 text-center leading-relaxed">
                    Opportunities for practical placements to bridge research
                    and application
                  </p>
                </div>
              </motion.div>
            </motion.div>

            {/* Card 3: Collaboration */}
            <motion.div
              style={{ opacity: card3Opacity, y: card3Y }}
              className="perspective-1000"
            >
              <motion.div
                className="relative w-full h-80 preserve-3d cursor-pointer"
                animate={{ rotateY: flippedCards.card3 ? 180 : 0 }}
                transition={{ duration: 0.6 }}
                onClick={() => toggleCard("card3")}
              >
                {/* Front of card */}
                <div className="absolute inset-0 w-full h-full bg-green-600/90 backdrop-blur-sm rounded-2xl border border-green-500/30 flex flex-col items-center justify-center backface-hidden shadow-xl">
                  <div className="text-6xl mb-4">🤝</div>
                  <h3 className="text-2xl font-bold text-white">
                    Collaboration
                  </h3>
                  <p className="text-white/80 mt-2">Click to learn more</p>
                </div>

                {/* Back of card */}
                <div className="absolute inset-0 w-full h-full bg-white rounded-2xl flex flex-col items-center justify-center p-6 backface-hidden rotate-y-180 shadow-xl border border-gray-200">
                  <div className="text-4xl mb-3">🌐</div>
                  <p className="text-gray-800 text-center leading-relaxed">
                    Collaboration with policymakers, academia, and industry
                  </p>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
