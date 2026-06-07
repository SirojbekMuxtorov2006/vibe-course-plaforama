import Link from "next/link";
import { ArrowRight, Play, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MotionShell } from "@/components/motion-shell";

export function Hero() {
  return (
    <section className="relative overflow-hidden px-4 pb-16 pt-28 sm:px-6 lg:px-8">
      <div className="absolute inset-0 -z-10 bg-neon-grid bg-[size:44px_44px] opacity-35 [mask-image:linear-gradient(to_bottom,black,transparent_80%)]" />
      <MotionShell className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1.05fr_.95fr]">
        <div className="space-y-8">
          <Badge><Sparkles className="mr-2 size-3" />AI-native product engineering school</Badge>
          <div className="space-y-5">
            <h1 className="max-w-5xl text-5xl font-semibold leading-[1.02] tracking-normal sm:text-6xl lg:text-7xl">
              VibeCode Academy
            </h1>
            <p className="max-w-2xl text-lg leading-8 text-muted-foreground sm:text-xl">
              Learn to ship premium AI apps with real product taste: stunning UI, clean architecture, auth, billing, databases, agents, and deployment.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link href="/courses"><Button size="lg">Explore Courses <ArrowRight className="size-4" /></Button></Link>
            <Link href="/dashboard"><Button size="lg" variant="secondary"><Play className="size-4" />Continue Learning</Button></Link>
          </div>
          <div className="grid max-w-xl grid-cols-3 gap-3">
            {[
              ["42k+", "students"],
              ["95+", "lessons"],
              ["4.9", "avg rating"]
            ].map(([value, label]) => (
              <div key={label} className="rounded-lg border border-white/10 bg-white/6 p-4">
                <div className="text-2xl font-bold text-gradient">{value}</div>
                <div className="text-xs uppercase tracking-wide text-muted-foreground">{label}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="glass relative overflow-hidden rounded-lg p-3">
          <div className="aspect-[4/3] rounded-md bg-[url('https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1400&auto=format&fit=crop')] bg-cover bg-center" />
          <div className="absolute bottom-7 left-7 right-7 rounded-lg border border-white/15 bg-slate-950/72 p-4 backdrop-blur-xl">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm text-muted-foreground">Now building</p>
                <p className="font-semibold">AI SaaS Launch Sprint</p>
              </div>
              <div className="rounded-md bg-cyan-300 px-3 py-2 text-sm font-bold text-slate-950">68%</div>
            </div>
            <div className="mt-4 h-2 rounded-full bg-white/10">
              <div className="h-full w-2/3 rounded-full bg-vibe-gradient" />
            </div>
          </div>
        </div>
      </MotionShell>
    </section>
  );
}
