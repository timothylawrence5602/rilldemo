"use client";

import { useMemo, useState } from "react";
import type { CuratedCompany, TranslationResult } from "@/app/lib/translation";

type CuratedResultsSectionProps = {
  companyName: string;
  request: string;
  translation: TranslationResult;
  matches: CuratedCompany[];
};

export function CuratedResultsSection({
  companyName,
  request,
  translation,
  matches,
}: CuratedResultsSectionProps) {
  const [expanded, setExpanded] = useState(false);

  const visibleMatches = useMemo(
    () => (expanded ? matches : matches.slice(0, 3)),
    [expanded, matches],
  );

  return (
    <div className="rounded-3xl border border-stroke/80 bg-[#fffdf8] p-5 shadow-[0_14px_36px_rgba(69,40,16,0.08)] sm:p-6">
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#805b3d]">
        Request received
      </p>
      <h3 className="mt-2 text-2xl text-foreground">
        {companyName}, here is your curated first look
      </h3>
      <p className="mt-3 text-sm leading-relaxed text-muted">“{request}”</p>
      <div className="mt-5 grid gap-4 lg:grid-cols-2">
        <div className="rounded-2xl border border-[#dec8ad] bg-[#fff8ee] p-4">
          <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#7d5b3d]">
            Actionable skills
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {translation.skills.map((skill) => (
              <span
                key={skill}
                className="rounded-full border border-[#d9baa0] bg-[#fffef9] px-3 py-1 text-xs font-semibold text-[#5f412d]"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
        <div className="rounded-2xl border border-[#dec8ad] bg-[#fff8ee] p-4">
          <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#7d5b3d]">
            Capability profile
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {translation.capabilities.map((capability) => (
              <span
                key={capability}
                className="rounded-full border border-[#ccab88] bg-[#f8ead7] px-3 py-1 text-xs font-semibold text-[#4f301e]"
              >
                {capability}
              </span>
            ))}
          </div>
        </div>
      </div>
      <div className="mt-6">
        <p className="text-sm font-semibold text-[#513524]">
          Matched companies and teams (curated):
        </p>
        <div className="mt-3 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          {visibleMatches.map((match) => (
            <article
              key={match.id}
              className="rounded-2xl border border-stroke/80 bg-[#fff8ed] p-4"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#846346]">
                {match.stage} • {match.location}
              </p>
              <h4 className="mt-2 text-xl text-foreground">{match.name}</h4>
              <p className="mt-2 text-sm text-muted">{match.focus}</p>
              <p className="mt-3 text-sm text-[#433324]">{match.summary}</p>
            </article>
          ))}
        </div>
      </div>
      <div className="mt-5 flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={() => setExpanded((value) => !value)}
          className="rounded-full border border-[#8f6848] px-4 py-2 text-sm font-semibold text-[#5b3a25] transition hover:bg-[#f4e5d1]"
        >
          {expanded ? "Show fewer" : "View more companies"}
        </button>
        <a
          href="#market-map"
          className="rounded-full bg-[#4f321f] px-4 py-2 text-sm font-semibold text-[#fff4e4] transition hover:bg-[#65432b]"
        >
          Explore supply and demand map
        </a>
      </div>
    </div>
  );
}
