import type { MetadataRoute } from "next";
import { featuredCourses } from "@/lib/course-data";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
  return [
    "",
    "/courses",
    "/pricing",
    "/blog",
    "/contact",
    ...featuredCourses.map((course) => `/courses/${course.slug}`)
  ].map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified: new Date()
  }));
}
