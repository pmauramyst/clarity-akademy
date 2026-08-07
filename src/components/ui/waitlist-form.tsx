"use client";

import { useState, type FormEvent } from "react";
import { Check, Mail } from "lucide-react";

export function WaitlistForm() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
  }

  return (
    <div aria-live="polite" className="mx-auto mt-10 max-w-md">
      {submitted ? (
        <div className="flex items-center justify-center gap-2.5 rounded-full border border-white/15 bg-white/10 px-6 py-3 text-sm text-white">
          <Check className="h-4 w-4 text-sage-light" strokeWidth={2.5} />
          <span>¡Listo! Te avisaremos cuando abramos.</span>
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="flex flex-col gap-3 sm:flex-row"
        >
          <label htmlFor="email" className="sr-only">
            Tu correo electrónico
          </label>
          <div className="relative flex-1">
            <Mail
              className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-white/50"
              strokeWidth={2}
              aria-hidden
            />
            <input
              id="email"
              type="email"
              name="email"
              autoComplete="email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="tu@email.com"
              className="h-12 w-full rounded-full border border-white/15 bg-white/10 pl-11 pr-5 text-sm text-white outline-none transition-colors placeholder:text-white/60 focus:border-sage-light/60 focus:bg-white/15"
            />
          </div>
          <button
            type="submit"
            className="h-12 shrink-0 rounded-full bg-white px-7 text-sm font-semibold text-navy shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/90 hover:shadow-lift active:translate-y-0"
          >
            Unirme a la lista
          </button>
        </form>
      )}
    </div>
  );
}
