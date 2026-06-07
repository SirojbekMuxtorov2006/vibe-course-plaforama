import { NextResponse } from "next/server";
import { generateRoadmap } from "@/lib/ai/prompts";

export async function POST(request: Request) {
  const { goal } = await request.json();
  return NextResponse.json({ roadmap: generateRoadmap(goal || "AI product development") });
}
