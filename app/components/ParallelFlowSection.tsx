type FlowStep = {
  title: string;
  detail: string;
};

const founderSteps: FlowStep[] = [
  {
    title: "Submit a high-level talent request",
    detail: "Share role intent, constraints, and context.",
  },
  {
    title: "Translate demand into skills + capabilities",
    detail: "Map vague asks into structured hiring signals.",
  },
  {
    title: "Score and rank candidate fit",
    detail: "Prioritize overlap across skills and capability clusters.",
  },
  {
    title: "Receive a curated shortlist",
    detail: "Start with high-signal matches, then expand.",
  },
];

const engineerSteps: FlowStep[] = [
  {
    title: "Submit background and technical links",
    detail: "Provide profile, project, and code surface area.",
  },
  {
    title: "Identify hard skills from real work",
    detail: "Extract concrete tools and implementation patterns.",
  },
  {
    title: "Group skills into capabilities",
    detail: "Form execution-level capability clusters.",
  },
  {
    title: "Surface to relevant founders",
    detail: "Rank visibility by demand alignment and signal quality.",
  },
];

type FlowLaneProps = {
  laneTitle: string;
  laneTag: string;
  steps: FlowStep[];
};

function FlowLane({ laneTitle, laneTag, steps }: FlowLaneProps) {
  return (
    <article className="rounded-[1.8rem] border border-[#d8c3aa] bg-[#fff9ef] p-5 sm:p-6">
      <div className="flex items-center justify-between gap-3">
        <h3 className="text-2xl text-foreground">{laneTitle}</h3>
        <span className="rounded-full border border-[#cfaf90] bg-[#fffdf8] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.1em] text-[#75553c]">
          {laneTag}
        </span>
      </div>

      <ol className="mt-5 space-y-3">
        {steps.map((step, index) => (
          <li key={`${laneTitle}-${step.title}`} className="relative pl-12">
            {index < steps.length - 1 ? (
              <span className="absolute left-[17px] top-9 h-[calc(100%+1rem)] w-px bg-[#d8bf9f]" />
            ) : null}
            <span className="absolute left-0 top-1 flex h-8 w-8 items-center justify-center rounded-full border border-[#cfaf8f] bg-[#f5e4cf] text-sm font-semibold text-[#543522]">
              {index + 1}
            </span>
            <div className="rounded-2xl border border-[#ddc8ae] bg-[#fffdf9] px-4 py-3">
              <p className="text-sm font-semibold text-[#3f2f21]">{step.title}</p>
              <p className="mt-1 text-xs text-[#796754]">{step.detail}</p>
            </div>
          </li>
        ))}
      </ol>
    </article>
  );
}

export function ParallelFlowSection() {
  return (
    <section className="section-shell" id="how-it-works" aria-labelledby="flow-title">
      <div className="rounded-[2rem] border border-stroke/80 bg-surface p-6 shadow-[0_12px_28px_rgba(69,40,16,0.08)] sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#7d5a3d]">
          What Happens Next
        </p>
        <h2 id="flow-title" className="mt-2 text-3xl text-foreground">
          Side-by-side flow after submission
        </h2>

        <div className="mt-6 grid gap-4 lg:grid-cols-[1fr_auto_1fr] lg:items-stretch">
          <FlowLane laneTitle="Founders" laneTag="Demand path" steps={founderSteps} />

          <div className="hidden lg:flex lg:w-[170px] lg:flex-col lg:items-center lg:justify-center">
            <div className="w-full rounded-3xl border border-[#cfae8d] bg-[#f6e6d2] px-4 py-5 text-center">
              <p className="text-[11px] font-semibold uppercase tracking-[0.11em] text-[#6e4a31]">
                Shared layer
              </p>
              <div className="mt-3 space-y-2">
                <span className="block rounded-full border border-[#cbab88] bg-[#fff9ee] px-3 py-1 text-xs font-semibold text-[#4b2f1d]">
                  Skill mapping
                </span>
                <span className="block rounded-full border border-[#cbab88] bg-[#fff9ee] px-3 py-1 text-xs font-semibold text-[#4b2f1d]">
                  Capability graph
                </span>
                <span className="block rounded-full border border-[#cbab88] bg-[#fff9ee] px-3 py-1 text-xs font-semibold text-[#4b2f1d]">
                  Match ranking
                </span>
              </div>
            </div>
          </div>

          <FlowLane laneTitle="Engineers" laneTag="Supply path" steps={engineerSteps} />
        </div>
      </div>
    </section>
  );
}
