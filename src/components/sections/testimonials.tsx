import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";

const testimonials = [
  {
    quote:
      "Antes improvisaba todo y vivía estresado. Hoy tengo un método y, sobre todo, claridad. Es un antes y un después.",
    name: "Andrés V.",
    role: "Diseñador",
    initials: "AV",
  },
  {
    quote:
      "Dejé de coleccionar apps y empecé a usar un sistema. Mi cabeza lo agradece cada día.",
    name: "Lucía M.",
    role: "Emprendedora",
    initials: "LM",
  },
  {
    quote:
      "Aprender a decidir fue un cambio enorme en mi vida personal y profesional. Ya no dudo tanto.",
    name: "Carlos R.",
    role: "Arquitecto",
    initials: "CR",
  },
];

export function Testimonials() {
  return (
    <section
      id="testimonios"
      className="scroll-mt-24 py-24 sm:py-32 lg:py-40"
    >
      <Container>
        <SectionHeading
          eyebrow="Testimonios"
          title={
            <>
              La claridad{" "}
              <em className="font-serif italic text-sage">se nota</em>
            </>
          }
          description="Personas que ya empezaron a organizar su vida con nosotros cuentan cómo se siente."
        />

        <div className="mt-16 grid gap-5 sm:gap-6 md:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <Reveal
              key={testimonial.name}
              delay={index * 100}
              className="h-full"
            >
              <figure className="relative flex h-full flex-col justify-between rounded-2xl border border-ink/[0.07] bg-mist p-8 shadow-soft ring-1 ring-ink/[0.03] transition-all duration-300 hover:-translate-y-1 hover:shadow-lift">
                <span
                  className="absolute right-7 top-4 font-serif text-6xl italic leading-none text-sage/25"
                  aria-hidden
                >
                  &ldquo;
                </span>
                <blockquote className="relative leading-relaxed text-foreground">
                  {testimonial.quote}
                </blockquote>
                <figcaption className="mt-8 flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-ink text-xs font-semibold text-white">
                    {testimonial.initials}
                  </span>
                  <div>
                    <p className="text-sm font-semibold">
                      {testimonial.name}
                    </p>
                    <p className="text-xs text-muted">
                      {testimonial.role}
                    </p>
                  </div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
