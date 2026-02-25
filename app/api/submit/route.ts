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
      "github": formData.github,
      "employmentType": formData.employmentType,
      "location": formData.location,
      "startDate": formData.startDate,
      "builtAndDeployed": formData.builtAndDeployed,
      "primaryEnvironment": formData.primaryEnvironment,
    };

    if (formData.whatBuilt) fields["whatBuilt"] = formData.whatBuilt;
    if (formData.techStack) fields["techStack"] = formData.techStack;
    if (formData.usageContext) fields["usageContext"] = formData.usageContext;
    if (formData.buildEnvironment) fields["buildEnvironment"] = formData.buildEnvironment;
    if (formData.coreSkills?.length) fields["coreSkills"] = formData.coreSkills;

    await base("Talent Submissions").create([{ fields }]);

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Airtable error:", error);
    return NextResponse.json({ error: "Submission failed" }, { status: 500 });
  }
}
