import Link from "next/link";
import { Github, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export const metadata = { title: "Register" };

export default function RegisterPage() {
  return (
    <section className="flex min-h-screen items-center justify-center px-4 py-28">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle className="text-2xl">Create your account</CardTitle>
          <p className="text-sm text-muted-foreground">Get course access, certificates, notes, badges, and AI guidance.</p>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-3 sm:grid-cols-2">
            <Button variant="outline"><Mail className="size-4" />Google</Button>
            <Button variant="outline"><Github className="size-4" />GitHub</Button>
          </div>
          <div className="h-px bg-white/10" />
          <Input placeholder="Full name" />
          <Input type="email" placeholder="Email" />
          <Input type="password" placeholder="Password" />
          <Button className="w-full">Create account</Button>
          <p className="text-center text-sm text-muted-foreground">Already learning? <Link href="/login" className="text-cyan-200">Login</Link></p>
        </CardContent>
      </Card>
    </section>
  );
}
