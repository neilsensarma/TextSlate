import { NextRequest, NextResponse } from "next/server";
import { runGeminiPrompt } from "@/lib/gemini";

export async function POST(req: NextRequest) {
  const { prompt } = await req.json();

  if (!prompt) {
    return NextResponse.json({ error: "No prompt provided" }, { status: 400 });
  }

  try {
    const output = await runGeminiPrompt(prompt);
    return NextResponse.json({ output });
  } catch (error) {
    console.error("Gemini error:", error);
    return NextResponse.json({ error: "Failed to generate response" }, { status: 500 });
  }
}
