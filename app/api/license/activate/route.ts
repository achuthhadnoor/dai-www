import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase";

export async function POST(req: Request) {
  try {
    const { licenseKey, machineId, machineName } = await req.json();

    if (!licenseKey || !machineId) {
      return NextResponse.json(
        { error: "Missing licenseKey or machineId" },
        { status: 400 },
      );
    }

    // 1. Find the license
    const { data: license, error: licenseError } = await supabaseAdmin
      .from("licenses")
      .select("id, status")
      .eq("key", licenseKey)
      .single();

    if (licenseError || !license) {
      return NextResponse.json(
        { error: "Invalid license key" },
        { status: 404 },
      );
    }

    if (license.status !== "active") {
      return NextResponse.json(
        { error: "License is not active" },
        { status: 403 },
      );
    }

    // 2. Check if already activated on this machine
    const { data: existingActivation } = await supabaseAdmin
      .from("activations")
      .select("id")
      .eq("license_id", license.id)
      .eq("machine_id", machineId)
      .single();

    if (existingActivation) {
      return NextResponse.json({ success: true, message: "Already activated" });
    }

    // 3. Check for activation limits (e.g., max 3 machines)
    const { count, error: countError } = await supabaseAdmin
      .from("activations")
      .select("*", { count: "exact", head: true })
      .eq("license_id", license.id);

    if (count !== null && count >= 3) {
      return NextResponse.json(
        { error: "Activation limit reached (max 3 devices)" },
        { status: 403 },
      );
    }

    // 4. Create activation
    const { error: activationError } = await supabaseAdmin
      .from("activations")
      .insert({
        license_id: license.id,
        machine_id: machineId,
        machine_name: machineName || "Unknown Mac",
      });

    if (activationError) {
      return NextResponse.json(
        { error: "Failed to activate license" },
        { status: 500 },
      );
    }

    return NextResponse.json({ success: true });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
