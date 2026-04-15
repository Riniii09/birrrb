import { GoogleGenAI } from "@google/genai";

// The client gets the API key from the environment variable `GEMINI_API_KEY`.
// We manually provide it from process.env for Next.js consistency
const ai = new GoogleGenAI({
  apiKey: process.env.NEXT_PUBLIC_GEMINI_API_KEY || process.env.GEMINI_API_KEY
});

export async function getBirdInsights(birdName: string, soundDescription: string) {
  const prompt = `You are an expert ornithologist and bird watcher. 
  I have identified a bird: ${birdName}. 
  The sound recorded matches this species. ${soundDescription}
  
  Please provide:
  1. A short explanation of this bird's typical sound and behavior.
  2. A interesting fun fact about this bird.
  
  Keep the tone friendly, academic yet engaging, and nature-themed. 
  Format as JSON: { "explanation": "...", "funFact": "..." }`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
    });
    
    const text = response.text;
    // Parse JSON safely
    const jsonStr = text.match(/\{[\s\S]*\}/)?.[0] || "";
    return JSON.parse(jsonStr);
  } catch (error) {
    console.error("Gemini Error:", error);
    return {
      explanation: "A beautiful bird often found in gardens and forests.",
      funFact: "Did you know birds are the only animals with feathers?",
      joke: "Why do birds fly south? Because it's too far to walk!"
    };
  }
}
