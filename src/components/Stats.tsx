// components/Stats.tsx
"use client";

import { motion, useInView } from "framer-motion";
import { useCountUp } from "../hooks/useCountUp";
import { useRef } from "react";
import {
  Stethoscope,
  Activity,
  Users,
  Headset,
} from "lucide-react";

const stats = [
  {
    value: 10000,
    suffix: "+",
    label: "Verified Doctors",
    icon: Stethoscope,
  },
  {
    value: 99.9,
    suffix: "%",
    label: "Platform Uptime",
    icon: Activity,
  },
  {
    value: 50000,
    suffix: "+",
    label: "Consultations",
    icon: Users,
  },
  {
    value: 24,
    suffix: "/7",
    label: "Support",
    icon: Headset,
  },
];

export default function Stats() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <section className="py-28 bg-slate-50">
      <div className="max-w-6xl mx-auto px-4">

        {/* HEADING */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl mx-auto"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900">
            Trusted by Thousands Nationwide
          </h2>
          <p className="mt-4 text-slate-600 leading-relaxed">
            Reliable healthcare infrastructure trusted by patients
            and medical professionals across the country.
          </p>
        </motion.div>

        {/* STATS GRID */}
        <motion.div
          ref={ref}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: 0.2,
              },
            },
          }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8"
        >
          {stats.map((stat, i) => {
            const count = useCountUp(
              isInView ? stat.value : 0,
              1200
            );
            const Icon = stat.icon;

            return (
              <motion.div
                key={i}
                variants={{
                  hidden: { opacity: 0, y: 30 },
                  visible: { opacity: 1, y: 0 },
                }}
                whileHover={{ y: -8, scale: 1.04 }}
                transition={{ duration: 0.3 }}
                className="
                  relative p-8 rounded-2xl
                  bg-white
                  shadow-sm hover:shadow-xl
                  border border-slate-200
                  text-center
                  transition-all
                "
              >
                {/* ICON */}
                <div className="mx-auto mb-4 w-12 h-12 flex items-center justify-center rounded-xl bg-purple-100">
                  <Icon className="w-6 h-6 text-purple-600" />
                </div>

                {/* NUMBER */}
                <p className="text-3xl md:text-4xl font-bold text-slate-900">
                  {stat.value === 99.9
                    ? count.toFixed(1)
                    : count}
                  <span className="text-purple-600">
                    {stat.suffix}
                  </span>
                </p>

                {/* ACCENT LINE */}
                <div className="mx-auto mt-3 mb-4 h-[3px] w-10 rounded-full bg-gradient-to-r from-purple-500 to-blue-500" />

                {/* LABEL */}
                <p className="text-sm text-slate-600 tracking-wide">
                  {stat.label}
                </p>
              </motion.div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
}
