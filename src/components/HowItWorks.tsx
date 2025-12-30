// components/HowItWorks.tsx
"use client";

import { motion } from "framer-motion";
import { UserPlus, Search, CreditCard, Video } from "lucide-react";

const steps = [
  {
    title: "Register",
    desc: "Quick sign-up with phone verification. Takes under 2 minutes.",
    icon: UserPlus,
  },
  {
    title: "Find a Doctor",
    desc: "Browse doctors by specialty, location, language, and ratings.",
    icon: Search,
  },
  {
    title: "Book & Pay",
    desc: "Select a convenient time slot and complete secure payment.",
    icon: CreditCard,
  },
  {
    title: "Consult",
    desc: "Join video call, chat, share files, and receive prescription.",
    icon: Video,
  },
];

export default function HowItWorks() {
  return (
    <section className="py-28 bg-white">
      <div className="max-w-6xl mx-auto px-6">

        {/* HEADING */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl mx-auto"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900">
            How It Works
          </h2>
          <p className="mt-4 text-slate-600 leading-relaxed">
            Get expert medical care in just a few simple steps —
            designed to be fast, secure, and hassle-free.
          </p>
        </motion.div>

        {/* STEPS GRID */}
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
          className="mt-16 grid md:grid-cols-4 gap-8"
        >
          {steps.map((step, i) => {
            const Icon = step.icon;

            return (
              <motion.div
                key={i}
                variants={{
                  hidden: { opacity: 0, y: 35 },
                  visible: { opacity: 1, y: 0 },
                }}
                whileHover={{ y: -10, scale: 1.04 }}
                transition={{ duration: 0.3 }}
                className="
                  group relative p-8 rounded-2xl
                  bg-slate-50
                  border border-slate-200
                  shadow-sm hover:shadow-xl
                  text-center
                  transition-all
                "
              >
                {/* STEP BADGE (ANIMATED) */}
                <motion.div
                  whileHover={{
                    scale: 1.15,
                    boxShadow: "0 10px 30px rgba(124,58,237,0.4)",
                  }}
                  transition={{ type: "spring", stiffness: 300 }}
                  className="
                    absolute -top-4 left-1/2 -translate-x-1/2
                    w-9 h-9 rounded-full
                    bg-purple-600 text-white
                    flex items-center justify-center
                    text-sm font-bold
                  "
                >
                  {i + 1}
                </motion.div>

                {/* ICON */}
                <div className="mx-auto mt-6 mb-4 w-14 h-14 flex items-center justify-center rounded-xl bg-purple-100">
                  <Icon className="w-7 h-7 text-purple-600" />
                </div>

                {/* CONTENT */}
                <h3 className="text-lg font-semibold text-slate-900">
                  {step.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {step.desc}
                </p>

                {/* ACCENT */}
                <div className="mx-auto mt-6 h-[3px] w-10 rounded-full bg-gradient-to-r from-purple-500 to-blue-500 opacity-70" />
              </motion.div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
}
