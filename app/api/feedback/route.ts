import { NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";

const FEEDBACK_FILE = path.join(process.cwd(), "data/feedback.json");

export async function GET() {
  try {
    const data = await fs.readFile(FEEDBACK_FILE, "utf-8");
    const feedback = JSON.parse(data);
    return NextResponse.json(feedback);
  } catch (error) {
    console.error("Error reading feedback:", error);
    return NextResponse.json(
      { error: "Failed to load feedback" },
      { status: 500 },
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, message } = body;

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 },
      );
    }

    const data = await fs.readFile(FEEDBACK_FILE, "utf-8");
    const feedback = JSON.parse(data);

    const newEntry = {
      id: crypto.randomUUID(),
      name,
      email,
      message,
      timestamp: new Date().toISOString(),
    };

    feedback.push(newEntry);
    await fs.writeFile(FEEDBACK_FILE, JSON.stringify(feedback, null, 2));

    return NextResponse.json({ success: true, feedback: newEntry });
  } catch (error) {
    console.error("Error saving feedback:", error);
    return NextResponse.json(
      { error: "Failed to save feedback" },
      { status: 500 },
    );
  }
}
