import { NextResponse } from "next/server";
import { prisma } from "@/lib/db/prisma";
import { featuredCourses } from "@/lib/course-data";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const q = searchParams.get("q") || "";
  const category = searchParams.get("category");

  try {
    const courses = await prisma.course.findMany({
      where: {
        published: true,
        title: { contains: q, mode: "insensitive" },
        category: category ? { slug: category } : undefined
      },
      include: { category: true, instructor: true, lessons: true },
      orderBy: [{ featured: "desc" }, { rating: "desc" }]
    });
    return NextResponse.json({ courses });
  } catch {
    return NextResponse.json({ courses: featuredCourses });
  }
}
