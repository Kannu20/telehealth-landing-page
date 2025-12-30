// components/FinalCTA.tsx
"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function FinalCTA() {
  return (
    <motion.section
      className="
        relative py-32 overflow-hidden text-white
        bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600
        bg-[length:200%_200%]
      "
      animate={{
        backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
      }}
      transition={{
        duration: 14,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    >
      {/* GLOW BLOB 1 */}
      <motion.div
        className="absolute -top-40 -left-40 w-[420px] h-[420px] bg-white/15 rounded-full blur-3xl"
        animate={{
          x: [0, 40, 0],
          y: [0, 30, 0],
          scale: [1, 1.15, 1],
        }}
        transition={{
          duration: 22,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* GLOW BLOB 2 */}
      <motion.div
        className="absolute bottom-[-120px] right-[-160px] w-[420px] h-[420px] bg-white/10 rounded-full blur-3xl"
        animate={{
          x: [0, -40, 0],
          y: [0, -30, 0],
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 26,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* CONTENT */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="relative max-w-3xl mx-auto px-6 text-center"
      >
        {/* BADGE */}
        <span className="inline-block mb-5 px-4 py-1 text-sm rounded-full bg-white/20 backdrop-blur">
          Trusted Healthcare Platform
        </span>

        {/* HEADING */}
        <h2 className="text-4xl md:text-5xl font-bold leading-tight">
          Ready to Transform Your Healthcare Experience?
        </h2>

        {/* SUBTEXT */}
        <p className="mt-5 text-white/90 leading-relaxed">
          Secure consultations, intelligent AI assistance,
          and seamless digital care — all in one platform.
        </p>

        {/* CTA BUTTON */}
        <motion.button
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          className="
            group mt-10 inline-flex items-center gap-3
            px-9 py-4 rounded-xl
            bg-white text-purple-700
            font-semibold
            shadow-lg hover:shadow-2xl
            transition-all
          "
        >
          Get Started Today
          <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </motion.button>

        {/* TRUST NOTE */}
        <p className="mt-6 text-xs text-white/70">
          No credit card required • Secure & compliant
        </p>
      </motion.div>
    </motion.section>
  );
}
