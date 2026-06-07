import { CourseCardSkeleton } from "@/components/course/course-card";

export default function Loading() {
  return (
    <div className="mx-auto grid min-h-screen max-w-7xl gap-6 px-4 py-28 sm:px-6 lg:grid-cols-3 lg:px-8">
      <div className="skeleton h-80 rounded-lg lg:col-span-2" />
      <CourseCardSkeleton />
      <CourseCardSkeleton />
      <CourseCardSkeleton />
      <CourseCardSkeleton />
    </div>
  );
}
