"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState, useEffect } from "react";

const quizQuestions = [
  {
    question:
      "What percentage of global CO₂ emissions comes from cement production?",
    answer: "8%",
    options: ["5%", "8%", "12%", "15%"],
  },
  {
    question: "What are the two traditional SCMs mentioned?",
    answer: "Fly Ash & GGBS",
    options: [
      "Sand & Gravel",
      "Fly Ash & GGBS",
      "Limestone & Clay",
      "Steel & Iron",
    ],
  },
  {
    question: "What is biochar made from?",
    answer: "Agricultural waste",
    options: ["Coal", "Agricultural waste", "Plastic", "Concrete"],
  },
];

export default function QuizSection() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  // Title fades out before questions appear
  const titleOpacity = useTransform(
    scrollYProgress,
    [0, 0.1, 0.15, 0.2],
    [0, 1, 1, 0]
  );

  // Quiz content appears after title fades
  const quizOpacity = useTransform(
    scrollYProgress,
    [0.15, 0.2, 0.8, 1],
    [0, 1, 1, 0]
  );

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showResult, setShowResult] = useState(false);
  const [showParticles, setShowParticles] = useState(false);

  const questionProgress = useTransform(
    scrollYProgress,
    [0.2, 0.4, 0.6, 0.8],
    [0, 1, 2, 2]
  );

  useEffect(() => {
    const unsubscribe = questionProgress.on("change", (v) => {
      const questionIndex = Math.floor(v);
      if (
        questionIndex !== currentQuestion &&
        questionIndex < quizQuestions.length
      ) {
        setCurrentQuestion(questionIndex);
        setSelectedAnswer(null);
        setShowResult(false);
        setShowParticles(false);
      }
    });
    return unsubscribe;
  }, [questionProgress, currentQuestion]);

  const handleAnswer = (option) => {
    setSelectedAnswer(option);
    setShowResult(true);

    // If correct answer, show particles
    if (option === question.answer) {
      setShowParticles(true);
      // Hide particles after animation
      setTimeout(() => setShowParticles(false), 2000);
    }
  };

  const question = quizQuestions[currentQuestion];
  const isCorrect = selectedAnswer === question.answer;

  return (
    <section ref={ref} className="relative h-[300vh]">
      <div className="sticky top-0 h-screen flex items-center justify-center overflow-hidden bg-white">
        {/* Green Particle Effect for Correct Answers */}
        {showParticles && (
          <div className="absolute inset-0 pointer-events-none z-30">
            {[...Array(20)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-2 h-2 bg-green-400 rounded-full"
                style={{
                  left: `${50 + (Math.random() - 0.5) * 60}%`,
                  top: `${50 + (Math.random() - 0.5) * 60}%`,
                }}
                initial={{ scale: 0, opacity: 1 }}
                animate={{
                  scale: [0, 1, 0],
                  opacity: [1, 1, 0],
                  y: [0, -100],
                  x: [(Math.random() - 0.5) * 200],
                }}
                transition={{
                  duration: 2,
                  delay: i * 0.1,
                  ease: "easeOut",
                }}
              />
            ))}
            {/* Sparkle effects */}
            {[...Array(15)].map((_, i) => (
              <motion.div
                key={`sparkle-${i}`}
                className="absolute text-green-400 text-2xl"
                style={{
                  left: `${50 + (Math.random() - 0.5) * 80}%`,
                  top: `${50 + (Math.random() - 0.5) * 80}%`,
                }}
                initial={{ scale: 0, rotate: 0 }}
                animate={{
                  scale: [0, 1, 0],
                  rotate: [0, 180, 360],
                  opacity: [1, 1, 0],
                }}
                transition={{
                  duration: 1.5,
                  delay: i * 0.05,
                  ease: "easeOut",
                }}
              >
                ✨
              </motion.div>
            ))}
          </div>
        )}

        <motion.div
          style={{ opacity }}
          className="relative z-10 text-center px-6 max-w-4xl w-full"
        >
          <motion.h2
            style={{ opacity: titleOpacity }}
            className="text-4xl md:text-6xl font-bold text-gray-800 mb-12"
          >
            Quick Knowledge Check
          </motion.h2>

          <motion.div
            style={{ opacity: quizOpacity }}
            className="bg-green-50/80 backdrop-blur-md rounded-3xl p-8 md:p-12 border border-green-200"
          >
            {/* Question Counter */}
            <div className="text-green-600 text-lg mb-6 font-semibold">
              Question {currentQuestion + 1} of {quizQuestions.length}
            </div>

            {/* Question */}
            <h3 className="text-2xl md:text-3xl font-semibold text-gray-800 mb-8">
              {question.question}
            </h3>

            {/* Options */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
              {question.options.map((option, index) => (
                <motion.button
                  key={index}
                  onClick={() => handleAnswer(option)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`p-4 rounded-xl text-lg font-medium transition-all ${
                    selectedAnswer === option
                      ? option === question.answer
                        ? "bg-green-500 text-white shadow-lg"
                        : "bg-red-500 text-white shadow-lg"
                      : "bg-white/70 text-gray-800 hover:bg-green-100 border border-green-200"
                  }`}
                >
                  {option}
                </motion.button>
              ))}
            </div>

            {/* Result */}
            {showResult && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className={`p-6 rounded-xl ${
                  isCorrect
                    ? "bg-green-100 border border-green-300"
                    : "bg-red-100 border border-red-300"
                }`}
              >
                <p className="text-xl font-semibold text-gray-800">
                  {isCorrect ? "✓ Correct!" : "✗ Incorrect"}
                </p>
                {!isCorrect && (
                  <p className="text-gray-600 mt-2">
                    The correct answer is: {question.answer}
                  </p>
                )}
              </motion.div>
            )}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
