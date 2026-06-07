import { Award, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export const metadata = { title: "Certificates" };

export default function CertificatesPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-28 sm:px-6 lg:px-8">
      <h1 className="text-4xl font-semibold">Certificates</h1>
      <div className="mt-8 grid gap-5 md:grid-cols-3">
        {["AI SaaS From Zero", "Premium Vibe UI Systems", "Agentic Workflows"].map((name) => (
          <Card key={name}>
            <CardContent className="p-6">
              <Award className="mb-5 size-10 text-cyan-200" />
              <h2 className="text-xl font-semibold">{name}</h2>
              <p className="mt-2 text-sm text-muted-foreground">Verified certificate code VCA-{name.slice(0, 3).toUpperCase()}-2026</p>
              <Button className="mt-5" variant="outline"><Download className="size-4" />Download</Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
