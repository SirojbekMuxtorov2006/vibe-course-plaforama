import { Flag, Settings, Shield, Users } from "lucide-react";
import { StatCard } from "@/components/dashboard/stat-card";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export const metadata = { title: "Admin Panel" };

export default function AdminPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-28 sm:px-6 lg:px-8">
      <p className="text-sm font-semibold uppercase tracking-wide text-cyan-200">Admin panel</p>
      <h1 className="mt-2 text-4xl font-semibold">Platform operations.</h1>
      <div className="mt-8 grid gap-5 md:grid-cols-4">
        <StatCard label="Users" value="42,108" detail="1,260 new" icon={Users} />
        <StatCard label="Revenue" value="$188k" detail="quarter" icon={Shield} />
        <StatCard label="Reports" value="12" detail="needs review" icon={Flag} />
        <StatCard label="Settings" value="Healthy" detail="all systems" icon={Settings} />
      </div>
      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        {["User management", "Course moderation", "Revenue analytics"].map((title) => (
          <Card key={title}>
            <CardContent className="space-y-4 p-6">
              <h2 className="text-xl font-semibold">{title}</h2>
              <p className="text-sm leading-6 text-muted-foreground">Review activity, manage permissions, export reports, and keep the academy operating cleanly.</p>
              <Button variant="outline">Open</Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
