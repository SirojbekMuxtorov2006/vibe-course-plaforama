import { CheckCircle2, MessageSquare, ShieldCheck, Sparkles, Zap } from "lucide-react";
import { Hero } from "@/components/landing/hero";
import { CourseShowcase } from "@/components/landing/course-showcase";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

const features = [
  ["AI mentorship", "Course assistant, roadmap generator, and support chat for every student.", Sparkles],
  ["Real production stack", "Next.js 15, Prisma, Neon, Auth.js, Stripe, Vercel, and SEO built in.", ShieldCheck],
  ["Launch velocity", "Templates, checklists, and projects that compound into a public portfolio.", Zap]
] as const;

export default function HomePage() {
  return (
    <>
      <Hero />
      <CourseShowcase />
      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-5 md:grid-cols-3">
          {features.map(([title, body, Icon]) => (
            <Card key={title}>
              <CardContent className="p-6">
                <Icon className="mb-5 size-8 text-cyan-200" />
                <h3 className="text-xl font-semibold">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-muted-foreground">{body}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[.9fr_1.1fr]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-cyan-200">Instructor network</p>
            <h2 className="mt-2 text-3xl font-semibold sm:text-4xl">Learn from builders who ship beautiful products.</h2>
            <p className="mt-4 text-muted-foreground">Every course is built around a real artifact: an AI SaaS, a premium dashboard, an automation system, or a deployable creator tool.</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {["Weekly live teardown", "Private community", "Certificate reviews", "Portfolio launch day"].map((item) => (
              <div key={item} className="flex items-center gap-3 rounded-lg border border-white/10 bg-white/6 p-4">
                <CheckCircle2 className="size-5 text-cyan-200" />
                <span className="font-medium">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl rounded-lg border border-white/10 bg-white/6 p-6 sm:p-10">
          <div className="grid gap-6 lg:grid-cols-3">
            {["The first coding course that made my UI taste level jump in one week.", "The AI roadmap generator gave me a weekly plan I actually followed.", "Instructor analytics helped me tune my own course and double completion."].map((quote, index) => (
              <blockquote key={quote} className="glass rounded-lg p-5">
                <MessageSquare className="mb-4 size-5 text-cyan-200" />
                <p className="text-sm leading-6 text-muted-foreground">"{quote}"</p>
                <footer className="mt-4 text-sm font-semibold">Student {index + 1}</footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>
      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-3xl font-semibold sm:text-5xl">Start building like a product team of ten.</h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">Join the newsletter for lessons, launch notes, AI workflow drops, and course updates.</p>
          <form className="mx-auto mt-8 flex max-w-xl flex-col gap-3 sm:flex-row">
            <Input type="email" placeholder="you@company.com" aria-label="Email" />
            <Button>Subscribe</Button>
          </form>
        </div>
      </section>
      <footer className="border-t border-white/10 px-4 py-10 text-center text-sm text-muted-foreground">© 2026 VibeCode Academy. Build beautifully.</footer>
    </>
  );
}
