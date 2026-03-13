import Image from "next/image";
import Link from "next/link";

type CandidateSubmissionViewProps = {
  fullName: string;
  focus: string;
  availability: string;
  stack: string;
  roles: string;
  linkedin: string;
  githubOrPortfolio: string;
};

type ScoredSignal = {
  name: string;
  score: number;
  reason: string;
};

type SuggestedRoleMatch = {
  title: string;
  fitScore: number;
  reason: string;
};

const likelyHardSkills: ScoredSignal[] = [
  { name: "React", score: 98, reason: "Detected from your input language and tool references." },
  { name: "TypeScript", score: 98, reason: "Detected from your input language and tool references." },
  { name: "API integration", score: 98, reason: "Detected from your input language and tool references." },
  { name: "JavaScript", score: 84, reason: "Detected from your input language and tool references." },
  { name: "HTML/CSS", score: 68, reason: "Inferred from role similarity against your profile summary." },
  { name: "State management", score: 56, reason: "Inferred from role similarity against your profile summary." },
];

const likelyCapabilities: ScoredSignal[] = [
  { name: "Frontend productization", score: 95, reason: "Derived from your stack and shipped product context." },
  { name: "ML-to-product translation", score: 82, reason: "Inferred from AI workflow references in your summary." },
  { name: "Cross-functional implementation", score: 78, reason: "Inferred from startup ownership language." },
];

const suggestedRoleMatches: SuggestedRoleMatch[] = [
  {
    title: "Frontend Product Engineer (ML Productization)",
    fitScore: 93,
    reason: "Based on overlap with React and TypeScript.",
  },
  {
    title: "Founding Product Engineer",
    fitScore: 87,
    reason: "Based on overlap with API integration and product workflow context.",
  },
  {
    title: "Full-stack AI Product Engineer",
    fitScore: 84,
    reason: "Based on overlap with TypeScript and API integration.",
  },
];

const hiringCompanies = [
  { id: "genproof", name: "Genproof", domain: "genproof.com", hiringFocus: "AI infrastructure", accent: "#e7efe8" },
  { id: "quirk", name: "Quirk Labs", domain: "quirklabs.ai", hiringFocus: "Applied ML product", accent: "#ece7f3" },
  { id: "aquin", name: "Aquin", domain: "aquin.app", hiringFocus: "LLM systems", accent: "#f2ebdf" },
  { id: "geodo", name: "Geodo", domain: "geodo.ai", hiringFocus: "Full-stack AI tools", accent: "#e6eef4" },
];

function extractLinkedInHandle(linkedinUrl: string): string | null {
  const raw = linkedinUrl.trim();
  if (!raw) return null;
  const normalized = /^https?:\/\//i.test(raw) ? raw : `https://${raw}`;

  try {
    const url = new URL(normalized);
    const host = url.hostname.replace(/^www\./i, "").toLowerCase();
    if (!host.includes("linkedin.com")) return null;

    const segments = url.pathname.split("/").filter(Boolean);
    const inIndex = segments.findIndex((segment) => segment.toLowerCase() === "in");
    const handleCandidate = inIndex >= 0 ? segments[inIndex + 1] : segments[0];
    if (!handleCandidate) return null;

    const cleanHandle = handleCandidate.replace(/[^a-zA-Z0-9._-]/g, "");
    return cleanHandle || null;
  } catch {
    return null;
  }
}

function extractGitHubUsername(githubUrl: string): string | null {
  const raw = githubUrl.trim();
  if (!raw) return null;
  const normalized = /^https?:\/\//i.test(raw) ? raw : `https://${raw}`;

  try {
    const url = new URL(normalized);
    const host = url.hostname.replace(/^www\./i, "").toLowerCase();
    if (!host.includes("github.com")) return null;
    const segments = url.pathname.split("/").filter(Boolean);
    const username = segments[0];
    if (!username) return null;
    const cleanUsername = username.replace(/[^a-zA-Z0-9-]/g, "");
    return cleanUsername || null;
  } catch {
    return null;
  }
}

function resolveLinkedInPhotoUrl(linkedinUrl: string): string | null {
  const handle = extractLinkedInHandle(linkedinUrl);
  if (!handle) return null;
  return `https://unavatar.io/linkedin/${encodeURIComponent(handle)}?fallback=false`;
}

function resolveGitHubPhotoUrl(githubUrl: string): string | null {
  const username = extractGitHubUsername(githubUrl);
  if (!username) return null;
  return `https://avatars.githubusercontent.com/${encodeURIComponent(username)}?v=4`;
}

function getInitials(name: string): string {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

function ConfidenceBadge({ level }: { level: "High" | "Medium" | "Low" }) {
  const styles: Record<"High" | "Medium" | "Low", string> = {
    High: "bg-[#e8f6ec] text-[#285b39] border-[#b7dfc1]",
    Medium: "bg-[#fdf4df] text-[#725a1f] border-[#f0d7a0]",
    Low: "bg-[#fbe6e1] text-[#7b3f31] border-[#e8c0b5]",
  };

  return (
    <span className={`inline-flex rounded-full border px-2.5 py-1 text-xs font-semibold ${styles[level]}`}>
      {level} confidence
    </span>
  );
}

function SkillBar({ label, value, helper }: { label: string; value: number; helper?: string }) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-[var(--color-ink)]">{label}</p>
        <p className="text-xs text-[var(--color-muted)]">{value}%</p>
      </div>
      <div className="h-2 rounded-full bg-[var(--color-soft)]">
        <div
          className="h-2 rounded-full bg-[linear-gradient(90deg,var(--color-accent-strong),var(--color-accent-deep))]"
          style={{ width: `${value}%` }}
        />
      </div>
      {helper ? <p className="text-xs text-[var(--color-body)]">{helper}</p> : null}
    </div>
  );
}

function PreviewPanel({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
}) {
  return (
    <aside className="sticky top-24 rounded-3xl border border-[var(--color-border)] bg-white/95 p-6 shadow-[0_16px_36px_rgba(67,52,39,0.08)] backdrop-blur-sm">
      <p className="text-xs uppercase tracking-[0.26em] text-[var(--color-muted)]">System Preview</p>
      <h3 className="mt-2 font-serif-display text-2xl text-[var(--color-ink)]">{title}</h3>
      <p className="mt-3 text-sm leading-relaxed text-[var(--color-body)]">{subtitle}</p>
      <div className="mt-5 space-y-5">{children}</div>
    </aside>
  );
}

function LinkedInAvatar({
  name,
  linkedinUrl,
  githubUrl,
}: {
  name: string;
  linkedinUrl: string;
  githubUrl: string;
}) {
  const linkedInPhoto = resolveLinkedInPhotoUrl(linkedinUrl);
  const githubPhoto = resolveGitHubPhotoUrl(githubUrl);
  const source = linkedInPhoto ?? githubPhoto;

  if (source) {
    return (
      <Image
        src={source}
        alt={`${name} profile photo`}
        width={68}
        height={68}
        className="h-[68px] w-[68px] rounded-full border border-[var(--color-border)] object-cover"
      />
    );
  }

  return (
    <div
      className="flex h-[68px] w-[68px] items-center justify-center rounded-full border border-[var(--color-border)] bg-[var(--color-soft)] text-xl font-semibold text-[var(--color-ink)]"
      aria-label={`${name} initials avatar`}
    >
      {getInitials(name) || "R"}
    </div>
  );
}

function RankedSignals({ title, items }: { title: string; items: ScoredSignal[] }) {
  return (
    <div>
      <p className="mb-2 text-xs uppercase tracking-[0.2em] text-[var(--color-muted)]">{title}</p>
      <div className="space-y-3">
        {items.map((item) => (
          <SkillBar key={item.name} label={item.name} value={item.score} helper={item.reason} />
        ))}
      </div>
    </div>
  );
}

function RoleMatchList({ title, items }: { title: string; items: SuggestedRoleMatch[] }) {
  return (
    <div>
      <p className="mb-2 text-xs uppercase tracking-[0.2em] text-[var(--color-muted)]">{title}</p>
      <div className="space-y-3">
        {items.map((item) => (
          <div
            key={item.title}
            className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-soft)] px-3 py-3"
          >
            <div className="flex items-center justify-between gap-3">
              <p className="text-sm font-medium text-[var(--color-ink)]">{item.title}</p>
              <span className="rounded-full border border-[var(--color-border)] bg-white px-2 py-0.5 text-xs text-[var(--color-body)]">
                {item.fitScore}% fit
              </span>
            </div>
            <p className="mt-1 text-xs leading-relaxed text-[var(--color-body)]">{item.reason}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function SubmissionMeta({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-soft)] px-3 py-3">
      <p className="text-[11px] uppercase tracking-[0.2em] text-[var(--color-muted)]">{label}</p>
      <p className="mt-1 text-sm text-[var(--color-ink)]">{value}</p>
    </div>
  );
}

function HiringCompanyGrid() {
  return (
    <section className="rounded-3xl border border-[var(--color-border)] bg-white p-6 shadow-[0_14px_36px_rgba(69,54,41,0.08)]">
      <p className="text-xs uppercase tracking-[0.24em] text-[var(--color-muted)]">Teams hiring through Rill</p>
      <h2 className="mt-2 font-serif-display text-3xl text-[var(--color-ink)]">Await your match</h2>
      <p className="mt-2 text-sm leading-relaxed text-[var(--color-body)]">
        Your profile has been submitted. We are now matching your skill and capability profile to active startup hiring needs.
      </p>

      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        {hiringCompanies.map((company) => (
          <article
            key={company.id}
            className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-soft)] p-3"
          >
            <div className="flex items-center gap-3">
              <div
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--color-border)] text-sm font-semibold text-[var(--color-ink)]"
                style={{ backgroundColor: company.accent }}
              >
                {company.name
                  .split(" ")
                  .slice(0, 2)
                  .map((part) => part[0]?.toUpperCase() ?? "")
                  .join("")}
              </div>
              <div>
                <p className="text-sm font-semibold text-[var(--color-ink)]">{company.name}</p>
                <p className="text-xs text-[var(--color-muted)]">{company.domain}</p>
              </div>
            </div>
            <p className="mt-3 text-xs text-[var(--color-body)]">Hiring focus: {company.hiringFocus}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export function CandidateSubmissionView({
  fullName,
  focus,
  availability,
  stack,
  roles,
  linkedin,
  githubOrPortfolio,
}: CandidateSubmissionViewProps) {
  const linkedInPhotoUrl = resolveLinkedInPhotoUrl(linkedin);
  const githubPhotoUrl = resolveGitHubPhotoUrl(githubOrPortfolio);

  return (
    <main className="mx-auto w-full max-w-7xl px-6 py-12">
      <div className="mb-6 flex flex-wrap items-center gap-3">
        <p className="text-xs uppercase tracking-[0.25em] text-[var(--color-muted)]">Candidate-side intelligence</p>
        <span className="rounded-full bg-[#e7f2e9] px-3 py-1 text-xs text-[#2c5a37]">Profile submitted</span>
        <Link
          href="/candidate-intake"
          className="rounded-full border border-[var(--color-border)] bg-white px-3 py-1 text-xs text-[var(--color-body)] transition hover:border-[var(--color-accent-strong)]"
        >
          Edit submission
        </Link>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-6">
          <section className="rounded-3xl border border-[var(--color-border)] bg-white p-6 shadow-[0_14px_36px_rgba(70,54,42,0.07)]">
            <p className="text-xs uppercase tracking-[0.25em] text-[var(--color-muted)]">Submission received</p>
            <h1 className="mt-2 font-serif-display text-4xl text-[var(--color-ink)]">You are in the Rill talent pool</h1>
            <div className="mt-4 flex items-center gap-4">
              <LinkedInAvatar name={fullName} linkedinUrl={linkedin} githubUrl={githubOrPortfolio} />
              <div>
                <p className="text-sm font-semibold text-[var(--color-ink)]">{fullName}</p>
                <p className="text-xs text-[var(--color-muted)]">
                  {linkedInPhotoUrl || githubPhotoUrl
                    ? "Profile photo sourced from your public LinkedIn or GitHub profile."
                    : "Could not detect a public LinkedIn or GitHub photo from the submitted URLs."}
                </p>
              </div>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-[var(--color-body)]">
              Thanks, {fullName}. Our matching system is reviewing active founder hiring briefs against your submitted profile.
            </p>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <SubmissionMeta label="Primary focus" value={focus} />
              <SubmissionMeta label="Availability" value={availability} />
              <SubmissionMeta label="Top stack" value={stack} />
              <SubmissionMeta label="Desired roles" value={roles} />
            </div>
          </section>

          <HiringCompanyGrid />
        </div>

        <PreviewPanel
          title="Profile Intelligence Preview"
          subtitle="What we inferred from your tools, experience summary, and role intent."
        >
          <div className="flex items-center justify-between gap-3 rounded-2xl border border-[var(--color-border)] bg-[var(--color-soft)] px-3 py-2">
            <p className="text-sm text-[var(--color-body)]">Inference confidence</p>
            <ConfidenceBadge level="High" />
          </div>

          <p className="text-sm leading-relaxed text-[var(--color-body)]">
            Strong profile signal: your input provides enough detail to infer ranked skills and role fit with high confidence.
          </p>

          <RankedSignals title="Likely hard skills (ranked)" items={likelyHardSkills} />
          <RankedSignals title="Likely capabilities (ranked)" items={likelyCapabilities} />
          <RoleMatchList title="Suggested role matches" items={suggestedRoleMatches} />
        </PreviewPanel>
      </div>
    </main>
  );
}
