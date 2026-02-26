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
    company: "genproof",
    bio: "Former AI researcher @ MIT and YC founder. Now generating mathematical proofs guaranteeing 100% code correctness with formal verification.",
  },
  {
    name: "Noah Evers / Chinmay Shrivastava",
    company: "CompLabs",
    bio: "Cognitive Science & CS @ Harvard / Engineering @ Brown. Now teaching AI to understand physics and 3D spatial fields to accelerate simulation and autonomously optimize engineering design.",
  },
  {
    name: "Ash",
    company: "Aquin Labs",
    bio: "The Residency. Now lets you vibe-code your own LLMs.",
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
          max-width: 1080px;
          margin: 0 auto;
          padding: 72px 48px 96px;
        }

        /* ── HEADER ── */
        .header {
          margin-bottom: 52px;
          padding-bottom: 40px;
          border-bottom: 1px solid #e8e5e0;
        }

        .eyebrow {
          font-size: 10px;
          font-weight: 500;
          letter-spacing: 0.22em;
          text-transform: uppercase;
          color: #aeaba5;
          margin-bottom: 18px;
        }

        h1 {
          font-family: 'DM Serif Display', serif;
          font-size: clamp(32px, 4.5vw, 46px);
          font-weight: 400;
          line-height: 1.1;
          color: #111114;
          margin-bottom: 14px;
          letter-spacing: -0.01em;
        }

        h1 em {
          font-style: italic;
          color: #8a7a60;
        }

        .subtitle {
          font-size: 12.5px;
          color: #9a9894;
          line-height: 1.7;
        }

        /* ── TWO-COLUMN BODY ── */
        .body-grid {
          display: grid;
          grid-template-columns: 1fr 300px;
          gap: 48px;
          align-items: start;
        }

        @media (max-width: 780px) {
          .body-grid { grid-template-columns: 1fr; }
          .sidebar { display: none; }
          .page { padding: 48px 24px 72px; }
        }

        /* ── FORM ── */
        .field { margin-bottom: 24px; }

        label {
          display: block;
          font-size: 10px;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: #8a8784;
          font-weight: 500;
          margin-bottom: 8px;
        }

        label .req { color: #b08060; margin-left: 2px; }

        label .opt {
          font-size: 10px;
          letter-spacing: 0.04em;
          text-transform: none;
          color: #c0bdb8;
          margin-left: 6px;
          font-weight: 300;
        }

        input, select {
          width: 100%;
          background: #ffffff;
          border: 1px solid #e0dcd6;
          color: #1a1a1e;
          font-family: 'DM Mono', monospace;
          font-size: 13px;
          font-weight: 300;
          padding: 11px 13px;
          border-radius: 3px;
          outline: none;
          transition: border-color 0.15s ease, box-shadow 0.15s ease;
          appearance: none;
          -webkit-appearance: none;
        }

        input::placeholder { color: #d0ccc6; }

        input:focus, select:focus {
          border-color: #a09888;
          box-shadow: 0 0 0 3px rgba(160,152,136,0.08);
        }

        select {
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='6' viewBox='0 0 10 6'%3E%3Cpath d='M1 1l4 4 4-4' stroke='%23a09888' stroke-width='1.5' fill='none' stroke-linecap='round'/%3E%3C/svg%3E");
          background-repeat: no-repeat;
          background-position: right 13px center;
          background-color: #ffffff;
          padding-right: 36px;
          cursor: pointer;
        }

        select option { background: #fff; color: #1a1a1e; }

        .divider {
          height: 1px;
          background: #e8e5e0;
          margin: 28px 0;
        }

        .submit-btn {
          width: 100%;
          padding: 13px;
          border: none;
          border-radius: 3px;
          font-family: 'DM Mono', monospace;
          font-size: 11px;
          font-weight: 500;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          cursor: pointer;
          transition: all 0.15s ease;
        }

        .submit-btn.active { background: #1a1a1e; color: #fafaf8; }
        .submit-btn.active:hover { background: #2e2e34; }
        .submit-btn.disabled {
          background: #eeecea;
          color: #c8c5c0;
          cursor: not-allowed;
        }

        /* ── SUCCESS ── */
        .success { padding: 60px 0; }
        .success-mark {
          font-family: 'DM Serif Display', serif;
          font-size: 40px;
          color: #a09070;
          margin-bottom: 20px;
        }
        .success h2 {
          font-family: 'DM Serif Display', serif;
          font-size: 26px;
          font-weight: 400;
          color: #111114;
          margin-bottom: 10px;
        }
        .success p { font-size: 12.5px; color: #9a9894; }

        /* ── SIDEBAR ── */
        .sidebar {
          position: sticky;
          top: 72px;
        }

        .sidebar-label {
          font-size: 10px;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: #c0bdb8;
          font-weight: 500;
          margin-bottom: 14px;
        }

        .founder-card {
          background: #ffffff;
          border: 1px solid #e8e5e0;
          border-radius: 4px;
          padding: 16px 18px;
          margin-bottom: 8px;
          transition: border-color 0.15s ease, box-shadow 0.15s ease;
        }

        .founder-card:hover {
          border-color: #ccc9c2;
          box-shadow: 0 2px 10px rgba(0,0,0,0.04);
        }

        .founder-name {
          font-size: 12px;
          font-weight: 500;
          color: #1a1a1e;
          margin-bottom: 2px;
        }

        .founder-building {
          font-size: 9.5px;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: #b0aa9e;
          margin-bottom: 10px;
        }

        .card-rule {
          width: 16px;
          height: 1px;
          background: #e8e5e0;
          margin-bottom: 10px;
        }

        .founder-bio {
          font-size: 11px;
          color: #8a8784;
          line-height: 1.7;
          font-weight: 300;
        }
      `}</style>

      <div className="page">
        {/* ── HEADER (full width) ── */}
        <div className="header">
          <p className="eyebrow">Engineers Who Ship</p>
          <h1>Curated intros to <em>early-stage founders</em></h1>
          <p className="subtitle">
            We match technical builders with founders working on hard problems.
            No recruiters. No noise.
          </p>
        </div>

        {/* ── TWO-COLUMN BODY ── */}
        <div className="body-grid">
          {/* FORM */}
          <div>
            {submitted ? (
              <div className="success">
                <div className="success-mark">✦</div>
                <h2>You're in.</h2>
                <p>We'll reach out within a few days.</p>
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
                    <span className="opt">optional — helps founders evaluate you faster</span>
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
            <p className="sidebar-label">Who's hiring</p>
            {founders.map((f) => (
              <div className="founder-card" key={f.name}>
                <p className="founder-name">{f.name}</p>
                <p className="founder-building">Building {f.company}</p>
                <div className="card-rule" />
                <p className="founder-bio">{f.bio}</p>
              </div>
            ))}
          </aside>
        </div>
      </div>
    </>
  );
}
