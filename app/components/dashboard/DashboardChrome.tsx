import Link from "next/link";

type DashboardChromeProps = {
  active: "dashboard" | "candidates" | "candidate-intake" | "founder-intake";
  mode: "founder" | "engineer";
};

const navBase =
  "rounded-full px-4 py-2 text-sm transition border border-transparent";
const navActive = "bg-[#edd9bf] text-[#2f2217]";
const navInactive = "text-[#5b4b3d] hover:bg-white";

export function DashboardChrome({ active, mode }: DashboardChromeProps) {
  const intakeLabel = mode === "founder" ? "Founder Intake" : "Candidate Intake";
  const intakeHref = mode === "founder" ? "/founder-intake" : "/candidate-intake";
  const intakeActive =
    active === "candidate-intake" || active === "founder-intake";
  const isEngineerIntakeView = mode === "engineer" && active === "candidate-intake";

  return (
    <header className="sticky top-0 z-40 border-b border-[#d8c8b2] bg-[#f7f0e4]/90 backdrop-blur-md">
      <div className="mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-3 px-6 py-4">
        <Link className="group" href="/">
          <p className="text-[11px] uppercase tracking-[0.32em] text-[#887562]">
            Talent Marketplace
          </p>
          <p className="font-serif text-3xl text-[#271a11] transition group-hover:text-[#513522]">
            Rill Talent
          </p>
        </Link>

        <nav className="hidden flex-wrap items-center gap-2 md:flex">
          <Link
            className={`${navBase} ${intakeActive ? navActive : navInactive}`}
            href={intakeHref}
          >
            {intakeLabel}
          </Link>
          {isEngineerIntakeView ? null : (
            <>
              <Link
                className={`${navBase} ${
                  active === "dashboard" ? navActive : navInactive
                }`}
                href="/dashboard"
              >
                Dashboard
              </Link>
              <Link
                className={`${navBase} ${
                  active === "candidates" ? navActive : navInactive
                }`}
                href="/dashboard/candidates"
              >
                Candidates
              </Link>
            </>
          )}
        </nav>

        <div className="flex items-center gap-2">
          <span
            className={`rounded-full border px-3 py-1.5 text-xs transition ${
              mode === "founder"
                ? "border-[#c7a57d] bg-[#edd9bf] text-[#2f2217]"
                : "border-[#d9cab7] bg-white text-[#5b4b3d]"
            }`}
          >
            Founder Mode
          </span>
          <span
            className={`rounded-full border px-3 py-1.5 text-xs transition ${
              mode === "engineer"
                ? "border-[#c7a57d] bg-[#edd9bf] text-[#2f2217]"
                : "border-[#d9cab7] bg-white text-[#5b4b3d]"
            }`}
          >
            Engineer Mode
          </span>
        </div>
      </div>
    </header>
  );
}
