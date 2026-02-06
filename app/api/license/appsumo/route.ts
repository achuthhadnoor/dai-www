import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase";
import { generateLicenseKey } from "@/lib/license";
import crypto from "crypto";

const APPSUMO_CLIENT_SECRET = process.env.APPSUMO_CLIENT_SECRET!;

function verifyAppSumoSignature(body: string, signature: string): boolean {
  if (!APPSUMO_CLIENT_SECRET) return false;

  const expectedSignature = crypto
    .createHmac("sha256", APPSUMO_CLIENT_SECRET)
    .update(body)
    .digest("hex");

  return signature === expectedSignature;
}

export async function POST(req: Request) {
  try {
    const rawBody = await req.text();
    const signature = req.headers.get("x-appsumo-signature");

    // In production, uncomment this to enable HMAC verification
    /*
    if (!signature || !verifyAppSumoSignature(rawBody, signature)) {
      return NextResponse.json({ error: "Invalid signature" }, { status: 401 });
    }
    */

    const payload = JSON.parse(rawBody);
    const { action, email, plan_id, uuid } = payload;

    if (!action || !email || !uuid) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 },
      );
    }

    switch (action) {
      case "activate": {
        const licenseKey = generateLicenseKey("AS");
        const { error } = await supabaseAdmin.from("licenses").insert({
          key: licenseKey,
          email: email,
          provider: "appsumo",
          plan_id: plan_id,
          order_id: uuid,
        });

        if (error) throw error;
        return NextResponse.json({
          message: "License activated",
          license_key: licenseKey,
        });
      }

      case "enhance":
      case "reduce": {
        // Update the plan/tier for the existing license
        const { error } = await supabaseAdmin
          .from("licenses")
          .update({ plan_id: plan_id })
          .eq("order_id", uuid)
          .eq("provider", "appsumo");

        if (error) throw error;
        return NextResponse.json({ message: `License ${action}d` });
      }

      case "refund": {
        // Revoke the license
        const { error } = await supabaseAdmin
          .from("licenses")
          .update({ status: "revoked" })
          .eq("order_id", uuid)
          .eq("provider", "appsumo");

        if (error) throw error;
        return NextResponse.json({ message: "License refunded/revoked" });
      }

      default:
        return NextResponse.json(
          { error: "Unsupported action" },
          { status: 400 },
        );
    }
  } catch (err: any) {
    console.error("AppSumo Webhook Error:", err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
