// components/Footer.tsx
"use client";

import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  ShieldCheck,
  Stethoscope,
} from "lucide-react";

export default function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="relative bg-slate-900 text-slate-300 overflow-hidden"
    >
      {/* SOFT TOP GLOW */}
      <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[600px] h-[200px] bg-purple-600/10 blur-3xl" />

      <div className="relative max-w-6xl mx-auto px-6 py-20 grid md:grid-cols-3 gap-12">

        {/* BRAND */}
        <div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center shadow-md">
              <Stethoscope className="w-5 h-5 text-white" />
            </div>
            <h3 className="text-lg font-semibold text-white">
              Telehealth Platform
            </h3>
          </div>

          <p className="mt-5 text-sm text-slate-400 leading-relaxed max-w-sm">
            Secure, reliable, and AI-powered healthcare solutions
            built for modern patients and medical professionals.
          </p>

          {/* TRUST */}
          <div className="mt-5 flex items-center gap-2 text-xs text-slate-400">
            <ShieldCheck className="w-4 h-4 text-purple-400" />
            HIPAA-compliant & secure infrastructure
          </div>
        </div>

        {/* LINKS */}
        <div>
          <h4 className="font-semibold text-white mb-5">
            Quick Links
          </h4>
          <ul className="space-y-3 text-sm">
            {["About Us", "Services", "Privacy Policy", "Terms & Conditions"].map(
              (link, i) => (
                <li
                  key={i}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  {link}
                </li>
              )
            )}
          </ul>
        </div>

        {/* CONTACT */}
        <div>
          <h4 className="font-semibold text-white mb-5">
            Contact
          </h4>

          <div className="space-y-4 text-sm">
            <div className="flex items-center gap-3 hover:text-white transition-colors cursor-pointer">
              <Mail className="w-4 h-4 text-purple-400" />
              support@telehealth.com
            </div>

            <div className="flex items-center gap-3 hover:text-white transition-colors cursor-pointer">
              <Phone className="w-4 h-4 text-purple-400" />
              +91 98765 43210
            </div>
          </div>
        </div>

      </div>

      {/* BOTTOM BAR */}
      <div className="border-t border-slate-800 text-center py-5 text-xs text-slate-500">
        © 2025 Telehealth Platform. All rights reserved.
      </div>
    </motion.footer>
  );
}

