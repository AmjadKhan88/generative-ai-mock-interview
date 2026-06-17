/**
 * lib/gemini.js
 * Google Gemini AI client configuration and helper utilities.
 * All AI calls go through this module.
 */

import { GoogleGenerativeAI } from "@google/generative-ai";

// Singleton Gemini client instance
let geminiClient = null;

/**
 * Returns the singleton Gemini client, initializing it on first call.
 * Throws a clear error if the API key is missing.
 */
function getGeminiClient() {
  if (!process.env.GEMINI_API_KEY) {
    throw new Error(
      "GEMINI_API_KEY environment variable is not set. " +
      "Please add it to your .env.local file."
    );
  }

  if (!geminiClient) {
    geminiClient = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
  }

  return geminiClient;
}

/**
 * Returns a Gemini generative model instance.
 * @param {string} modelName - The model to use (default: gemini-1.5-flash)
 */
export function getGeminiModel(modelName = "gemini-2.5-flash") {
  const client = getGeminiClient();
  return client.getGenerativeModel({ model: modelName });
}

/**
 * Generates text content from a prompt.
 * @param {string} prompt - The prompt to send
 * @param {string} [modelName] - Optional model override
 * @returns {Promise<string>} The generated text
 */
export async function generateContent(prompt, modelName = "gemini-2.5-flash") {
  const model = getGeminiModel(modelName);
  const result = await model.generateContent(prompt);
  const response = result.response;
  return response.text();
}

/**
 * Generates JSON content from a prompt, stripping markdown code fences if present.
 * @param {string} prompt - The prompt requesting a JSON response
 * @returns {Promise<object>} Parsed JSON object
 */
export async function generateJSON(prompt) {
  const model = getGeminiModel();
  const result = await model.generateContent(prompt);
  let text = result.response.text().trim();

  // Strip markdown code fences (```json ... ```)
  text = text.replace(/^```(?:json)?\n?/i, "").replace(/\n?```$/i, "").trim();

  try {
    return JSON.parse(text);
  } catch {
    throw new Error(`Gemini returned invalid JSON: ${text.slice(0, 200)}`);
  }
}
