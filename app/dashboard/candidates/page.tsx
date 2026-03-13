import { CandidateCard } from "@/app/components/dashboard/CandidateCard";
import { DashboardChrome } from "@/app/components/dashboard/DashboardChrome";
import { roleProfile, topCandidate } from "@/app/lib/dashboardData";
import Link from "next/link";

export default function CandidatesDashboardPage() {
  return (
    <>
      <DashboardChrome active="candidates" mode="founder" />
      <main className="mx-auto w-full max-w-7xl px-6 py-12">
        <header className="text-left">
          <p className="mb-3 text-[11px] uppercase tracking-[0.32em] text-[#887562]">
            Founder Inbox
          </p>
          <h2 className="font-serif text-4xl leading-tight text-[#2a1e14]">
            Candidate ranking feed
          </h2>
          <p className="mt-4 max-w-2xl text-sm text-[#5c4d3f] sm:text-base">
            Start with ranked recommendations, then switch to View All Talent for a
            marketplace-style browse with rich filters.
          </p>
        </header>

        <p className="mt-3 text-xs uppercase tracking-[0.2em] text-[#887562]">
          Live scoring updates from your intake context and urgency
        </p>

        <section className="mt-8 rounded-3xl border border-[#ddcebb] bg-white p-6 shadow-[0_14px_38px_rgba(67,53,40,0.08)]">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-[#887562]">
                Selected role profile
              </p>
              <h3 className="mt-2 font-serif text-4xl text-[#2a1e14]">
                {roleProfile.title}
              </h3>
              <p className="mt-2 max-w-3xl text-sm text-[#5c4d3f]">{roleProfile.summary}</p>
            </div>
            <Link
              className="rounded-full border border-[#ddcebb] px-4 py-2 text-sm text-[#5c4d3f] transition hover:border-[#c7a57d]"
              href="/founder-intake"
            >
              Adjust intake
            </Link>
          </div>
          <div className="mt-5 flex flex-wrap gap-2">
            {roleProfile.inferredSkills.map((skill) => (
              <span
                key={skill.name}
                className="inline-flex items-center rounded-full border border-[#c7a57d] bg-[#edd9bf] px-3 py-1 text-xs font-medium tracking-wide text-[#2f2217]"
              >
                {skill.name}
              </span>
            ))}
          </div>
        </section>

        <div className="mt-8">
          <section className="grid gap-6 lg:grid-cols-[320px_1fr]">
            <aside className="rounded-3xl border border-[#ddcebb] bg-white p-5 shadow-[0_12px_34px_rgba(74,58,45,0.06)]">
              <p className="text-xs uppercase tracking-[0.24em] text-[#887562]">
                Candidate Feed
              </p>
              <h3 className="mt-2 font-serif text-3xl text-[#2a1e14]">
                Top matches for your request
              </h3>

              <div className="mt-5 grid gap-2">
                <MenuButton label="Top Matches" selected />
                <MenuButton label="View All Talent" />
                <MenuButton label="Saved" />
                <MenuButton label="Submitted / Contacted" />
              </div>

              <div className="mt-6 space-y-4">
                <Filter label="Primary focus" options={["All", "Full-stack", "AI / ML", "Systems"]} />
                <Filter
                  label="Availability"
                  options={["All", "immediately", "2-4 weeks", "exploring", "unavailable"]}
                />
                <Filter
                  label="Hard skill"
                  options={[
                    "All",
                    "React",
                    "TypeScript",
                    "JavaScript",
                    "HTML/CSS",
                    "API integration",
                    "Python",
                    "FastAPI",
                    "Docker",
                  ]}
                />
                <Filter
                  label="Capability"
                  options={[
                    "All",
                    "Frontend productization",
                    "ML-to-product translation",
                    "Cross-functional implementation",
                    "Production-ready backend engineering",
                  ]}
                />
                <Filter label="Confidence" options={["All", "High", "Medium", "Low"]} />
                <Filter
                  label="Screening status"
                  options={["All", "new", "screened", "contacted", "submitted", "not a fit"]}
                />
              </div>
            </aside>

            <div className="space-y-4">
              <div className="rounded-2xl border border-[#ddcebb] bg-white px-4 py-3">
                <p className="text-sm text-[#5c4d3f]">
                  Showing <span className="font-semibold text-[#2a1e14]">1</span> candidate in{" "}
                  <span className="font-semibold text-[#2a1e14]">this view</span>.
                </p>
              </div>

              <CandidateCard candidate={topCandidate} />
            </div>
          </section>
        </div>
      </main>
    </>
  );
}

function MenuButton({ label, selected = false }: { label: string; selected?: boolean }) {
  return (
    <button
      type="button"
      className={`rounded-xl border px-3 py-2 text-left text-sm transition ${
        selected
          ? "border-[#c7a57d] bg-[#edd9bf] text-[#2f2217]"
          : "border-[#ddcebb] bg-white text-[#5c4d3f] hover:border-[#c7a57d]"
      }`}
    >
      {label}
    </button>
  );
}

function Filter({ label, options }: { label: string; options: string[] }) {
  return (
    <label className="block space-y-2">
      <span className="text-[11px] uppercase tracking-[0.2em] text-[#887562]">{label}</span>
      <select className="w-full rounded-xl border border-[#ddcebb] bg-[#f6ede0] px-3 py-2 text-sm text-[#2a1e14] outline-none transition focus:border-[#c7a57d]">
        {options.map((option) => (
          <option key={`${label}-${option}`} value={option.toLowerCase()}>
            {option}
          </option>
        ))}
      </select>
    </label>
  );
}
