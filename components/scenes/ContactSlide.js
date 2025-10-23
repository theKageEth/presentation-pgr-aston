"use client";

import { motion } from "framer-motion";

export default function ContactSlide() {
  return (
    <section className="relative min-h-screen">
      <div className="h-screen flex items-center justify-center overflow-hidden bg-linear-to-br from-slate-900 via-slate-800 to-green-900">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="relative z-10 text-center px-6 max-w-4xl"
        >
          {/* Questions */}
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl text-gray-200 mb-16 font-light"
          >
            Questions?
          </motion.p>

          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
            className="w-32 h-1 bg-green-500 mx-auto mb-20"
          />

          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            viewport={{ once: true }}
            className="bg-white/5 backdrop-blur-md rounded-3xl p-10 md:p-14 space-y-8"
          >
            {/* Name */}
            <div className="mb-6">
              <p className="text-3xl md:text-4xl font-bold text-white mb-3">
                [Your Name]
              </p>
              <p className="text-xl md:text-2xl text-gray-400">
                PhD Researcher
              </p>
            </div>

            {/* Program */}
            <div className="py-6 border-y border-white/10">
              <p className="text-2xl md:text-3xl text-green-400 font-semibold mb-2">
                Net Zero CDT Programme
              </p>
              <p className="text-xl text-gray-400 mt-2">Aston University</p>
            </div>

            {/* Email */}
            <div className="pt-4">
              <p className="text-sm text-gray-500 uppercase tracking-wider mb-3">
                Contact
              </p>
              <a
                href="mailto:250838087@aston.ac.uk"
                className="text-2xl md:text-3xl text-white hover:text-green-400 transition-colors font-mono block"
              >
                250838087@aston.ac.uk
              </a>
            </div>
          </motion.div>

          {/* Footer tagline */}
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.2 }}
            viewport={{ once: true }}
            className="text-gray-500 mt-12 text-sm md:text-base"
          >
            Building a sustainable future, one material at a time
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}
