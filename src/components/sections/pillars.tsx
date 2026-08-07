import { Brain, Compass, Gauge, LayoutGrid } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";

const pillars = [
  {
    icon: Brain,
    title: "Claridad mental",
    description:
      "Aprende a silenciar el ruido, ordenar tus pensamientos y recuperar la calma en un mundo que nunca para.",
  },
  {
    icon: LayoutGrid,
    title: "Organización",
    description:
      "Construye sistemas sencillos para tu mente, tu tiempo y tu espacio. Orden que se mantiene solo.",
  },
  {
    icon: Gauge,
    title: "Productividad",
    description:
      "Haz más haciendo menos. Enfoca tu energía en lo esencial y avanza todos los días, sin agotarte.",
  },
  {
    icon: Compass,
    title: "Mejores decisiones",
    description:
      "Un método claro para decidir con confianza, sin dudar, sin bloquearte y sin arrepentirte.",
  },
];

export function Pillars() {
  return (
    <section id="pilares" className="scroll-mt-24 py-24 sm:py-32 lg:py-40">
      <Container>
        <SectionHeading
          eyebrow="Nuestros pilares"
          title={
            <>
              Cuatro pilares para{" "}
              <em className="font-serif italic text-sage">
                una vida más clara
              </em>
            </>
          }
          description="Todo lo que hacemos se sostiene sobre cuatro principios fundamentales. Simples de entender. Poderosos en la práctica."
        />

        <div className="mt-16 grid gap-5 sm:grid-cols-2 sm:gap-6 xl:grid-cols-4">
          {pillars.map((pillar, index) => (
            <Reveal key={pillar.title} delay={index * 90} className="h-full">
              <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-ink/[0.07] bg-surface p-7 shadow-soft ring-1 ring-ink/[0.04] transition-all duration-300 hover:-translate-y-1.5 hover:border-sage/25 hover:shadow-lift sm:p-8">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-sage-soft text-sage transition-all duration-300 group-hover:scale-110 group-hover:bg-sage group-hover:text-white">
                  <pillar.icon className="h-5 w-5" strokeWidth={1.75} />
                </span>
                <h3 className="mt-6 text-lg font-semibold tracking-tight">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {pillar.description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
