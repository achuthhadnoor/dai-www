import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase";
import { generateLicenseKey } from "@/lib/license";
import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2025-01-27-ac",
});

const endpointSecret = process.env.STRIPE_WEBHOOK_SECRET!;

export async function POST(req: Request) {
  const body = await req.text();
  const sig = req.headers.get("stripe-signature")!;

  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(body, sig, endpointSecret);
  } catch (err: any) {
    console.error(`Webhook Error: ${err.message}`);
    return NextResponse.json(
      { error: `Webhook Error: ${err.message}` },
      { status: 400 },
    );
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object as Stripe.Checkout.Session;
    const email = session.customer_details?.email;
    const orderId = session.id;

    if (email) {
      const licenseKey = generateLicenseKey();
      // Use the first line item or metadata to determine the plan
      const planId = session.metadata?.plan_id || "standard";

      const { error } = await supabaseAdmin.from("licenses").insert({
        key: licenseKey,
        email: email,
        provider: "stripe",
        plan_id: planId,
        order_id: orderId,
      });

      if (error) {
        console.error("Supabase Error:", error);
        return NextResponse.json(
          { error: "Failed to save license" },
          { status: 500 },
        );
      }

      // TODO: Send email with license key
      console.log(`Generated license ${licenseKey} for ${email}`);
    }
  }

  return NextResponse.json({ received: true });
}
