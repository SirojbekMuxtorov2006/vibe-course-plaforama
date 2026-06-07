import { Card, CardContent } from "@/components/ui/card";

export const metadata = { title: "Blog" };

const posts = [
  "How to design an AI SaaS that does not feel generic",
  "A launch checklist for vibe coding portfolios",
  "What great course analytics reveal about student momentum"
];

export default function BlogPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-28 sm:px-6 lg:px-8">
      <h1 className="text-4xl font-semibold">VibeCode Dispatch</h1>
      <div className="mt-8 grid gap-5 md:grid-cols-3">
        {posts.map((post) => (
          <Card key={post}>
            <CardContent className="p-6">
              <p className="text-sm text-cyan-200">Product craft</p>
              <h2 className="mt-3 text-xl font-semibold">{post}</h2>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">Practical notes for builders creating polished AI-native software.</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
