"use client";

import { useState } from "react";
import { Bot, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function AssistantPanel() {
  const [message, setMessage] = useState("How do I launch an AI SaaS in 30 days?");
  const [answer, setAnswer] = useState("Ask for a roadmap, debugging help, course recommendation, or launch checklist.");
  const [loading, setLoading] = useState(false);

  async function ask() {
    setLoading(true);
    const response = await fetch("/api/ai/assistant", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message })
    });
    const data = await response.json();
    setAnswer(data.answer);
    setLoading(false);
  }

  return (
    <div className="glass rounded-lg p-5">
      <div className="mb-4 flex items-center gap-3">
        <span className="flex size-10 items-center justify-center rounded-md bg-vibe-gradient text-slate-950"><Bot className="size-5" /></span>
        <div>
          <h3 className="font-semibold">AI Course Assistant</h3>
          <p className="text-sm text-muted-foreground">Personal guidance for your next build.</p>
        </div>
      </div>
      <p className="min-h-24 rounded-md border border-white/10 bg-white/6 p-4 text-sm leading-6 text-muted-foreground">{loading ? "Thinking..." : answer}</p>
      <div className="mt-4 flex gap-2">
        <Input value={message} onChange={(event) => setMessage(event.target.value)} />
        <Button onClick={ask} size="icon" aria-label="Ask assistant"><Send className="size-4" /></Button>
      </div>
    </div>
  );
}
