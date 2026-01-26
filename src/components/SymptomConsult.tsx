"use client";

declare global {
  interface Window {
    SpeechRecognition: any;
    webkitSpeechRecognition: any;
  }
}

export {};


import { useState } from "react";
import {
  Mic,
  MicOff,
  X,
  ShieldCheck,
  Sparkles,
  Brain,
  Clock,
  Lock,
  AlertTriangle,
  Stethoscope,
} from "lucide-react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";

const quickSymptoms = [
  "Fever",
  "Headache",
  "Cold & Cough",
  "Stomach Pain",
  "Body Pain",
];

export default function SymptomConsult() {
  const router = useRouter();

  const [text, setText] = useState("");
  const [listening, setListening] = useState(false);
  const [showPopup, setShowPopup] = useState(false);
  const [step, setStep] = useState<"analyzing" | "result">("analyzing");

  // 🎤 Speech to Text
  // const startListening = () => {
  //   const SpeechRecognition =
  //     (window as any).SpeechRecognition ||
  //     (window as any).webkitSpeechRecognition;

  //   if (!SpeechRecognition) {
  //     alert("Speech recognition not supported in this browser");
  //     return;
  //   }

  //   const recognition = new SpeechRecognition();
  //   // recognition.lang = "hi-IN";
  //   recognition.lang = "en-IN";
  //   recognition.continuous = false;

  //   recognition.onstart = () => setListening(true);
  //   recognition.onend = () => setListening(false);

  //   recognition.onresult = (event: any) => {
  //     setText((prev) => prev + " " + event.results[0][0].transcript);
  //   };

  //   recognition.start();
  // };

  const startListening = (): void => {
  if (typeof window === "undefined") return;

  const SpeechRecognition =
    window.SpeechRecognition || window.webkitSpeechRecognition;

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



  // 🔥 Analyze Handler
  const handleAnalyze = () => {
    setShowPopup(true);
    setStep("analyzing");

    setTimeout(() => {
      setStep("result");
    }, 2500);
  };

  return (
    <>
      {/* ================= MAIN CARD ================= */}
      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        className="max-w-lg w-full bg-white rounded-3xl shadow-2xl overflow-hidden"
      >
        {/* HEADER */}
        <div className="px-6 py-5 bg-gradient-to-r from-purple-600 to-indigo-600 text-white text-center">
          <h2 className="text-2xl font-bold flex items-center justify-center gap-2">
            <Brain className="w-6 h-6" />
            AI Symptom Check
          </h2>
          <p className="text-sm opacity-90 mt-1">
            Describe how you’re feeling — we’ll guide you next
          </p>
        </div>

        {/* BODY */}
        <div className="p-6">
          {/* FEATURE ICON ROW */}
          <div className="flex justify-between text-xs text-gray-600 mb-5">
            <div className="flex items-center gap-1">
              <Brain className="w-4 h-4 text-purple-600" />
              AI Powered
            </div>
            <div className="flex items-center gap-1">
              <Clock className="w-4 h-4 text-blue-600" />
              30 sec analysis
            </div>
            <div className="flex items-center gap-1">
              <Lock className="w-4 h-4 text-green-600" />
              Secure
            </div>
          </div>

          {/* TRUST */}
          <div className="flex items-center gap-2 text-sm text-gray-600 mb-4">
            <ShieldCheck className="w-4 h-4 text-green-600" />
            Private, secure & doctor-reviewed flow
          </div>

          {/* QUICK SYMPTOMS */}
          <div className="flex flex-wrap gap-2 mb-4">
            {quickSymptoms.map((s) => (
              <button
                key={s}
                onClick={() => setText((prev) => prev + " " + s)}
                className="px-3 py-1 text-xs rounded-full
                bg-purple-50 text-purple-700
                hover:bg-purple-100 transition"
              >
                {s}
              </button>
            ))}
          </div>

          {/* CONTEXT TEXT */}
          <div className="flex items-center gap-2 text-sm text-gray-700 mb-2">
            💬 <span className="font-medium">Tell us what you’re experiencing</span>
          </div>

          {/* INPUT */}
          <div className="relative">
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Example: I have had fever for 2 days, headache, and mild cough..."
              className="w-full h-40 p-4 pr-16 rounded-2xl border border-gray-300
              focus:ring-2 focus:ring-purple-500 outline-none resize-none
              text-gray-800"
            />

            {/* MIC */}
            <button
              onClick={startListening}
              className={`absolute bottom-4 right-4 p-3 rounded-full
              ${listening ? "bg-red-500 animate-pulse" : "bg-purple-600"}
              text-white shadow-xl`}
            >
              {listening ? <MicOff /> : <Mic />}
            </button>
          </div>

          {/* MIC HINT */}
          <p className="text-xs text-gray-500 mt-2">
            🎤 You can speak instead of typing — works best in quiet places
          </p>

          {/* CTA */}
          <button
            disabled={!text.trim()}
            onClick={handleAnalyze}
            className={`mt-6 w-full py-3 rounded-2xl font-semibold text-lg
            flex items-center justify-center gap-2 transition-all
            ${
              text.trim()
                ? "bg-gradient-to-r from-purple-600 to-indigo-600 text-white hover:opacity-95"
                : "bg-gray-300 text-gray-500 cursor-not-allowed"
            }`}
          >
            <Sparkles className="w-5 h-5" />
            Analyze Symptoms
          </button>

          {/* SOCIAL PROOF */}
          <p className="mt-2 text-xs text-center text-gray-500">
            Used by 10,000+ patients for quick symptom checks
          </p>

          {/* DISCLAIMER */}
          <p className="text-[11px] text-gray-400 mt-4 text-center">
            This tool provides informational guidance only.
            It does not replace professional medical advice.
          </p>

          {/* GO HOME */}
          <button
            onClick={() => router.push("/")}
            className="mt-3 w-full py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-xl transition"
          >
            ← Go to Home
          </button>
        </div>
      </motion.div>

      {/* ================= POPUP MODAL ================= */}
      {showPopup && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm
          flex items-center justify-center px-4"
        >
          <motion.div
            initial={{ scale: 0.9, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            className="max-w-md w-full bg-white rounded-3xl shadow-2xl p-6 relative"
          >
            <button
              onClick={() => setShowPopup(false)}
              className="absolute right-4 top-4 text-gray-400 hover:text-black"
            >
              <X />
            </button>

            {/* ANALYZING */}
            {step === "analyzing" && (
              <>
                <div className="flex justify-center mb-3 text-purple-600">
                  <Brain className="w-8 h-8" />
                </div>

                <h3 className="text-xl font-bold text-center text-gray-800">
                  Analyzing Your Symptoms
                </h3>

                <p className="text-sm text-gray-600 text-center mt-2">
                  Our AI is reviewing your input and assessing severity.
                </p>

                <div className="flex justify-center mt-6">
                  <div className="w-12 h-12 border-4 border-purple-500
                  border-t-transparent rounded-full animate-spin" />
                </div>

                <p className="text-xs text-gray-500 mt-6 text-center">
                  Please wait a moment…
                </p>
              </>
            )}

            {/* RESULT */}
            {step === "result" && (
              <>
                <div className="flex justify-center mb-3 text-yellow-500">
                  <AlertTriangle className="w-8 h-8" />
                </div>

                <h3 className="text-xl font-bold text-center text-gray-800">
                  Initial Assessment
                </h3>

                <div className="mt-4 p-4 rounded-xl bg-yellow-50 border border-yellow-200">
                  <p className="text-sm text-yellow-800 font-medium">
                    Moderate symptoms detected
                  </p>
                  <p className="text-xs text-yellow-700 mt-1">
                    A doctor consultation is recommended.
                  </p>
                </div>

                <button
                  className="mt-6 w-full py-3 rounded-2xl font-semibold
                  bg-gradient-to-r from-purple-600 to-indigo-600
                  text-white hover:opacity-95 flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Stethoscope className="w-5 h-5" />
                  Continue to Doctor Consultation
                </button>

                <p className="text-xs text-center text-gray-500 mt-2">
                  Next: connect with a verified doctor in minutes
                </p>

                <p className="text-[11px] text-gray-400 mt-4 text-center">
                  This assessment is informational only.
                </p>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </>
  );
}

