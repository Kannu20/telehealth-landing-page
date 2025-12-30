// components/Navbar.tsx
"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Home,
  Stethoscope,
  Sparkles,
  MessageCircle,
  ArrowRight,
} from "lucide-react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      setScrolled(scrollTop > 60);

      const docHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

      const progress = (scrollTop / docHeight) * 100;
      setScrollProgress(progress);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const section = document.getElementById(id);
    if (!section) return;

    const yOffset = -90;
    const y =
      section.getBoundingClientRect().top +
      window.pageYOffset +
      yOffset;

    window.scrollTo({ top: y, behavior: "smooth" });
  };

  const navItems = [
    { label: "Home", icon: Home, id: "home" },
    { label: "Services", icon: Stethoscope, id: "services" },
    { label: "AI Features", icon: Sparkles, id: "ai" },
    { label: "Testimonials", icon: MessageCircle, id: "testimonials" },
  ];

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className={`fixed top-0 left-0 w-full z-50 transition-all ${
        scrolled
          ? "bg-white/80 backdrop-blur-xl border-b border-slate-200 shadow-sm"
          : "bg-transparent"
      }`}
    >
      {/* SCROLL PROGRESS BAR */}
      <div className="absolute top-0 left-0 w-full h-[2px]">
        <div
          className="h-full bg-gradient-to-r from-purple-500 to-blue-500 transition-all"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      <nav className="max-w-6xl mx-auto px-6 h-[72px] flex items-center justify-between">

        {/* LOGO */}
        <div
          onClick={() => scrollToSection("home")}
          className={`font-bold text-lg cursor-pointer tracking-wide transition-colors ${
            scrolled ? "text-slate-900" : "text-white"
          }`}
        >
          
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center shadow-md">
              <Stethoscope className="w-5 h-5 text-white" />
            </div>
            <h3 className="text-lg font-semibold text-black">
              Telehealth Platform
            </h3>
          </div>
        </div>

        {/* NAV LINKS */}
        <ul
          className={`hidden md:flex items-center gap-10 text-sm font-medium ${
            scrolled ? "text-slate-700" : "text-white/90"
          }`}
        >
          {navItems.map((item, i) => {
            const Icon = item.icon;
            return (
              <li
                key={i}
                onClick={() => scrollToSection(item.id)}
                className="relative flex items-center gap-2 cursor-pointer group"
              >
                <Icon className="w-4 h-4 opacity-80" />
                <span>{item.label}</span>

                {/* underline */}
                <span className="absolute left-0 -bottom-2 h-[2px] w-0 bg-gradient-to-r from-purple-500 to-blue-500 transition-all duration-300 group-hover:w-full" />
              </li>
            );
          })}
        </ul>

        <motion.button
            variants={{
              hidden: { y: 20, opacity: 0 },
              visible: { y: 0, opacity: 1 },
            }}
            whileHover={{ scale: 1.07 }}
            whileTap={{ scale: 0.95 }}
            className=" hidden md:inline-flex items-center gap-2
            px-5 py-2.5 rounded-xl text-sm font-semibold
            transition-all group cursor-pointer bg-white text-purple-700"
          >
            Register
          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </motion.button>

      </nav>
    </motion.header>
  );
}
