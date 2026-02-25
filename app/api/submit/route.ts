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
          "Name": formData.name,
          "Email": formData.email,
          "Github": formData.github,
          "Internship vs. Full time": formData.employmentType,
          "Location Preference": formData.location,
          "Available Start Date": formData.startDate,
          "End to end ownership": formData.builtAndDeployed,
          "What did you build": formData.whatBuilt,
          "Stack": formData.techStack,
          "Was it used by anyone?": formData.usageContext,
          "Built in which environment": formData.buildEnvironment,
          "Core skills": formData.coreSkills,
          "Environment": formData.primaryEnvironment,
        },
      },
    ]);

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Airtable error:", error);
    return NextResponse.json({ error: "Submission failed" }, { status: 500 });
  }
}
