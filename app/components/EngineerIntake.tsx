"use client";

import { useState } from "react";

type EngineerFormValues = {
  fullName: string;
  email: string;
  profileLink: string;
  background: string;
};

const emptyForm: EngineerFormValues = {
  fullName: "",
  email: "",
  profileLink: "",
  background: "",
};

const sampleProfile: EngineerFormValues = {
  fullName: "Alex Rivera",
  email: "alex@builder.dev",
  profileLink: "https://github.com/alexrivera",
  background:
    "Built React + TypeScript product surfaces, shipped Python APIs, ran ML experiments, and owned deployment pipelines for startup products.",
};

const CANDIDATE_SUBMISSION_ROUTE = "/candidate-intake";

const DEFAULT_FOCUS = "Full-stack engineer shipping AI-powered product workflows";
const DEFAULT_AVAILABILITY = "2-4 weeks";
const DEFAULT_ROLES = "Founding engineer, full-stack AI product engineer";
const DEFAULT_STACK = "TypeScript, React, Node.js, SQL, Docker, API integrations";

function inferStack(background: string) {
  const normalized = background.toLowerCase();
  const skills = [
    { key: "typescript", label: "TypeScript" },
    { key: "react", label: "React" },
    { key: "node", label: "Node.js" },
    { key: "sql", label: "SQL" },
    { key: "docker", label: "Docker" },
    { key: "api", label: "API integrations" },
    { key: "python", label: "Python" },
  ]
    .filter((skill) => normalized.includes(skill.key))
    .map((skill) => skill.label);

  if (skills.length === 0) {
    return DEFAULT_STACK;
  }

  return skills.join(", ");
}

function parseProfileLinks(profileLink: string) {
  const normalized = profileLink.trim().toLowerCase();
  if (normalized.includes("linkedin.com")) {
    return { linkedin: profileLink, githubOrPortfolio: "" };
  }
  return { linkedin: "", githubOrPortfolio: profileLink };
}

function buildCandidateSubmissionUrl(values: EngineerFormValues) {
  const resolvedProfileLink = values.profileLink || sampleProfile.profileLink;
  const links = parseProfileLinks(resolvedProfileLink);
  const params = new URLSearchParams({
    submitted: "1",
    fullName: values.fullName || sampleProfile.fullName,
    email: values.email || sampleProfile.email,
    linkedin: links.linkedin,
    githubOrPortfolio: links.githubOrPortfolio,
    profileLink: resolvedProfileLink,
    background: values.background || sampleProfile.background,
    focus: DEFAULT_FOCUS,
    availability: DEFAULT_AVAILABILITY,
    roles: DEFAULT_ROLES,
    stack: inferStack(values.background || sampleProfile.background),
  });

  return `${CANDIDATE_SUBMISSION_ROUTE}?${params.toString()}`;
}

function redirectToCandidateSubmission(values: EngineerFormValues) {
  window.location.href = buildCandidateSubmissionUrl(values);
}

export function EngineerIntake() {
  const [values, setValues] = useState<EngineerFormValues>(emptyForm);

  const handleChange =
    (field: keyof EngineerFormValues) =>
    (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setValues((current) => ({ ...current, [field]: event.target.value }));
    };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    redirectToCandidateSubmission(values);
  };

  const useSample = () => {
    setValues(sampleProfile);
    redirectToCandidateSubmission(sampleProfile);
  };

  return (
    <div className="rounded-[2rem] border border-stroke/80 bg-surface p-6 shadow-[0_14px_36px_rgba(69,40,16,0.08)] sm:p-8">
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#7f5a3c]">
        Engineer Intake
      </p>
      <h2 className="mt-2 text-3xl text-foreground">
        Submit your background and get capability-aligned visibility
      </h2>
      <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted">
        Share your technical background and profile links.
      </p>

      <form className="mt-6 grid gap-4" onSubmit={handleSubmit}>
        <label className="grid gap-2 text-sm text-[#4f3b2a]">
          Full name
          <input
            type="text"
            required
            value={values.fullName}
            onChange={handleChange("fullName")}
            className="rounded-xl border border-[#d8c3aa] bg-[#fffdf8] px-3 py-2 outline-none transition focus:border-[#a87853]"
            placeholder="Jordan Lee"
          />
        </label>
        <label className="grid gap-2 text-sm text-[#4f3b2a]">
          Email
          <input
            type="email"
            required
            value={values.email}
            onChange={handleChange("email")}
            className="rounded-xl border border-[#d8c3aa] bg-[#fffdf8] px-3 py-2 outline-none transition focus:border-[#a87853]"
            placeholder="jordan@engineer.dev"
          />
        </label>
        <label className="grid gap-2 text-sm text-[#4f3b2a]">
          GitHub / profile link
          <input
            type="url"
            required
            value={values.profileLink}
            onChange={handleChange("profileLink")}
            className="rounded-xl border border-[#d8c3aa] bg-[#fffdf8] px-3 py-2 outline-none transition focus:border-[#a87853]"
            placeholder="https://github.com/username"
          />
        </label>
        <label className="grid gap-2 text-sm text-[#4f3b2a]">
          Background
          <textarea
            required
            rows={4}
            value={values.background}
            onChange={handleChange("background")}
            className="rounded-xl border border-[#d8c3aa] bg-[#fffdf8] px-3 py-2 outline-none transition focus:border-[#a87853]"
            placeholder="Summarize what you have built and outcomes."
          />
        </label>
        <div className="flex flex-wrap gap-3 pt-2">
          <button
            type="submit"
            className="rounded-full bg-[#4f321f] px-5 py-2.5 text-sm font-semibold text-[#fff4e4] transition hover:bg-[#66442c]"
          >
            Submit
          </button>
          <button
            type="button"
            onClick={useSample}
            className="rounded-full border border-[#8f6848] px-5 py-2.5 text-sm font-semibold text-[#5b3a25] transition hover:bg-[#f4e5d1]"
          >
            Use sample profile
          </button>
        </div>
      </form>
    </div>
  );
}
