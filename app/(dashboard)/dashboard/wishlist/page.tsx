import { CourseCard } from "@/components/course/course-card";
import { featuredCourses } from "@/lib/course-data";

export const metadata = { title: "Wishlist" };

export default function WishlistPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-28 sm:px-6 lg:px-8">
      <h1 className="text-4xl font-semibold">Wishlist</h1>
      <div className="mt-8 grid gap-5 md:grid-cols-3">
        {featuredCourses.map((course) => <CourseCard key={course.slug} course={course} />)}
      </div>
    </section>
  );
}
