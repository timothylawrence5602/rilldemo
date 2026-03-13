"use client";

import { motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";

type Beat = 0 | 1 | 2;

const founderTracks = [
  {
    request: "Frontend",
    skills: ["React", "TypeScript", "API integration"],
  },
  {
    request: "ML Scientist",
    skills: ["XgBoost", "PyTorch", "Azure"],
  },
  {
    request: "iOS Developer",
    skills: ["Swift", "UIKit", "Mobile architecture"],
  },
];

const engineerTracks = [
  {
    source: "LinkedIn",
    skills: ["Python", "R", "TensorFlow"],
  },
  {
    source: "GitHub",
    skills: ["XgBoost", "PyTorch"],
  },
];

const founderAssemblySkills = new Set(["XgBoost", "PyTorch", "Azure"]);
const engineerAssemblySkills = new Set([
  "XgBoost",
  "Python",
  "R",
  "PyTorch",
  "TensorFlow",
]);

type FinalNode = {
  label: string;
  side: "founder" | "engineer";
  x: number;
  y: number;
};

const finalNodes: FinalNode[] = [
  { label: "XgBoost", side: "founder", x: 23, y: 35 },
  { label: "PyTorch", side: "founder", x: 22, y: 53 },
  { label: "Azure", side: "founder", x: 25, y: 71 },
  { label: "XgBoost", side: "engineer", x: 76, y: 32 },
  { label: "Python", side: "engineer", x: 79, y: 44 },
  { label: "R", side: "engineer", x: 81, y: 56 },
  { label: "PyTorch", side: "engineer", x: 77, y: 68 },
  { label: "TensorFlow", side: "engineer", x: 73, y: 80 },
];

const easeCurve: [number, number, number, number] = [0.22, 1, 0.36, 1];
const animationSpeed = 0.72;

function scaleMs(ms: number) {
  return Math.round(ms * animationSpeed);
}

function scaleS(seconds: number) {
  return seconds * animationSpeed;
}

function lineMeta(targetX: number, targetY: number) {
  const centerX = 50;
  const centerY = 57;
  const dx = targetX - centerX;
  const dy = targetY - centerY;

  return {
    x2: centerX + dx * 0.88,
    y2: centerY + dy * 0.88,
  };
}

type AnimatedMatchSectionProps = {
  embedded?: boolean;
};

export function AnimatedMatchSection({ embedded = false }: AnimatedMatchSectionProps) {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const inView = useInView(sectionRef, { amount: 0.05 });
  const [beat, setBeat] = useState<Beat>(0);

  useEffect(() => {
    let resetTimer: ReturnType<typeof setTimeout> | undefined;
    let beatOneTimer: ReturnType<typeof setTimeout> | undefined;
    let beatTwoTimer: ReturnType<typeof setTimeout> | undefined;

    if (inView) {
      resetTimer = setTimeout(() => setBeat(0), 0);
      beatOneTimer = setTimeout(() => setBeat(1), 0);
      beatTwoTimer = setTimeout(() => setBeat(2), scaleMs(3950));
    } else {
      resetTimer = setTimeout(() => setBeat(0), 0);
    }

    return () => {
      if (resetTimer) {
        clearTimeout(resetTimer);
      }
      if (beatOneTimer) {
        clearTimeout(beatOneTimer);
      }
      if (beatTwoTimer) {
        clearTimeout(beatTwoTimer);
      }
    };
  }, [inView]);

  const content = (
    <div
      className={
        embedded
          ? "rounded-[1.7rem] border border-[#d8c2a6] bg-[#fff8ee] p-5 sm:p-6"
          : "rounded-[2rem] border border-stroke/80 bg-surface p-6 shadow-[0_12px_28px_rgba(69,40,16,0.08)] sm:p-8"
      }
    >
      {embedded ? (
        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#7d5a3d]">
          See Rill in Action
        </p>
      ) : (
        <>
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#7d5a3d]">
            Animated Matching View
          </p>
          <h2 id="animated-match-title" className="mt-2 text-3xl text-foreground">
            See the translation and matching logic in motion
          </h2>
          <p className="mt-2 max-w-3xl text-sm text-muted sm:text-base">
            Founders submit high-level requests, engineers submit LinkedIn and GitHub
            signals, Rill infers hard skills, and shared skills cluster into a
            high-signal match.
          </p>
        </>
      )}

      <div className={`${embedded ? "mt-4" : "mt-6"} grid gap-4 lg:grid-cols-[1fr_1.15fr_1fr]`}>
          <motion.article
            animate={{
              opacity: beat >= 2 ? 0.72 : 1,
              scale: beat >= 2 ? 0.985 : 1,
            }}
            transition={{ duration: scaleS(0.8), ease: easeCurve }}
            className="rounded-[1.7rem] border border-[#dbc5ab] bg-[#fff9f0] p-5"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#7b563c]">
              Founder request
            </p>
            <div className="mt-3 space-y-3">
              {founderTracks.map((track, index) => (
                <div
                  key={track.request}
                  className="grid grid-cols-[124px_1fr] items-start gap-2"
                >
                  <span className="rounded-full border border-[#d5b795] bg-[#fffef8] px-3 py-1.5 text-sm font-semibold text-[#513523]">
                    {track.request}
                  </span>
                  <motion.div
                    animate={{
                      opacity: beat >= 1 ? 1 : 0,
                      x: beat >= 1 ? 0 : -18,
                    }}
                    transition={{
                      duration: scaleS(0.8),
                      delay: scaleS(0.15 * index),
                      ease: easeCurve,
                    }}
                    className="min-w-0 pt-1"
                  >
                    <motion.span
                      animate={{ scaleX: beat >= 1 ? 1 : 0 }}
                      transition={{
                        duration: scaleS(0.7),
                        delay: scaleS(0.1 + index * 0.14),
                        ease: easeCurve,
                      }}
                      className="mb-2 block h-px origin-left bg-[#cda983]"
                    />
                    <div className="flex flex-wrap gap-1.5">
                      {track.skills.map((skill) => (
                        <motion.span
                          key={`${track.request}-${skill}`}
                          animate={{
                            scale:
                              beat >= 2 && founderAssemblySkills.has(skill)
                                ? 0.92
                                : 1,
                            y:
                              beat >= 2 && founderAssemblySkills.has(skill)
                                ? -1
                                : 0,
                            opacity:
                              beat >= 2 && founderAssemblySkills.has(skill)
                                ? 0.32
                                : beat >= 2
                                  ? 0.62
                                  : 1,
                          }}
                          transition={{ duration: scaleS(0.9), ease: easeCurve }}
                          className="rounded-full border border-[#d7bc9f] bg-[#fffdf9] px-2.5 py-1 text-xs text-[#5f412c]"
                        >
                          {skill}
                        </motion.span>
                      ))}
                    </div>
                  </motion.div>
                </div>
              ))}
            </div>
          </motion.article>

          <article className="relative overflow-hidden rounded-[1.7rem] border border-[#d5b799] bg-[#fef8ef] p-5">
            <motion.div
              animate={{ opacity: beat >= 2 ? 0 : 1 }}
              transition={{ duration: scaleS(0.45), ease: easeCurve }}
              className="relative z-10"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#7b563c]">
                Shared layer
              </p>
              <h3 className="mt-2 text-2xl text-[#2e1f14]">Hard skills extracted</h3>
              <p className="mt-2 text-sm text-[#675745]">
                Step 1 and step 2 infer skills from both sides before match
                assembly begins.
              </p>
              <div className="mt-4 space-y-2">
                <div className="rounded-full border border-[#d4b392] bg-[#fffdf8] px-3 py-2 text-xs text-[#5f412c]">
                  Founder high-level request → mapped hard skills
                </div>
                <div className="rounded-full border border-[#d4b392] bg-[#fffdf8] px-3 py-2 text-xs text-[#5f412c]">
                  LinkedIn + GitHub signals → observed hard skills
                </div>
                <motion.div
                  animate={{ opacity: beat >= 1 ? 1 : 0.45 }}
                  transition={{ duration: scaleS(0.6) }}
                  className="rounded-full border border-[#ccab87] bg-[#fff4e3] px-3 py-2 text-xs font-semibold text-[#5b3824]"
                >
                  Waiting for both sides to complete skill extraction...
                </motion.div>
              </div>
            </motion.div>

            <motion.div
              animate={{ opacity: beat >= 2 ? 1 : 0, scale: beat >= 2 ? 1 : 0.97 }}
              transition={{ duration: scaleS(0.9), ease: easeCurve }}
              className="absolute inset-0 z-20"
            >
              <p className="absolute left-5 top-5 text-xs font-semibold uppercase tracking-[0.1em] text-[#7b563c]">
                Match assembly
              </p>

              <motion.div
                animate={{ opacity: beat >= 2 ? 1 : 0, y: beat >= 2 ? 0 : 10 }}
                transition={{ duration: scaleS(0.9), ease: easeCurve }}
                className="absolute left-1/2 top-[12%] -translate-x-1/2 rounded-full border border-[#ccab87] bg-[#fff3e0] px-4 py-1 text-sm font-semibold text-[#4b2f1d]"
              >
                match 90%
              </motion.div>

              <motion.div
                animate={{ opacity: beat >= 2 ? 1 : 0, scale: beat >= 2 ? 1 : 0.9 }}
                transition={{ duration: scaleS(1), ease: easeCurve }}
                className="absolute left-1/2 top-[57%] h-[64%] w-[82%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#c7a788]"
              />

              <svg
                className="pointer-events-none absolute inset-0 h-full w-full"
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                aria-hidden
              >
                {finalNodes.map((node, index) => {
                  const { x2, y2 } = lineMeta(node.x, node.y);

                  return (
                    <motion.line
                      key={`${node.side}-${node.label}-${index}-line`}
                      x1="50"
                      y1="57"
                      x2={x2.toString()}
                      y2={y2.toString()}
                      stroke="#b98f67"
                      strokeWidth="0.35"
                      strokeLinecap="round"
                      initial={{ pathLength: 0, opacity: 0 }}
                      animate={{
                        pathLength: beat >= 2 ? 1 : 0,
                        opacity: beat >= 2 ? 0.95 : 0,
                      }}
                      transition={{
                        duration: scaleS(1),
                        ease: easeCurve,
                        delay: scaleS(0.1 + index * 0.05),
                      }}
                    />
                  );
                })}
              </svg>

              <motion.div
                animate={{ opacity: beat >= 2 ? 1 : 0.25, scale: beat >= 2 ? 1 : 0.94 }}
                transition={{ duration: scaleS(0.8), ease: easeCurve }}
                className="absolute left-1/2 top-[57%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#c09d79] bg-[#fff7ea] px-5 py-2 text-sm font-semibold text-[#4b2f1d]"
              >
                ML Scientist
              </motion.div>

              {finalNodes.map((node, index) => (
                <motion.div
                  key={`${node.side}-${node.label}-${index}`}
                  className="absolute -translate-x-1/2 -translate-y-1/2"
                  style={{ left: `${node.x}%`, top: `${node.y}%` }}
                  animate={{
                    opacity: beat >= 2 ? 1 : 0,
                    x: beat >= 2 ? 0 : node.side === "founder" ? -85 : 85,
                  }}
                  transition={{
                    duration: scaleS(0.9),
                    ease: easeCurve,
                    delay: scaleS(0.08 + index * 0.06),
                  }}
                >
                  <span className="rounded-full border border-[#d4b392] bg-[#fffef8] px-3 py-1 text-xs font-semibold text-[#573824]">
                    {node.label}
                  </span>
                </motion.div>
              ))}
            </motion.div>
          </article>

          <motion.article
            animate={{
              opacity: beat >= 2 ? 0.72 : 1,
              scale: beat >= 2 ? 0.985 : 1,
            }}
            transition={{ duration: scaleS(0.8), ease: easeCurve }}
            className="rounded-[1.7rem] border border-[#dbc5ab] bg-[#fff9f0] p-5"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#7b563c]">
              Engineer profile
            </p>
            <p className="mt-2 text-sm text-[#5d4b3b]">
              LinkedIn + GitHub reveal hard skills from real work.
            </p>
            <div className="mt-3 space-y-3">
              {engineerTracks.map((track, index) => (
                <div
                  key={track.source}
                  className="overflow-hidden rounded-2xl border border-[#ddc7ad] bg-[#fffdf8] p-3"
                >
                  <span className="rounded-full border border-[#d0af8e] bg-[#fffef8] px-3 py-1 text-xs font-semibold text-[#553723]">
                    {track.source}
                  </span>
                  <motion.div
                    animate={{
                      opacity: beat >= 1 ? 1 : 0,
                      x: beat >= 1 ? 0 : 18,
                    }}
                    transition={{
                      duration: scaleS(0.8),
                      delay: scaleS(0.2 + index * 0.2),
                      ease: easeCurve,
                    }}
                    className="min-w-0 pt-3"
                  >
                    <motion.span
                      animate={{ scaleX: beat >= 1 ? 1 : 0 }}
                      transition={{
                        duration: scaleS(0.7),
                        delay: scaleS(0.25 + index * 0.18),
                        ease: easeCurve,
                      }}
                      className="mb-2 block h-px origin-right bg-[#cda983]"
                    />
                    <div className="flex flex-wrap gap-1.5">
                      {track.skills.map((skill) => (
                        <motion.span
                          key={`${track.source}-${skill}`}
                          animate={{
                            scale:
                              beat >= 2 && engineerAssemblySkills.has(skill)
                                ? 0.92
                                : 1,
                            y:
                              beat >= 2 && engineerAssemblySkills.has(skill)
                                ? -1
                                : 0,
                            opacity:
                              beat >= 2 && engineerAssemblySkills.has(skill)
                                ? 0.32
                                : beat >= 2
                                  ? 0.62
                                  : 1,
                          }}
                          transition={{ duration: scaleS(0.9), ease: easeCurve }}
                          className="rounded-full border border-[#d7bc9f] bg-[#fffef9] px-2.5 py-1 text-xs text-[#5f412c]"
                        >
                          {skill}
                        </motion.span>
                      ))}
                    </div>
                  </motion.div>
                </div>
              ))}
            </div>
          </motion.article>
        </div>
      </div>
  );

  if (embedded) {
    return (
      <div ref={sectionRef} className="mt-8">
        {content}
      </div>
    );
  }

  return (
    <section
      className="section-shell"
      id="animated-match"
      aria-labelledby="animated-match-title"
    >
      <div ref={sectionRef}>{content}</div>
    </section>
  );
}
