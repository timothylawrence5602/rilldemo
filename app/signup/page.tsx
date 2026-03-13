import Link from "next/link";

export default function SignUpPage() {
  return (
    <main className="section-shell py-10 sm:py-14">
      <div className="mx-auto max-w-3xl rounded-[2rem] border border-[#dbc6ad] bg-[#fff9f0] p-7 shadow-[0_12px_28px_rgba(69,40,16,0.08)] sm:p-10">
        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#7d5a3d]">
          Sign Up
        </p>
        <h1 className="mt-2 text-4xl leading-tight text-[#24190f]">
          Are you a founder or an engineer?
        </h1>
        <p className="mt-3 text-base text-[#6a5a49]">
          Choose your path and we will take you to the right intake form.
        </p>

        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          <Link
            href="/founders"
            className="rounded-3xl border border-[#d6b899] bg-[#fffdf8] p-5 transition hover:border-[#bf9a76] hover:bg-[#fff8ec]"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#7a573d]">
              Founder
            </p>
            <p className="mt-2 text-2xl text-[#2f2015]">Submit a talent request</p>
            <p className="mt-1 text-sm text-[#6b5a48]">
              Company name, email, high-level request, and notes.
            </p>
          </Link>

          <Link
            href="/engineers"
            className="rounded-3xl border border-[#d6b899] bg-[#fffdf8] p-5 transition hover:border-[#bf9a76] hover:bg-[#fff8ec]"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#7a573d]">
              Engineer
            </p>
            <p className="mt-2 text-2xl text-[#2f2015]">Join the talent pool</p>
            <p className="mt-1 text-sm text-[#6b5a48]">
              Share your background and technical links for matching.
            </p>
          </Link>
        </div>

        <div className="mt-6">
          <Link
            href="/"
            className="inline-flex rounded-full border border-[#8f6848] px-4 py-2 text-sm font-semibold text-[#5b3a25] transition hover:bg-[#f4e5d1]"
          >
            Back to landing
          </Link>
        </div>
      </div>
    </main>
  );
}
