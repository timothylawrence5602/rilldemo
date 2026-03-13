import { AnimatedMatchSection } from "@/app/components/AnimatedMatchSection";
import { FeaturedCompanies } from "@/app/components/FeaturedCompanies";
import { ParallelFlowSection } from "@/app/components/ParallelFlowSection";
import { SkillsDemandSupplySection } from "@/app/components/SkillsDemandSupplySection";
import { WaitlistForm } from "@/app/components/WaitlistForm";
import Link from "next/link";

export function LandingExperience() {
  return (
    <div className="pb-18">
      <header className="border-y border-[#deceb8] bg-[#faf3e8]">
        <div className="section-shell flex items-end justify-between py-4">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.28em] text-[#8f7d68]">
              Talent Marketplace
            </p>
            <Link
              href="/"
              className="mt-1 inline-block font-serif text-[2.15rem] leading-none tracking-tight text-[#2f2015]"
            >
              Rill
            </Link>
          </div>
          <Link
            href="/signup"
            className="rounded-full bg-[#4f321f] px-4 py-2 text-sm font-semibold text-[#fff2df] transition hover:bg-[#66442c]"
          >
            View demo
          </Link>
        </div>
      </header>

      <div className="h-10 bg-gradient-to-b from-[#e9ddd0]/65 to-transparent" />

      <main className="space-y-10 sm:space-y-12">
        <section className="section-shell" id="hero" aria-labelledby="hero-title">
          <div className="rounded-[2rem] border border-stroke/80 bg-surface-strong p-7 shadow-[0_12px_28px_rgba(69,40,16,0.08)] sm:p-10">
            <h1 id="hero-title" className="max-w-4xl text-4xl leading-tight text-foreground sm:text-5xl">
              Resumes are for roles. Work is for skills.
            </h1>
            <p className="mt-3 max-w-3xl text-base text-muted sm:text-lg">
              Rill connects people to work based on what they can actually do.
            </p>
            <AnimatedMatchSection embedded />

            <div className="mt-8 max-w-4xl">
              <p className="text-lg font-semibold text-[#392719]">
                Get early access to Rill
              </p>
              <p className="mt-1 text-sm text-[#7a6854]">Launching soon.</p>
              <WaitlistForm />
            </div>
          </div>
        </section>

        <SkillsDemandSupplySection />

        <ParallelFlowSection />

        <FeaturedCompanies />
      </main>

      <footer className="section-shell mt-10">
        <div className="flex items-center justify-end border-t border-[#dbc7ae] py-6 text-xs text-[#6f5f4e]">
          <p>Copyright of Rill 2026</p>
        </div>
      </footer>
    </div>
  );
}
