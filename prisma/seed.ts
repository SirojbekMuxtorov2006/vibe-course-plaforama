import bcrypt from "bcryptjs";
import { PrismaClient, CourseLevel, Role } from "@prisma/client";
import { slugify } from "../lib/utils";
import { featuredCourses, lessons } from "../lib/course-data";

const prisma = new PrismaClient();

async function main() {
  const passwordHash = await bcrypt.hash("VibeCode123!", 12);
  const instructor = await prisma.user.upsert({
    where: { email: "instructor@vibecode.academy" },
    update: {},
    create: {
      email: "instructor@vibecode.academy",
      name: "Maya Chen",
      role: Role.INSTRUCTOR,
      headline: "AI product engineer and design systems mentor",
      passwordHash,
      emailVerified: new Date()
    }
  });

  const student = await prisma.user.upsert({
    where: { email: "student@vibecode.academy" },
    update: {},
    create: {
      email: "student@vibecode.academy",
      name: "Demo Student",
      role: Role.STUDENT,
      passwordHash,
      emailVerified: new Date()
    }
  });

  for (const name of ["AI Apps", "Product Design", "Automation", "Full Stack", "Creator Systems"]) {
    await prisma.category.upsert({
      where: { slug: slugify(name) },
      update: {},
      create: { name, slug: slugify(name), description: `${name} courses for modern builders.` }
    });
  }

  for (const course of featuredCourses) {
    const category = await prisma.category.findUniqueOrThrow({ where: { slug: slugify(course.category) } });
    const created = await prisma.course.upsert({
      where: { slug: course.slug },
      update: {},
      create: {
        title: course.title,
        slug: course.slug,
        summary: course.description,
        description: `${course.description}\n\nIncludes production architecture, hands-on labs, AI workflows, and launch-ready implementation patterns.`,
        image: course.image,
        price: course.price * 100,
        rating: course.rating,
        featured: true,
        published: true,
        level: course.level.toUpperCase() as CourseLevel,
        instructorId: instructor.id,
        categoryId: category.id,
        lessons: {
          create: lessons.map((lesson, index) => ({
            title: lesson,
            slug: slugify(lesson),
            content: `Build module ${index + 1}: ${lesson}.`,
            videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
            durationMinutes: 22 + index * 4,
            order: index + 1
          }))
        }
      }
    });

    await prisma.enrollment.upsert({
      where: { userId_courseId: { userId: student.id, courseId: created.id } },
      update: { progress: course.progress },
      create: { userId: student.id, courseId: created.id, progress: course.progress }
    });
  }

  await prisma.notification.create({
    data: {
      userId: student.id,
      title: "Roadmap ready",
      body: "Your AI SaaS learning roadmap is ready in the assistant."
    }
  });
}

main()
  .then(async () => prisma.$disconnect())
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
