const founderSkills = [
  "React",
  "TypeScript",
  "API integration",
  "Frontend architecture",
  "State management",
];

const founderCapabilities = [
  "Frontend productization",
  "ML-to-product translation",
  "Cross-functional implementation",
];

const engineerSignals = ["GitHub", "LinkedIn", "Resume", "Projects"];
const engineerSkills = ["React", "Next.js", "Python", "Docker"];
const engineerCapabilities = [
  "Productization",
  "Full-stack execution",
  "Systems integration",
];

function ChipGroup({
  title,
  items,
  tone = "default",
}: {
  title: string;
  items: string[];
  tone?: "default" | "strong";
}) {
  const className =
    tone === "strong"
      ? "rounded-full border border-[#caa581] bg-[#f7e7d2] px-3 py-1 text-xs font-semibold text-[#4a2d1a]"
      : "rounded-full border border-[#d8bea2] bg-[#fffdf8] px-3 py-1 text-xs text-[#5b402d]";

  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#7d5a3d]">
        {title}
      </p>
      <div className="mt-2 flex flex-wrap gap-2">
        {items.map((item) => (
          <span key={item} className={className}>
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

export function TranslationSection() {
  return (
    <section className="section-shell" id="translation-core" aria-labelledby="translation-title">
      <div className="rounded-[2rem] border border-stroke/80 bg-surface-strong p-6 shadow-[0_12px_28px_rgba(69,40,16,0.08)] sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#7d5a3d]">
          Core Translation Layer
        </p>
        <h2 id="translation-title" className="mt-2 text-3xl text-foreground">
          Translate both sides of the market into one language
        </h2>
        <p className="mt-2 max-w-3xl text-sm text-muted">
          Rill turns vague demand and raw candidate signals into structured skills
          and capabilities, then matches on that shared layer.
        </p>

        <div className="mt-6 grid gap-4 lg:grid-cols-2">
          <article className="rounded-3xl border border-stroke/80 bg-[#fff8ee] p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#7d5a3d]">
              Founder side
            </p>
            <p className="mt-3 text-sm text-[#443323]">
              “We need a frontend engineer to turn our backend ML system into a
              usable product.”
            </p>
            <div className="mt-4 space-y-4">
              <ChipGroup title="Inferred hard skills" items={founderSkills} />
              <ChipGroup
                title="Inferred capabilities"
                items={founderCapabilities}
                tone="strong"
              />
            </div>
          </article>

          <article className="rounded-3xl border border-stroke/80 bg-[#fff8ee] p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#7d5a3d]">
              Engineer side
            </p>
            <div className="mt-3">
              <ChipGroup title="Raw candidate signals" items={engineerSignals} />
            </div>
            <div className="mt-4 space-y-4">
              <ChipGroup title="Observed hard skills" items={engineerSkills} />
              <ChipGroup
                title="Inferred capabilities"
                items={engineerCapabilities}
                tone="strong"
              />
            </div>
          </article>
        </div>

        <div className="mt-5 rounded-3xl border border-[#d7b899] bg-[#f7e7d3] p-5">
          <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#6f472d]">
            Match outcome
          </p>
          <p className="mt-2 text-sm font-semibold text-[#4c2f1d]">
            Matched on overlapping skills and aligned capabilities. High-signal fit.
          </p>
        </div>
      </div>
    </section>
  );
}
