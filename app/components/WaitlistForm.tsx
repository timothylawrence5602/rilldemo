"use client";

import { FormEvent, useState } from "react";

type FormState = "idle" | "loading" | "success" | "error";

export function WaitlistForm() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<FormState>("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState("loading");
    setMessage("");

    try {
      const response = await fetch("/api/waitlist", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          source: "Landing Hero",
        }),
      });

      const payload = (await response.json()) as { message?: string; error?: string };

      if (!response.ok) {
        throw new Error(payload.error ?? "Unable to join waitlist right now.");
      }

      setState("success");
      setMessage(payload.message ?? "You are on the waitlist.");
      setEmail("");
    } catch (error) {
      setState("error");
      setMessage(
        error instanceof Error ? error.message : "Unable to join waitlist right now.",
      );
    }
  }

  return (
    <form className="mt-4 max-w-2xl" onSubmit={handleSubmit}>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <label className="sr-only" htmlFor="waitlist-email">
          Email
        </label>
        <input
          id="waitlist-email"
          name="email"
          type="email"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="Email address"
          className="w-full rounded-full border border-[#ccb091] bg-[#fffdf9] px-4 py-2.5 text-sm text-[#3a291d] placeholder:text-[#8d7863] focus:border-[#986743] focus:outline-none sm:w-[24rem] sm:flex-none"
        />
        <button
          type="submit"
          disabled={state === "loading"}
          className="shrink-0 whitespace-nowrap rounded-full bg-[#6b452c] px-7 py-3 text-base font-semibold text-[#fff2df] transition-colors hover:bg-[#563520] disabled:cursor-not-allowed disabled:opacity-70"
        >
          {state === "loading" ? "Joining..." : "Join waitlist"}
        </button>
      </div>
      {message ? (
        <p
          className={`mt-2 text-xs ${
            state === "success" ? "text-[#406a4b]" : "text-[#8a3a3a]"
          }`}
        >
          {message}
        </p>
      ) : null}
    </form>
  );
}
