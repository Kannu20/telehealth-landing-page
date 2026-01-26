// // components/Navbar.tsx
// "use client";

// import { useEffect, useState } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import {
//   Home,
//   Stethoscope,
//   Sparkles,
//   MessageCircle,
//   ArrowRight,
//   Menu,
//   X,
// } from "lucide-react";

// export default function Navbar() {
//   const [scrolled, setScrolled] = useState(false);
//   const [scrollProgress, setScrollProgress] = useState(0);
//   const [menuOpen, setMenuOpen] = useState(false);

//   useEffect(() => {
//     const handleScroll = () => {
//       const scrollTop = window.scrollY;
//       setScrolled(scrollTop > 60);

//       const docHeight =
//         document.documentElement.scrollHeight -
//         document.documentElement.clientHeight;

//       setScrollProgress((scrollTop / docHeight) * 100);
//     };

//     window.addEventListener("scroll", handleScroll);
//     handleScroll();
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, []);

//   const scrollToSection = (id: string) => {
//     setMenuOpen(false);
//     const section = document.getElementById(id);
//     if (!section) return;

//     const yOffset = -90;
//     const y =
//       section.getBoundingClientRect().top +
//       window.pageYOffset +
//       yOffset;

//     window.scrollTo({ top: y, behavior: "smooth" });
//   };

//   const navItems = [
//     { label: "Home", icon: Home, id: "home" },
//     { label: "Services", icon: Stethoscope, id: "services" },
//     { label: "AI Features", icon: Sparkles, id: "ai" },
//     { label: "About", icon: MessageCircle, id: "about" },
//   ];

//   return (
//     <>
//       <motion.header
//         initial={{ y: -40, opacity: 0 }}
//         animate={{ y: 0, opacity: 1 }}
//         transition={{ duration: 0.6 }}
//         className={`fixed top-0 left-0 w-full z-50 transition-all ${
//           scrolled
//             ? "bg-blue/80 backdrop-blur-xl border-b border-slate-200 shadow-sm"
//             : "bg-transparent"
//         }`}
//       >
//         {/* PROGRESS BAR */}
//         <div className="absolute top-0 left-0 w-full h-[2px]">
//           <div
//             className="h-full bg-gradient-to-r from-purple-500 to-blue-500"
//             style={{ width: `${scrollProgress}%` }}
//           />
//         </div>

//         <nav className="max-w-7xl mx-auto px-6 h-[72px] flex items-center justify-between">

//           {/* LOGO */}
//           <div
//             onClick={() => scrollToSection("home")}
//             className="flex items-center gap-3 cursor-pointer"
//           >
//             <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center shadow-md">
//               <Stethoscope className="w-5 h-5 text-white" />
//             </div>
//             <h3 className="text-lg font-semibold text-slate-900">
//               Telehealth Platform
//             </h3>
//           </div>

//           {/* DESKTOP NAV */}
//           <ul
//             className={`hidden md:flex items-center gap-10 text-sm font-medium ${
//               scrolled ? "text-slate-700" : "text-white/90"
//             }`}
//           >
//             {navItems.map((item, i) => {
//               const Icon = item.icon;
//               return (
//                 <li
//                   key={i}
//                   onClick={() => scrollToSection(item.id)}
//                   className="relative flex items-center gap-2 cursor-pointer group"
//                 >
//                   <Icon className="w-4 h-4 opacity-80" />
//                   <span>{item.label}</span>
//                   <span className="absolute left-0 -bottom-2 h-[2px] w-0 bg-gradient-to-r from-purple-500 to-blue-500 transition-all duration-300 group-hover:w-full" />
//                 </li>
//               );
//             })}
//           </ul>

//           {/* DESKTOP CTA */}
//           <motion.button
//             whileHover={{ scale: 1.07 }}
//             whileTap={{ scale: 0.95 }}
//             className="hidden md:inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold bg-white text-purple-700"
//           >
//             Register
//             <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
//           </motion.button>

//           {/* MOBILE MENU BUTTON */}
//           <button
//             onClick={() => setMenuOpen(!menuOpen)}
//             className="md:hidden p-2 rounded-lg bg-slate-400"
//           >
//             {menuOpen ? <X /> : <Menu />}
//           </button>
//         </nav>
//       </motion.header>

//       {/* MOBILE MENU */}
//       <AnimatePresence>
//         {menuOpen && (
//           <motion.div
//             initial={{ opacity: 0, y: -20 }}
//             animate={{ opacity: 1, y: 0 }}
//             exit={{ opacity: 0, y: -20 }}
//             className="fixed top-[72px] left-0 w-full bg-white z-40 shadow-md md:hidden"
//           >
//             <ul className="flex flex-col gap-6 px-6 py-8 text-slate-800 font-medium">
//               {navItems.map((item, i) => {
//                 const Icon = item.icon;
//                 return (
//                   <li
//                     key={i}
//                     onClick={() => scrollToSection(item.id)}
//                     className="flex items-center gap-3 cursor-pointer"
//                   >
//                     <Icon className="w-4 h-4 text-purple-600" />
//                     {item.label}
//                   </li>
//                 );
//               })}

//               <button className="mt-4 flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold">
//                 Register
//                 <ArrowRight className="w-4 h-4" />
//               </button>
//             </ul>
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </>
//   );
// }

"use client";

import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Home,
  Stethoscope,
  Sparkles,
  MessageCircle,
  Phone,
  ArrowRight,
  Menu,
  X,
} from "lucide-react";

export default function Navbar() {
  const router = useRouter();
  const pathname = usePathname();

  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  const isHome = pathname === "/";

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      setScrolled(scrollTop > 60);

      const docHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

      setScrollProgress((scrollTop / docHeight) * 100);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navigate = (id?: string, path?: string) => {
    setMenuOpen(false);

    // Page navigation
    if (path) {
      router.push(path);
      return;
    }

    // Section navigation
    if (!id) return;

    if (!isHome) {
      router.push(`/#${id}`);
      return;
    }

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
    { label: "About", icon: MessageCircle, path: "/about" },
    { label: "Contact", icon: Phone, path: "/contact" },
  ];

  return (
    <>
      <motion.header
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className={`fixed top-0 left-0 w-full z-50 transition-all ${
          scrolled
            ? "bg-white/80 backdrop-blur-xl border-b border-slate-200 shadow-sm text-slate-700"
            : "bg-transparent"
        }`}
      >
        {/* PROGRESS BAR */}
        <div className="absolute top-0 left-0 w-full h-[2px]">
          <div
            className="h-full bg-gradient-to-r from-purple-500 to-blue-500"
            style={{ width: `${scrollProgress}%` }}
          />
        </div>

        <nav className="max-w-7xl mx-auto px-6 h-[72px] flex items-center justify-between">
          {/* LOGO */}
          <div
            onClick={() => navigate("home")}
            className="flex items-center gap-3 cursor-pointer"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center shadow-md">
              <Stethoscope className="w-5 h-5 text-white" />
            </div>
            <h3 className="text-lg font-semibold text-slate-900">
              Telehealth Platform
            </h3>
          </div>

          {/* DESKTOP NAV */}
          <ul
            className={`hidden md:flex items-center gap-10 text-sm font-medium text-black/200 ${
              scrolled ? "text-slate-700" : "text-black/390"
            }`}
          >
            {navItems.map((item, i) => {
              const Icon = item.icon;
              return (
                <li
                  key={i}
                  onClick={() => navigate(item.id, item.path)}
                  className="relative flex items-center gap-2 cursor-pointer group"
                >
                  <Icon className="w-4 h-4 opacity-80" />
                  <span>{item.label}</span>
                  <span className="absolute left-0 -bottom-2 h-[2px] w-0 bg-gradient-to-r from-purple-500 to-blue-500 transition-all duration-300 group-hover:w-full" />
                </li>
              );
            })}
          </ul>

          {/* CTA */}
          <motion.button
            whileHover={{ scale: 1.07 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => router.push("/register")}
            className="hidden md:inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold bg-white text-purple-700"
          >
            Register
            <ArrowRight className="w-4 h-4" />
          </motion.button>

          {/* MOBILE MENU BTN */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden p-2 rounded-lg bg-slate-200"
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </nav>
      </motion.header>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-[72px] left-0 w-full bg-white z-40 shadow-md md:hidden"
          >
            <ul className="flex flex-col gap-6 px-6 py-8 text-slate-800 font-medium">
              {navItems.map((item, i) => {
                const Icon = item.icon;
                return (
                  <li
                    key={i}
                    onClick={() => navigate(item.id, item.path)}
                    className="flex items-center gap-3 cursor-pointer"
                  >
                    <Icon className="w-4 h-4 text-purple-600" />
                    {item.label}
                  </li>
                );
              })}

              <button
                onClick={() => router.push("/register")}
                className="mt-4 flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold"
              >
                Register
                <ArrowRight className="w-4 h-4" />
              </button>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
