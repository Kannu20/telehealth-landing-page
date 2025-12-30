// components/Hero.tsx
"use client";

import { motion } from "framer-motion";
import { ShieldCheck, Clock, Stethoscope } from "lucide-react";

export default function Hero() {

  return (
    <section className="relative pt-32 pb-24 overflow-hidden bg-gradient-to-r from-purple-600 to-blue-600 text-white">

      {/* BACKGROUND GLOW ORBS */}
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-purple-400/30 rounded-full blur-3xl" />
      <div className="absolute bottom-0 -right-24 w-96 h-96 bg-blue-400/30 rounded-full blur-3xl" />

      <div className="relative max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">

        {/* LEFT CONTENT */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.25 } },
          }}
        >
          {/* HEADING */}
          <motion.h1
            variants={{
              hidden: { y: 40, opacity: 0 },
              visible: { y: 0, opacity: 1 },
            }}
            className="text-4xl md:text-5xl font-bold leading-tight"
          >
            <span className="text-white">
              Quality Healthcare at
            </span>
            <br />
            <span className="text-blue-700">
              Your Fingertips
            </span>
          </motion.h1>


          {/* SUBTEXT */}
          <motion.p
            variants={{
              hidden: { y: 30, opacity: 0 },
              visible: { y: 0, opacity: 1 },
            }}
            className="mt-6 text-lg text-white leading-relaxed max-w-md"
          >
            Secure video consultations, AI-powered assistance,
            and instant digital prescriptions — anytime, anywhere.
          </motion.p>

          {/* CTA */}
          <motion.button
            variants={{
              hidden: { y: 20, opacity: 0 },
              visible: { y: 0, opacity: 1 },
            }}
            whileHover={{ scale: 1.07 }}
            whileTap={{ scale: 0.95 }}
            className="
    mt-8 px-8 py-4
    bg-white/95 text-purple-800
    font-semibold rounded-xl
    shadow-lg hover:shadow-2xl
    transition-all cursor-pointer
  "
          >
            Book Consultation Now
          </motion.button>

          {/* TRUST BADGES */}
          <motion.div
            variants={{
              hidden: { opacity: 0 },
              visible: { opacity: 1 },
            }}
            className="mt-10 flex flex-wrap gap-4"
          >
            <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/15 backdrop-blur text-white text-sm">
              <ShieldCheck className="w-5 h-5 text-purple-200" />
              HIPAA Secure
            </div>

            <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/15 backdrop-blur text-white text-sm">
              <Clock className="w-5 h-5 text-purple-200" />
              24/7 Availability
            </div>

            <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/15 backdrop-blur text-white text-sm">
              <Stethoscope className="w-5 h-5 text-purple-200" />
              Verified Doctors
            </div>
          </motion.div>
        </motion.div>

        {/* RIGHT IMAGE */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          whileHover={{ y: -10, scale: 1.04 }}
          className="hidden md:block"
        >
          <img
            src="https://wallpapers.com/images/hd/medical-doctor-clinical-symbols-2nsmzg70r0to981e.jpg"
            alt="Telehealth Illustration"
            className="w-full h-[320px] object-cover rounded-2xl shadow-2xl"
          />
        </motion.div>

      </div>
    </section>
  );
}
