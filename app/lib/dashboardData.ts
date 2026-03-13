export type SkillSignal = {
  name: string;
  score: number;
  rationale: string;
};

export type CapabilitySignal = {
  name: string;
  score: number;
  description: string;
};

export const roleProfile = {
  title: "Frontend Product Engineer (ML Productization)",
  summary:
    "Own the translation of backend ML output into a reliable, intuitive customer product with tight feedback loops between model, API, and UX.",
  inferredSkills: [
    {
      name: "React",
      score: 99,
      rationale: "Core UI architecture and reusable component systems.",
    },
    {
      name: "TypeScript",
      score: 92,
      rationale: "Safety and speed while shipping complex product surfaces.",
    },
    {
      name: "API integration",
      score: 91,
      rationale: "Bridge ML endpoints to product experiences.",
    },
    {
      name: "JavaScript",
      score: 81,
      rationale: "Production debugging and runtime behavior mastery.",
    },
    {
      name: "HTML/CSS",
      score: 78,
      rationale: "Pixel-accurate UX and responsive experience quality.",
    },
    {
      name: "State management",
      score: 78,
      rationale: "Handle async model flows and user states cleanly.",
    },
  ] as SkillSignal[],
  inferredCapabilities: [
    {
      name: "Frontend productization",
      score: 95,
      description:
        "Converts rough requirements into polished product UX that users trust.",
    },
    {
      name: "ML-to-product translation",
      score: 82,
      description:
        "Turns model outputs into understandable, user-facing workflows.",
    },
    {
      name: "User-facing technical execution",
      score: 81,
      description:
        "Ships high-quality interfaces under fast-moving startup constraints.",
    },
    {
      name: "Cross-functional implementation",
      score: 78,
      description: "Works fluidly across product, design, and ML constraints.",
    },
  ] as CapabilitySignal[],
  roleSignals: [
    "Strong API fluency with comfort debugging model edge cases on the client",
    "Evidence of shipping customer-facing surfaces, not just prototypes",
    "Ownership of design-system decisions and interaction quality",
    "Clear iteration loop with founders and users in open-ended product cycles",
  ],
  niceToHaves: [
    "Design systems",
    "Analytics instrumentation",
    "Next.js",
    "E2E testing",
  ],
};

export type CandidateCard = {
  id: string;
  name: string;
  headline: string;
  status: string;
  availability: string;
  quality: string;
  fitScore: string;
  confidence: string;
  summary: string;
  topSkills: string[];
  topCapabilities: string[];
  rationale: string;
  imageUrl: string;
};

export const topCandidate: CandidateCard = {
  id: "ray-yang",
  name: "Ray Yang",
  headline: "Frontend engineer translating ML output into product UX",
  status: "New",
  availability: "2-4 weeks",
  quality: "4.6 / 5",
  fitScore: "82%",
  confidence: "Medium confidence",
  summary:
    "Builds clean React interfaces that make complex model behavior understandable for end users.",
  topSkills: ["React", "TypeScript", "JavaScript", "HTML/CSS", "API integration"],
  topCapabilities: [
    "Frontend productization",
    "ML-to-product translation",
    "Cross-functional implementation",
  ],
  rationale:
    "Ray Yang aligns on React, TypeScript, API integration and demonstrates Frontend productization, ML-to-product translation. Needs validation on Component design.",
  imageUrl: "/ray-yang.svg",
};
