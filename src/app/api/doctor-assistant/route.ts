// import { NextResponse } from "next/server";

// export async function POST(req: Request) {
//   try {
//     const { messages } = await req.json();

//     const res = await fetch("https://openrouter.ai/api/v1/chat/completions", {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json",
//         "Authorization": `Bearer ${process.env.OPENROUTER_API_KEY}`,
//       },
//       body: JSON.stringify({
//         model: "meta-llama/llama-3-8b-instruct",
//         messages: [
//           {
//             role: "system",
//             content: `
// You are a clinical assistant.
// You do NOT diagnose or prescribe.
// You ask structured follow-up questions.
// You summarize symptoms clearly.
// Always advise consulting a licensed doctor.
//             `,
//           },
//           ...messages.map((m: any) => ({
//             role: m.role,
//             content: m.text,
//           })),
//         ],
//       }),
//     });

//     const data = await res.json();

//     let reply = "No response";

//     if (data?.choices?.length > 0) {
//       reply = data.choices[0].message?.content || reply;
//     }

//     return NextResponse.json({ reply });

//   } catch (error) {
//     console.error(error);
//     return NextResponse.json(
//       { error: "OpenRouter request failed" },
//       { status: 500 }
//     );
//   }
// }

// import { NextResponse } from "next/server";

// export async function POST(req: Request) {
//   try {
//     const { messages, language } = await req.json();

//     const systemPrompt = `
// You are a clinical assistant.

// RULES:
// - You do NOT diagnose or prescribe.
// - You ask structured follow-up questions.
// - You summarize symptoms clearly.
// - Always advise consulting a licensed doctor.

// LANGUAGE RULE (MANDATORY):
// - If language is "hi", respond ONLY in Hindi.
// - If language is "en", respond ONLY in English.
// - Do NOT mix languages.
// `;

//     const res = await fetch("https://openrouter.ai/api/v1/chat/completions", {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json",
//         Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
//       },
//       body: JSON.stringify({
//         model: "meta-llama/llama-3-8b-instruct",
//         messages: [
//           { role: "system", content: systemPrompt },
//           ...messages.map((m: any) => ({
//             role: m.role,
//             content: m.text,
//           })),
//         ],
//       }),
//     });

//     const data = await res.json();

//     const reply =
//       data?.choices?.[0]?.message?.content ||
//       "Please provide more details.";

//     return NextResponse.json({ reply });
//   } catch (error) {
//     console.error(error);
//     return NextResponse.json(
//       { error: "AI request failed" },
//       { status: 500 }
//     );
//   }
// }

// import { NextResponse } from "next/server";

// type ApiMessage = {
//   role: "assistant" | "user";
//   text: string;
// };

// type PatientInfo = {
//   name: string;
//   age: string;
//   gender: string;
// };

// export async function POST(req: Request) {
//   try {
//     const body = await req.json();

//     const {
//       messages,
//       language,
//       patient,
//     }: {
//       messages: ApiMessage[];
//       language: "en" | "hi";
//       patient: PatientInfo;
//     } = body;

//     /* ---------- SYSTEM PROMPT ---------- */
//     const systemPrompt = `
// You are a clinical assistant.

// PATIENT CONTEXT (for reference only):
// - Name: ${patient?.name || "Not provided"}
// - Age: ${patient?.age || "Not provided"}
// - Gender: ${patient?.gender || "Not provided"}

// RULES:
// - You do NOT diagnose or prescribe.
// - You ask natural, detailed follow-up questions.
// - You summarize symptoms clearly when appropriate.
// - You may ask multiple related questions if clinically relevant.
// - Always advise consulting a licensed doctor.

// LANGUAGE RULE (MANDATORY):
// - If language is "hi", respond ONLY in Hindi.
// - If language is "en", respond ONLY in English.
// - Do NOT mix languages.
// `;

//     const res = await fetch(
//       "https://openrouter.ai/api/v1/chat/completions",
//       {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//           Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
//         },
//         body: JSON.stringify({
//           model: "meta-llama/llama-3-8b-instruct",
//           temperature: 0.7, // 👈 allows detailed, natural responses
//           messages: [
//             { role: "system", content: systemPrompt },
//             ...messages.map((m) => ({
//               role: m.role,
//               content: m.text,
//             })),
//           ],
//         }),
//       }
//     );

//     if (!res.ok) {
//       throw new Error("OpenRouter API failed");
//     }

//     const data = await res.json();

//     const reply: string =
//       data?.choices?.[0]?.message?.content ||
//       (language === "hi"
//         ? "कृपया और जानकारी दें।"
//         : "Please provide more details.");

//     return NextResponse.json({ reply });
//   } catch (error) {
//     console.error("Doctor Assistant API Error:", error);
//     return NextResponse.json(
//       { error: "AI request failed" },
//       { status: 500 }
//     );
//   }
// }

import { NextResponse } from "next/server";

type ApiMessage = {
  role: "assistant" | "user";
  text: string;
};

type PatientInfo = {
  name: string;
  age: string;
  gender: string;
};

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const {
      messages,
      language,
      patient,
    }: {
      messages: ApiMessage[];
      language: "en" | "hi";
      patient: PatientInfo;
    } = body;

    const languageLock =
      language === "hi"
        ? "IMPORTANT: Respond strictly and ONLY in Hindi. Do not use any English words."
        : "IMPORTANT: Respond strictly and ONLY in English. Do not use any Hindi words.";

    /* ---------- SYSTEM PROMPT ---------- */
    const systemPrompt = `
You are a clinical assistant.

${languageLock}

PATIENT CONTEXT (for reference only):
- Name: ${patient?.name || "Not provided"}
- Age: ${patient?.age || "Not provided"}
- Gender: ${patient?.gender || "Not provided"}

STRICT RULES:
- Language rule is ABSOLUTE and MUST NOT be violated.
- You do NOT diagnose or prescribe.
- You ask natural, detailed follow-up questions.
- You summarize symptoms clearly when appropriate.
- You may ask multiple related questions if clinically relevant.
- Always advise consulting a licensed doctor.
`;

    /* ---------- FORCE LANGUAGE AT USER LEVEL ---------- */
    const enforcedMessages = messages.map((m, index) => {
      if (index === messages.length - 1 && m.role === "user") {
        return {
          role: "user",
          content:
            language === "hi"
              ? `उत्तर केवल हिंदी में दें:\n${m.text}`
              : `Respond only in English:\n${m.text}`,
        };
      }

      return {
        role: m.role,
        content: m.text,
      };
    });

    const res = await fetch(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
        },
        body: JSON.stringify({
          model: "meta-llama/llama-3-8b-instruct",
          temperature: 0.6,
          messages: [
            { role: "system", content: systemPrompt },
            ...enforcedMessages,
          ],
        }),
      }
    );

    if (!res.ok) {
      throw new Error("OpenRouter API failed");
    }

    const data = await res.json();

    let reply: string =
      data?.choices?.[0]?.message?.content ||
      (language === "hi"
        ? "कृपया और जानकारी दें।"
        : "Please provide more details.");

    /* ---------- FINAL SAFETY FALLBACK ---------- */
    if (language === "hi" && /[a-zA-Z]/.test(reply)) {
      reply = "कृपया अपने लक्षणों के बारे में और जानकारी दें।";
    }

    return NextResponse.json({ reply });
  } catch (error) {
    console.error("Doctor Assistant API Error:", error);
    return NextResponse.json(
      { error: "AI request failed" },
      { status: 500 }
    );
  }
}
