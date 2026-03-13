import type { CandidateCard as CandidateCardType } from "@/app/lib/dashboardData";
import Image from "next/image";

export function CandidateCard({ candidate }: { candidate: CandidateCardType }) {
  return (
    <article className="rounded-3xl border border-[#ddcebb] bg-white p-5 shadow-[0_12px_32px_rgba(69,54,43,0.07)] transition hover:-translate-y-0.5 hover:shadow-[0_14px_44px_rgba(69,54,43,0.1)]">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <Image
            alt={`${candidate.name} profile photo`}
            className="h-[56px] w-[56px] shrink-0 rounded-full border border-[#d8c8b4] object-cover"
            height={56}
            src={candidate.imageUrl}
            width={56}
          />
          <div>
            <h3 className="font-serif text-3xl text-[#2a1e14]">{candidate.name}</h3>
            <p className="mt-1 text-sm text-[#5c4d3f]">{candidate.headline}</p>
          </div>
        </div>
        <span className="inline-flex rounded-full border border-[#bfd2f2] bg-[#e8f0fb] px-2.5 py-1 text-xs font-semibold text-[#2e4a7f]">
          {candidate.status}
        </span>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <Stat label="Availability" value={candidate.availability} />
        <Stat label="Quality" value={candidate.quality} />
        <Stat label="Fit score" value={candidate.fitScore} emphasized />
        <div className="flex items-center">
          <span className="inline-flex rounded-full border border-[#f0d7a0] bg-[#fdf4df] px-2.5 py-1 text-xs font-semibold text-[#725a1f]">
            {candidate.confidence}
          </span>
        </div>
      </div>

      <p className="mt-4 text-sm leading-relaxed text-[#5c4d3f]">{candidate.summary}</p>

      <div className="mt-4 space-y-3">
        <div>
          <p className="mb-2 text-xs uppercase tracking-[0.2em] text-[#877463]">Top skills</p>
          <div className="flex flex-wrap gap-2">
            {candidate.topSkills.map((skill) => (
              <span
                key={skill}
                className="inline-flex items-center rounded-full border border-[#c7a57d] bg-[#edd9bf] px-3 py-1 text-xs font-medium tracking-wide text-[#2f2217]"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
        <div>
          <p className="mb-2 text-xs uppercase tracking-[0.2em] text-[#877463]">
            Top capabilities
          </p>
          <div className="flex flex-wrap gap-2">
            {candidate.topCapabilities.map((capability) => (
              <span
                key={capability}
                className="inline-flex items-center rounded-full border border-transparent bg-[#f6ede0] px-3 py-1 text-xs font-medium tracking-wide text-[#5c4d3f]"
              >
                {capability}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#ddcebb] pt-4">
        <p className="text-sm text-[#5c4d3f]">{candidate.rationale}</p>
        <div className="flex items-center gap-2">
          <button
            type="button"
            className="rounded-full border border-[#d7c8b4] px-3 py-1.5 text-xs font-medium text-[#5c4d3f] transition hover:border-[#c7a57d]"
          >
            Save
          </button>
          <button
            type="button"
            className="rounded-full border border-[#d7c8b4] px-3 py-1.5 text-xs font-medium text-[#5c4d3f] transition hover:border-[#a2c6df]"
          >
            Mark Contacted
          </button>
          <button
            type="button"
            className="shrink-0 rounded-full border border-[#2a1e14] px-4 py-2 text-sm font-medium text-[#2a1e14] transition hover:bg-[#2a1e14] hover:text-[#f8f1e5]"
          >
            View Profile
          </button>
        </div>
      </div>
    </article>
  );
}

function Stat({
  label,
  value,
  emphasized = false,
}: {
  label: string;
  value: string;
  emphasized?: boolean;
}) {
  return (
    <div className="rounded-2xl border border-[#ddcebb] bg-[#f6ede0] px-3 py-2">
      <p className="text-[11px] uppercase tracking-[0.2em] text-[#877463]">{label}</p>
      <p
        className={`mt-1 text-sm ${
          emphasized ? "font-semibold text-[#2a1e14]" : "text-[#5c4d3f]"
        }`}
      >
        {value}
      </p>
    </div>
  );
}
