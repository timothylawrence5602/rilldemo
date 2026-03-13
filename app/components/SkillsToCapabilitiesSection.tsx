const examples = [
  {
    skills: ["React", "TypeScript", "API integration", "Product thinking"],
    capability: "Frontend productization",
  },
  {
    skills: ["Python", "Model experimentation", "Deployment tooling", "Evaluation workflows"],
    capability: "Applied ML systems",
  },
  {
    skills: ["APIs", "Docker", "Database design", "Reliability patterns"],
    capability: "Production-ready backend engineering",
  },
];

export function SkillsToCapabilitiesSection() {
  return (
    <section className="section-shell" id="skills-to-capabilities" aria-labelledby="rollup-title">
      <div className="rounded-[2rem] border border-stroke/80 bg-surface-strong p-6 shadow-[0_12px_28px_rgba(69,40,16,0.08)] sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#7d5a3d]">
          From Hard Skills to Capabilities
        </p>
        <h2 id="rollup-title" className="mt-2 text-3xl text-foreground">
          How capabilities are formed
        </h2>
        <div className="mt-6 grid gap-4 lg:grid-cols-3">
          {examples.map((example) => (
            <article
              key={example.capability}
              className="rounded-3xl border border-stroke/80 bg-[#fff8ee] p-5"
            >
              <div className="flex flex-wrap gap-2">
                {example.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-[#d8bea2] bg-[#fffdf8] px-3 py-1 text-xs text-[#5b402d]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
              <p className="my-3 text-sm font-semibold text-[#6b4a32]">↓</p>
              <span className="inline-flex rounded-full border border-[#c9a27f] bg-[#f7e7d2] px-3 py-1 text-xs font-semibold text-[#4a2d1a]">
                Capability: {example.capability}
              </span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
