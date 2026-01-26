// "use client";

// import { motion } from "framer-motion";
// import { Mail, Phone, MapPin, Clock } from "lucide-react";

// export default function ContactUs() {
//   return (

//     <section className="py-20 bg-gradient-to-b from-slate-50 to-white">
//       <div className="max-w-6xl mx-auto px-4">

//         {/* Header */}
//         <div className="text-center mb-14">
//           <h1 className="text-3xl md:text-4xl font-bold text-slate-800">
//             Contact Us
//           </h1>
//           <p className="text-slate-500 mt-4 max-w-xl mx-auto">
//             We’re here to answer your questions and guide you with the right care.
//           </p>
//         </div>

//         {/* Main Grid */}
//         <div className="grid md:grid-cols-2 gap-12 items-start">

//           {/* Contact Info */}
//           <div className="space-y-6">
//             <ContactCard
//               icon={<Phone />}
//               title="Phone"
//               value="+91 96028 70828"
//             />
//             <ContactCard
//               icon={<Mail />}
//               title="Email"
//               value="support@yourclinic.com"
//             />
//             <ContactCard
//               icon={<MapPin />}
//               title="Address"
//               value="Jaipur, Rajasthan, India"
//             />

//             {/* Trust Note */}
//             <div className="flex items-center gap-3 text-sm text-slate-600 bg-blue-50 border border-blue-100 rounded-xl p-4">
//               <Clock className="text-blue-600 w-5 h-5" />
//               Average response time: under 24 hours
//             </div>
//           </div>


//           {/* Contact Form */}
//           <motion.form
//             initial={{ opacity: 0, y: 24 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true }}
//             transition={{ duration: 0.4 }}
//             className="bg-white rounded-2xl shadow-xl p-8 md:p-10 space-y-6"
//           >
//             <div>
//               <label className="text-sm font-medium text-slate-700">
//                 Full Name
//               </label>
//               <input
//                 type="text"
//                 required
//                 placeholder="Enter your full name"
//                 className="mt-2 w-full border rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
//               />
//             </div>

//             <div>
//               <label className="text-sm font-medium text-slate-700">
//                 Email Address
//               </label>
//               <input
//                 type="email"
//                 required
//                 placeholder="Enter your email address"
//                 className="mt-2 w-full border rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
//               />
//             </div>

//             <div>
//               <label className="text-sm font-medium text-slate-700">
//                 Your Message
//               </label>
//               <textarea
//                 rows={4}
//                 required
//                 placeholder="Tell us how we can help you"
//                 className="mt-2 w-full border rounded-lg px-4 py-2.5 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
//               />
//             </div>

//             <button
//               type="submit"
//               className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 rounded-lg transition shadow-md hover:shadow-lg"
//             >
//               Send Message
//             </button>

//             <p className="text-xs text-slate-400 text-center">
//               Your information is safe and will not be shared.
//             </p>
//           </motion.form>

//           <a
//   href="https://wa.me/919602870828?text=Hello%20I%20want%20to%20get%20in%20touch"
//   target="_blank"
//   rel="noopener noreferrer"
//   className="fixed bottom-6 right-6 z-50 bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-xl transition"
//   aria-label="Chat on WhatsApp"
// >
//   <svg
//     xmlns="http://www.w3.org/2000/svg"
//     width="24"
//     height="24"
//     fill="currentColor"
//     viewBox="0 0 16 16"
//   >
//     <path d="M13.601 2.326A7.94 7.94 0 008.008 0C3.58 0 0 3.58 0 8.008a7.96 7.96 0 001.18 4.185L0 16l3.91-1.18a7.98 7.98 0 004.098 1.119h.001c4.428 0 8.008-3.58 8.008-8.008a7.94 7.94 0 00-2.416-5.605z"/>
//   </svg>
// </a>

//         </div>
//         {/* Map Section */}
// <div className="mt-16">
//   <h2 className="text-xl font-semibold text-slate-800 text-center mb-6">
//     Find Us On Map
//   </h2>

//   <div className="w-full h-[320px] md:h-[400px] rounded-2xl overflow-hidden shadow-lg border">
//     <iframe
//       title="Clinic Location"
//       src="https://www.google.com/maps?q=Jaipur,Rajasthan,India&output=embed"
//       className="w-full h-full border-0"
//       loading="lazy"
//       referrerPolicy="no-referrer-when-downgrade"
//     />
//   </div>
// </div>

//       </div>
//     </section>
//   );
// }

// /* Contact Card */
// function ContactCard({
//   icon,
//   title,
//   value,
// }: {
//   icon: React.ReactNode;
//   title: string;
//   value: string;
// }) {
//   return (
//     <div className="group flex items-start gap-4 bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition">
//       <div className="text-blue-600 mt-1 group-hover:scale-110 transition">
//         {icon}
//       </div>
//       <div>
//         <h4 className="font-semibold text-slate-800">{title}</h4>
//         <p className="text-slate-500 text-sm mt-1">{value}</p>
//       </div>
//     </div>


//   );
// }
"use client";

import Navbar from "@/src/components/Navbar";
import Footer from "@/src/components/Footer";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Clock } from "lucide-react";

export default function ContactUs() {
  return (
    <>
      {/* Navbar */}
      <Navbar />

      {/* Page Content */}
      <section className="py-20 bg-gradient-to-b from-slate-50 to-white">
        <div className="max-w-6xl mx-auto px-4">

          {/* Header */}
          <div className="text-center mb-14">
            <h1 className="text-3xl md:text-4xl font-bold text-slate-800">
              Contact Us
            </h1>
            <p className="text-slate-500 mt-4 max-w-xl mx-auto">
              We’re here to answer your questions and guide you with the right care.
            </p>
          </div>

          {/* Main Grid */}
          <div className="grid md:grid-cols-2 gap-12 items-start">

            {/* Contact Info */}
            <div className="space-y-6">
              <ContactCard
                icon={<Phone />}
                title="Phone"
                value="+91 96028 70828"
              />
              <ContactCard
                icon={<Mail />}
                title="Email"
                value="support@yourclinic.com"
              />
              <ContactCard
                icon={<MapPin />}
                title="Address"
                value="Jaipur, Rajasthan, India"
              />

              <div className="flex items-center gap-3 text-sm text-slate-600 bg-blue-50 border border-blue-100 rounded-xl p-4">
                <Clock className="text-blue-600 w-5 h-5" />
                Average response time: under 24 hours
              </div>
            </div>

            {/* Contact Form */}
            <motion.form
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
              className="bg-white rounded-2xl shadow-xl p-8 md:p-10 space-y-6"
            >
              <div>
                <label className="text-sm font-medium text-slate-900">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="Enter your full name"
                  className="mt-2 w-full border rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-900"
                />
              </div>

              <div>
                <label className="text-sm font-medium text-slate-700">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  placeholder="Enter your email address"
                  className="mt-2 w-full border rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-900"
                />
              </div>

              <div>
                <label className="text-sm font-medium text-slate-700">
                  Your Message
                </label>
                <textarea
                  rows={4}
                  required
                  placeholder="Tell us how we can help you"
                  className="mt-2 w-full border rounded-lg px-4 py-2.5 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-900"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 rounded-lg transition shadow-md hover:shadow-lg"
              >
                Send Message
              </button>

              <p className="text-xs text-slate-400 text-center">
                Your information is safe and will not be shared.
              </p>
            </motion.form>
          </div>

          {/* Map Section */}
          <div className="mt-16">
            <h2 className="text-xl font-semibold text-slate-800 text-center mb-6">
              Find Us On Map
            </h2>

            <div className="w-full h-[320px] md:h-[400px] rounded-2xl overflow-hidden shadow-lg border">
              <iframe
                title="Clinic Location"
                src="https://www.google.com/maps?q=Jaipur,Rajasthan,India&output=embed"
                className="w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>

      {/* WhatsApp Floating Button */}
      <a
        href="https://wa.me/919602870828?text=Hello%20I%20want%20to%20get%20in%20touch"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 flex items-center gap-3 bg-green-500 hover:bg-green-600 text-white px-4 py-3 rounded-full shadow-xl transition"
        aria-label="Chat on WhatsApp"
      >
        {/* WhatsApp Icon */}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="22"
          height="22"
          fill="currentColor"
          viewBox="0 0 16 16"
        >
          <path d="M13.601 2.326A7.94 7.94 0 008.008 0C3.58 0 0 3.58 0 8.008a7.96 7.96 0 001.18 4.185L0 16l3.91-1.18a7.98 7.98 0 004.098 1.119h.001c4.428 0 8.008-3.58 8.008-8.008a7.94 7.94 0 00-2.416-5.605z" />
        </svg>

        {/* Text */}
        <span className="text-sm font-semibold whitespace-nowrap">
          Chat on WhatsApp
        </span>
      </a>


      {/* Footer */}
      <Footer />
    </>
  );
}

/* Contact Card */
function ContactCard({
  icon,
  title,
  value,
}: {
  icon: React.ReactNode;
  title: string;
  value: string;
}) {
  return (
    <div className="group flex items-start gap-4 bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition">
      <div className="text-blue-600 mt-1 group-hover:scale-110 transition">
        {icon}
      </div>
      <div>
        <h4 className="font-semibold text-slate-800">{title}</h4>
        <p className="text-slate-500 text-sm mt-1">{value}</p>
      </div>
    </div>
  );
}
