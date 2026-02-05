import { NextResponse } from "next/server";
import { Polar } from "@polar-sh/sdk";

const polar = new Polar({
  accessToken: process.env.POLAR_ACCESS_TOKEN!,
  server: process.env.NODE_ENV === "development" ? "sandbox" : undefined,
});

export async function POST(req: Request) {
  try {
    const { quantity, priceId } = await req.json();

    const checkout = await polar.checkouts.create({
      products: [priceId || process.env.POLAR_SINGLE_LICENSE_PRODUCT_ID!],
      successUrl: `${process.env.NEXT_PUBLIC_BASE_URL}/success?session_id={CHECKOUT_ID}`,
      seats: quantity > 1 ? quantity : undefined,
    });

    return NextResponse.json({ url: checkout.url });
  } catch (error: any) {
    console.error("Polar Error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
