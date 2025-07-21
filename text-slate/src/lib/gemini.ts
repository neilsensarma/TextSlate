import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.NEXT_PUBLIC_GEMINI_API_KEY!);
// lib/gemini.ts
export const streamGeminiTranslation = async (
  prompt: string,
  onChunk: (text: string) => void
) => {
  const model = genAI.getGenerativeModel({
    model: "gemini-2.5-flash",
    generationConfig: {
      temperature: 0.3,
      maxOutputTokens: 128,
    },
  });

  const result = await model.generateContentStream([prompt]);

  for await (const chunk of result.stream) {
    const chunkText = chunk.text();
    if (chunkText) {
      onChunk(chunkText); // Let the UI buffer + animate
    }
  }
};