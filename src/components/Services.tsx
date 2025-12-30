// components/Services.tsx
"use client";

import { motion } from "framer-motion";
import {
  Video,
  FileText,
  Folder,
  CalendarCheck,
  AlertTriangle,
  ShieldCheck,
} from "lucide-react";

const services = [
  {
    title: "Video Consultations",
    description: "Face-to-face doctor meetings via secure video",
    icon: Video,
  },
  {
    title: "Digital Prescriptions",
    description: "Electronically signed prescriptions delivered instantly",
    icon: FileText,
  },
  {
    title: "Medical Records",
    description: "Centralized storage for health documents",
    icon: Folder,
  },
  {
    title: "Easy Booking",
    description: "Search doctors and book appointments in real time",
    icon: CalendarCheck,
  },
  {
    title: "Drug Interaction Checker",
    description: "Automated safety alerts for medication conflicts",
    icon: AlertTriangle,
  },
  {
    title: "HIPAA Grade Security",
    description: "Military-grade encryption for complete data protection",
    icon: ShieldCheck,
  },
];

export default function Services() {
  return (
    <section className="py-28 bg-slate-50">
      <div className="max-w-6xl mx-auto px-6 ">

        {/* HEADING */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900">
            Core Services
          </h2>
          <p className="mt-4 text-slate-600 max-w-xl mx-auto">
            Everything you need for seamless, secure, and modern healthcare —
            built for patients and professionals.
          </p>
        </motion.div>

        {/* SERVICES GRID */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: 0.15,
              },
            },
          }}
          className="mt-16 grid md:grid-cols-3 gap-8"
        >
          {services.map((service, i) => {
            const Icon = service.icon;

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
                  group relative
                  p-8 rounded-2xl
                  bg-white
                  border border-slate-200
                  shadow-sm hover:shadow-xl
                  transition-all
                "
              >
                {/* ICON */}
                <div className="w-14 h-14 flex items-center justify-center rounded-xl bg-purple-100 group-hover:bg-purple-600 transition-colors">
                  <Icon className="w-7 h-7 text-purple-600 group-hover:text-white transition-colors" />
                </div>

                {/* CONTENT */}
                <h3 className="mt-6 text-lg font-semibold text-slate-900">
                  {service.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {service.description}
                </p>

                {/* ACCENT */}
                <div className="mt-6 h-[3px] w-10 rounded-full bg-gradient-to-r from-purple-500 to-blue-500 opacity-70" />
              </motion.div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
}
