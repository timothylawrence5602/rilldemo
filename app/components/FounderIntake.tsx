"use client";

import { useState } from "react";

type IntakeFormValues = {
  companyName: string;
  email: string;
  talentRequest: string;
  notes: string;
};

const emptyForm: IntakeFormValues = {
  companyName: "",
  email: "",
  talentRequest: "",
  notes: "",
};

const sampleTemplate: IntakeFormValues = {
  companyName: "Northlight Labs",
  email: "avery@northlight.ai",
  talentRequest:
    "We need a frontend engineer to help us turn our backend ML system into a usable product for customers.",
  notes:
    "Comfort with open-ended early-stage scope and async collaboration is a plus.",
};

const DEFAULT_DASHBOARD_FIELDS = {
  persona: "founder",
  stage: "Seed",
  description:
    "We build AI copilots for operations teams that need reliable decision support under strict time constraints.",
  building:
    "A workflow layer that turns our backend ranking model into a customer-facing workspace with collaborative review.",
  project:
    "Ship a production-ready frontend layer on top of our model APIs in the next 6 weeks.",
  urgency: "Immediate",
  role: "frontend-ml-productization",
};

function titleFromEmail(email: string) {
  const localPart = email.split("@")[0] ?? "Founder";
  return localPart
    .split(/[._-]/g)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

function founderDashboardUrl(values: IntakeFormValues) {
  const params = new URLSearchParams({
    persona: DEFAULT_DASHBOARD_FIELDS.persona,
    company: values.companyName || sampleTemplate.companyName,
    founder: titleFromEmail(values.email || sampleTemplate.email),
    email: values.email || sampleTemplate.email,
    stage: DEFAULT_DASHBOARD_FIELDS.stage,
    description: DEFAULT_DASHBOARD_FIELDS.description,
    building: DEFAULT_DASHBOARD_FIELDS.building,
    request: values.talentRequest || sampleTemplate.talentRequest,
    project: DEFAULT_DASHBOARD_FIELDS.project,
    urgency: DEFAULT_DASHBOARD_FIELDS.urgency,
    notes: values.notes || sampleTemplate.notes,
    role: DEFAULT_DASHBOARD_FIELDS.role,
  });

  return `/dashboard?${params.toString()}`;
}

function redirectToFounderDashboard(values: IntakeFormValues) {
  window.location.href = founderDashboardUrl(values);
}

export function FounderIntake() {
  const [formValues, setFormValues] = useState<IntakeFormValues>(emptyForm);

  const handleInputChange =
    (field: keyof IntakeFormValues) =>
    (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setFormValues((current) => ({ ...current, [field]: event.target.value }));
    };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    redirectToFounderDashboard(formValues);
  };

  const submitSampleRequest = () => {
    setFormValues(sampleTemplate);
    redirectToFounderDashboard(sampleTemplate);
  };

  return (
    <div className="rounded-[2rem] border border-stroke/80 bg-surface p-6 shadow-[0_14px_36px_rgba(69,40,16,0.08)] sm:p-8">
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#7f5a3c]">
        Founder Intake
      </p>
      <h2 className="mt-2 text-3xl text-foreground">
        Submit a high-level request and let Rill translate it
      </h2>
      <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted">
        Keep it simple. Share your company, your request, and any optional context.
      </p>

      <form className="mt-6 grid gap-4" onSubmit={handleSubmit}>
        <label className="grid gap-2 text-sm text-[#4f3b2a]">
          Company name
          <input
            type="text"
            value={formValues.companyName}
            onChange={handleInputChange("companyName")}
            required
            className="rounded-xl border border-[#d8c3aa] bg-[#fffdf8] px-3 py-2 outline-none transition focus:border-[#a87853]"
            placeholder="Northlight Labs"
          />
        </label>
        <label className="grid gap-2 text-sm text-[#4f3b2a]">
          Email
          <input
            type="email"
            value={formValues.email}
            onChange={handleInputChange("email")}
            required
            className="rounded-xl border border-[#d8c3aa] bg-[#fffdf8] px-3 py-2 outline-none transition focus:border-[#a87853]"
            placeholder="founder@company.com"
          />
        </label>
        <label className="grid gap-2 text-sm text-[#4f3b2a]">
          Talent request (high-level)
          <textarea
            value={formValues.talentRequest}
            onChange={handleInputChange("talentRequest")}
            required
            rows={4}
            className="rounded-xl border border-[#d8c3aa] bg-[#fffdf8] px-3 py-2 outline-none transition focus:border-[#a87853]"
            placeholder="We need a frontend engineer to help productize our backend ML system."
          />
        </label>
        <label className="grid gap-2 text-sm text-[#4f3b2a]">
          Optional notes
          <textarea
            value={formValues.notes}
            onChange={handleInputChange("notes")}
            rows={3}
            className="rounded-xl border border-[#d8c3aa] bg-[#fffdf8] px-3 py-2 outline-none transition focus:border-[#a87853]"
            placeholder="Any context on urgency or collaboration style."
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
            onClick={submitSampleRequest}
            className="rounded-full border border-[#8f6848] px-5 py-2.5 text-sm font-semibold text-[#5b3a25] transition hover:bg-[#f4e5d1]"
          >
            Use sample request
          </button>
        </div>
      </form>
    </div>
  );
}
