// "use client";

// import { useEffect, useRef, useState } from "react";
// import { motion } from "framer-motion";
// import { useRouter } from "next/navigation";
// import jsPDF from "jspdf";

// import {
//   Mic,
//   MicOff,
//   Video,
//   VideoOff,
//   PhoneOff,
//   Download,
//   Send,
//   X,
// } from "lucide-react";
// import { NOTO_DEVANAGARI_BASE64 } from "@/src/lib/notoDevaFont";

// /* ---------- Types ---------- */
// type Message = {
//   role: "ai" | "user";
//   text: string;
// };

// type ApiMessage = {
//   role: "assistant" | "user";
//   text: string;
// };

// type PatientInfo = {
//   name: string;
//   age: string;
//   gender: string;
// };

// /* ---------- Speech API Types ---------- */
// // declare global {
// //   interface Window {
// //     webkitSpeechRecognition: new () => SpeechRecognition;
// //     SpeechRecognition: new () => SpeechRecognition;
// //   }
// // }


// // interface SpeechRecognitionEvent extends Event {
// //   results: SpeechRecognitionResultList;
// // }

// export default function DoctorAssistantPage() {
//   const router = useRouter();

//   /* ---------- Patient Intake ---------- */
//   const [patient, setPatient] = useState<PatientInfo>({
//     name: "",
//     age: "",
//     gender: "",
//   });

//   const [intakeStep, setIntakeStep] = useState<
//     "name" | "age" | "gender" | "symptom"
//   >("name");

//   /* ---------- UI States ---------- */
//   const [camOn, setCamOn] = useState(false);
//   const [listening, setListening] = useState(false);
//   const [language, setLanguage] = useState<"en" | "hi">("en");
//   const [ending, setEnding] = useState(false);
//   const [isSpeaking, setIsSpeaking] = useState(false);

//   /* ---------- Chat States ---------- */
//   const [messages, setMessages] = useState<Message[]>([
//     {
//       role: "ai",
//       text: language === "hi"
//         ? "नमस्ते! आपका नाम क्या है?"
//         : "Hey! What's your name?",
//     },
//   ]);
//   const [input, setInput] = useState("");
//   const [loading, setLoading] = useState(false);

//   const bottomRef = useRef<HTMLDivElement | null>(null);

//   useEffect(() => {
//     bottomRef.current?.scrollIntoView({ behavior: "smooth" });
//   }, [messages, loading]);

//   // const isHindi = (text: string) => /[\u0900-\u097F]/.test(text);

//   const isHindi = (text: string) => /[\u0900-\u097F]/.test(text);

//   /* ---------- Speech → Text ---------- */
//   // const startListening = (): void => {
//   //   if (!("webkitSpeechRecognition" in window || "SpeechRecognition" in window))
//   //     return;

//   //   const SpeechRecognitionClass =
//   //     window.SpeechRecognition || window.webkitSpeechRecognition;

//   //   const recognition = new SpeechRecognitionClass();
//   //   // recognition.lang = language === "en" ? "en-US" : "hi-IN";
//   //   recognition.lang = language === "hi" ? "hi-IN" : "en-US";
//   //   recognition.interimResults = false;

//   //   setListening(true);
//   //   recognition.start();

//   //   recognition.onresult = (e: SpeechRecognitionEvent) => {
//   //     setInput(e.results[0][0].transcript);
//   //   };

//   //   recognition.onend = () => setListening(false);
//   //   recognition.onerror = () => setListening(false);
//   // };

//   const startListening = (): void => {
//   if (typeof window === "undefined") return;

//   const SpeechRecognition =
//     window.SpeechRecognition || window.webkitSpeechRecognition;

//   if (!SpeechRecognition) {
//     alert("Speech recognition not supported in this browser");
//     return;
//   }

//   const recognition = new SpeechRecognition();

//   recognition.lang = language === "hi" ? "hi-IN" : "en-US";
//   recognition.interimResults = false;
//   recognition.continuous = false;

//   recognition.onstart = () => setListening(true);

//   recognition.onresult = (event: any) => {
//     const transcript = event.results[0][0].transcript;
//     setInput((prev) => (prev ? prev + " " : "") + transcript);
//   };

//   recognition.onerror = () => setListening(false);
//   recognition.onend = () => setListening(false);

//   recognition.start();
// };

//   /* ---------- Text → Speech ---------- */
//   const speak = (text: string) => {
//     window.speechSynthesis.cancel();
//     const u = new SpeechSynthesisUtterance(text);
//     u.lang = isHindi(text) ? "hi-IN" : "en-US";
//     u.onstart = () => setIsSpeaking(true);
//     u.onend = () => setIsSpeaking(false);
//     window.speechSynthesis.speak(u);
//   };

//   /* ---------- Send Message ---------- */
//   const sendMessage = async (): Promise<void> => {
//     if (!input.trim() || loading) return;

//     const userText = input;
//     setInput("");

//     if (intakeStep === "name") {
//       setPatient((p) => ({ ...p, name: userText }));
//       setMessages((m) => [
//   ...m,
//   { role: "user", text: userText },
//   {
//     role: "ai",
//     text: language === "hi" ? "उम्र?" : "Age?",
//   },
// ]);
// setIntakeStep("age");
// return;

//     }

//     if (intakeStep === "age") {
//       setPatient((p) => ({ ...p, age: userText }));
//       setMessages((m) => [
//         ...m,
//         { role: "user", text: userText },
//         { 
//           role: "ai", text: "hi" ? "Gender?" : "लिंग?",
//         },
//       ]);
//       setIntakeStep("gender");
//       return;
//     }

//     if (intakeStep === "gender") {
//       setPatient((p) => ({ ...p, gender: userText }));
//       setMessages((m) => [
//         ...m,
//         { role: "user", text: userText },
//         {
//           role: "ai", text:
//             language === "hi"
//               ? "मुख्य समस्या क्या है?"
//               : "What is your main symptom?",
//         },
//       ]);
//       setIntakeStep("symptom");
//       return;
//     }


//     const updated: Message[] = [...messages, { role: "user", text: userText }];
//     setMessages(updated);
//     setLoading(true);

//     const apiMessages: ApiMessage[] = updated.map((m) => ({
//       role: m.role === "ai" ? "assistant" : "user",
//       text: m.text,
//     }));

//     try {
//       const res = await fetch("/api/doctor-assistant", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ patient, language, messages: apiMessages }),
//       });

//       const data: { reply: string } = await res.json();
//       setMessages((m) => [...m, { role: "ai", text: data.reply }]);
//       speak(data.reply);
//     } finally {
//       setLoading(false);
//     }
//   };

//   /* ---------- Export PDF (Styling Improved, Logic Same) ---------- */
//   // const exportPDF = async () => {
//   //   const doc = new jsPDF("p", "mm", "a4");
//   //   let y = 20;

//   //   const isHindi = (text: string) => /[\u0900-\u097F]/.test(text);

//   //   const drawLine = async (text: string) => {
//   //     if (!isHindi(text)) {
//   //       doc.setFont("Helvetica");
//   //       doc.setFontSize(11);
//   //       const lines = doc.splitTextToSize(text, 180);
//   //       doc.text(lines, 10, y);
//   //       y += lines.length * 6;
//   //       return;
//   //     }

//   //     // Hindi → canvas → image
//   //     const canvas = document.createElement("canvas");
//   //     const ctx = canvas.getContext("2d")!;
//   //     ctx.font = "16px Noto Sans Devanagari";

//   //     const width = ctx.measureText(text).width;
//   //     canvas.width = width + 20;
//   //     canvas.height = 32;

//   //     ctx.font = "16px Noto Sans Devanagari";
//   //     ctx.fillStyle = "#000";
//   //     ctx.fillText(text, 10, 22);

//   //     const img = canvas.toDataURL("image/png");
//   //     doc.addImage(img, "PNG", 10, y - 6, canvas.width / 4, 8);
//   //     y += 10;
//   //   };

//   //   // ===== TITLE =====
//   //   doc.setFont("Helvetica", "bold");
//   //   doc.setFontSize(16);
//   //   doc.text("Doctor Assistant Consultation Report", 105, y, {
//   //     align: "center",
//   //   });

//   //   y += 14;

//   //   // ===== DATE ONLY =====
//   //   doc.setFont("Helvetica", "normal");
//   //   doc.setFontSize(10);
//   //   doc.text(`Date: ${new Date().toLocaleString()}`, 10, y);
//   //   y += 12;

//   //   // ===== CONVERSATION =====
//   //   for (const msg of messages) {
//   //     const label =
//   //       msg.role === "user"
//   //         ? language === "hi"
//   //           ? "मरीज:"
//   //           : "Patient:"
//   //         : language === "hi"
//   //           ? "डॉक्टर:"
//   //           : "Doctor:";

//   //     await drawLine(`${label} ${msg.text}`);

//   //     if (y > 270) {
//   //       doc.addPage();
//   //       y = 20;
//   //     }
//   //   }

//   //   doc.save("doctor-consultation.pdf");
//   // };

//   const exportPDF = async () => {
//   const doc = new jsPDF("p", "mm", "a4");
//   let y = 10;

//   const pageWidth = doc.internal.pageSize.getWidth();

//   const isHindi = (text: string) => /[\u0900-\u097F]/.test(text);

//   /* ---------- HEADER ---------- */
//   doc.setFillColor(16, 185, 129); // green
//   doc.rect(0, 0, pageWidth, 30, "F");

//   doc.setTextColor(255, 255, 255);
//   doc.setFont("Helvetica", "bold");
//   doc.setFontSize(16);
//   doc.text("Medical Consultation Report", pageWidth / 2, 18, {
//     align: "center",
//   });

//   y = 40;
//   doc.setTextColor(0, 0, 0);

//   /* ---------- PATIENT DETAILS ---------- */
//   doc.setFontSize(11);
//   doc.setFont("Helvetica", "normal");

//   doc.text(`Consultation ID: ${Math.random().toString(36).slice(2, 10)}`, 10, y);
//   doc.text(`Date & Time: ${new Date().toLocaleString()}`, 120, y);
//   y += 7;
//   doc.text(`Doctor: (AI Assistant)`, 10, y);
//   // doc.text(`Patient Name: ${patient.name || "-"}`, 10, y);
//   y += 10;


//   doc.setDrawColor(180);
//   doc.line(10, y, pageWidth - 10, y);
//   y += 8;

//   /* ---------- SECTION TITLE ---------- */
//   doc.setFont("Helvetica", "bold");
//   doc.setFontSize(12);
//   doc.text("Conversation History", 10, y);
//   y += 8;

//   doc.setFont("Helvetica", "normal");
//   doc.setFontSize(11);

//   /* ---------- TEXT RENDER ---------- */
//   const drawText = async (text: string) => {
//     if (!isHindi(text)) {
//       const lines = doc.splitTextToSize(text, 180);
//       doc.text(lines, 10, y);
//       y += lines.length * 6;
//       return;
//     }

//     // Hindi rendering via canvas
//     const canvas = document.createElement("canvas");
//     const ctx = canvas.getContext("2d")!;
//     ctx.font = "16px Noto Sans Devanagari";

//     const width = ctx.measureText(text).width;
//     canvas.width = width + 20;
//     canvas.height = 30;

//     ctx.font = "16px Noto Sans Devanagari";
//     ctx.fillStyle = "#000";
//     ctx.fillText(text, 10, 20);

//     const img = canvas.toDataURL("image/png");
//     doc.addImage(img, "PNG", 10, y - 5, canvas.width / 4, 7);
//     y += 9;
//   };

//   /* ---------- MESSAGES ---------- */
//   for (const msg of messages) {
//     const label =
//       msg.role === "user"
//         ? language === "hi"
//           ? "मरीज:"
//           : "Patient:"
//         : language === "hi"
//           ? "डॉक्टर:"
//           : "Doctor:";

//     await drawText(`${label} ${msg.text}`);

//     if (y > 270) {
//       doc.addPage();
//       y = 20;
//     }
//   }

//   doc.save("medical-consultation-report.pdf");
// };

//   /* ---------- End Call ---------- */
//   const endCall = (): void => {
//     if (ending) return;
//     setEnding(true);
//     window.speechSynthesis.cancel();
//     setTimeout(() => router.push("/"), 500);
//   };

//   /* ---------- UI ---------- */
//   return (
//     <div className="h-screen w-screen bg-slate-900 text-white flex flex-col overflow-hidden">
//       {/* HEADER */}
//       <header className="h-16 flex items-center justify-between px-6 border-b border-white/10">
//         <div>
//           <h2 className="text-sm font-semibold">Doctor Assistant Session</h2>
//           <p className="text-xs text-white/60">AI Assisted Consultation</p>
//         </div>

//         <div className="flex gap-2 items-center">
//           <select
//             value={language}
//             onChange={(e) => setLanguage(e.target.value as "en" | "hi")}
//             className="bg-black/1 px-3 py-1.5 rounded-lg text-sm"
//           >
//             <option value="en" className="text-black/70">English</option>
//             <option value="hi" className="text-black/70">Hindi</option>
//           </select>

//           <button
//             onClick={exportPDF}
//             className="flex items-center gap-2 px-4 py-1 rounded-lg bg-white/10"
//           >
//             <Download className="w-4 h-4" /> Export
//           </button>

//           {/* ❌ Cross icon (non-breaking, visual only) */}

//           <button
//             title="Cancel / Close"
//             onClick={() => router.push("/")}
//             className="p-2 rounded-lg bg-white/10 hover:bg-red-500/60"
//           >
//             <X className="w-4 h-4" />
//           </button>

//         </div>
//       </header>

//       {/* MAIN */}
//       <main className="flex flex-1 overflow-hidden">
//         {/* LEFT */}
//         <section className="w-1/2 border-r border-white/10 flex flex-col items-center justify-center relative">
//           <motion.img
//             src="/doctor-avatar.avif"
//             alt="Doctor avatar"
//             className="w-64 h-64 rounded-full object-cover border border-white/20 shadow-2xl"
//             animate={isSpeaking ? { scale: [1, 1.04, 1] } : { scale: 1 }}
//             transition={{ duration: 0.6, repeat: isSpeaking ? Infinity : 0 }}
//           />

//           {/* 🎙 Controls restored */}
//           <div className="absolute bottom-10 flex gap-4">
//             <button
//               onClick={startListening}
//               className={`p-4 rounded-full ${listening ? "bg-green-600" : "bg-white/10 cursor-pointer"
//                 }`}
//             >
//               {listening ? <Mic /> : <MicOff />}
//             </button>

//             <button
//               onClick={() => setCamOn(!camOn)}
//               className="p-4 rounded-full bg-white/10 cursor-pointer"
//             >
//               {camOn ? <Video /> : <VideoOff />}
//             </button>

//             <button
//               onClick={endCall}
//               className="p-4 rounded-full bg-red-600 cursor-pointer"
//             >
//               <PhoneOff />
//             </button>
//           </div>
//         </section>

//         {/* RIGHT */}
//         <section className="w-1/2 flex flex-col">
//           <div className="flex-1 overflow-y-auto p-6 space-y-4">
//             {messages.map((msg, i) => (
//               <div
//                 key={i}
//                 className={`max-w-[80%] px-4 py-3 rounded-xl text-sm ${msg.role === "ai"
//                   ? "bg-white/10"
//                   : "bg-purple-600 ml-auto"
//                   }`}
//               >
//                 {msg.text}
//               </div>
//             ))}
//             <div ref={bottomRef} />
//           </div>

//           <div className="border-t border-white/10 p-4 flex gap-3">
//             <input
//               value={input}
//               disabled={listening}
//               onChange={(e) => setInput(e.target.value)}
//               onKeyDown={(e) => e.key === "Enter" && sendMessage()}
//               placeholder={
//                 intakeStep === "name"
//                   ? "Enter patient name"
//                   : intakeStep === "age"
//                     ? "Enter age"
//                     : intakeStep === "gender"
//                       ? "Enter gender"
//                       : "Enter main symptom"
//               }
//               className="flex-1 rounded-xl bg-white/10 px-4 py-3 text-sm outline-none"
//             />
//             <button
//               onClick={sendMessage}
//               disabled={loading}
//               className="px-4 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600"
//             >
//               <Send className="w-4 h-4" />
//             </button>
//           </div>

//           <p className="text-xs text-white/40 text-center py-2">
//             Informational only. Not a medical diagnosis.
//           </p>
//         </section>
//       </main>
//     </div>
//   );
// }

"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import jsPDF from "jspdf";

import {
  Mic,
  MicOff,
  Video,
  VideoOff,
  PhoneOff,
  Download,
  Send,
  X,
} from "lucide-react";

/* ================= TYPES ================= */

type Message = {
  role: "ai" | "user";
  text: string;
};

type ApiMessage = {
  role: "assistant" | "user";
  text: string;
};

type PatientInfo = {
  name: string;
  age: string;
  gender: string;
};

/* ================= COMPONENT ================= */

export default function DoctorAssistantPage() {
  const router = useRouter();

  /* ---------- Patient Intake ---------- */
  const [patient, setPatient] = useState<PatientInfo>({
    name: "",
    age: "",
    gender: "",
  });

  const [intakeStep, setIntakeStep] = useState<
    "name" | "age" | "gender" | "symptom"
  >("name");

  /* ---------- UI States ---------- */
  const [camOn, setCamOn] = useState(false);
  const [listening, setListening] = useState(false);
  const [language, setLanguage] = useState<"en" | "hi">("en");
  const [ending, setEnding] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);

  /* ---------- Chat States ---------- */
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "ai",
      text:
        language === "hi"
          ? "नमस्ते! आपका नाम क्या है?"
          : "Hey! What's your name?",
    },
  ]);

  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const isHindi = (text: string) => /[\u0900-\u097F]/.test(text);

  /* ================= SPEECH → TEXT ================= */

  const startListening = (): void => {
    if (typeof window === "undefined") return;

    const SpeechRecognition =
      (window as any).SpeechRecognition ||
      (window as any).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert("Speech recognition not supported in this browser");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = language === "hi" ? "hi-IN" : "en-US";
    recognition.interimResults = false;
    recognition.continuous = false;

    recognition.onstart = () => setListening(true);

    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      setInput((prev) => (prev ? prev + " " : "") + transcript);
    };

    recognition.onerror = () => setListening(false);
    recognition.onend = () => setListening(false);

    recognition.start();
  };

  /* ================= TEXT → SPEECH ================= */

  const speak = (text: string) => {
    if (typeof window === "undefined") return;

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = isHindi(text) ? "hi-IN" : "en-US";

    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);

    window.speechSynthesis.speak(utterance);
  };

  /* ================= SEND MESSAGE ================= */

  const sendMessage = async (): Promise<void> => {
    if (!input.trim() || loading) return;

    const userText = input;
    setInput("");

    /* ---- NAME ---- */
    if (intakeStep === "name") {
      setPatient((p) => ({ ...p, name: userText }));
      setMessages((m) => [
        ...m,
        { role: "user", text: userText },
        {
          role: "ai",
          text: language === "hi" ? "उम्र?" : "Age?",
        },
      ]);
      setIntakeStep("age");
      return;
    }

    /* ---- AGE ---- */
    if (intakeStep === "age") {
      setPatient((p) => ({ ...p, age: userText }));
      setMessages((m) => [
        ...m,
        { role: "user", text: userText },
        {
          role: "ai",
          text: language === "hi" ? "लिंग?" : "Gender?",
        },
      ]);
      setIntakeStep("gender");
      return;
    }

    /* ---- GENDER ---- */
    if (intakeStep === "gender") {
      setPatient((p) => ({ ...p, gender: userText }));
      setMessages((m) => [
        ...m,
        { role: "user", text: userText },
        {
          role: "ai",
          text:
            language === "hi"
              ? "मुख्य समस्या क्या है?"
              : "What is your main symptom?",
        },
      ]);
      setIntakeStep("symptom");
      return;
    }

    /* ---- NORMAL CHAT ---- */
    const updated: Message[] = [...messages, { role: "user", text: userText }];
    setMessages(updated);
    setLoading(true);

    const apiMessages: ApiMessage[] = updated.map((m) => ({
      role: m.role === "ai" ? "assistant" : "user",
      text: m.text,
    }));

    try {
      const res = await fetch("/api/doctor-assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ patient, language, messages: apiMessages }),
      });

      const data: { reply: string } = await res.json();
      setMessages((m) => [...m, { role: "ai", text: data.reply }]);
      speak(data.reply);
    } finally {
      setLoading(false);
    }
  };

  /* ================= EXPORT PDF ================= */

  const exportPDF = async () => {
    const doc = new jsPDF("p", "mm", "a4");
    let y = 40;
    const pageWidth = doc.internal.pageSize.getWidth();

    doc.setFillColor(16, 185, 129);
    doc.rect(0, 0, pageWidth, 30, "F");

    doc.setTextColor(255, 255, 255);
    doc.setFont("Helvetica", "bold");
    doc.setFontSize(16);
    doc.text("Medical Consultation Report", pageWidth / 2, 18, {
      align: "center",
    });

    doc.setTextColor(0);
    doc.setFontSize(11);

    for (const msg of messages) {
      const label =
        msg.role === "user"
          ? language === "hi"
            ? "मरीज:"
            : "Patient:"
          : language === "hi"
          ? "डॉक्टर:"
          : "Doctor:";

      const lines = doc.splitTextToSize(`${label} ${msg.text}`, 180);
      doc.text(lines, 10, y);
      y += lines.length * 6;

      if (y > 270) {
        doc.addPage();
        y = 20;
      }
    }

    doc.save("medical-consultation-report.pdf");
  };

  /* ================= END CALL ================= */

  const endCall = (): void => {
    if (ending) return;
    setEnding(true);

    if (typeof window !== "undefined") {
      window.speechSynthesis.cancel();
    }

    setTimeout(() => router.push("/"), 500);
  };

  /* ================= UI ================= */

  return (
    <div className="h-screen w-screen bg-slate-900 text-white flex flex-col">
      {/* HEADER */}
      <header className="h-16 flex items-center justify-between px-6 border-b border-white/10">
        <div>
          <h2 className="text-sm font-semibold">Doctor Assistant Session</h2>
          <p className="text-xs text-white/60">AI Assisted Consultation</p>
        </div>

        <div className="flex gap-2 items-center">
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value as "en" | "hi")}
            className="px-3 py-1.5 rounded-lg text-sm text-black"
          >
            <option value="en">English</option>
            <option value="hi">Hindi</option>
          </select>

          <button
            onClick={exportPDF}
            className="flex items-center gap-2 px-4 py-1 rounded-lg bg-white/10"
          >
            <Download className="w-4 h-4" /> Export
          </button>

          <button
            onClick={() => router.push("/")}
            className="p-2 rounded-lg bg-white/10 hover:bg-red-500/60"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* MAIN */}
      <main className="flex flex-1">
        {/* LEFT */}
        <section className="w-1/2 flex flex-col items-center justify-center relative border-r border-white/10">
          <motion.img
            src="/doctor-avatar.avif"
            alt="Doctor avatar"
            className="w-64 h-64 rounded-full object-cover"
            animate={isSpeaking ? { scale: [1, 1.04, 1] } : { scale: 1 }}
            transition={{ duration: 0.6, repeat: isSpeaking ? Infinity : 0 }}
          />

          <div className="absolute bottom-10 flex gap-4">
            <button
              onClick={startListening}
              className={`p-4 rounded-full ${
                listening ? "bg-green-600" : "bg-white/10"
              }`}
            >
              {listening ? <Mic /> : <MicOff />}
            </button>

            <button
              onClick={() => setCamOn(!camOn)}
              className="p-4 rounded-full bg-white/10"
            >
              {camOn ? <Video /> : <VideoOff />}
            </button>

            <button
              onClick={endCall}
              className="p-4 rounded-full bg-red-600"
            >
              <PhoneOff />
            </button>
          </div>
        </section>

        {/* RIGHT */}
        <section className="w-1/2 flex flex-col">
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`max-w-[80%] px-4 py-3 rounded-xl text-sm ${
                  msg.role === "ai"
                    ? "bg-white/10"
                    : "bg-purple-600 ml-auto"
                }`}
              >
                {msg.text}
              </div>
            ))}
            <div ref={bottomRef} />
          </div>

          <div className="border-t border-white/10 p-4 flex gap-3">
            <input
              value={input}
              disabled={listening}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && sendMessage()}
              placeholder="Type your response…"
              className="flex-1 rounded-xl bg-white/10 px-4 py-3 text-sm"
            />
            <button
              onClick={sendMessage}
              disabled={loading}
              className="px-4 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>

          <p className="text-xs text-white/40 text-center py-2">
            Informational only. Not a medical diagnosis.
          </p>
        </section>
      </main>
    </div>
  );
}

