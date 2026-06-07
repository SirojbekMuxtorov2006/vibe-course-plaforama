import { NextResponse } from "next/server";
import { auth } from "@/lib/auth/auth";
import { stripe } from "@/lib/stripe/client";

export async function POST(request: Request) {
  const session = await auth();
  if (!session?.user?.email) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json();
  const origin = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
  const checkout = await stripe.checkout.sessions.create({
    mode: body.mode || "payment",
    customer_email: session.user.email,
    line_items: [
      {
        price_data: {
          currency: "usd",
          product_data: { name: body.name || "VibeCode Academy" },
          unit_amount: body.amount || 24900,
          recurring: body.mode === "subscription" ? { interval: body.interval || "month" } : undefined
        },
        quantity: 1
      }
    ],
    success_url: `${origin}/dashboard?checkout=success`,
    cancel_url: `${origin}/pricing?checkout=cancelled`,
    metadata: {
      userId: session.user.id,
      courseId: body.courseId || ""
    }
  });

  return NextResponse.json({ url: checkout.url });
}
