import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const email = searchParams.get("email");

  if (!email) {
    return NextResponse.json({ error: "Missing email" }, { status: 400 });
  }

  const { data, error } = await supabaseAdmin
    .from("licenses")
    .select(
      `
      id,
      key,
      email,
      provider,
      status,
      created_at,
      activations (
        id,
        machine_id,
        machine_name,
        activated_at
      )
    `,
    )
    .eq("email", email);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json(data);
}

export async function DELETE(req: Request) {
  const { activationId } = await req.json();

  if (!activationId) {
    return NextResponse.json(
      { error: "Missing activationId" },
      { status: 400 },
    );
  }

  const { error } = await supabaseAdmin
    .from("activations")
    .delete()
    .eq("id", activationId);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ success: true });
}
