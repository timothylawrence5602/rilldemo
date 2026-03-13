type ProcessFlowProps = {
  audience: string;
  headline: string;
  summary: string;
  steps: string[];
};

export function ProcessFlow({
  audience,
  headline,
  summary,
  steps,
}: ProcessFlowProps) {
  return (
    <article className="rounded-3xl border border-stroke/80 bg-surface-strong/95 p-6 shadow-[0_14px_36px_rgba(69,40,16,0.08)] sm:p-8">
      <p className="mb-3 inline-flex rounded-full bg-accent-soft px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#6c4429]">
        {audience}
      </p>
      <h3 className="text-2xl text-foreground">{headline}</h3>
      <p className="mt-3 text-sm leading-relaxed text-muted">{summary}</p>
      <ol className="mt-6 space-y-3">
        {steps.map((step, index) => (
          <li
            key={`${audience}-${step}`}
            className="flex items-start gap-3 rounded-2xl border border-stroke/70 bg-[#fff8ed] p-3"
          >
            <span className="mt-0.5 flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-[#e6cfb2] text-sm font-semibold text-[#4f3420]">
              {index + 1}
            </span>
            <span className="text-sm leading-relaxed text-[#3f3021]">{step}</span>
          </li>
        ))}
      </ol>
    </article>
  );
}
