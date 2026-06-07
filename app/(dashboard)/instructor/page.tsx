import { BarChart3, DollarSign, GraduationCap, Users } from "lucide-react";
import { StatCard } from "@/components/dashboard/stat-card";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export const metadata = { title: "Instructor Panel" };

export default function InstructorPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-28 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-cyan-200">Instructor panel</p>
          <h1 className="mt-2 text-4xl font-semibold">Create, teach, optimize.</h1>
        </div>
        <Button>Create course</Button>
      </div>
      <div className="grid gap-5 md:grid-cols-4">
        <StatCard label="Students" value="8,420" detail="+18% month" icon={Users} />
        <StatCard label="Revenue" value="$42.8k" detail="net MRR" icon={DollarSign} />
        <StatCard label="Completion" value="76%" detail="+9% after edits" icon={GraduationCap} />
        <StatCard label="Engagement" value="91%" detail="weekly active" icon={BarChart3} />
      </div>
      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <Card>
          <CardContent className="space-y-4 p-6">
            <h2 className="text-xl font-semibold">Course editor</h2>
            <Input placeholder="Course title" />
            <Input placeholder="Video upload URL" />
            <Textarea placeholder="Course description" />
            <Button>Save draft</Button>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <h2 className="text-xl font-semibold">Student engagement</h2>
            <div className="mt-5 space-y-3">
              {["Module 1 completion", "Notes created", "Questions answered", "Certificate requests"].map((metric, index) => (
                <div key={metric} className="rounded-lg border border-white/10 bg-white/6 p-4">
                  <div className="flex justify-between text-sm"><span>{metric}</span><span>{88 - index * 9}%</span></div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
