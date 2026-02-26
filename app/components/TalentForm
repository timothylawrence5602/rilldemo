"use client";

import { useState } from "react";

interface TalentFormData {
  name: string;
  email: string;
  linkedin: string;
  github: string;
  primaryFocus: string;
}

const founders = [
  {
    num: "01",
    tag: "Formal Verification",
    name: "Alex Pokras",
    company: "genproof",
    background: "AI researcher @ MIT. YC founder.",
    now: "Mathematical proofs guaranteeing 100% code correctness via formal verification.",
  },
  {
    num: "02",
    tag: "Physics AI",
    name: "Noah Evers & Chinmay Shrivastava",
    company: "CompLabs",
    background: "Cog Sci & CS @ Harvard. Engineering @ Brown.",
    now: "Teaching AI to understand physics and 3D spatial fields. Simulation acceleration and autonomous engineering design.",
  },
  {
    num: "03",
    tag: "LLM Tooling",
    name: "Ash",
    company: "Aquin Labs · The Residency",
    background: "",
    now: "Lets you vibe-code your own LLMs.",
  },
];

function Field({
  label,
  note,
  children,
}: {
  label: string;
  note?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="mb-8">
      <label className="flex items-baseline gap-2 text-[10px] font-medium tracking-[.14em] uppercase text-[#383538] mb-3">
        {label}
        {note && (
          <span className="text-[10.5px] text-[#252525] font-light normal-case tracking-normal italic">
            {note}
          </span>
        )}
      </label>
      <div className="relative group">
        {children}
        {/* animated focus underline */}
        <span className="absolute bottom-0 left-0 h-px w-0 bg-[#666] transition-all duration-[250ms] ease-[cubic-bezier(.4,0,.2,1)] group-focus-within:w-full" />
      </div>
    </div>
  );
}

const inputClass =
  "w-full py-2.5 bg-transparent border-0 border-b border-[#1d1b1f] font-light text-[13.5px] text-[#cbc9ce] placeholder-[#242224] outline-none transition-colors duration-200 focus:border-[#484448] rounded-none appearance-none";

export default function TalentForm() {
  const [formData, setFormData] = useState<TalentFormData>({
    name: "",
    email: "",
    linkedin: "",
    github: "",
    primaryFocus: "",
  });

  const set = (field: keyof TalentFormData) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setFormData((p) => ({ ...p, [field]: e.target.value }));

  const canSubmit =
    formData.name.trim() && formData.email.trim() && formData.linkedin.trim() && formData.primaryFocus;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/talent", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (res.ok) alert("Thanks! We'll be in touch.");
      else alert("Something went wrong. Please try again.");
    } catch {
      alert("Something went wrong. Please try again.");
    }
  };

  return (
    <div
      className="relative min-h-screen bg-[#111012] antialiased"
      style={{ fontFamily: "'Inter', sans-serif", color: "#888" }}
    >
      {/* grain texture */}
      <div
        className="pointer-events-none fixed inset-0 z-0 opacity-[.032]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='300' height='300' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E")`,
        }}
      />

      <div className="relative z-10 max-w-[960px] mx-auto px-12 py-20 pb-24">

        {/* Top bar */}
        <div className="flex items-center justify-between mb-20 pb-6 border-b border-[#1c1b1e]">
          <span className="text-[11px] font-medium tracking-[.14em] uppercase text-[#333]">
            Engineers Who Ship
          </span>
          <span className="text-[11px] font-light text-[#2e2e2e]">Cohort — Spring 2025</span>
        </div>

        <div className="flex flex-col lg:flex-row gap-22 items-start" style={{ gap: "88px" }}>

          {/* Form */}
          <div className="flex-1 min-w-0">
            <div className="mb-14">
              <h1
                className="text-[48px] text-[#eae8ed] italic font-normal leading-[1.0] tracking-[-0.025em] mb-4"
                style={{ fontFamily: "'DM Serif Display', Georgia, serif" }}
              >
                Apply for an intro.
              </h1>
              <p className="text-[13px] text-[#484648] font-light leading-[1.7] max-w-[340px] italic">
                We match engineers with early-stage founders working on hard problems. If there's a fit, we make the introduction.
              </p>
            </div>

            <form onSubmit={handleSubmit}>
              <Field label="Full Name">
                <input type="text" value={formData.name} onChange={set("name")} className={inputClass} placeholder="Your name" />
              </Field>
              <Field label="Email">
                <input type="email" value={formData.email} onChange={set("email")} className={inputClass} placeholder="you@university.edu" />
              </Field>
              <Field label="LinkedIn">
                <input type="url" value={formData.linkedin} onChange={set("linkedin")} className={inputClass} placeholder="linkedin.com/in/username" />
              </Field>
              <Field label="GitHub / Portfolio" note="optional">
                <input type="url" value={formData.github} onChange={set("github")} className={inputClass} placeholder="github.com/username" />
              </Field>
              <Field label="Primary Focus">
                <select value={formData.primaryFocus} onChange={set("primaryFocus")} className={inputClass + " cursor-pointer"}
                  style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='8' height='5' viewBox='0 0 8 5'%3E%3Cpath fill='%23333' d='M0 0l4 5 4-5z'/%3E%3C/svg%3E")`,
                    backgroundRepeat: "no-repeat",
                    backgroundPosition: "right 2px center",
                    paddingRight: "18px",
                  }}
                >
                  <option value="">Select</option>
                  <option value="Backend">Backend</option>
                  <option value="Frontend">Frontend</option>
                  <option value="Full-stack">Full-stack</option>
                  <option value="AI / ML">AI / ML</option>
                  <option value="Systems">Systems</option>
                  <option value="Other engineering">Other engineering</option>
                </select>
              </Field>

              <div className="mt-12 pt-8 border-t border-[#1c1b1e]">
                <button
                  type="submit"
                  disabled={!canSubmit}
                  className={`w-full py-3.5 px-4 border rounded-[3px] text-[10.5px] font-medium tracking-[.14em] uppercase transition-all duration-200 ${
                    canSubmit
                      ? "border-[#3e3c40] text-[#cbc9ce] hover:bg-[#eae8ed] hover:border-[#eae8ed] hover:text-[#111012] cursor-pointer"
                      : "border-[#1e1e1e] text-[#282628] cursor-not-allowed"
                  }`}
                >
                  Submit application
                </button>
              </div>
            </form>
          </div>

          {/* Side Panel */}
          <div className="w-full lg:w-[256px] flex-shrink-0 lg:sticky lg:top-20">
            <p className="text-[10px] font-medium tracking-[.14em] uppercase text-[#2c2a2e] mb-9">
              Current founders
            </p>

            {founders.map((f, i) => (
              <div
                key={f.name}
                className={`relative pb-8 mb-8 ${i < founders.length - 1 ? "border-b border-[#181618]" : "pb-0 mb-0"}`}
              >
                <span className="absolute top-0.5 right-0 text-[10px] text-[#222] font-light tabular-nums tracking-[.04em]">
                  {f.num}
                </span>

                <p className="text-[9.5px] font-medium tracking-[.13em] uppercase text-[#2e2c30] mb-3">
                  {f.tag}
                </p>
                <p
                  className="text-[19px] text-[#cac8cd] italic font-normal leading-snug mb-1"
                  style={{ fontFamily: "'DM Serif Display', Georgia, serif" }}
                >
                  {f.name}
                </p>
                <p className="text-[11px] text-[#302e32] mb-3.5 tracking-[.01em]">{f.company}</p>
                {f.background && (
                  <p className="text-[11.5px] text-[#363436] font-light leading-[1.65] mb-2">
                    {f.background}
                  </p>
                )}
                <p className="text-[12px] text-[#5e5c60] font-light leading-[1.7]">
                  <span className="text-[#888] font-normal">Now —</span> {f.now}
                </p>
              </div>
            ))}

            <p className="text-[11px] text-[#252325] font-light leading-[1.75] mt-9 italic">
              Real intros. We'll reach out<br />if there's a fit.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
