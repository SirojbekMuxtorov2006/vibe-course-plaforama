import { CourseCard } from "@/components/course/course-card";
import { featuredCourses } from "@/lib/course-data";

export function CourseShowcase() {
  return (
    <section className="px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-cyan-200">Featured courses</p>
            <h2 className="mt-2 text-3xl font-semibold sm:text-4xl">Ship work that looks funded.</h2>
          </div>
          <p className="max-w-xl text-muted-foreground">Production workflows for AI builders: design systems, full-stack apps, agentic automation, billing, and launch operations.</p>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {featuredCourses.map((course) => <CourseCard key={course.slug} course={course} />)}
        </div>
      </div>
    </section>
  );
}
