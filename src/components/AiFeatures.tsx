// components/AiFeatures.tsx
"use client";

import { motion } from "framer-motion";
import { Brain, Stethoscope, BellRing } from "lucide-react";

const features = [
  {
    title: "Symptom Checker",
    desc: "AI-driven symptom analysis to provide early medical guidance and risk indicators.",
    icon: Brain,
    confidence: 92,
  },
  {
    title: "Doctor Assistant",
    desc: "Intelligent summaries, clinical insights, and decision support for doctors.",
    icon: Stethoscope,
    confidence: 96,
  },
  {
    title: "Smart Alerts",
    desc: "Real-time alerts for drug interactions, allergies, and safety risks.",
    icon: BellRing,
    confidence: 98,
  },
];

export default function AiFeatures() {
  return (
    <section className="relative py-28 bg-gradient-to-r from-slate-900 to-slate-800 text-white overflow-hidden">
      
      {/* BACKGROUND AI GLOW */}
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl" />
      <div className="absolute bottom-0 -right-32 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl" />

      <div className="relative max-w-6xl mx-auto px-6">

        {/* HEADING */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl mx-auto"
        >
          <h2 className="text-4xl md:text-5xl font-bold">
            AI Powered Healthcare
          </h2>
          <p className="mt-4 text-white/80 leading-relaxed">
            Artificial intelligence that continuously learns to improve
            accuracy, safety, and clinical decisions.
          </p>
        </motion.div>

        {/* FEATURES GRID */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{
            hidden: {},
            visible: {
              transition: { staggerChildren: 0.2 },
            },
          }}
          className="mt-16 grid md:grid-cols-3 gap-8"
        >
          {features.map((feature, i) => {
            const Icon = feature.icon;

            return (
              <motion.div
                key={i}
                variants={{
                  hidden: { opacity: 0, y: 40 },
                  visible: { opacity: 1, y: 0 },
                }}
                whileHover={{ y: -10, scale: 1.05 }}
                transition={{ duration: 0.35 }}
                className="
                  relative p-8 rounded-2xl
                  bg-white/10 backdrop-blur-xl
                  border border-white/10
                  shadow-lg hover:shadow-purple-500/20
                  transition-all
                "
              >
                {/* ICON WITH AI CORE */}
                <div className="relative w-14 h-14 mb-6 flex items-center justify-center">
                  <div className="relative w-14 h-14 rounded-xl bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center shadow-lg">
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                </div>

                {/* CONTENT */}
                <h3 className="text-lg font-semibold">
                  {feature.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-white/80">
                  {feature.desc}
                </p>

                {/* AI CONFIDENCE */}
                <div className="mt-6">
                  <div className="flex justify-between text-xs text-white/70 mb-2">
                    <span>AI Confidence</span>
                    <span>{feature.confidence}%</span>
                  </div>

                  <div className="w-full h-2 rounded-full bg-white/20 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${feature.confidence}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.2, ease: "easeOut" }}
                      className="h-full rounded-full bg-gradient-to-r from-purple-500 to-blue-500"
                    />
                  </div>
                </div>

              </motion.div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
}
