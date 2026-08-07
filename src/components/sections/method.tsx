import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";

const steps = [
  {
    number: "01",
    title: "Captura y ordena",
    description:
      "Vacía tu mente. Anota lo que te ocupa, ordénalo y deja de cargar todo en tu cabeza.",
  },
  {
    number: "02",
    title: "Crea tu sistema",
    description:
      "Diseña una estructura sencilla para tu vida: tareas, metas, hábitos y proyectos, cada cosa en su lugar.",
  },
  {
    number: "03",
    title: "Revisa y avanza",
    description:
      "Reflexiona cada semana, ajusta el rumbo y avanza con propósito hacia lo que realmente importa.",
  },
];

export function Method() {
  return (
    <section
      id="metodo"
      className="scroll-mt-24 border-b border-ink/[0.06] bg-mist py-24 sm:py-32 lg:py-40"
    >
      <Container>
        <SectionHeading
          eyebrow="El método"
          title={
            <>
              Un camino simple,{" "}
              <em className="font-serif italic text-sage">
                tres pasos claros
              </em>
            </>
          }
          description="No necesitas más herramientas ni más teoría. Solo un proceso claro que puedes aplicar desde el primer día."
        />

        <div className="relative mt-16 grid gap-5 sm:gap-6 lg:grid-cols-3">
          <div
            className="absolute left-0 right-0 top-9 hidden h-px bg-ink/10 lg:block"
            aria-hidden
          />
          {steps.map((step, index) => (
            <Reveal key={step.number} delay={index * 100} className="h-full">
              <article className="group relative flex h-full flex-col rounded-2xl border border-ink/[0.07] bg-surface p-8 shadow-soft ring-1 ring-ink/[0.04] transition-all duration-300 hover:-translate-y-1 hover:border-sage/25 hover:shadow-lift">
                <span className="grid h-14 w-14 place-items-center rounded-2xl bg-sage-soft font-serif text-lg italic text-sage ring-1 ring-inset ring-sage/20 transition-transform duration-300 group-hover:scale-105">
                  {step.number}
                </span>
                <h3 className="mt-6 text-xl font-semibold tracking-tight">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {step.description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
