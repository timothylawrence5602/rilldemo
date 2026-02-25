import Airtable from "airtable";
import { NextResponse } from "next/server";

const base = new Airtable({ apiKey: process.env.AIRTABLE_API_KEY }).base(
  process.env.AIRTABLE_BASE_ID!
);

export async function POST(request: Request) {
  try {
    const formData = await request.json();

    const fields: Record<string, any> = {
      "name": formData.name,
      "email": formData.email,
      "linkedin": formData.linkedin,
      "primaryFocus": formData.primaryFocus,
    };

    if (formData.github) fields["github"] = formData.github;

    await base("Talent Intake").create([{ fields }]);

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Airtable error:", error);
    return NextResponse.json({ error: "Submission failed" }, { status: 500 });
  }
}
