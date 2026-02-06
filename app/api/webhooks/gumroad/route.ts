import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase";
import { generateLicenseKey } from "@/lib/license";

export async function POST(req: Request) {
  const formData = await req.formData();
  const data = Object.fromEntries(formData.entries());

  // Gumroad sends sale data as form-encoded
  const email = data.email as string;
  const sellerId = data.seller_id as string;
  const productPermalink = data.product_permalink as string;
  const saleId = data.sale_id as string;

  // Simple verification: in production, you should verify the Gumroad signature/secret
  // if (data.secret !== process.env.GUMROAD_SECRET) { ... }

  if (email) {
    const licenseKey = generateLicenseKey();
    const planId = (data.variant as string) || "standard";

    const { error } = await supabaseAdmin.from("licenses").insert({
      key: licenseKey,
      email: email,
      provider: "gumroad",
      plan_id: planId,
      order_id: saleId,
    });

    if (error) {
      console.error("Supabase Error:", error);
      return NextResponse.json(
        { error: "Failed to save license" },
        { status: 500 },
      );
    }

    console.log(`Generated Gumroad license ${licenseKey} for ${email}`);
  }

  return NextResponse.json({ received: true });
}
