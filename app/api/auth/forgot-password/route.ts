import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/db/prisma";

const schema = z.object({ email: z.string().email() });

export async function POST(request: Request) {
  const parsed = schema.safeParse(await request.json());
  if (!parsed.success) return NextResponse.json({ ok: true });

  const user = await prisma.user.findUnique({ where: { email: parsed.data.email } });
  if (user) {
    await prisma.notification.create({
      data: {
        userId: user.id,
        title: "Password reset requested",
        body: "A password reset email would be sent through the configured email provider."
      }
    });
  }

  return NextResponse.json({ ok: true });
}
