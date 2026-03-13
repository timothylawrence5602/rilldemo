const capabilityClusters = [
  {
    capability: "Frontend productization",
    skills: ["React / TypeScript", "Design systems", "Productization"],
    evidence: "Ships user-facing features with speed and quality.",
  },
  {
    capability: "ML-to-product translation",
    skills: ["ML experimentation", "Backend APIs", "Deployment"],
    evidence: "Moves model work from notebooks into reliable product surfaces.",
  },
  {
    capability: "Production-ready backend engineering",
    skills: ["Backend APIs", "Infrastructure", "Observability"],
    evidence: "Builds scalable services that survive real production load.",
  },
  {
    capability: "Early-stage full-stack execution",
    skills: ["React / TypeScript", "Backend APIs", "Productization"],
    evidence: "Owns end-to-end delivery in fast-moving startup contexts.",
  },
  {
    capability: "Applied ML systems",
    skills: ["Python", "ML experimentation", "Deployment"],
    evidence: "Implements practical ML systems with measurable business impact.",
  },
  {
    capability: "Systems integration",
    skills: ["APIs", "Infrastructure", "Workflow automation"],
    evidence: "Connects fragmented tools into a coherent execution layer.",
  },
];

export function CapabilityExplanationSection() {
  return (
    <section className="section-shell" id="capabilities">
      <div className="rounded-[2rem] border border-stroke/80 bg-surface-strong/95 p-6 shadow-[0_14px_36px_rgba(69,40,16,0.08)] sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#7f5a3c]">
          Skills vs. Capabilities
        </p>
        <h2 className="mt-2 text-3xl text-foreground">
          Where skills cluster into capabilities
        </h2>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted">
          Skills are concrete technologies and tools. Capabilities are broader
          strategic execution abilities formed from combinations of skills and
          supporting evidence.
        </p>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <div className="rounded-3xl border border-[#decab0] bg-[#fff9f0] p-5">
            <h3 className="text-xl text-foreground">Skills</h3>
            <p className="mt-2 text-sm text-muted">
              Concrete technical signals: tools, frameworks, and methods.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {[
                "React / TypeScript",
                "Python",
                "Backend APIs",
                "Infrastructure",
                "Deployment",
              ].map((skill) => (
                <span
                  key={skill}
                  className="rounded-full border border-[#d5b89b] bg-[#fffdf8] px-3 py-1 text-xs font-semibold text-[#5f4029]"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
          <div className="rounded-3xl border border-[#decab0] bg-[#fff9f0] p-5">
            <h3 className="text-xl text-foreground">Capabilities</h3>
            <p className="mt-2 text-sm text-muted">
              Strategic execution outcomes created when those skills combine in
              context.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {[
                "Frontend productization",
                "Applied ML systems",
                "Production-ready backend engineering",
                "Systems integration",
              ].map((capability) => (
                <span
                  key={capability}
                  className="rounded-full border border-[#c9a682] bg-[#f8ead7] px-3 py-1 text-xs font-semibold text-[#4f301d]"
                >
                  {capability}
                </span>
              ))}
            </div>
          </div>
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {capabilityClusters.map((cluster) => (
            <article
              key={cluster.capability}
              className="rounded-3xl border border-stroke/80 bg-[#fff8ed] p-5"
            >
              <h3 className="text-xl text-foreground">{cluster.capability}</h3>
              <p className="mt-3 text-xs font-semibold uppercase tracking-[0.1em] text-[#805b40]">
                Built from
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                {cluster.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-[#dcc5aa] bg-[#fffef8] px-2.5 py-1 text-xs text-[#694831]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
              <p className="mt-4 text-sm text-muted">{cluster.evidence}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
