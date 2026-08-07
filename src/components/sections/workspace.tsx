import Image from "next/image";
import { Check } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";

const benefits = [
  {
    title: "Captura ideas sin fricción",
    description:
      "Lleva lo que piensas a un lugar en el que puedas confiar. Tu mente queda libre de cargas.",
  },
  {
    title: "Organiza tu semana con intención",
    description:
      "Define prioridades reales, no listas infinitas. Sabes qué importa y cuándo hacerlo.",
  },
  {
    title: "Revisa y ajusta el rumbo",
    description:
      "Pequeñas reflexiones semanales que generan grandes cambios, sin necesidad de fuerza de voluntad.",
  },
];

export function Workspace() {
  return (
    <section
      id="espacio"
      className="scroll-mt-24 border-y border-ink/[0.06] bg-surface py-24 sm:py-32 lg:py-40"
    >
      <Container>
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <div>
              <SectionHeading
                align="left"
                eyebrow="Tu espacio"
                title={
                  <>
                    Diseñado para{" "}
                    <em className="font-serif italic text-sage">
                      pensar en calma
                    </em>
                  </>
                }
                description="Un lugar digital que respira serenidad. Nada de ruido visual, nada de opciones de más. Solo lo que necesitas para pensar, planear y avanzar."
              />
              <ul className="mt-10 space-y-6">
                {benefits.map((benefit) => (
                  <li key={benefit.title} className="flex gap-4">
                    <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-sage-soft text-sage">
                      <Check className="h-3.5 w-3.5" strokeWidth={3} />
                    </span>
                    <div>
                      <h3 className="font-semibold tracking-tight">
                        {benefit.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-muted">
                        {benefit.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={150}>
            <div className="relative">
              <div
                className="absolute -inset-6 rounded-[2.5rem] bg-sage/15 blur-3xl"
                aria-hidden
              />
              <figure className="group relative overflow-hidden rounded-[1.75rem] border border-ink/[0.07] shadow-lift ring-1 ring-ink/[0.04]">
                <Image
                  src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=1200&q=80"
                  alt="Un paisaje tranquilo de montaña al atardecer, símbolo de calma y claridad"
                  width={1200}
                  height={800}
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="h-[420px] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] sm:h-[480px]"
                />
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy/75 via-navy/30 to-transparent px-6 pb-6 pt-16 text-sm font-medium text-white">
                  Un espacio que invita a la calma.
                </figcaption>
              </figure>

              <div className="absolute -left-3 -bottom-6 flex items-center gap-3 rounded-2xl border border-ink/[0.08] bg-white px-4 py-3 shadow-lift sm:-left-8">
                <span className="grid h-9 w-9 place-items-center rounded-xl bg-sage-soft text-sage">
                  <Check className="h-4 w-4" strokeWidth={2.5} />
                </span>
                <div>
                  <p className="text-sm font-semibold">Revisión semanal</p>
                  <p className="text-xs text-muted">Todo en orden</p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
