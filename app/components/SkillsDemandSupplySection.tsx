"use client";

import { motion } from "framer-motion";
import { useMemo, useState } from "react";

type SkillBubble = {
  skill: string;
  engineers: number;
  x: number;
  y: number;
  radius: number;
  color: string;
};

type SkillSegment = {
  skill: string;
  share: number;
  color: string;
};

type CapabilityDemand = {
  capability: string;
  demandScore: number;
  breakdown: SkillSegment[];
};

const engineerSkillBubbles: SkillBubble[] = [
  { skill: "Python", engineers: 214, x: 140, y: 170, radius: 74, color: "#d9ae86" },
  { skill: "React", engineers: 186, x: 300, y: 112, radius: 58, color: "#efd4b3" },
  { skill: "TypeScript", engineers: 169, x: 286, y: 242, radius: 52, color: "#ebc9a2" },
  { skill: "ML", engineers: 143, x: 448, y: 164, radius: 47, color: "#c98f64" },
  { skill: "Docker", engineers: 118, x: 502, y: 78, radius: 38, color: "#f0dfc4" },
  { skill: "APIs", engineers: 127, x: 490, y: 258, radius: 42, color: "#e3bb93" },
];

const capabilityDemand: CapabilityDemand[] = [
  {
    capability: "Frontend productization",
    demandScore: 91,
    breakdown: [
      { skill: "React", share: 38, color: "#8f5f3f" },
      { skill: "TypeScript", share: 30, color: "#b37b56" },
      { skill: "API integration", share: 32, color: "#d8ad84" },
    ],
  },
  {
    capability: "Applied ML systems",
    demandScore: 87,
    breakdown: [
      { skill: "Python", share: 42, color: "#8f5f3f" },
      { skill: "PyTorch", share: 31, color: "#b37b56" },
      { skill: "Deployment", share: 27, color: "#d8ad84" },
    ],
  },
  {
    capability: "Production backend engineering",
    demandScore: 79,
    breakdown: [
      { skill: "Backend APIs", share: 36, color: "#8f5f3f" },
      { skill: "Databases", share: 33, color: "#b37b56" },
      { skill: "Infrastructure", share: 31, color: "#d8ad84" },
    ],
  },
  {
    capability: "ML-to-product translation",
    demandScore: 74,
    breakdown: [
      { skill: "Model eval", share: 28, color: "#8f5f3f" },
      { skill: "Product thinking", share: 34, color: "#b37b56" },
      { skill: "UX implementation", share: 38, color: "#d8ad84" },
    ],
  },
];

function getBubbleLabelFontSize(skill: string, radius: number) {
  const base = Math.min(22, Math.max(13, radius * 0.46));
  const maxByWidth = (radius * 2 * 0.74) / (skill.length * 0.58);
  return Math.max(11, Math.min(base, maxByWidth));
}

export function SkillsDemandSupplySection() {
  const [activeSkill, setActiveSkill] = useState(engineerSkillBubbles[0].skill);
  const [activeCapability, setActiveCapability] = useState(
    capabilityDemand[0].capability,
  );

  const selectedSkill = useMemo(
    () => engineerSkillBubbles.find((bubble) => bubble.skill === activeSkill),
    [activeSkill],
  );

  const selectedCapability = useMemo(
    () => capabilityDemand.find((item) => item.capability === activeCapability),
    [activeCapability],
  );

  return (
    <section className="section-shell" id="market-intelligence" aria-labelledby="market-title">
      <div className="rounded-[2rem] border border-stroke/80 bg-surface-strong p-6 shadow-[0_12px_28px_rgba(69,40,16,0.08)] sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#7d5a3d]">
          Market Intelligence
        </p>
        <h2 id="market-title" className="mt-2 text-3xl text-foreground">
          Skills in supply. Capabilities in demand.
        </h2>
        <p className="mt-2 max-w-3xl text-sm text-muted">
          Interactive signals from both sides: engineer skill concentration and
          startup capability demand broken into underlying skills.
        </p>

        <div className="mt-6 grid gap-4 lg:grid-cols-2">
          <article className="rounded-3xl border border-[#d9c4ab] bg-[#fff8ee] p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#7d5a3d]">
              Engineer skill supply
            </p>
            <p className="mt-2 text-sm text-[#685644]">
              Hover or tap any bubble to inspect the estimated supply depth.
            </p>

            <div className="mt-4 overflow-hidden rounded-3xl border border-[#decab1] bg-[#fffdf8]">
              <svg viewBox="0 0 620 340" className="w-full" role="img" aria-label="Skill bubble chart">
                {engineerSkillBubbles.map((bubble, index) => {
                  const isActive = activeSkill === bubble.skill;
                  const labelFontSize = getBubbleLabelFontSize(
                    bubble.skill,
                    bubble.radius,
                  );
                  const countFontSize = Math.max(11, Math.round(labelFontSize * 0.72));
                  const labelY = bubble.y - labelFontSize * 0.2;
                  const countY = bubble.y + countFontSize * 1.35;

                  return (
                    <motion.g
                      key={bubble.skill}
                      onMouseEnter={() => setActiveSkill(bubble.skill)}
                      onFocus={() => setActiveSkill(bubble.skill)}
                      onClick={() => setActiveSkill(bubble.skill)}
                      style={{ cursor: "pointer" }}
                      initial={{ opacity: 0, scale: 0.86 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ duration: 0.55, delay: index * 0.06 }}
                    >
                      <motion.circle
                        cx={bubble.x}
                        cy={bubble.y}
                        r={isActive ? bubble.radius + 5 : bubble.radius}
                        fill={bubble.color}
                        stroke={isActive ? "#8f5f3f" : "#cda983"}
                        strokeWidth={isActive ? 4 : 2}
                      />
                      <text
                        x={bubble.x}
                        y={labelY}
                        textAnchor="middle"
                        dominantBaseline="middle"
                        fontSize={labelFontSize}
                        fontWeight="700"
                        fill="#3f2a1a"
                      >
                        {bubble.skill}
                      </text>
                      <text
                        x={bubble.x}
                        y={countY}
                        textAnchor="middle"
                        dominantBaseline="middle"
                        fontSize={countFontSize}
                        fill="#5a3d29"
                      >
                        {bubble.engineers}
                      </text>
                    </motion.g>
                  );
                })}
              </svg>
            </div>

            <div className="mt-4 rounded-2xl border border-[#d9c3a8] bg-[#f9ebd9] px-4 py-3 text-sm text-[#543928]">
              <span className="font-semibold">{selectedSkill?.skill}</span>
              {" · "}
              {selectedSkill?.engineers} engineers with verified signal in this sample
              pool.
            </div>
          </article>

          <article className="rounded-3xl border border-[#d9c4ab] bg-[#fff8ee] p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#7d5a3d]">
              Startup capability demand
            </p>
            <p className="mt-2 text-sm text-[#685644]">
              Each demand bar is a capability split into the hard skills startups
              ask for most.
            </p>

            <div className="mt-4 space-y-3">
              {capabilityDemand.map((item) => {
                const isActive = activeCapability === item.capability;
                return (
                  <button
                    key={item.capability}
                    type="button"
                    onMouseEnter={() => setActiveCapability(item.capability)}
                    onFocus={() => setActiveCapability(item.capability)}
                    onClick={() => setActiveCapability(item.capability)}
                    className={`w-full rounded-2xl border p-3 text-left transition ${
                      isActive
                        ? "border-[#be9873] bg-[#fffdf8]"
                        : "border-[#dec9b0] bg-[#fffaf2]"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3 text-sm">
                      <span className="font-semibold text-[#3e2a1c]">{item.capability}</span>
                      <span className="font-mono text-xs text-[#7b5a41]">
                        {item.demandScore}% demand
                      </span>
                    </div>

                    <div className="mt-2 flex h-3 overflow-hidden rounded-full border border-[#d6b796] bg-[#f7e8d4]">
                      {item.breakdown.map((segment, segmentIndex) => (
                        <motion.span
                          key={`${item.capability}-${segment.skill}`}
                          initial={{ width: 0 }}
                          whileInView={{ width: `${segment.share}%` }}
                          viewport={{ once: true, amount: 0.35 }}
                          transition={{ duration: 0.55, delay: segmentIndex * 0.06 }}
                          style={{
                            backgroundColor: segment.color,
                            opacity: isActive ? 1 : 0.78,
                          }}
                        />
                      ))}
                    </div>

                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {item.breakdown.map((segment) => (
                        <span
                          key={`${item.capability}-${segment.skill}-chip`}
                          className="rounded-full border border-[#d2b392] bg-[#fffdf8] px-2 py-0.5 text-[11px] text-[#5b3e2a]"
                        >
                          {segment.skill} {segment.share}%
                        </span>
                      ))}
                    </div>
                  </button>
                );
              })}
            </div>
          </article>
        </div>

        <div className="mt-5 rounded-3xl border border-[#d7bb9a] bg-[#f8ead6] p-5 text-sm text-[#4c3221]">
          <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#724a31]">
            Active capability
          </p>
          <p className="mt-2">
            <span className="font-semibold">{selectedCapability?.capability}</span>
            {" is currently one of the most requested startup outcomes, composed of "}
            {selectedCapability?.breakdown.map((segment) => segment.skill).join(", ")}.
          </p>
        </div>
      </div>
    </section>
  );
}
