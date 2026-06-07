import { headers } from "next/headers";
import { NextResponse } from "next/server";
import { stripe } from "@/lib/stripe/client";
import { prisma } from "@/lib/db/prisma";

export async function POST(request: Request) {
  const payload = await request.text();
  const signature = (await headers()).get("stripe-signature");

  if (!signature || !process.env.STRIPE_WEBHOOK_SECRET) {
    return NextResponse.json({ error: "Missing webhook signature" }, { status: 400 });
  }

  const event = stripe.webhooks.constructEvent(payload, signature, process.env.STRIPE_WEBHOOK_SECRET);

  if (event.type === "checkout.session.completed") {
    const checkout = event.data.object;
    await prisma.payment.upsert({
      where: { stripeSessionId: checkout.id },
      update: { status: "PAID" },
      create: {
        stripeSessionId: checkout.id,
        userId: checkout.metadata?.userId || "",
        courseId: checkout.metadata?.courseId || null,
        amount: checkout.amount_total || 0,
        currency: checkout.currency || "usd",
        status: "PAID",
        invoiceUrl: checkout.invoice?.toString()
      }
    });
  }

  return NextResponse.json({ received: true });
}
