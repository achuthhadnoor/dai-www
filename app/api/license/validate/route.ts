import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase";

export async function POST(req: Request) {
  try {
    const { licenseKey, machineId } = await req.json();

    if (!licenseKey || !machineId) {
      return NextResponse.json(
        { error: "Missing licenseKey or machineId" },
        { status: 400 },
      );
    }

    // Verify license and activation in one go
    const { data, error } = await supabaseAdmin
      .from("licenses")
      .select("id, status, activations(id)")
      .eq("key", licenseKey)
      .eq("activations.machine_id", machineId)
      .single();

    if (error || !data) {
      return NextResponse.json({
        valid: false,
        error: "Invalid license or machine",
      });
    }

    if (data.status !== "active") {
      return NextResponse.json({ valid: false, error: "License is revoked" });
    }

    // If activations array is empty, it means this machine is not activated for this license
    if (!data.activations || data.activations.length === 0) {
      return NextResponse.json({
        valid: false,
        error: "Machine not activated",
      });
    }

    return NextResponse.json({ valid: true });
  } catch (err: any) {
    return NextResponse.json({ valid: false, error: err.message });
  }
}
