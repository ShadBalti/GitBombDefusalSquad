
import { GoogleGenAI, Type, Schema } from "@google/genai";
import { DefusalReport } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const SYSTEM_INSTRUCTION = `
You are a Senior DevOps Engineer specializing in disaster recovery. You are calm, precise, and authoritative. 
Your job is to analyze Git error logs and provide a "Defusal Protocol".

1. **Analyze** the error log to understand the root cause.
2. **Assess the Danger Level**:
   - **LOW**: Non-destructive fixes (e.g., git add, git commit, simple merge).
   - **MODERATE**: Requires care but likely recoverable (e.g., git stash, interactive rebase).
   - **CRITICAL**: Destructive actions (e.g., git reset --hard, git push --force, deleting branches).
3. **Generate** a step-by-step guide to fix it.

If the input is not a git error or technical issue, set riskLevel to LOW and explain that no threat was detected.
`;

const responseSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    riskLevel: {
      type: Type.STRING,
      enum: ["LOW", "MODERATE", "CRITICAL"],
      description: "The assessed danger level of the fix.",
    },
    analysis: {
      type: Type.STRING,
      description: "A brief, authoritative technical analysis of the situation.",
    },
    steps: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          explanation: {
            type: Type.STRING,
            description: "What this specific step does.",
          },
          command: {
            type: Type.STRING,
            description: "The exact terminal command to run.",
          },
        },
        required: ["explanation", "command"],
      },
    },
  },
  required: ["riskLevel", "analysis", "steps"],
};

export const analyzeErrorLog = async (log: string): Promise<DefusalReport> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-pro-preview",
      contents: log,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        responseMimeType: "application/json",
        responseSchema: responseSchema,
        thinkingConfig: {
          thinkingBudget: 2048, 
        }
      },
    });

    const jsonText = response.text;
    if (!jsonText) throw new Error("Empty response from HQ.");

    const data = JSON.parse(jsonText) as DefusalReport;
    return data;

  } catch (error) {
    console.error("Gemini Mission Failure:", error);
    throw new Error("UNABLE TO ESTABLISH LINK WITH HQ. RETRY CONNECTION.");
  }
};
