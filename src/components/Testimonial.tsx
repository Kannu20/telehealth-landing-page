// components/Testimonials.tsx
"use client";

import { motion } from "framer-motion";
import { BadgeCheck } from "lucide-react";

const testimonials = [
  {
    name: "Ankit Kumar",
    role: "Patient",
    message:
      "The consultation process was smooth and secure. I received my digital prescription within minutes.",
    verified: false,
  },
  {
    name: "Dr. Keshav Kumar",
    role: "General Physician",
    message:
      "This platform significantly reduces administrative work and allows me to focus more on patient care.",
    verified: true,
  },
  {
    name: "Mohit Jain",
    role: "Patient",
    message:
      "The AI symptom checker helped me understand my condition before consulting a doctor. Highly reliable.",
    verified: false,
  },
];

export default function Testimonials() {
  return (
    <section className="py-28 bg-slate-50">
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
            Trusted by Patients & Doctors
          </h2>
          <p className="mt-4 text-slate-600 leading-relaxed">
            Real experiences from users who rely on our platform
            for secure and efficient healthcare.
          </p>
        </motion.div>

        {/* TESTIMONIALS GRID */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.2 } },
          }}
          className="mt-16 grid md:grid-cols-3 gap-8"
        >
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              variants={{
                hidden: { opacity: 0, y: 35 },
                visible: { opacity: 1, y: 0 },
              }}
              whileHover={{ y: -8, scale: 1.04 }}
              transition={{ duration: 0.3 }}
              className="
                relative p-8 rounded-2xl
                bg-white
                border border-slate-200
                shadow-sm hover:shadow-xl
                transition-all
              "
            >
              {/* QUOTE MARK */}
              <span className="absolute top-6 right-6 text-5xl text-purple-100 font-serif">
                “
              </span>

              {/* MESSAGE */}
              <p className="relative text-slate-700 text-sm leading-relaxed">
                {t.message}
              </p>

              {/* USER */}
              <div className="mt-6 flex items-center gap-4">
                {/* Avatar */}
                <div className="w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center font-semibold text-purple-600">
                  {t.name.charAt(0)}
                </div>

                <div>
                  <div className="flex items-center gap-2">
                    <p className="font-semibold text-slate-900">
                      {t.name}
                    </p>

                    {/* VERIFIED BADGE */}
                    {t.verified && (
                      <span className="flex items-center gap-1 text-xs text-purple-600 bg-purple-100 px-2 py-[2px] rounded-full">
                        <BadgeCheck className="w-3 h-3" />
                        Verified
                      </span>
                    )}
                  </div>

                  <p className="text-xs text-slate-500">
                    {t.role}
                  </p>
                </div>
              </div>

              {/* ACCENT */}
              <div className="mt-6 h-[3px] w-10 rounded-full bg-gradient-to-r from-purple-500 to-blue-500 opacity-70" />
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
