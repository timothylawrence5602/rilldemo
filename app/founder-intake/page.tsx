import { FounderIntake } from "@/app/components/FounderIntake";
import { DashboardChrome } from "@/app/components/dashboard/DashboardChrome";

export default function FounderIntakePage() {
  return (
    <>
      <DashboardChrome active="founder-intake" mode="founder" />
      <main className="mx-auto w-full max-w-7xl px-6 py-12">
        <FounderIntake />
      </main>
    </>
  );
}
