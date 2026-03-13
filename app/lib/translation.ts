export type TranslationResult = {
  skills: string[];
  capabilities: string[];
};

type TranslationRule = {
  keywords: string[];
  skill: string;
  capability: string;
};

const TRANSLATION_RULES: TranslationRule[] = [
  {
    keywords: ["react", "frontend", "ui", "web"],
    skill: "React / TypeScript",
    capability: "Frontend productization",
  },
  {
    keywords: ["python", "data", "automation"],
    skill: "Python",
    capability: "Systems integration",
  },
  {
    keywords: ["ml", "model", "experimentation", "llm", "ai"],
    skill: "ML experimentation",
    capability: "Applied ML systems",
  },
  {
    keywords: ["api", "backend", "service", "microservice"],
    skill: "Backend APIs",
    capability: "Production-ready backend engineering",
  },
  {
    keywords: ["infra", "cloud", "aws", "kubernetes", "devops"],
    skill: "Infrastructure",
    capability: "Production-ready backend engineering",
  },
  {
    keywords: ["ship", "launch", "iterate", "mvp", "early"],
    skill: "Productization",
    capability: "Early-stage full-stack execution",
  },
  {
    keywords: ["deploy", "release", "monitor", "observability"],
    skill: "Deployment",
    capability: "ML-to-product translation",
  },
  {
    keywords: ["integration", "partner", "workflow", "platform"],
    skill: "Systems integration",
    capability: "Systems integration",
  },
];

const FALLBACK_SKILLS = [
  "React / TypeScript",
  "Backend APIs",
  "Productization",
  "Deployment",
];

const FALLBACK_CAPABILITIES = [
  "Early-stage full-stack execution",
  "Production-ready backend engineering",
  "Frontend productization",
];

const unique = (values: string[]) => Array.from(new Set(values));

export function translateFounderRequest(request: string): TranslationResult {
  const normalized = request.toLowerCase();
  const matches = TRANSLATION_RULES.filter((rule) =>
    rule.keywords.some((keyword) => normalized.includes(keyword)),
  );

  const translatedSkills = unique(matches.map((match) => match.skill));
  const translatedCapabilities = unique(matches.map((match) => match.capability));

  const skills =
    translatedSkills.length > 0
      ? translatedSkills
      : [...FALLBACK_SKILLS];

  const capabilities =
    translatedCapabilities.length > 0
      ? translatedCapabilities
      : [...FALLBACK_CAPABILITIES];

  return {
    skills: skills.slice(0, 8),
    capabilities: capabilities.slice(0, 6),
  };
}

export function translateCandidateProfile(profile: string): TranslationResult {
  return translateFounderRequest(profile);
}

export type CuratedCompany = {
  id: string;
  name: string;
  stage: string;
  focus: string;
  location: string;
  summary: string;
  skills: string[];
  capabilities: string[];
};

export const CURATED_COMPANIES: CuratedCompany[] = [
  {
    id: "northline-ai",
    name: "Northline AI",
    stage: "Seed",
    focus: "Workflow copilots for operations teams",
    location: "New York, NY",
    summary: "Hiring engineers who can ship AI workflows into product quickly.",
    skills: ["Python", "ML experimentation", "Backend APIs", "Deployment"],
    capabilities: ["ML-to-product translation", "Applied ML systems"],
  },
  {
    id: "canvas-grid",
    name: "Canvas Grid",
    stage: "Series A",
    focus: "Retail infrastructure and analytics",
    location: "San Francisco, CA",
    summary: "Needs product engineers who can bridge frontend UX with backend reliability.",
    skills: ["React / TypeScript", "Backend APIs", "Infrastructure"],
    capabilities: [
      "Frontend productization",
      "Production-ready backend engineering",
    ],
  },
  {
    id: "heliomark",
    name: "Heliomark",
    stage: "Seed",
    focus: "B2B growth automation",
    location: "Austin, TX",
    summary: "Optimizing the first engineering team for fast experimentation and delivery.",
    skills: ["Productization", "Deployment", "React / TypeScript"],
    capabilities: ["Early-stage full-stack execution", "Frontend productization"],
  },
  {
    id: "boreal-health",
    name: "Boreal Health",
    stage: "Series A",
    focus: "Care operations intelligence",
    location: "Boston, MA",
    summary: "Building secure data + API systems with pragmatic ML layers.",
    skills: ["Python", "Backend APIs", "Infrastructure", "ML experimentation"],
    capabilities: [
      "Production-ready backend engineering",
      "Applied ML systems",
    ],
  },
  {
    id: "orbit-rail",
    name: "Orbit Rail",
    stage: "Seed",
    focus: "Developer integrations platform",
    location: "Remote",
    summary: "Prioritizing engineers who can integrate systems and own release quality.",
    skills: ["Systems integration", "Deployment", "Backend APIs"],
    capabilities: ["Systems integration", "Early-stage full-stack execution"],
  },
  {
    id: "limehouse-labs",
    name: "Limehouse Labs",
    stage: "Series B",
    focus: "Financial data product suite",
    location: "Chicago, IL",
    summary: "Scaling teams that convert technical depth into user-ready products.",
    skills: ["React / TypeScript", "Python", "Infrastructure", "Productization"],
    capabilities: [
      "Frontend productization",
      "ML-to-product translation",
      "Production-ready backend engineering",
    ],
  },
];

const countOverlap = (haystack: string[], needles: string[]) =>
  needles.filter((needle) => haystack.includes(needle)).length;

const scoreCompany = (
  company: CuratedCompany,
  translation: TranslationResult,
) => {
  const skillScore = countOverlap(company.skills, translation.skills) * 2;
  const capabilityScore =
    countOverlap(company.capabilities, translation.capabilities) * 3;

  return skillScore + capabilityScore;
};

export function getCuratedMatches(
  translation: TranslationResult,
  limit = 6,
): CuratedCompany[] {
  return [...CURATED_COMPANIES]
    .sort(
      (companyA, companyB) =>
        scoreCompany(companyB, translation) - scoreCompany(companyA, translation),
    )
    .slice(0, limit);
}

export function getCuratedFounderMatches(
  translation: TranslationResult,
  limit = 6,
): CuratedCompany[] {
  return getCuratedMatches(translation, limit);
}
