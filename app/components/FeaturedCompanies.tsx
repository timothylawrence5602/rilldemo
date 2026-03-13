"use client";

import { useMemo, useState } from "react";

type FeaturedCompany = {
  name: string;
  roles: string;
  links: string[];
  teamSize?: string;
};

const FEATURED_COMPANIES: FeaturedCompany[] = [
  {
    name: "Genproof",
    roles: "Above intern level; AI finetuning and RL (no advanced math required).",
    links: ["https://www.genproof.com/"],
  },
  {
    name: "Quirk",
    roles:
      "CTO role: own product development and product management; startup experience preferred.",
    links: ["https://quirklabs.ai"],
  },
  {
    name: "Aquin",
    roles:
      "LLM research (hosting/training), web/AWS/GCP design + development, marketing/social, and partnerships.",
    links: ["https://www.aquinlabs.com/"],
  },
  {
    name: "Geodo",
    roles: "Full-stack engineering; open to paid interns.",
    links: ["https://geodo.ai/"],
  },
  {
    name: "Codedream",
    roles: "Software engineering and social media.",
    links: ["https://codedreams.app/"],
  },
  {
    name: "Lookbook",
    roles:
      "Full-stack; preference for people who have built AI apps end-to-end and/or built for iOS.",
    links: ["https://www.lookbook.inc/", "https://www.mavenstudios.org/about"],
  },
  {
    name: "Pond",
    teamSize: "36",
    roles:
      "Growth (big priority), ops, and hardware/software roles after demo day.",
    links: ["https://joinpond.ai/"],
  },
  {
    name: "Jurny",
    teamSize: "8",
    roles: "Not actively looking; may still consider sales and slide support.",
    links: ["https://usejurny.com/"],
  },
];

export function FeaturedCompanies() {
  const [expanded, setExpanded] = useState(false);

  const companiesToShow = useMemo(
    () => (expanded ? FEATURED_COMPANIES : FEATURED_COMPANIES.slice(0, 3)),
    [expanded],
  );

  return (
    <section className="section-shell" id="companies" aria-labelledby="featured-title">
      <div className="rounded-[2rem] border border-stroke/80 bg-surface-strong p-6 shadow-[0_12px_28px_rgba(69,40,16,0.08)] sm:p-8">
        <h2 id="featured-title" className="text-3xl text-foreground">
          Companies Using Rill
        </h2>
        <div className="mt-6 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          {companiesToShow.map((company) => (
            <article
              key={company.name}
              className="rounded-2xl border border-stroke/80 bg-[#fffaf1] p-4"
            >
              <h3 className="text-xl text-foreground">
                {company.name}
                {company.teamSize ? (
                  <span className="ml-2 font-sans text-sm font-semibold text-[#7b6048]">
                    ({company.teamSize})
                  </span>
                ) : null}
              </h3>
              <p className="mt-2 text-sm text-[#4d3826]">{company.roles}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {company.links.map((link) => (
                  <a
                    key={`${company.name}-${link}`}
                    href={link}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-full border border-[#cfae90] px-3 py-1 text-xs font-semibold text-[#5a3d29] transition hover:bg-[#f4e6d3]"
                  >
                    {new URL(link).hostname.replace(/^www\./, "")}
                  </a>
                ))}
              </div>
            </article>
          ))}
        </div>
        <div className="mt-5 flex justify-center">
          <button
            type="button"
            onClick={() => setExpanded((value) => !value)}
            className="rounded-full border border-[#8e6848] px-5 py-2.5 text-sm font-semibold text-[#5b3b25] transition hover:bg-[#f5e8d7]"
          >
            {expanded ? "Show fewer companies" : "View more companies"}
          </button>
        </div>
      </div>
    </section>
  );
}
