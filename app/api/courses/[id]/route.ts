import { NextResponse } from "next/server";
import { auth } from "@/lib/auth/auth";
import { prisma } from "@/lib/db/prisma";

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = await auth();
  if (!session?.user || !["INSTRUCTOR", "ADMIN"].includes(session.user.role)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  const body = await request.json();
  const course = await prisma.course.update({
    where: { id },
    data: {
      title: body.title,
      summary: body.summary,
      description: body.description,
      price: body.price,
      published: body.published
    }
  });

  return NextResponse.json({ course });
}
