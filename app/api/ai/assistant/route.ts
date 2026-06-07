import { NextResponse } from "next/server";
import OpenAI from "openai";
import { buildAssistantPrompt } from "@/lib/ai/prompts";

export async function POST(request: Request) {
  const { message } = await request.json();

  if (!process.env.OPENAI_API_KEY) {
    return NextResponse.json({
      answer: "Start with one polished project, one repeatable AI workflow, and one public demo. Then layer auth, billing, analytics, and testimonials."
    });
  }

  const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
  const completion = await client.chat.completions.create({
    model: process.env.OPENAI_MODEL || "gpt-4o-mini",
    messages: [{ role: "user", content: buildAssistantPrompt(message) }]
  });

  return NextResponse.json({ answer: completion.choices[0]?.message.content });
}
