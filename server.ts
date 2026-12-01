import express, { Request, Response } from "express";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";
import { GoogleGenAI, Type } from "@google/genai";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;

function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error(
      "GEMINI_API_KEY is not configured in the server environment. Configure it in Settings > Secrets."
    );
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

function formatGeminiError(error: unknown): { status: number; message: string } {
  const err = error as { status?: number; message?: string };
  const msg = err?.message || "An unexpected error occurred while contacting Gemini.";
  if (msg.includes("GEMINI_API_KEY")) {
    return { status: 503, message: msg };
  }
  if (err?.status === 403 || msg.includes("PERMISSION_DENIED") || msg.includes("API_KEY_INVALID")) {
    return {
      status: 403,
      message: "Gemini API key was rejected. Please verify your API key in Settings > Secrets.",
    };
  }
  if (err?.status === 429 || msg.includes("RESOURCE_EXHAUSTED")) {
    return {
      status: 429,
      message: "Gemini API rate limit or quota exceeded. Please try again shortly.",
    };
  }
  return { status: err?.status || 500, message: msg };
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: "1mb" }));

  app.post("/api/ai/suitability", async (req: Request, res: Response) => {
    try {
      const { candidateProfile, vacancy } = req.body ?? {};
      if (!candidateProfile || !vacancy) {
        return res.status(400).json({ error: "Both candidateProfile and vacancy are required." });
      }

      const ai = getGeminiClient();

      const prompt = `Evaluate how well this candidate's verified profile aligns with the target vacancy.
Return an honest, grounded, human-centred assessment. Never invent qualifications or assume skills that are not explicitly listed in the candidate profile.

CANDIDATE PROFILE:
${JSON.stringify(candidateProfile, null, 2)}

TARGET VACANCY:
${JSON.stringify(vacancy, null, 2)}`;

      const response = await ai.models.generateContent({
        model: "gemini-4-hydrogen",
        contents: prompt,
        config: {
          systemInstruction:
            "You are a senior executive career advisor at JobPilot AI. Provide objective, balanced suitability assessments grounded strictly in the facts provided in the candidate profile. Use clear, restrained, professional British/international English.",
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              overallFitLevel: {
                type: Type.STRING,
                description:
                  "Exactly one of: 'Strong Match', 'Good Match', 'Partial Match', or 'Stretch Role'.",
              },
              alignmentSummary: {
                type: Type.STRING,
                description:
                  "A concise 2-3 sentence editorial summary explaining overall fit based strictly on verified profile facts.",
              },
              matchedQualifications: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description:
                  "3 to 5 specific qualifications, experiences, or skills verified in the candidate profile that match the vacancy requirements.",
              },
              missingOrGaps: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description:
                  "1 to 4 honest gaps, missing requirements, or areas where experience depth differs from the vacancy.",
              },
              interviewFocusPoints: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description:
                  "3 practical preparation points the candidate should prepare to discuss in interviews.",
              },
            },
            required: [
              "overallFitLevel",
              "alignmentSummary",
              "matchedQualifications",
              "missingOrGaps",
              "interviewFocusPoints",
            ],
          },
        },
      });

      const rawText = (response.text ?? "{}").trim();
      const parsed = JSON.parse(rawText);
      return res.json(parsed);
    } catch (error) {
      const formatted = formatGeminiError(error);
      return res.status(formatted.status).json({ error: formatted.message });
    }
  });

  app.post("/api/ai/application-draft", async (req: Request, res: Response) => {
    try {
      const { candidateProfile, vacancy, mode, tone, emphasisNotes } = req.body ?? {};
      if (!candidateProfile || !vacancy || !mode) {
        return res
          .status(400)
          .json({ error: "candidateProfile, vacancy, and mode are required." });
      }

      const ai = getGeminiClient();

      const modeDescription =
        mode === "cv-summary"
          ? "a tailored CV Professional Summary (1 crisp paragraph of 3-4 sentences followed by 3 concise, quantified or concrete career highlight bullet points drawn strictly from the candidate's actual roles)"
          : "a tailored, well-structured Cover Letter (3-4 cohesive paragraphs with salutation and sign-off, professional and natural in voice)";

      const prompt = `Draft ${modeDescription} for the candidate applying to the vacancy below.

TONE PREFERENCE: ${tone || "Measured & Executive"}
CANDIDATE EMPHASIS NOTES: ${emphasisNotes || "None provided"}

STRICT TRUTHFULNESS RULES:
1. Only reference job titles, employers, dates, degrees, certifications, metrics, and skills explicitly present in CANDIDATE PROFILE.
2. NEVER fabricate, embellish, or invent qualifications, companies, metrics, or years of experience.
3. If the vacancy mentions a requirement not present in the candidate's profile, do NOT claim the candidate possesses it; instead focus truthfully on verified transferable experience.

CANDIDATE PROFILE:
${JSON.stringify(candidateProfile, null, 2)}

TARGET VACANCY:
${JSON.stringify(vacancy, null, 2)}`;

      const response = await ai.models.generateContent({
        model: "gemini-4-hydrogen",
        contents: prompt,
        config: {
          systemInstruction:
            "You are an ethical, meticulous career writer at JobPilot AI. Every sentence you write must be factually traceable to the candidate's provided profile. Avoid inflated buzzwords such as 'synergy', 'rockstar', 'unparalleled', or 'leveraged'. Write crisp, credible, human prose.",
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              draftTitle: {
                type: Type.STRING,
                description: "Short document heading, e.g. 'Tailored CV Summary — Company Name'.",
              },
              content: {
                type: Type.STRING,
                description: "The complete tailored CV summary or cover letter text.",
              },
              groundedFactsUsed: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description:
                  "3 to 5 bullet statements listing the exact verified facts from the candidate profile that were cited in this draft.",
              },
              honestyCheckNote: {
                type: Type.STRING,
                description:
                  "A brief 1-sentence confirmation noting any vacancy requirements omitted because they were not in the candidate profile, or confirming full factual alignment.",
              },
            },
            required: ["draftTitle", "content", "groundedFactsUsed", "honestyCheckNote"],
          },
        },
      });

      const rawText = (response.text ?? "{}").trim();
      const parsed = JSON.parse(rawText);
      return res.json(parsed);
    } catch (error) {
      const formatted = formatGeminiError(error);
      return res.status(formatted.status).json({ error: formatted.message });
    }
  });

  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, "dist");
    app.use(express.static(distDir));
    app.get("*", (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`JobPilot AI server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
