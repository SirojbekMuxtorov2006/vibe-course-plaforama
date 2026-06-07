import Link from "next/link";
import { Code2, Github, Search, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { auth } from "@/lib/auth/auth";

const links = [
  ["Courses", "/courses"],
  ["Pricing", "/pricing"],
  ["Blog", "/blog"],
  ["Contact", "/contact"]
];

export async function SiteNav() {
  const session = await auth();

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-slate-950/60 backdrop-blur-2xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3">
          <span className="flex size-9 items-center justify-center rounded-md bg-vibe-gradient text-slate-950 shadow-glow">
            <Code2 className="size-5" />
          </span>
          <span className="text-sm font-bold sm:text-base">VibeCode Academy</span>
        </Link>
        <nav className="hidden items-center gap-1 md:flex">
          {links.map(([label, href]) => (
            <Link key={href} href={href} className="rounded-md px-3 py-2 text-sm text-muted-foreground transition hover:bg-white/8 hover:text-white">
              {label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" aria-label="Search courses">
            <Search className="size-4" />
          </Button>
          <Button variant="ghost" size="icon" aria-label="GitHub">
            <Github className="size-4" />
          </Button>
          {session?.user ? (
            <Link href="/dashboard">
              <Button size="sm"><Sparkles className="size-4" />Dashboard</Button>
            </Link>
          ) : (
            <Link href="/login">
              <Button size="sm">Login</Button>
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
