"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "error">("idle");
  const router = useRouter();

  function handleSubmit(e: React.SyntheticEvent<HTMLFormElement>) {
    e.preventDefault();

    const isValidEmail = /\S+@\S+\.\S+/.test(email);

    if (!isValidEmail) {
      setStatus("error");
      return;
    }

    router.push(`/newsletter/success?email=${encodeURIComponent(email)}`);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <label
          htmlFor="email"
          className="text-sm font-medium tracking-[-0.2px] text-[var(--foreground)]"
        >
          Email Address
        </label>

        <input
          id="email"
          type="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (status !== "idle") setStatus("idle");
          }}
          placeholder="email@example.com"
          className="w-full rounded-xl border border-[var(--border)] bg-[var(--background)] px-4 py-3 text-body text-[var(--foreground)] outline-none transition-colors placeholder:text-[var(--muted-foreground)] focus:border-[var(--foreground)]"
        />
      </div>

      {status === "error" ? (
        <p className="text-sm italic text-[#d92d20]">
          Please enter a valid email address.
        </p>
      ) : null}


      <button
        type="submit"
        className="inline-flex min-h-12 items-center justify-center rounded-xl border border-[var(--foreground)] bg-[var(--foreground)] px-5 py-3 text-sm font-medium text-[var(--background)] transition-opacity hover:opacity-90"
      >
        Stay updated
      </button>
    </form>
  );
}