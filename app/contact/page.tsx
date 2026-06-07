import { Mail, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export const metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <section className="mx-auto grid max-w-7xl gap-8 px-4 py-28 sm:px-6 lg:grid-cols-[.8fr_1.2fr] lg:px-8">
      <div>
        <p className="text-sm font-semibold uppercase tracking-wide text-cyan-200">Contact</p>
        <h1 className="mt-2 text-4xl font-semibold">Talk to the academy team.</h1>
        <div className="mt-6 space-y-3 text-muted-foreground">
          <p className="flex items-center gap-2"><Mail className="size-4 text-cyan-200" />support@vibecode.academy</p>
          <p className="flex items-center gap-2"><MessageCircle className="size-4 text-cyan-200" />Live chat available for Pro students</p>
        </div>
      </div>
      <Card>
        <CardContent className="space-y-4 p-6">
          <Input placeholder="Name" />
          <Input type="email" placeholder="Email" />
          <Textarea placeholder="Message" />
          <Button>Send message</Button>
        </CardContent>
      </Card>
    </section>
  );
}
