import { Save } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";

export const metadata = { title: "Notes" };

export default function NotesPage() {
  return (
    <section className="mx-auto max-w-5xl px-4 py-28 sm:px-6 lg:px-8">
      <h1 className="text-4xl font-semibold">Learning notes</h1>
      <Card className="mt-8">
        <CardContent className="space-y-4 p-6">
          <Textarea placeholder="Capture prompts, implementation details, product ideas, and review notes..." />
          <Button><Save className="size-4" />Save notes</Button>
        </CardContent>
      </Card>
    </section>
  );
}
