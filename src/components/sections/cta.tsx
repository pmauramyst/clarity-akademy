import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { WaitlistForm } from "@/components/ui/waitlist-form";

export function CTA() {
  return (
    <section id="comienza" className="scroll-mt-24 py-24 sm:py-32 lg:py-40">
      <Container>
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] bg-navy px-6 py-20 text-center sm:px-16 sm:py-24">
            <div
              className="pointer-events-none absolute inset-0"
              aria-hidden
            >
              <div className="bg-grid-light absolute inset-0" />
              <div className="absolute -top-32 left-1/2 h-72 w-[36rem] -translate-x-1/2 rounded-full bg-sage/25 blur-[110px]" />
              <div className="absolute -bottom-24 right-10 h-60 w-60 rounded-full bg-white/5 blur-[100px]" />
              <div className="noise absolute inset-0 opacity-[0.03]" />
            </div>

            <div className="relative">
              <span className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.25em] text-sage-light">
                <span className="h-px w-6 bg-sage-light/40" aria-hidden />
                Lista de espera
                <span className="h-px w-6 bg-sage-light/40" aria-hidden />
              </span>
              <h2 className="mx-auto mt-5 max-w-2xl text-balance text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl">
                Tu mente merece{" "}
                <em className="font-serif italic text-sage-light">
                  claridad.
                </em>
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-white/70 sm:text-lg">
                Sé de los primeros en conocer Clarity Akademy cuando
                abramos las puertas.
              </p>

              <WaitlistForm />

              <p className="mt-6 text-xs text-white/60">
                Sin spam. Solo lo esencial. Puedes darte de baja cuando
                quieras.
              </p>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
