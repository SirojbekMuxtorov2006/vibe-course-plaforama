import { Search, SlidersHorizontal } from "lucide-react";
import { CourseCard } from "@/components/course/course-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { categories, featuredCourses } from "@/lib/course-data";

export const metadata = { title: "Courses" };

export default function CoursesPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-28 sm:px-6 lg:px-8">
      <div className="mb-8">
        <Badge>Course catalog</Badge>
        <h1 className="mt-4 text-4xl font-semibold sm:text-5xl">Find your next launch skill.</h1>
      </div>
      <div className="mb-8 grid gap-3 lg:grid-cols-[1fr_auto]">
        <div className="relative">
          <Search className="absolute left-3 top-3 size-4 text-muted-foreground" />
          <Input className="pl-10" placeholder="Search courses, AI workflows, design systems..." />
        </div>
        <Button variant="secondary"><SlidersHorizontal className="size-4" />Filters</Button>
      </div>
      <div className="mb-8 flex flex-wrap gap-2">
        {categories.map((category) => <Badge key={category}>{category}</Badge>)}
      </div>
      <div className="grid gap-5 md:grid-cols-3">
        {featuredCourses.map((course) => <CourseCard key={course.slug} course={course} />)}
      </div>
    </section>
  );
}
