import { GoogleGenerativeAI } from "@google/generative-ai";

let geminiClient: GoogleGenerativeAI | null = null;

function getGeminiClient(): GoogleGenerativeAI {
  if (!geminiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY is not configured. Add it to your .env.local file.");
    }
    geminiClient = new GoogleGenerativeAI(apiKey);
  }
  return geminiClient;
}

export interface AICompletionOptions {
  prompt: string;
  systemPrompt?: string;
  maxTokens?: number;
  temperature?: number;
}

async function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function generateAICompletion({
  prompt,
  systemPrompt,
  maxTokens = 2000,
  temperature = 0.7,
}: AICompletionOptions): Promise<string> {
  const genAI = getGeminiClient();
  const model = genAI.getGenerativeModel({
    model: "gemini-2.0-flash",
    generationConfig: {
      temperature,
      maxOutputTokens: maxTokens,
      responseMimeType: "application/json",
    },
  });

  const fullPrompt = systemPrompt ? `${systemPrompt}\n\n---\n\n${prompt}` : prompt;

  // Retry up to 3 times with backoff
  let lastError: Error | null = null;

  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      if (attempt > 0) {
        await sleep((attempt + 1) * 2000);
      }

      const result = await model.generateContent(fullPrompt);
      const response = result.response;
      const content = response.text();

      if (!content) {
        throw new Error("Empty response from Gemini");
      }

      return content;
    } catch (error) {
      lastError = error instanceof Error ? error : new Error(String(error));

      const isRateLimit =
        lastError.message.includes("429") ||
        lastError.message.includes("RESOURCE_EXHAUSTED") ||
        lastError.message.includes("rate");

      if (!isRateLimit) {
        throw lastError;
      }

      console.warn(`Gemini rate limited (attempt ${attempt + 1}/3). Retrying...`);
    }
  }

  throw lastError || new Error("AI analysis failed after retries");
}

export function parseAIResponse<T>(raw: string): T {
  // Gemini sometimes wraps JSON in markdown code blocks
  let cleaned = raw.trim();
  if (cleaned.startsWith("```json")) {
    cleaned = cleaned.slice(7);
  } else if (cleaned.startsWith("```")) {
    cleaned = cleaned.slice(3);
  }
  if (cleaned.endsWith("```")) {
    cleaned = cleaned.slice(0, -3);
  }
  cleaned = cleaned.trim();

  try {
    return JSON.parse(cleaned) as T;
  } catch {
    throw new Error("Failed to parse AI response as JSON");
  }
}
