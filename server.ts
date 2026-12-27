import "dotenv/config";
import express from "express";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { GoogleGenAI } from "@google/genai";
import { generateSmartItinerary } from "./src/utils/smartTripPlanner.ts";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProduction = process.env.NODE_ENV === "production";

const tripItinerarySchema = {
  type: "object",
  properties: {
    destination: { type: "string" },
    totalDays: { type: "integer" },
    totalBudget: { type: "number" },
    estimatedTotalCost: { type: "number" },
    remainingBudget: { type: "number" },
    currency: { type: "string" },
    summary: { type: "string" },
    budgetBreakdown: {
      type: "object",
      properties: {
        stay: { type: "number" },
        food: { type: "number" },
        localTransport: { type: "number" },
        entryTicketsAndActivities: { type: "number" },
        buffer: { type: "number" },
      },
      required: [
        "stay",
        "food",
        "localTransport",
        "entryTicketsAndActivities",
        "buffer",
      ],
    },
    transportTips: {
      type: "array",
      items: { type: "string" },
    },
    days: {
      type: "array",
      items: {
        type: "object",
        properties: {
          dayNumber: { type: "integer" },
          title: { type: "string" },
          dayEstimatedCost: { type: "number" },
          schedule: {
            type: "array",
            items: {
              type: "object",
              properties: {
                timeSlot: { type: "string" },
                activity: { type: "string" },
                location: { type: "string" },
                transport: { type: "string" },
                estimatedCost: { type: "number" },
                notes: { type: "string" },
              },
              required: [
                "timeSlot",
                "activity",
                "location",
                "transport",
                "estimatedCost",
                "notes",
              ],
            },
          },
          foodSuggestions: {
            type: "array",
            items: {
              type: "object",
              properties: {
                meal: { type: "string" },
                suggestion: { type: "string" },
                estimatedCost: { type: "number" },
              },
              required: ["meal", "suggestion", "estimatedCost"],
            },
          },
        },
        required: [
          "dayNumber",
          "title",
          "dayEstimatedCost",
          "schedule",
          "foodSuggestions",
        ],
      },
    },
    confirmationNote: { type: "string" },
  },
  required: [
    "destination",
    "totalDays",
    "totalBudget",
    "estimatedTotalCost",
    "remainingBudget",
    "currency",
    "summary",
    "budgetBreakdown",
    "transportTips",
    "days",
    "confirmationNote",
  ],
};

function getAiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { "User-Agent": "aistudio-build" } },
  });
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: "1mb" }));

  // Lightweight health endpoint (no secret exposure)
  app.get("/api/health", (_req, res) => {
    const geminiConfigured = Boolean(
      process.env.GEMINI_API_KEY &&
        process.env.GEMINI_API_KEY !== "MY_GEMINI_API_KEY"
    );
    res.json({
      ok: true,
      geminiConfigured,
    });
  });

  // Server-side AI Trip Planner using Gemini Interactions API
  app.post("/api/trip-planner", async (req, res) => {
    try {
      const { destination, budget, days, travelStyle, language } = req.body ?? {};

      const cleanDestination =
        typeof destination === "string" ? destination.trim() : "";
      const numericBudget = Number(budget);
      const numericDays = Math.floor(Number(days));
      const cleanStyle =
        typeof travelStyle === "string" && travelStyle.trim()
          ? travelStyle.trim()
          : "budget-friendly";
      const responseLanguage = language === "hi" ? "Hindi" : "English";

      if (!cleanDestination || cleanDestination.length < 2) {
        return res.status(400).json({
          error: "Please enter a valid destination city or region.",
        });
      }
      if (!Number.isFinite(numericBudget) || numericBudget < 500 || numericBudget > 500000) {
        return res.status(400).json({
          error: "Budget must be a number between ₹500 and ₹5,00,000.",
        });
      }
      if (!Number.isInteger(numericDays) || numericDays < 1 || numericDays > 14) {
        return res.status(400).json({
          error: "Number of travel days must be between 1 and 14.",
        });
      }

      const ai = getAiClient();
      if (!ai) {
        const plan = generateSmartItinerary({
          destination: cleanDestination,
          budget: numericBudget,
          days: numericDays,
          travelStyle: cleanStyle,
          language: language === "hi" ? "hi" : "en",
        });
        return res.json({
          plan,
          model: "Smart Planner (Instant)",
          source: "smart_planner",
          generatedAt: new Date().toISOString(),
        });
      }

      const systemInstruction = [
        "You are an honest, practical Indian travel budget planner for Yaar Madadgar.",
        "Create realistic day-wise itineraries tailored strictly to the user's INR budget.",
        "All costs are estimates in Indian Rupees (INR). Keep estimatedTotalCost <= totalBudget whenever feasible, and set remainingBudget = totalBudget - estimatedTotalCost.",
        "Include real attractions, practical public transport (city bus, metro, shared auto, walking), and realistic local food costs.",
        "Clearly mention in confirmationNote that prices, opening hours, ticket fees, and availability are estimates and must be confirmed locally before travel.",
        `Write human-readable text fields in ${responseLanguage}, keeping JSON keys in English exactly as required by the schema.`,
      ].join(" ");

      const prompt = `Plan a ${numericDays}-day ${cleanStyle} trip to ${cleanDestination}, India with a total budget of ₹${numericBudget} INR. Include realistic stay (or note day-trip if 1 day), food, local transport, entry tickets, and a small buffer. Return valid JSON matching the schema.`;

      let timeoutHandle: NodeJS.Timeout | undefined;
      try {
        const geminiCall = ai.interactions.create({
          model: "gemini-helium",
          system_instruction: systemInstruction,
          input: prompt,
          store: false,
          response_format: {
            type: "text",
            mime_type: "application/json",
            schema: tripItinerarySchema,
          },
        });

        const timeoutPromise = new Promise<never>((_, reject) => {
          timeoutHandle = setTimeout(() => {
            reject(new Error("GEMINI_TIMEOUT_3S"));
          }, 3000);
        });

        const interaction = await Promise.race([geminiCall, timeoutPromise]);
        if (timeoutHandle) clearTimeout(timeoutHandle);

        const rawText = interaction.output_text?.trim();
        if (!rawText) {
          throw new Error("EMPTY_GEMINI_RESPONSE");
        }
        const parsed = JSON.parse(rawText) as Record<string, unknown>;
        return res.json({
          plan: parsed,
          model: "gemini-helium",
          source: "gemini",
          generatedAt: new Date().toISOString(),
        });
      } catch (err) {
        if (timeoutHandle) clearTimeout(timeoutHandle);
        const msg = err instanceof Error ? err.message : "unknown";
        console.warn(`Falling back to Smart Planner (${msg})`);
        const plan = generateSmartItinerary({
          destination: cleanDestination,
          budget: numericBudget,
          days: numericDays,
          travelStyle: cleanStyle,
          language: language === "hi" ? "hi" : "en",
        });
        return res.json({
          plan,
          model: "Smart Planner (Instant)",
          source: "smart_planner",
          generatedAt: new Date().toISOString(),
        });
      }
    } catch (error: unknown) {
      const errObj = error as { status?: number; message?: string };
      const message =
        errObj?.message || "Failed to generate trip itinerary.";
      const status =
        typeof errObj?.status === "number" && errObj.status >= 400 && errObj.status < 600
          ? errObj.status
          : 500;

      console.error("Trip planner error:", message);
      return res.status(status).json({ error: message });
    }
  });

  if (!isProduction) {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: process.env.DISABLE_HMR !== "true",
      },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      const indexFile = path.join(distPath, "index.html");
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send("Build not found. Run npm run build first.");
      }
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Yaar Madadgar server listening on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start server:", err);
  process.exit(1);
});
