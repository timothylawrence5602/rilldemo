import { CandidateSubmissionView } from "@/app/components/CandidateSubmissionView";
import { EngineerIntake } from "@/app/components/EngineerIntake";
import { DashboardChrome } from "@/app/components/dashboard/DashboardChrome";

type SearchValue = string | string[] | undefined;
type PageProps = {
  searchParams: Promise<Record<string, SearchValue>>;
};

function stringValue(value: SearchValue) {
  if (Array.isArray(value)) {
    return value[0] ?? "";
  }
  return value ?? "";
}

export default async function CandidateIntakePage({ searchParams }: PageProps) {
  const resolvedSearchParams = await searchParams;

  const submitted = stringValue(resolvedSearchParams.submitted) === "1";
  const fullName = stringValue(resolvedSearchParams.fullName) || "Jordan Park";
  const linkedin = stringValue(resolvedSearchParams.linkedin);
  const githubOrPortfolio = stringValue(resolvedSearchParams.githubOrPortfolio);
  const focus =
    stringValue(resolvedSearchParams.focus) ||
    "Full-stack engineer shipping AI-powered product workflows";
  const availability = stringValue(resolvedSearchParams.availability) || "2-4 weeks";
  const stack =
    stringValue(resolvedSearchParams.stack) ||
    "TypeScript, React, Node.js, SQL, Docker, API integrations";
  const roles =
    stringValue(resolvedSearchParams.roles) ||
    "Founding engineer, full-stack AI product engineer";

  return (
    <>
      <DashboardChrome active="candidate-intake" mode="engineer" />
      <main className="mx-auto w-full max-w-7xl px-6 py-12">
        {submitted ? (
          <CandidateSubmissionView
            availability={availability}
            focus={focus}
            fullName={fullName}
            githubOrPortfolio={githubOrPortfolio}
            linkedin={linkedin}
            roles={roles}
            stack={stack}
          />
        ) : (
          <EngineerIntake />
        )}
      </main>
    </>
  );
}
