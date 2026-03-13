import { CandidateCard } from "@/app/components/dashboard/CandidateCard";
import { DashboardChrome } from "@/app/components/dashboard/DashboardChrome";
import { roleProfile, topCandidate } from "@/app/lib/dashboardData";
import Link from "next/link";

type SearchValue = string | string[] | undefined;

type PageProps = {
  searchParams: Promise<Record<string, SearchValue>>;
};

const DEFAULT_REQUEST =
  "We need a frontend engineer to help us turn our backend ML system into a usable product for customers.";

function stringValue(value: SearchValue) {
  if (Array.isArray(value)) {
    return value[0] ?? "";
  }
  return value ?? "";
}

export default async function FounderDashboardPage({ searchParams }: PageProps) {
  const resolvedSearchParams = await searchParams;
  const currentRequest = stringValue(resolvedSearchParams.request) || DEFAULT_REQUEST;

  const contextQuery = new URLSearchParams();
  for (const [key, value] of Object.entries(resolvedSearchParams)) {
    const normalized = stringValue(value);
    if (normalized) {
      contextQuery.set(key, normalized);
    }
  }
  const querySuffix = contextQuery.toString();

  const candidateFeedHref = querySuffix
    ? `/dashboard/candidates?${querySuffix}`
    : "/dashboard/candidates";

  return (
    <>
      <DashboardChrome active="dashboard" mode="founder" />
      <main className="mx-auto w-full max-w-7xl px-6 py-12">
        <header className="text-left">
          <p className="mb-3 text-[11px] uppercase tracking-[0.32em] text-[#887562]">
            Founder Dashboard
          </p>
          <h2 className="font-serif text-4xl leading-tight text-[#2a1e14]">
            Top matches for your request
          </h2>
          <p className="mt-4 max-w-2xl text-sm text-[#5c4d3f] sm:text-base">
            Your intake has been translated into role intelligence. Review why each
            candidate is ranked and move directly into profile-level evidence.
          </p>
        </header>

        <p className="mt-3 text-xs uppercase tracking-[0.2em] text-[#887562]">
          Simulated hybrid model: intent clustering + weighted skill/capability scoring
        </p>

        <div className="mt-8 rounded-3xl border border-[#ddcebb] bg-white p-6 shadow-[0_15px_35px_rgba(69,53,40,0.08)]">
          <p className="text-xs uppercase tracking-[0.2em] text-[#887562]">Current request</p>
          <p className="mt-2 text-lg text-[#2a1e14]">{currentRequest}</p>

          <div className="mt-5 flex flex-wrap gap-3">
            <StatCard label="Role inferred" value={roleProfile.title} />
            <StatCard label="Top candidate fit" value={topCandidate.fitScore} />
            <StatCard label="High-confidence matches" value="2" />
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              className="rounded-full border border-[#2a1e14] px-5 py-2 text-sm font-semibold text-[#2a1e14] transition hover:bg-[#2a1e14] hover:text-[#f8f1e5]"
              href={candidateFeedHref}
            >
              Open Candidate Feed
            </Link>
            <Link
              className="rounded-full border border-[#ddcebb] px-5 py-2 text-sm text-[#5c4d3f] transition hover:border-[#c7a57d]"
              href="/founder-intake"
            >
              Edit Intake
            </Link>
          </div>
        </div>

        <div className="mt-8 grid gap-8 xl:grid-cols-[1.1fr_0.9fr]">
          <section className="rounded-3xl border border-[#ddcebb] bg-white p-6 shadow-[0_14px_36px_rgba(69,54,41,0.07)]">
            <div className="mb-6">
              <p className="text-xs uppercase tracking-[0.26em] text-[#887562]">
                Translate demand into signal
              </p>
              <h3 className="mt-2 font-serif text-3xl text-[#2a1e14]">{roleProfile.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-[#5c4d3f]">{roleProfile.summary}</p>
            </div>

            <div className="mb-6 grid gap-6 md:grid-cols-2">
              <div>
                <p className="mb-3 text-xs uppercase tracking-[0.2em] text-[#887562]">
                  Inferred hard skills
                </p>
                <div className="space-y-3">
                  {roleProfile.inferredSkills.map((skill) => (
                    <div key={skill.name} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <p className="text-sm font-medium text-[#2a1e14]">{skill.name}</p>
                        <p className="text-xs text-[#887562]">{skill.score}%</p>
                      </div>
                      <div className="h-2 rounded-full bg-[#f6ede0]">
                        <div
                          className="h-2 rounded-full bg-[linear-gradient(90deg,#c7a57d,#8f5f3f)]"
                          style={{ width: `${skill.score}%` }}
                        />
                      </div>
                      <p className="text-xs text-[#5c4d3f]">{skill.rationale}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <p className="mb-3 text-xs uppercase tracking-[0.2em] text-[#887562]">
                  Capabilities inferred from observed work
                </p>
                <div className="grid gap-3">
                  {roleProfile.inferredCapabilities.map((capability) => (
                    <article
                      key={capability.name}
                      className="rounded-2xl border border-[#ddcebb] bg-white p-4 shadow-[0_8px_30px_rgba(82,67,53,0.05)]"
                    >
                      <div className="mb-3 flex items-center justify-between gap-4">
                        <h3 className="font-medium text-[#2a1e14]">{capability.name}</h3>
                        <span className="rounded-full bg-[#edd9bf] px-2.5 py-1 text-xs font-medium text-[#2f2217]">
                          {capability.score}%
                        </span>
                      </div>
                      <p className="text-sm leading-relaxed text-[#5c4d3f]">
                        {capability.description}
                      </p>
                    </article>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
              <div>
                <p className="mb-3 text-xs uppercase tracking-[0.2em] text-[#887562]">
                  What we usually see in this role
                </p>
                <ul className="space-y-2 text-sm leading-relaxed text-[#5c4d3f]">
                  {roleProfile.roleSignals.map((signal) => (
                    <li key={signal} className="rounded-xl bg-[#f6ede0] px-3 py-2">
                      {signal}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="mb-3 text-xs uppercase tracking-[0.2em] text-[#887562]">
                  Nice-to-have skills
                </p>
                <div className="mb-4 flex flex-wrap gap-2">
                  {roleProfile.niceToHaves.map((skill) => (
                    <span
                      key={skill}
                      className="inline-flex items-center rounded-full border border-transparent bg-[#f6ede0] px-3 py-1 text-xs font-medium tracking-wide text-[#5c4d3f]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
                <p className="text-sm leading-relaxed text-[#5c4d3f]">
                  <span className="font-semibold text-[#2a1e14]">Rationale:</span> Founders
                  asking for a frontend engineer for ML typically need someone who can
                  turn technical complexity into customer clarity while keeping shipping
                  velocity high.
                </p>
              </div>
            </div>
          </section>

          <section className="space-y-4">
            <p className="text-xs uppercase tracking-[0.25em] text-[#887562]">Top Matches</p>
            <CandidateCard candidate={topCandidate} />
          </section>
        </div>
      </main>
    </>
  );
}

function StatCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-[#ddcebb] bg-[#f6ede0] px-4 py-3">
      <p className="text-[11px] uppercase tracking-[0.2em] text-[#887562]">{label}</p>
      <p className="mt-1 text-sm font-medium text-[#2a1e14]">{value}</p>
    </div>
  );
}
