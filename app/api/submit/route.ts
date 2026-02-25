import Airtable from "airtable";
import { NextResponse } from "next/server";

const base = new Airtable({ apiKey: process.env.AIRTABLE_API_KEY }).base(
  process.env.AIRTABLE_BASE_ID!
);

export async function POST(request: Request) {
  try {
    const formData = await request.json();

    await base("Talent Submissions").create([
      {
        fields: {
          "name": formData.name,
          "email": formData.email,
          "github": formData.github,
          "employmentType": formData.employmentType,
          "location": formData.location,
          "startDate": formData.startDate,
          "builtAndDeployed": formData.builtAndDeployed,
          "whatBuilt": formData.whatBuilt,
          "techStack": formData.techStack,
          "usageContext": formData.usageContext,
          "buildEnvironment": formData.buildEnvironment,
          "coreSkills": formData.coreSkills,
          "primaryEnvironment": formData.primaryEnvironment,
        },
      },
    ]);

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Airtable error:", error);
    return NextResponse.json({ error: "Submission failed" }, { status: 500 });
  }
}
