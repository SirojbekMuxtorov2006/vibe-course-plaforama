import { Award, BookOpen, Flame, TrendingUp } from "lucide-react";
import { AssistantPanel } from "@/components/ai/assistant-panel";
import { CourseCard } from "@/components/course/course-card";
import { StatCard } from "@/components/dashboard/stat-card";
import { Progress } from "@/components/ui/progress";
import { featuredCourses } from "@/lib/course-data";

export const metadata = { title: "Student Dashboard" };

export default function DashboardPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-28 sm:px-6 lg:px-8">
      <div className="mb-8">
        <p className="text-sm font-semibold uppercase tracking-wide text-cyan-200">Student dashboard</p>
        <h1 className="mt-2 text-4xl font-semibold">Your learning command center.</h1>
      </div>
      <div className="grid gap-5 md:grid-cols-4">
        <StatCard label="Enrolled" value="3" detail="2 active sprints" icon={BookOpen} />
        <StatCard label="Certificates" value="7" detail="3 advanced" icon={Award} />
        <StatCard label="Streak" value="18d" detail="Personal best" icon={Flame} />
        <StatCard label="Completion" value="72%" detail="+12% this week" icon={TrendingUp} />
      </div>
      <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_390px]">
        <div>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-2xl font-semibold">Continue learning</h2>
            <span className="text-sm text-muted-foreground">Achievement badges active</span>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            {featuredCourses.slice(0, 2).map((course) => <CourseCard key={course.slug} course={course} />)}
          </div>
          <div className="mt-6 rounded-lg border border-white/10 bg-white/6 p-5">
            <div className="mb-2 flex justify-between text-sm"><span>Weekly learning goal</span><span>8 / 10 hours</span></div>
            <Progress value={80} />
          </div>
        </div>
        <AssistantPanel />
      </div>
    </section>
  );
}
