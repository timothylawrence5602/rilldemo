import { EngineerIntake } from "@/app/components/EngineerIntake";
import Link from "next/link";

export default function EngineersPage() {
  return (
    <main className="section-shell py-8 sm:py-12">
      <Link
        href="/"
        className="inline-flex rounded-full border border-[#8f6848] px-4 py-2 text-sm font-semibold text-[#5b3a25] transition hover:bg-[#f4e5d1]"
      >
        Back to landing
      </Link>
      <div className="mt-5">
        <EngineerIntake />
      </div>
    </main>
  );
}
