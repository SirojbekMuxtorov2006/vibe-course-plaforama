import Image from "next/image";
import { notFound } from "next/navigation";
import { Award, CheckCircle2, Clock, PlayCircle, Star, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { featuredCourses, lessons } from "@/lib/course-data";
import { formatCurrency } from "@/lib/utils";

export function generateStaticParams() {
  return featuredCourses.map((course) => ({ slug: course.slug }));
}

export default async function CourseDetailsPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const course = featuredCourses.find((item) => item.slug === slug);
  if (!course) notFound();

  return (
    <section className="mx-auto max-w-7xl px-4 py-28 sm:px-6 lg:px-8">
      <div className="grid gap-8 lg:grid-cols-[1fr_390px]">
        <div>
          <div className="relative mb-8 aspect-video overflow-hidden rounded-lg">
            <Image src={course.image} alt={course.title} fill className="object-cover" />
            <div className="absolute inset-0 flex items-center justify-center bg-slate-950/35">
              <span className="flex size-16 items-center justify-center rounded-full bg-white/90 text-slate-950"><PlayCircle className="size-8" /></span>
            </div>
          </div>
          <p className="text-sm font-semibold uppercase tracking-wide text-cyan-200">{course.category}</p>
          <h1 className="mt-3 text-4xl font-semibold sm:text-5xl">{course.title}</h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-muted-foreground">{course.description}</p>
          <div className="mt-6 flex flex-wrap gap-4 text-sm text-muted-foreground">
            <span className="flex items-center gap-2"><Star className="size-4 text-amber-300" />{course.rating} rating</span>
            <span className="flex items-center gap-2"><Users className="size-4" />{course.students.toLocaleString()} students</span>
            <span className="flex items-center gap-2"><Clock className="size-4" />{course.duration}</span>
          </div>
          <div className="mt-10">
            <h2 className="text-2xl font-semibold">Curriculum</h2>
            <div className="mt-4 space-y-3">
              {lessons.map((lesson, index) => (
                <div key={lesson} className="flex items-center justify-between rounded-lg border border-white/10 bg-white/6 p-4">
                  <span className="flex items-center gap-3"><CheckCircle2 className="size-5 text-cyan-200" />{lesson}</span>
                  <span className="text-sm text-muted-foreground">{22 + index * 4}m</span>
                </div>
              ))}
            </div>
          </div>
        </div>
        <Card className="h-fit lg:sticky lg:top-24">
          <CardContent className="space-y-5 p-6">
            <div className="text-3xl font-bold">{formatCurrency(course.price)}</div>
            <Button className="w-full">Enroll now</Button>
            <Button className="w-full" variant="outline">Add to wishlist</Button>
            <div>
              <div className="mb-2 flex justify-between text-sm"><span>Your progress</span><span>{course.progress}%</span></div>
              <Progress value={course.progress} />
            </div>
            <div className="space-y-3 text-sm text-muted-foreground">
              <p className="flex items-center gap-2"><Award className="size-4 text-cyan-200" />Certificate included</p>
              <p>AI assistant, downloadable notes, code reviews, and launch checklist.</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
