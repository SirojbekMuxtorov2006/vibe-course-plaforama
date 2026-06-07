import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export const metadata = { title: "Pricing" };

const plans = [
  ["Starter", "$29", "Monthly access for focused learners", ["Core courses", "Community", "AI assistant"]],
  ["Pro", "$249", "Annual plan for serious builders", ["All courses", "Certificates", "Live reviews", "Roadmap generator"]],
  ["Team", "Custom", "Instructor and company enablement", ["Admin analytics", "SSO ready", "Private cohorts", "Priority support"]]
] as const;

export default function PricingPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-28 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl text-center">
        <p className="text-sm font-semibold uppercase tracking-wide text-cyan-200">Pricing</p>
        <h1 className="mt-2 text-4xl font-semibold sm:text-5xl">Plans for every build velocity.</h1>
      </div>
      <div className="mt-10 grid gap-5 lg:grid-cols-3">
        {plans.map(([name, price, body, features]) => (
          <Card key={name} className={name === "Pro" ? "shadow-glow" : ""}>
            <CardContent className="p-6">
              <h2 className="text-2xl font-semibold">{name}</h2>
              <p className="mt-3 text-sm text-muted-foreground">{body}</p>
              <div className="mt-6 text-4xl font-bold">{price}</div>
              <Button className="mt-6 w-full">{name === "Team" ? "Contact sales" : "Checkout"}</Button>
              <div className="mt-6 space-y-3">
                {features.map((feature) => (
                  <p key={feature} className="flex items-center gap-2 text-sm text-muted-foreground"><CheckCircle2 className="size-4 text-cyan-200" />{feature}</p>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
