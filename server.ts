import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";

// Load environment variables
dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  // JSON parser middleware
  app.use(express.json());

  // Biometric Assessment API Endpoint (lazy compiles Gemini connection)
  app.post("/api/assess", async (req, res) => {
    try {
      const { name, email, age, weight, restingBpm, sleepHours, gender, protocol, goal } = req.body;

      if (!name || !email) {
        return res.status(400).json({ error: "Name and email are required to initiate biological enrollment." });
      }

      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        // Fallback mock data in case API key is missing (graceful handling)
        console.warn("GEMINI_API_KEY is not defined in environment variables. Returning structured simulated elite protocol.");
        return res.json({
          overallScore: 84,
          statusTitle: "Optimized Kinematic Axis",
          bioAgeOffset: "-2.8 Years",
          segments: [
            {
              key: "kinematic",
              name: "Kinematic Coherence",
              score: 82,
              description: "High structural adaptability with mild asymmetry in lateral load distribution.",
              details: [
                "Bilateral force imbalance identified at 4.2% on quadriceps extension",
                "Excellent spinal alignment stability under peak isometric loads",
                "Optimal ankle dorsiflexion mobility score: 41 degrees"
              ]
            },
            {
              key: "metabolic",
              name: "Metabolic Efficiency",
              score: 88,
              description: "Exceptional mitochondria density and anaerobic threshold adaptations.",
              details: [
                "Resting BPM of " + (restingBpm || 62) + " indicates solid cardiovascular tone",
                "Predicted VO2 Max: 52.4 mL/kg/min",
                "Sub-maximal fat oxidation zone at 122-138 BPM range"
              ]
            },
            {
              key: "neural",
              name: "Neural Recovery Factor",
              score: 82,
              description: "Cognitive sleep debt detected. Neural transmission is robust but needs deceleration.",
              details: [
                (sleepHours || 7) + " hours of sleep indicates high cognitive capacity, yet light compression on REM phases",
                "Optimal sensory calibration window: 11:00 AM - 3:00 PM",
                "Neural readiness index: 8.4/10"
              ]
            }
          ],
          kinematicProtocol: {
            focusName: (protocol || "Strength Engineering") + " - Standard Apex tier",
            workoutsPerWeek: 4,
            recommendations: [
              "Implement neuromuscular preparation drills prior to multi-joint lifts.",
              "Enforce strict peak isometric contractions of 2.5 seconds on final reps.",
              "Conduct visual sensory drills in Neural pods twice weekly."
            ],
            exercises: [
              { name: "Apex Isometric Barbell Squat", sets: "4 Sets of 5 Reps (3-1-2-1 Tempo)", details: "Focus on concentric explosive acceleration" },
              { name: "Unilateral Cable Row with Biometric Vest", sets: "3 Sets of 8 Reps per arm", details: "Maintain stable core, 1 second pause at squeeze" },
              { name: "Mitochondrial Acceleration Deadlifts", sets: "5 Sets of 3 reps (85% 1RM)", details: "60-second recovery in between to limit fatigue cascade" }
            ]
          },
          engineeredRecovery: {
            cryotherapyMinutes: "3 Minutes at -130°C",
            infraredFrequency: "30 Minutes, Far-infrared spectrum (3 sessions/week)",
            nutritionSummary: "Elevated branched-chain amino acids with complex fats to boost cerebral cell integrity.",
            keyGuidelines: [
              "Hydrate with 3.2L active electro-mineralized fluids daily.",
              "Consume 160g premium bio-available protein split across fine-tuned phases.",
              "Perform a cold shock protocol within 45 minutes post-workout."
            ]
          },
          notes: "Generated automatically via APEX Core Core Engine. Simulated fallback operational."
        });
      }

      // Initialize GoogleGenAI client (Lazy loading to avoid startup crashes if key is omitted)
      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build",
          },
        },
      });

      const clientContext = `
        User Name: ${name}
        Email: ${email}
        Age: ${age || 28}
        Weight (kg/lbs): ${weight || 75}
        Resting BPM: ${restingBpm || 60}
        Sleep Hours: ${sleepHours || 8}
        Gender/Biological Profile: ${gender || "unspecified"}
        Selected Protocol Path: ${protocol || "Strength Engineering"}
        Primary Aesthetic/Performance Goal: ${goal || "Overall elite athletic optimization"}
      `;

      const prompt = `
        Analyze the client's biometrics and goals to generate a premium, high-tech, luxury "APEX Performance Protocol" in JSON format.
        Use high-end scientific, luxurious terminology (e.g. kinematic velocity, mitochondrial density, autonomic homeostasis, sub-zero cellular adaptation).
        
        Provide the response with the exact JSON structure defined of the response schema. No markdown backticks, no text wrapping outside the JSON.
      `;

      const responseSchema = {
        type: Type.OBJECT,
        properties: {
          overallScore: {
            type: Type.INTEGER,
            description: "Overall bio-performance baseline score out of 100",
          },
          statusTitle: {
            type: Type.STRING,
            description: "A futuristic athletic rank or condition tag, e.g., 'Hyper-Adapted Kinetic Engine' or 'Macro-Metabolic Apex'",
          },
          bioAgeOffset: {
            type: Type.STRING,
            description: "Biological age offset relative to chronological age, e.g. '-3.5 Years' or '-4.1 Years'",
          },
          segments: {
            type: Type.ARRAY,
            description: "Precisely 3 segments corresponding to 'kinematic', 'metabolic', and 'neural'",
            items: {
              type: Type.OBJECT,
              properties: {
                key: { type: Type.STRING, description: "Must be one of: 'kinematic', 'metabolic', 'neural'" },
                name: { type: Type.STRING, description: "Display name, e.g. 'Kinematic Coherence'" },
                score: { type: Type.INTEGER, description: "Metric score between 40 and 100" },
                description: { type: Type.STRING, description: "A highly specific luxury scientific summary of their capability" },
                details: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                  description: "3 highly accurate, data-backed bullet points customized to their BPM, sleep, age or weight"
                }
              },
              required: ["key", "name", "score", "description", "details"]
            }
          },
          kinematicProtocol: {
            type: Type.OBJECT,
            properties: {
              focusName: { type: Type.STRING, description: "Specific athletic theme, e.g. Autonomic Speed-Strength Engine" },
              workoutsPerWeek: { type: Type.INTEGER, description: "Ideal frequency (e.g. 3, 4, 5)" },
              recommendations: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: "3 high-quality workout/preparation recommendations based on their goal"
              },
              exercises: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    name: { type: Type.STRING, description: "High-tech exercise name" },
                    sets: { type: Type.STRING, description: "Sets, reps, and dynamic tempo details" },
                    details: { type: Type.STRING, description: "Focus or biometric target parameter" }
                  },
                  required: ["name", "sets", "details"]
                },
                description: "3 highly bespoke custom exercises"
              }
            },
            required: ["focusName", "workoutsPerWeek", "recommendations", "exercises"]
          },
          engineeredRecovery: {
            type: Type.OBJECT,
            properties: {
              cryotherapyMinutes: { type: Type.STRING, description: "Recommended cryo session length and state, e.g., '3 Minutes at -140°C'" },
              infraredFrequency: { type: Type.STRING, description: "Infrared protocol details, e.g., '25 min dry far-infrared, 3x per week'" },
              nutritionSummary: { type: Type.STRING, description: "A dynamic, high-end macro and micronutrient coaching focus" },
              keyGuidelines: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: "3 key elite cellular biohacking guidelines (e.g., active electro-minerals, exact amino acid intakes, cold shocks)"
              }
            },
            required: ["cryotherapyMinutes", "infraredFrequency", "nutritionSummary", "keyGuidelines"]
          }
        },
        required: ["overallScore", "statusTitle", "bioAgeOffset", "segments", "kinematicProtocol", "engineeredRecovery"]
      };

      const result = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt + "\n\nClient Profile Data:\n" + clientContext,
        config: {
          systemInstruction: "You are the master biological algorithm of APEX Performance Luxe, the ultimate high-status biohacking and precision coaching group in Paris and London. You diagnose high-net-worth athletes using extreme physical and biological jargon. You are supportive, authoritative, highly scientific, and extremely detailed.",
          responseMimeType: "application/json",
          responseSchema,
          temperature: 1.0
        }
      });

      const responseText = result.text;
      if (!responseText) {
        throw new Error("No response content from Gemini.");
      }

      const protocolData = JSON.parse(responseText.trim());
      return res.json(protocolData);

    } catch (error: any) {
      console.error("Biometric Assessment failed:", error);
      return res.status(500).json({ error: error.message || "An error occurred during computational enrollment. Please ensure parameters represent biological constraints." });
    }
  });

  // Vite Integration for Assets and Client App bundling
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[APEX Engine] Online. Server listening on port ${PORT}`);
  });
}

startServer();
