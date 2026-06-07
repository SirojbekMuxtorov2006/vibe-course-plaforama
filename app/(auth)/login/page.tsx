import Link from "next/link";
import { Github, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export const metadata = { title: "Login" };

export default function LoginPage() {
  return (
    <section className="flex min-h-screen items-center justify-center px-4 py-28">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle className="text-2xl">Welcome back</CardTitle>
          <p className="text-sm text-muted-foreground">Continue your build sprint.</p>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-3 sm:grid-cols-2">
            <Button variant="outline"><Mail className="size-4" />Google</Button>
            <Button variant="outline"><Github className="size-4" />GitHub</Button>
          </div>
          <div className="h-px bg-white/10" />
          <Input type="email" placeholder="Email" />
          <Input type="password" placeholder="Password" />
          <Button className="w-full">Login</Button>
          <div className="flex justify-between text-sm text-muted-foreground">
            <Link href="/forgot-password" className="hover:text-white">Forgot password?</Link>
            <Link href="/register" className="hover:text-white">Create account</Link>
          </div>
        </CardContent>
      </Card>
    </section>
  );
}
