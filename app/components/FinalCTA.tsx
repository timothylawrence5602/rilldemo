export function FinalCTA() {
  return (
    <section className="section-shell" id="final-cta" aria-labelledby="final-title">
      <div className="rounded-[2rem] border border-stroke/80 bg-[#fff8ee] p-8 text-center shadow-[0_12px_28px_rgba(69,40,16,0.08)]">
        <h2 id="final-title" className="text-3xl text-foreground">
          High-signal matching grounded in skills and capabilities
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-sm text-muted">
          Translate demand and supply into a shared technical language before making
          hiring decisions.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <a
            href="/founders"
            className="rounded-full bg-[#6b452c] px-6 py-2.5 text-sm font-semibold text-[#fff2df] transition-colors hover:bg-[#563520]"
          >
            Submit a talent request
          </a>
          <a
            href="/engineers"
            className="rounded-full bg-[#6b452c] px-6 py-2.5 text-sm font-semibold text-[#fff2df] transition-colors hover:bg-[#563520]"
          >
            Join as an engineer
          </a>
        </div>
      </div>
    </section>
  );
}
