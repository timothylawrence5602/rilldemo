import Airtable from "airtable";
import { NextResponse } from "next/server";

const base = new Airtable({ apiKey: process.env.AIRTABLE_API_KEY }).base(
  process.env.AIRTABLE_BASE_ID!
);

export async function POST(request: Request) {
  try {
    const form = await request.formData();

    const fields: Record<string, any> = {
      "name": form.get("name"),
      "email": form.get("email"),
      "github": form.get("github"),
      "employmentType": form.get("employmentType"),
      "location": form.get("location"),
      "startDate": form.get("startDate"),
      "builtAndDeployed": form.get("builtAndDeployed"),
      "primaryEnvironment": form.get("primaryEnvironment"),
    };

    const whatBuilt = form.get("whatBuilt");
    const techStack = form.get("techStack");
    const usageContext = form.get("usageContext");
    const buildEnvironment = form.get("buildEnvironment");
    const coreSkills = form.getAll("coreSkills");

    if (whatBuilt) fields["whatBuilt"] = whatBuilt;
    if (techStack) fields["techStack"] = techStack;
    if (usageContext) fields["usageContext"] = usageContext;
    if (buildEnvironment) fields["buildEnvironment"] = buildEnvironment;
    if (coreSkills?.length) fields["coreSkills"] = coreSkills;

    const resumeFile = form.get("resumeFile") as File;
    if (resumeFile && resumeFile.size > 0) {
      const buffer = await resumeFile.arrayBuffer();
      const base64 = Buffer.from(buffer).toString("base64");
      fields["resumeFile"] = [
        {
          url: `data:${resumeFile.type};base64,${base64}`,
          filename: resumeFile.name,
        },
      ];
    }

    await base("Talent Submissions").create([{ fields }]);

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Airtable error:", error);
    return NextResponse.json({ error: "Submission failed" }, { status: 500 });
  }
}
