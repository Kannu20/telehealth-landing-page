"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  HeartPulse,
  ShieldCheck,
  FileText,
  Users,
  Eye,
  Stethoscope,
  BadgeCheck,
  Activity,
  Lock,
  Globe,
} from "lucide-react";

const doctors = [
  {
    name: "Dr. Ananya Sharma",
    role: "General Physician (MBBS)",
    img: "/doctors/doctor-1.webp",
  },
  {
    name: "Dr. Rohan Mehta",
    role: "Internal Medicine (MD)",
    img: "/doctors/doctor-2.webp",
  },
  {
    name: "Dr. Neha Verma",
    role: "Primary Care Specialist",
    img: "/doctors/doctor-3.jpg",
  },
];

export default function AboutUs() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 overflow-hidden">

      {/* HERO */}
      <section className="relative overflow-hidden
  bg-gradient-to-br from-blue-700 via-indigo-700 to-blue-900
  text-white py-36 px-6">

        {/* ---------- animated background glows ---------- */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-24 -left-24 w-[420px] h-[420px]
      bg-blue-500/30 rounded-full blur-[120px] animate-pulse" />

          <div className="absolute top-1/3 -right-32 w-[460px] h-[460px]
      bg-indigo-500/30 rounded-full blur-[140px] animate-pulse" />

          <div className="absolute bottom-0 left-1/3 w-[360px] h-[360px]
      bg-cyan-400/20 rounded-full blur-[120px]" />
        </div>

        {/* ---------- grid overlay (very subtle) ---------- */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.06)_1px,transparent_1px),
                                   linear-gradient(to_bottom,rgba(255,255,255,0.06)_1px,transparent_1px)]
                  bg-[size:60px_60px] opacity-[0.15]" />

        {/* ---------- content ---------- */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative max-w-5xl mx-auto text-center"
        >
          {/* trust pill */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-1.5
        rounded-full bg-white/10 backdrop-blur border border-white/20
        text-sm mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            Medical-grade AI • Verified Doctors
          </motion.div>

          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            Trusted <span className="text-blue-200">AI-Powered</span><br />
            Telehealth Platform
          </h1>

          <p className="text-lg md:text-xl text-white/90 max-w-3xl mx-auto mb-10 leading-relaxed">
            Ethical AI combined with licensed medical professionals to deliver
            safe, structured, and reliable healthcare guidance — anytime, anywhere.
          </p>

          {/* CTA buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              className="px-8 py-4 rounded-xl font-semibold
        bg-white text-blue-700 hover:bg-blue-50
        transition shadow-lg shadow-blue-900/30"
            >
              Start Consultation
            </button>

            <button
              className="px-8 py-4 rounded-xl font-semibold
        bg-white/10 backdrop-blur border border-white/20
        hover:bg-white/20 transition"
            >
              Learn How It Works
            </button>
          </div>
        </motion.div>
      </section>


      {/* STATS */}
      <section className="relative py-16 px-6 bg-gradient-to-b from-slate-50 to-white overflow-hidden border-gray-200 border-t border-b">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">

          <Stat
            icon={<Activity className="w-6 h-6" />}
            value="24×7"
            label="AI Availability"
          />

          <Stat
            icon={<BadgeCheck className="w-6 h-6" />}
            value="100%"
            label="Verified Doctors"
          />

          <Stat
            icon={<Lock className="w-6 h-6" />}
            value="Secure"
            label="Data Protection"
          />

          <Stat
            icon={<Globe className="w-6 h-6" />}
            value="Remote"
            label="Global Access"
          />
        </div>
      </section>


      {/* OVERVIEW */}
      <section className="relative py-24 px-6 bg-white overflow-hidden">

        {/* soft background accents */}
        <div className="absolute -top-24 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-1/4 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl" />

        <div className="relative max-w-6xl mx-auto">

          {/* Header */}
          <div className="mb-12">
            <h2 className="text-5xl md:text-4xl font-semibold mb-3">
              What We Do
            </h2>
            <p className="text-slate-500 text-lg max-w-2xl">
              Human expertise powered by responsible AI
            </p>
          </div>

          {/* Main Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="relative bg-white/80 backdrop-blur
                 border border-slate-200 rounded-3xl
                 p-10 shadow-sm hover:shadow-xl transition"
          >

            {/* subtle gradient overlay */}
            <div className="absolute inset-0 rounded-3xl
                      bg-gradient-to-br from-blue-500/5 to-indigo-500/5
                      opacity-0 hover:opacity-100 transition" />

            <div className="relative space-y-4">
              <p className="text-slate-700 text-lg leading-relaxed">
                We help users <span className="font-medium text-slate-900">understand symptoms</span>,
                prepare for consultations, and review
                <span className="font-medium text-slate-900"> structured AI-assisted summaries</span>
                — without replacing professional medical judgment.
              </p>

              <p className="text-slate-600 text-base leading-relaxed">
                Every interaction is designed around medical responsibility,
                transparency, and strong user privacy, ensuring patients feel informed,
                confident, and safe at every step.
              </p>

              {/* value bullets */}
              <div className="flex flex-wrap gap-3 pt-4">
                <span className="px-4 py-1.5 rounded-full text-sm bg-blue-600/10 text-blue-700">
                  Ethical AI
                </span>
                <span className="px-4 py-1.5 rounded-full text-sm bg-indigo-600/10 text-indigo-700">
                  Human-in-the-loop
                </span>
                <span className="px-4 py-1.5 rounded-full text-sm bg-slate-600/10 text-slate-700">
                  Privacy First
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>


      {/* FEATURES */}

      <section className="relative py-24 px-6 bg-gradient-to-b from-slate-100 to-white overflow-hidden">

        {/* subtle background glow */}
        <div className="absolute -top-20 left-1/3 w-96 h-96 bg-blue-400/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-indigo-400/10 rounded-full blur-3xl" />

        <Header
          title="Key Capabilities"
          subtitle="Designed for clarity, safety, and long-term patient trust"
        />

        <div className="relative max-w-6xl mx-auto grid md:grid-cols-2 gap-10">

          {/* CARD 1 */}
          <FeatureCard
            icon={<FileText />}
            title="Consultation Reports"
            desc="Downloadable, structured summaries that help patients revisit medical guidance, share insights with doctors, and stay informed after every consultation."
            highlight="PDF • Secure • Easy to Share"
          />

          {/* CARD 2 */}
          <FeatureCard
            icon={<Users />}
            title="Guidance for Minors"
            desc="Carefully designed workflows ensure parental involvement, helping families make responsible and well-informed healthcare decisions for children."
            highlight="Parent-Approved • Safe • Transparent"
          />

        </div>
      </section>

      {/* DOCTORS */}
      <Section>
        <Header
          title="Our Verified Doctors"
          subtitle="Experienced professionals you can trust"
        />

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">
          {doctors.map((doc, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="group bg-white rounded-2xl p-6 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-indigo-500/10 opacity-0 group-hover:opacity-100 transition" />
              <img
                src={doc.img}
                alt={doc.name}
                className="w-24 h-24 rounded-full object-cover mx-auto mb-4 border relative z-10"
              />
              <h3 className="text-lg font-semibold text-center relative z-10">
                {doc.name}
              </h3>
              <p className="text-sm text-slate-500 text-center mb-3 relative z-10">
                {doc.role}
              </p>
              <div className="flex items-center justify-center gap-1 text-blue-600 text-sm relative z-10">
                <BadgeCheck className="w-4 h-4" />
                Verified Professional
              </div>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* PRIVACY & TRUST */}
      <section className="bg-white py-24 px-6">
        <div className="max-w-6xl mx-auto">

          {/* Header */}
          <div className="mb-12">
            <h2 className="text-3xl font-semibold mb-2">
              Privacy & Trust
            </h2>
            <p className="text-slate-500 text-lg">
              Medical-grade confidentiality at every step
            </p>
          </div>

          {/* Main Card */}
          <div className="relative rounded-3xl p-[1px] bg-gradient-to-r from-blue-500/30 to-indigo-500/30">
            <div className="bg-white rounded-3xl p-10 shadow-sm">

              <p className="text-slate-600 text-lg leading-relaxed mb-10 max-w-4xl">
                We follow strict data-protection and healthcare privacy standards.
                Your personal health information is encrypted, access-controlled,
                and never shared without your explicit consent.
              </p>

              {/* Trust Pillars */}
              <div className="grid md:grid-cols-3 gap-8">

                {/* Pillar 1 */}
                <div className="group flex items-start gap-4 p-6 rounded-2xl hover:bg-slate-50 transition">
                  <div className="text-blue-600 group-hover:scale-110 transition">
                    <Lock className="w-7 h-7" />
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold mb-1">
                      End-to-End Security
                    </h4>
                    <p className="text-slate-500 text-sm leading-relaxed">
                      All medical conversations and reports are protected using
                      modern encryption and secure access controls.
                    </p>
                  </div>
                </div>

                {/* Pillar 2 */}
                <div className="group flex items-start gap-4 p-6 rounded-2xl hover:bg-slate-50 transition">
                  <div className="text-blue-600 group-hover:scale-110 transition">
                    <ShieldCheck className="w-7 h-7" />
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold mb-1">
                      Consent-First Approach
                    </h4>
                    <p className="text-slate-500 text-sm leading-relaxed">
                      Your data is shared only when you explicitly allow it.
                      You stay in full control of your health information.
                    </p>
                  </div>
                </div>

                {/* Pillar 3 */}
                <div className="group flex items-start gap-4 p-6 rounded-2xl hover:bg-slate-50 transition">
                  <div className="text-blue-600 group-hover:scale-110 transition">
                    <BadgeCheck className="w-7 h-7" />
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold mb-1">
                      Healthcare-Grade Standards
                    </h4>
                    <p className="text-slate-500 text-sm leading-relaxed">
                      Designed with medical ethics, privacy laws, and digital
                      healthcare compliance in mind.
                    </p>
                  </div>
                </div>

              </div>
            </div>
          </div>

        </div>
      </section>


      {/* MISSION / VISION */}
      <section className="py-24 px-6 bg-gradient-to-b from-slate-50 to-slate-100">
        <div className="max-w-6xl mx-auto">

          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-3xl font-semibold mb-3">
              Our Purpose
            </h2>
            <p className="text-slate-500 text-lg max-w-2xl mx-auto">
              Guided by ethics, trust, and a long-term vision for digital healthcare
            </p>
          </div>

          {/* Cards */}
          <div className="grid md:grid-cols-2 gap-10">

            {/* Mission */}
            <motion.div
              whileHover={{ y: -6 }}
              transition={{ type: "spring", stiffness: 200 }}
              className="relative p-[1px] rounded-3xl bg-gradient-to-r from-blue-500/40 to-indigo-500/40"
            >
              <div className="bg-white rounded-3xl p-10 h-full shadow-sm">
                <div className="w-14 h-14 rounded-2xl bg-blue-50 flex items-center justify-center mb-6 text-blue-600">
                  <HeartPulse className="w-7 h-7" />
                </div>

                <h3 className="text-2xl font-semibold mb-3">
                  Our Mission
                </h3>

                <p className="text-slate-600 leading-relaxed">
                  To make ethical, reliable, and easy-to-understand healthcare guidance
                  accessible to everyone using responsible AI and modern technology.
                </p>
              </div>
            </motion.div>

            {/* Vision */}
            <motion.div
              whileHover={{ y: -6 }}
              transition={{ type: "spring", stiffness: 200 }}
              className="relative p-[1px] rounded-3xl bg-gradient-to-r from-indigo-500/40 to-blue-500/40"
            >
              <div className="bg-white rounded-3xl p-10 h-full shadow-sm">
                <div className="w-14 h-14 rounded-2xl bg-indigo-50 flex items-center justify-center mb-6 text-indigo-600">
                  <Eye className="w-7 h-7" />
                </div>

                <h3 className="text-2xl font-semibold mb-3">
                  Our Vision
                </h3>

                <p className="text-slate-600 leading-relaxed">
                  To build a future-ready digital healthcare ecosystem where patients
                  feel informed, safe, and confident at every step of their journey.
                </p>
              </div>
            </motion.div>

          </div>
        </div>
      </section>


      {/* DISCLAIMER */}
      <section className="bg-slate-200 py-10 px-6 text-center">
        <p className="text-sm text-slate-600 max-w-4xl mx-auto">
          Disclaimer: This platform provides general medical information only
          and does not replace professional diagnosis or emergency care.
        </p>
      </section>
    </div>
  );
}

/* ---------- REUSABLE UI ---------- */

function Section({ children, grid }: any) {
  return (
    <section
      className={`py-20 px-6 max-w-6xl mx-auto ${grid ? "grid md:grid-cols-2 gap-10" : ""
        }`}
    >
      {children}
    </section>
  );
}

function Header({ title, subtitle }: any) {
  return (
    <div className="max-w-6xl mx-auto mb-10">
      <h2 className="text-3xl font-semibold mb-2 relative inline-block after:absolute after:left-0 after:-bottom-1 after:w-0 after:h-[2px] after:bg-blue-600 hover:after:w-full after:transition-all">
        {title}
      </h2>
      <p className="text-slate-500 text-lg">{subtitle}</p>
    </div>
  );
}

function Card({ children }: any) {
  return (
    <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-lg transition">
      {children}
    </div>
  );
}

function FeatureCard({ icon, title, desc, highlight }: any) {
  return (
    <motion.div
      whileHover={{ y: -8 }}
      transition={{ type: "spring", stiffness: 200, damping: 15 }}
      className="group relative p-8 rounded-3xl bg-white/70 backdrop-blur
                 border border-slate-200 shadow-sm hover:shadow-xl
                 transition overflow-hidden"
    >

      {/* hover glow */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100
                      bg-gradient-to-br from-blue-500/5 to-indigo-500/5
                      transition" />

      {/* icon */}
      <div className="w-14 h-14 flex items-center justify-center
                      rounded-xl bg-blue-600/10 text-blue-600 mb-6
                      group-hover:scale-110 transition">
        {React.cloneElement(icon, { className: "w-7 h-7" })}
      </div>

      <h3 className="text-2xl font-semibold mb-3">
        {title}
      </h3>

      <p className="text-slate-600 leading-relaxed mb-4">
        {desc}
      </p>

      <span className="inline-block text-sm font-medium text-blue-600">
        {highlight}
      </span>
    </motion.div>
  );
}



function Stat({ icon, value, label }: any) {
  return (
    <div className="flex flex-col items-center gap-2 group">
      <div className="text-blue-600 group-hover:scale-110 transition">
        {icon}
      </div>
      <div className="text-xl font-semibold">{value}</div>
      <div className="text-sm text-slate-500">{label}</div>
    </div>
  );
}
