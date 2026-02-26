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
    name: "Alex Pokras",
    line1: "Building genproof. Former AI researcher @ MIT and YC founder.",
    line2: "Now generating mathematical proofs guaranteeing 100% code correctness with formal verification.",
  },
  {
    name: "Noah / Chinmay",
    line1: "Building CompLabs. Cog Sci & CS @ Harvard / Engineering @ Brown.",
    line2: "Now teaching AI to understand physics and 3D spatial fields to accelerate simulation and autonomously optimize engineering design.",
  },
  {
    name: "Ash",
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

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Mono:wght@300;400;500&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        body {
          background: #fafaf8;
          color: #1a1a1e;
          font-family: 'DM Mono', monospace;
          font-weight: 300;
          min-height: 100vh;
        }

        .page {
          min-height: 100vh;
          max-width: 1240px;
          margin: 0 auto;
          padding: 80px 56px 100px;
        }

        /* ── HEADER ── */
        .header {
          margin-bottom: 56px;
          padding-bottom: 44px;
          border-bottom: 1px solid #e8e5e0;
        }

        .eyebrow {
          font-size: 11px;
          font-weight: 500;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: #aeaba5;
          margin-bottom: 20px;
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
          color: #8a7a60;
        }

        .subtitle {
          font-size: 14px;
          color: #7a7874;
          line-height: 1.7;
        }

        /* ── TWO-COLUMN BODY ── */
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
        .field { margin-bottom: 24px; }

        label {
          display: block;
          font-size: 11px;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: #6a6864;
          font-weight: 500;
          margin-bottom: 8px;
        }

        label .req { color: #b08060; margin-left: 2px; }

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
          height: 38px;
          line-height: 38px;
          border-radius: 5px;
          outline: none;
          transition: border-color 0.15s ease, box-shadow 0.15s ease;
          appearance: none;
          -webkit-appearance: none;
        }

        input::placeholder { color: #ccc8c2; }

        input:focus, select:focus {
          border-color: #a09888;
          box-shadow: 0 0 0 3px rgba(160,152,136,0.08);
        }

        select {
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='6' viewBox='0 0 10 6'%3E%3Cpath d='M1 1l4 4 4-4' stroke='%23a09888' stroke-width='1.5' fill='none' stroke-linecap='round'/%3E%3C/svg%3E");
          background-repeat: no-repeat;
          background-position: right 13px center;
          background-color: #ffffff;
          padding-right: 40px;
          cursor: pointer;
        }

        select option { background: #fff; color: #111114; }

        .divider {
          height: 1px;
          background: #e8e5e0;
          margin: 32px 0;
        }

        .submit-btn {
          width: 100%;
          height: 38px;
          border: none;
          border-radius: 5px;
          font-family: 'DM Mono', monospace;
          font-size: 11.5px;
          font-weight: 500;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          cursor: pointer;
          transition: all 0.15s ease;
        }

        .submit-btn.active { background: #111114; color: #fafaf8; }
        .submit-btn.active:hover { background: #2a2a30; }
        .submit-btn.disabled {
          background: #eeecea;
          color: #c0bdb8;
          cursor: not-allowed;
        }

        /* ── SUCCESS ── */
        .success { padding: 80px 0; }
        .success-mark {
          font-family: 'DM Serif Display', serif;
          font-size: 44px;
          color: #a09070;
          margin-bottom: 22px;
        }
        .success h2 {
          font-family: 'DM Serif Display', serif;
          font-size: 30px;
          font-weight: 400;
          color: #111114;
          margin-bottom: 12px;
        }
        .success p { font-size: 14px; color: #7a7874; }

        /* ── SIDEBAR ── */
        .sidebar {
          position: sticky;
          top: 80px;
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
          border: 1px solid #e8e5e0;
          border-radius: 5px;
          padding: 20px 22px;
          margin-bottom: 10px;
          transition: border-color 0.15s ease, box-shadow 0.15s ease;
        }

        .founder-card:hover {
          border-color: #ccc9c2;
          box-shadow: 0 2px 12px rgba(0,0,0,0.04);
        }

        .founder-name {
          font-size: 13px;
          font-weight: 500;
          color: #111114;
          margin-bottom: 10px;
          letter-spacing: 0.01em;
        }

        .card-rule {
          width: 18px;
          height: 1px;
          background: #e8e5e0;
          margin-bottom: 10px;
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
      `}</style>

      <div className="page">
        {/* ── HEADER ── */}
        <div className="header">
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
                <h2>You're in.</h2>
                <p>We review submissions on a rolling basis and reach out as soon as there’s a strong fit.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div className="field">
                  <label>Full Name <span className="req">*</span></label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => handleInputChange("name", e.target.value)}
                    placeholder="Your full name"
                  />
                </div>

                <div className="field">
                  <label>Email <span className="req">*</span></label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleInputChange("email", e.target.value)}
                    placeholder="your@email.com"
                  />
                </div>

                <div className="field">
                  <label>LinkedIn <span className="req">*</span></label>
                  <input
                    type="url"
                    value={formData.linkedin}
                    onChange={(e) => handleInputChange("linkedin", e.target.value)}
                    placeholder="linkedin.com/in/username"
                  />
                </div>

                <div className="field">
                  <label>
                    GitHub / Portfolio
                    <span className="opt">optional, but founders will look</span>
                  </label>
                  <input
                    type="url"
                    value={formData.github}
                    onChange={(e) => handleInputChange("github", e.target.value)}
                    placeholder="github.com/username"
                  />
                </div>

                <div className="field">
                  <label>Primary Focus <span className="req">*</span></label>
                  <select
                    value={formData.primaryFocus}
                    onChange={(e) => handleInputChange("primaryFocus", e.target.value)}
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
                  Submit
                </button>
              </form>
            )}
          </div>

          {/* SIDEBAR */}
          <aside className="sidebar">
            <p className="sidebar-label">Teams in the network</p>
            {founders.map((f) => (
              <div className="founder-card" key={f.name}>
                <p className="founder-name">{f.name}</p>
                <div className="card-rule" />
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
