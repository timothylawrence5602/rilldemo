export function HeroDiagram() {
  const chips = [
    "Founder request",
    "Skills + capabilities",
    "Engineer profile",
    "High-signal match",
  ];

  return (
    <div className="rounded-2xl border border-stroke/80 bg-[#fffaf2] p-4 sm:p-5">
      <div className="grid gap-2 sm:grid-cols-4 sm:gap-3">
        {chips.map((chip, index) => (
          <div key={chip} className="flex items-center gap-2">
            <span className="rounded-xl border border-[#d6b79b] bg-[#fffdf8] px-3 py-2 text-xs font-semibold text-[#573924]">
              {chip}
            </span>
            {index < chips.length - 1 ? (
              <span className="text-[#9a7658] sm:ml-1 sm:inline">→</span>
            ) : null}
          </div>
        ))}
      </div>
    </div>
  );
}
