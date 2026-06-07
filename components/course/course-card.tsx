import Image from "next/image";
import Link from "next/link";
import { Clock, Star, Users } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { formatCurrency } from "@/lib/utils";

type Course = {
  slug: string;
  title: string;
  category: string;
  level: string;
  price: number;
  rating: number;
  students: number;
  duration: string;
  image: string;
  description: string;
};

export function CourseCard({ course }: { course: Course }) {
  return (
    <Card className="group overflow-hidden transition hover:-translate-y-1 hover:shadow-violet">
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image src={course.image} alt={course.title} fill className="object-cover transition duration-500 group-hover:scale-105" sizes="(max-width: 768px) 100vw, 33vw" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />
        <Badge className="absolute left-4 top-4">{course.category}</Badge>
      </div>
      <CardContent className="space-y-4 p-5">
        <div>
          <h3 className="text-lg font-semibold">{course.title}</h3>
          <p className="mt-2 line-clamp-2 text-sm leading-6 text-muted-foreground">{course.description}</p>
        </div>
        <div className="flex flex-wrap gap-3 text-xs text-muted-foreground">
          <span className="flex items-center gap-1"><Star className="size-3 text-amber-300" />{course.rating}</span>
          <span className="flex items-center gap-1"><Users className="size-3" />{course.students.toLocaleString()}</span>
          <span className="flex items-center gap-1"><Clock className="size-3" />{course.duration}</span>
        </div>
        <div className="flex items-center justify-between gap-4">
          <span className="text-lg font-bold">{formatCurrency(course.price)}</span>
          <Link href={`/courses/${course.slug}`}><Button size="sm">View Course</Button></Link>
        </div>
      </CardContent>
    </Card>
  );
}

export function CourseCardSkeleton() {
  return (
    <div className="glass rounded-lg p-4">
      <div className="skeleton aspect-[16/10] rounded-md" />
      <div className="mt-5 space-y-3">
        <div className="skeleton h-5 w-2/3 rounded" />
        <div className="skeleton h-4 w-full rounded" />
        <div className="skeleton h-4 w-4/5 rounded" />
      </div>
    </div>
  );
}
