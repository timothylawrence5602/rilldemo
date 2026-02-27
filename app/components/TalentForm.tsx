"use client";

import { useState, useEffect, useRef } from "react";

interface TalentFormData {
  name: string;
  email: string;
  linkedin: string;
  github: string;
  primaryFocus: string;
}

const founders = [
  {
    name: "Alex Pokras",
    tag: "Formal Verification",
    line1: "Building genproof. Former AI researcher @ MIT and YC founder.",
    line2: "Now generating mathematical proofs guaranteeing 100% code correctness with formal verification.",
  },
  {
    name: "Noah / Chinmay",
    tag: "3D Simulation",
    line1: "Building CompLabs. Cog Sci & CS @ Harvard / Engineering @ Brown.",
    line2: "Now teaching AI to understand physics and 3D spatial fields to accelerate simulation and autonomously optimize engineering design.",
  },
  {
    name: "Ash",
    tag: "Custom LLMs",
    line1: "Building Aquin Labs. The Residency.",
    line2: "Now making it easy to build and customize your own LLMs.",
  },
];

export default function TalentForm() {
  const [formData, setFormData] = useState<TalentFormData>({
    name: "",
    email: "",
    linkedin: "",
    github: "",
    primaryFocus: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [activeCard, setActiveCard] = useState<number | null>(null);
  const [focusedField, setFocusedField] = useState<string | null>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const pageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);
    const handleMouseMove = (e: MouseEvent) => {
      if (!pageRef.current) return;
      const rect = pageRef.current.getBoundingClientRect();
      setMousePos({
        x: ((e.clientX - rect.left) / rect.width) * 100,
        y: ((e.clientY - rect.top) / rect.height) * 100,
      });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const handleInputChange = (field: keyof TalentFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const canSubmit = () =>
    formData.name.trim() &&
    formData.email.trim() &&
    formData.linkedin.trim() &&
    formData.primaryFocus !== "";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await fetch("/api/talent", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (response.ok) {
        setSubmitted(true);
      } else {
        alert("Something went wrong. Please try again.");
      }
    } catch (error) {
      console.error("Submission error:", error);
      alert("Something went wrong. Please try again.");
    }
  };

  const fieldCount = [formData.name, formData.email, formData.linkedin, formData.primaryFocus].filter(Boolean).length;
  const progress = (fieldCount / 4) * 100;

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Mono:wght@300;400;500&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        :root {
          --sand: #fafaf8;
          --ink: #111114;
          --muted: #7a7874;
          --faint: #e8e5e0;
          --warm: #8a7a60;
          --accent: #b08060;
        }

        body {
          background: var(--sand);
          color: var(--ink);
          font-family: 'DM Mono', monospace;
          font-weight: 300;
          min-height: 100vh;
        }

        /* ── PAGE ── */
        .page {
          min-height: 100vh;
          max-width: 1240px;
          margin: 0 auto;
          padding: 80px 56px 100px;
          position: relative;
          overflow: hidden;
        }

        /* Ambient gradient that follows mouse */
        .ambient {
          position: fixed;
          top: 0; left: 0;
          width: 100vw; height: 100vh;
          pointer-events: none;
          z-index: 0;
          background: radial-gradient(
            600px circle at var(--mx, 50%) var(--my, 30%),
            rgba(176,128,96,0.055) 0%,
            transparent 70%
          );
          transition: background 0.4s ease;
        }

        .page > * { position: relative; z-index: 1; }

        /* ── HEADER ── */
        .header {
          margin-bottom: 56px;
          padding-bottom: 44px;
          border-bottom: 1px solid var(--faint);
          opacity: 0;
          transform: translateY(12px);
          animation: fadeUp 0.6s ease 0.05s forwards;
        }

        .eyebrow {
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 11px;
          font-weight: 500;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: #aeaba5;
          margin-bottom: 20px;
        }

        .eyebrow-dot {
          width: 5px; height: 5px;
          border-radius: 50%;
          background: #c8b89a;
          animation: pulse 3s ease-in-out infinite;
        }

        @keyframes pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.4; transform: scale(0.7); }
        }

        h1 {
          font-family: 'DM Serif Display', serif;
          font-size: clamp(36px, 4.5vw, 52px);
          font-weight: 400;
          line-height: 1.08;
          color: #111114;
          margin-bottom: 18px;
          letter-spacing: -0.01em;
        }

        h1 em {
          font-style: italic;
          color: var(--warm);
          position: relative;
        }

        h1 em::after {
          content: '';
          position: absolute;
          bottom: -2px; left: 0; right: 0;
          height: 1px;
          background: linear-gradient(90deg, var(--warm), transparent);
        }

        .subtitle {
          font-size: 14px;
          color: var(--muted);
          line-height: 1.7;
        }

        /* ── BODY GRID ── */
        .body-grid {
          display: grid;
          grid-template-columns: 1fr 280px;
          gap: 64px;
          align-items: start;
        }

        @media (max-width: 720px) {
          .body-grid { grid-template-columns: 1fr; }
          .sidebar { display: none; }
          .page { padding: 48px 24px 72px; }
        }

        /* ── FORM ── */
        .form-wrap {
          opacity: 0;
          animation: fadeUp 0.5s ease 0.2s forwards;
        }

        .field {
          margin-bottom: 22px;
          position: relative;
        }

        label {
          display: block;
          font-size: 11px;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: #6a6864;
          font-weight: 500;
          margin-bottom: 8px;
          transition: color 0.2s ease;
        }

        .field.focused label { color: var(--warm); }

        
        .form-section-label {
          font-size: 11px;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: #c0bdb8;
          font-weight: 500;
          margin-bottom: 20px;
          }

        label .req { color: var(--accent); margin-left: 2px; }

        label .opt {
          font-size: 10.5px;
          letter-spacing: 0.03em;
          text-transform: none;
          color: #b8b5b0;
          margin-left: 8px;
          font-weight: 300;
        }

        input, select {
          width: 100%;
          background: #ffffff;
          border: 1px solid #dedad4;
          color: #111114;
          font-family: 'DM Mono', monospace;
          font-size: 14px;
          font-weight: 300;
          padding: 0 13px;
          height: 40px;
          border-radius: 5px;
          outline: none;
          transition: border-color 0.2s ease, box-shadow 0.2s ease, transform 0.15s ease;
          appearance: none;
          -webkit-appearance: none;
        }

        input::placeholder { color: #ccc8c2; }

        input:focus, select:focus {
          border-color: #a09888;
          box-shadow: 0 0 0 3px rgba(160,152,136,0.1), 0 1px 4px rgba(0,0,0,0.04);
        }
        

        /* subtle "lift" when filled */
        input:not(:placeholder-shown) {
          background: #fefefe;
        }

        select {
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='6' viewBox='0 0 10 6'%3E%3Cpath d='M1 1l4 4 4-4' stroke='%23a09888' stroke-width='1.5' fill='none' stroke-linecap='round'/%3E%3C/svg%3E");
          background-repeat: no-repeat;
          background-position: right 13px center;
          background-color: #ffffff;
          padding-right: 40px;
          cursor: pointer;
          line-height: 40px;
        }

        select option { background: #fff; color: #111114; }

        /* checkmark for filled fields */
        .field-check {
          position: absolute;
          right: 14px;
          top: 36px;
          width: 14px; height: 14px;
          opacity: 0;
          transform: scale(0.6);
          transition: opacity 0.2s ease, transform 0.25s cubic-bezier(0.34, 1.56, 0.64, 1);
          color: #a09070;
          pointer-events: none;
        }

        .field-check.visible {
          opacity: 1;
          transform: scale(1);
        }

        /* shift check for text inputs that don't have custom dropdown arrow */
        .field-check.for-input { right: 14px; }

        .divider {
          height: 1px;
          background: var(--faint);
          margin: 32px 0;
        }

        /* ── SUBMIT ── */
        .submit-btn {
          width: 100%;
          height: 40px;
          border: none;
          border-radius: 5px;
          font-family: 'DM Mono', monospace;
          font-size: 11.5px;
          font-weight: 500;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          cursor: pointer;
          transition: all 0.2s ease;
          position: relative;
          overflow: hidden;
        }

        .submit-btn::after {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.06), transparent);
          transform: translateX(-100%);
          transition: transform 0s;
        }

        .submit-btn.active { background: #111114; color: #fafaf8; }

        .submit-btn.active:hover {
          background: #1e1e24;
          box-shadow: 0 2px 12px rgba(0,0,0,0.15);
          transform: translateY(-1px);
        }

        .submit-btn.active:hover::after {
          transform: translateX(100%);
          transition: transform 0.6s ease;
        }

        .submit-btn.active:active { transform: translateY(0); box-shadow: none; }

        .submit-btn.disabled {
          background: #eeecea;
          color: #c0bdb8;
          cursor: not-allowed;
        }

        /* ── SUCCESS ── */
        .success {
          padding: 60px 0;
          opacity: 0;
          animation: fadeUp 0.6s ease 0.05s forwards;
        }

        .success-mark {
          font-size: 36px;
          color: #a09070;
          margin-bottom: 22px;
          display: inline-block;
          animation: spin 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
        }

        @keyframes spin {
          from { transform: rotate(-90deg) scale(0); opacity: 0; }
          to { transform: rotate(0deg) scale(1); opacity: 1; }
        }

        .success h2 {
          font-family: 'DM Serif Display', serif;
          font-size: 30px;
          font-weight: 400;
          color: #111114;
          margin-bottom: 12px;
        }

        .success p { font-size: 14px; color: var(--muted); }

        /* ── SIDEBAR ── */
        .sidebar {
          position: sticky;
          top: 80px;
          opacity: 0;
          animation: fadeUp 0.6s ease 0.4s forwards;
        }

        .sidebar-label {
          font-size: 11px;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: #c0bdb8;
          font-weight: 500;
          margin-bottom: 16px;
        }

        .founder-card {
          background: #ffffff;
          border: 1px solid var(--faint);
          border-radius: 5px;
          padding: 18px 20px;
          margin-bottom: 10px;
          transition: border-color 0.2s ease, box-shadow 0.2s ease, transform 0.2s ease;
          cursor: default;
          position: relative;
          overflow: hidden;
        }

        .founder-card:hover {
          border-color: #ccc9c2;
          box-shadow: 0 4px 16px rgba(0,0,0,0.05);
        }

        .founder-card-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 10px;
        }

        .founder-name {
          font-size: 13px;
          font-weight: 500;
          color: #111114;
          letter-spacing: 0.01em;
        }

        .founder-tag {
          font-size: 10px;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: #9a8a72;
          background: #f4f0ea;
          border: 1px solid #e0d9d0;
          padding: 3px 8px;
          border-radius: 4px;
          font-weight: 500;
          white-space: nowrap;
          flex-shrink: 0;
          line-height: 1.4;
        }



        .founder-line1 {
          font-size: 12px;
          color: #6a6864;
          line-height: 1.65;
          font-weight: 300;
          margin-bottom: 6px;
        }

        .founder-line2 {
          font-size: 12px;
          color: #a0a09a;
          line-height: 1.65;
          font-weight: 300;
          font-style: italic;
          font-family: 'DM Serif Display', serif;
        }

        /* ── ANIMATIONS ── */
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(14px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      {/* Ambient gradient */}
      <div
        className="ambient"
        style={{ "--mx": `${mousePos.x}%`, "--my": `${mousePos.y}%` } as React.CSSProperties}
      />

      <div className="page" ref={pageRef}>
        {/* ── HEADER ── */}
        <div className="header">
          <div className="eyebrow">
            <span className="eyebrow-dot" />
            Talent Market
          </div>
          <h1>Engineers who <em>ship</em></h1>
          <p className="subtitle">
            We match technical builders with early-stage founders working on hard problems.
          </p>
        </div>

        {/* ── BODY ── */}
        <div className="body-grid">
          {/* FORM */}
          <div>
            {submitted ? (
              <div className="success">
                <div className="success-mark">✦</div>
                <h2>You're live.</h2>
                <p>You’re now live in the Rill market.
                  <br />
                  Founders can request intros.
                  <br />
                    We’ll notify you when there’s a match.</p>
              </div>
            ) : (
              <>
                <p className="form-section-label">Create your profile</p>
                <form onSubmit={handleSubmit} className="form-wrap">
                  {/* Name */}
                  <div className={`field ${focusedField === "name" ? "focused" : ""}`}>
                    <label>Full Name <span className="req">*</span></label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => handleInputChange("name", e.target.value)}
                      onFocus={() => setFocusedField("name")}
                      onBlur={() => setFocusedField(null)}
                      placeholder="Your full name"
                    />
                    <svg className={`field-check for-input ${formData.name.trim() ? "visible" : ""}`} viewBox="0 0 14 14" fill="none">
                      <path d="M2.5 7L5.5 10L11.5 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>

                  {/* Email */}
                  <div className={`field ${focusedField === "email" ? "focused" : ""}`}>
                    <label>Email <span className="req">*</span></label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleInputChange("email", e.target.value)}
                      onFocus={() => setFocusedField("email")}
                      onBlur={() => setFocusedField(null)}
                      placeholder="your@email.com"
                    />
                    <svg className={`field-check for-input ${formData.email.trim() ? "visible" : ""}`} viewBox="0 0 14 14" fill="none">
                      <path d="M2.5 7L5.5 10L11.5 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>

                  {/* LinkedIn */}
                  <div className={`field ${focusedField === "linkedin" ? "focused" : ""}`}>
                    <label>LinkedIn <span className="req">*</span></label>
                    <input
                      type="url"
                      value={formData.linkedin}
                      onChange={(e) => handleInputChange("linkedin", e.target.value)}
                      onFocus={() => setFocusedField("linkedin")}
                      onBlur={() => setFocusedField(null)}
                      placeholder="linkedin.com/in/username"
                    />
                    <svg className={`field-check for-input ${formData.linkedin.trim() ? "visible" : ""}`} viewBox="0 0 14 14" fill="none">
                      <path d="M2.5 7L5.5 10L11.5 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>

                  {/* GitHub */}
                  <div className={`field ${focusedField === "github" ? "focused" : ""}`}>
                    <label>
                      GitHub / Portfolio
                      <span className="opt">optional, but founders will look</span>
                    </label>
                    <input
                      type="url"
                      value={formData.github}
                      onChange={(e) => handleInputChange("github", e.target.value)}
                      onFocus={() => setFocusedField("github")}
                      onBlur={() => setFocusedField(null)}
                      placeholder="github.com/username"
                    />
                  </div>

                  {/* Primary Focus */}
                  <div className={`field ${focusedField === "focus" ? "focused" : ""}`}>
                    <label>Primary Focus <span className="req">*</span></label>
                    <select
                      value={formData.primaryFocus}
                      onChange={(e) => handleInputChange("primaryFocus", e.target.value)}
                      onFocus={() => setFocusedField("focus")}
                      onBlur={() => setFocusedField(null)}
                    >
                      <option value="">Select your primary focus</option>
                      <option value="Backend">Backend</option>
                      <option value="Frontend">Frontend</option>
                      <option value="Full-stack">Full-stack</option>
                      <option value="AI / ML">AI / ML</option>
                      <option value="Systems">Systems</option>
                      <option value="Other engineering">Other engineering</option>
                    </select>
                  </div>

                  <div className="divider" />

                  <button
                    type="submit"
                    disabled={!canSubmit()}
                    className={`submit-btn ${canSubmit() ? "active" : "disabled"}`}
                  >
                    {canSubmit() ? "Go Live on Rill →" : "Go Live on Rill"}
                  </button>
                </form>
              </>
            )}
          </div>

          {/* SIDEBAR */}
          <aside className="sidebar">
            <p className="sidebar-label">Teams hiring through Rill</p>
            {founders.map((f, i) => (
              <div
                className="founder-card"
                key={f.name}
                style={{ animationDelay: `${0.5 + i * 0.08}s` }}
                onMouseEnter={() => setActiveCard(i)}
                onMouseLeave={() => setActiveCard(null)}
              >
                <div className="founder-card-top">
                  <p className="founder-name">{f.name}</p>
                  <span className="founder-tag">{f.tag}</span>
                </div>

                <p className="founder-line1">{f.line1}</p>
                <p className="founder-line2">{f.line2}</p>
              </div>
            ))}
          </aside>
        </div>
      </div>
    </>
  );
}
