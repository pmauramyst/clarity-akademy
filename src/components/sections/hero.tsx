import type { ReactNode } from "react";
import {
  Brain,
  CalendarDays,
  Check,
  Flame,
  LayoutDashboard,
  Lightbulb,
  ListChecks,
  Lock,
  Timer,
} from "lucide-react";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";

const assurances = [
  "Método práctico",
  "Sin distracciones",
  "Comunidad en crecimiento",
];

const sidebarItems = [
  { label: "Inicio", icon: LayoutDashboard, active: false },
  { label: "Pensamientos", icon: Brain, active: true },
  { label: "Tareas", icon: ListChecks, active: false },
  { label: "Calendario", icon: CalendarDays, active: false },
  { label: "Hábitos", icon: Flame, active: false },
];

const tasks = [
  { label: "Revisar las metas de la semana", done: true },
  { label: "Meditar 10 minutos", done: true },
  { label: "Planificar el día de mañana", done: false },
  { label: "Escribir en el diario", done: false },
];

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-32 pb-24 sm:pt-36 lg:pb-32 lg:pt-40">
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div className="bg-grid absolute inset-0" />
        <div className="absolute left-1/2 top-[-18rem] h-[34rem] w-[60rem] -translate-x-1/2 rounded-full bg-sage/20 blur-[140px]" />
        <div className="absolute right-[-14rem] top-24 h-96 w-96 rounded-full bg-ink/[0.07] blur-[120px]" />
        <div className="noise absolute inset-0 opacity-[0.04]" />
      </div>

      <Container>
        <div className="relative mx-auto max-w-3xl text-center">
          <span
            className="animate-fade-up inline-flex items-center gap-2.5 rounded-full border border-ink/10 bg-surface/80 px-4 py-1.5 text-xs font-medium text-muted shadow-soft backdrop-blur"
            style={{ animationDelay: "0ms" }}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-sage" />
            Bienvenido a Clarity Akademy
          </span>

          <h1 className="mt-8 text-5xl font-semibold leading-[1.06] tracking-tight sm:text-6xl lg:text-7xl">
            <span className="block overflow-hidden pb-1">
              <span
                className="animate-line-up block"
                style={{ animationDelay: "120ms" }}
              >
                Piensa con{" "}
                <em className="font-serif italic text-sage">claridad.</em>
              </span>
            </span>
            <span className="block overflow-hidden pb-2">
              <span
                className="animate-line-up block"
                style={{ animationDelay: "240ms" }}
              >
                Vive con{" "}
                <em className="font-serif italic text-sage">intención.</em>
              </span>
            </span>
          </h1>

          <p
            className="animate-fade-up mx-auto mt-6 max-w-xl text-lg leading-relaxed text-muted sm:text-xl"
            style={{ animationDelay: "380ms" }}
          >
            Una academia moderna de desarrollo personal. Aprende a
            organizar tu vida, ganar claridad mental y tomar mejores
            decisiones con un método simple, sin ruido.
          </p>

          <div
            className="animate-fade-up mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row"
            style={{ animationDelay: "500ms" }}
          >
            <Button href="#comienza" variant="primary" size="lg">
              Comenzar ahora
            </Button>
            <Button href="#metodo" variant="secondary" size="lg">
              Descubrir el método
            </Button>
          </div>

          <ul
            className="animate-fade-up mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2"
            style={{ animationDelay: "620ms" }}
          >
            {assurances.map((item) => (
              <li
                key={item}
                className="flex items-center gap-2 text-sm text-muted"
              >
                <Check className="h-4 w-4 text-sage" strokeWidth={2.5} />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div
          className="animate-fade-up relative mx-auto mt-20 max-w-4xl"
          style={{ animationDelay: "740ms" }}
        >
          <div
            className="absolute -inset-8 rounded-[3rem] bg-gradient-to-tr from-sage/25 via-transparent to-ink/10 blur-3xl"
            aria-hidden
          />

          <div className="relative overflow-hidden rounded-2xl border border-ink/10 bg-surface shadow-window ring-1 ring-ink/[0.04]">
            <div className="relative flex items-center border-b border-ink/[0.06] px-4 py-3">
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-zinc-200" />
                <span className="h-2.5 w-2.5 rounded-full bg-zinc-200" />
                <span className="h-2.5 w-2.5 rounded-full bg-zinc-200" />
              </div>
              <div className="absolute left-1/2 flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-mist px-3 py-1 text-[11px] text-muted">
                <Lock className="h-3 w-3" strokeWidth={2} aria-hidden />
                clarity.app/mi-espacio
              </div>
            </div>

            <div className="flex">
              <div className="hidden w-16 flex-col items-center gap-4 border-r border-ink/[0.06] py-7 sm:flex">
                {sidebarItems.map((item) => (
                  <span
                    key={item.label}
                    title={item.label}
                    className={`grid h-9 w-9 place-items-center rounded-xl transition-colors ${
                      item.active
                        ? "bg-sage-soft text-sage"
                        : "text-zinc-300"
                    }`}
                  >
                    <item.icon className="h-4.5 w-4.5" strokeWidth={1.75} />
                  </span>
                ))}
              </div>

              <div className="flex-1 p-6 sm:p-8">
                <div className="flex items-end justify-between">
                  <div>
                    <p className="text-sm text-muted">Miércoles, 7 de agosto</p>
                    <p className="mt-1 text-xl font-semibold tracking-tight">
                      Buenos días, Ana
                    </p>
                  </div>
                  <span className="hidden items-center gap-1.5 rounded-full border border-ink/10 px-3 py-1.5 text-xs font-medium text-muted sm:flex">
                    <Timer className="h-3.5 w-3.5 text-sage" strokeWidth={2} />
                    Modo foco
                  </span>
                </div>

                <div className="mt-6 rounded-2xl bg-ink p-5 text-white shadow-soft">
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-medium uppercase tracking-widest text-white/50">
                      Foco de hoy
                    </p>
                    <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-xs tabular-nums text-white/80">
                      25:00
                    </span>
                  </div>
                  <p className="mt-2 text-base font-medium">
                    Leer 20 minutos sin interrupciones
                  </p>
                  <div className="mt-4 flex items-center gap-3">
                    <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/15">
                      <div className="h-full w-[70%] rounded-full bg-sage-light" />
                    </div>
                    <span className="text-xs tabular-nums text-white/60">
                      70 %
                    </span>
                  </div>
                </div>

                <div className="mt-4 space-y-2">
                  {tasks.map((task) => (
                    <TaskRow key={task.label} {...task} />
                  ))}
                </div>

                <div className="mt-5 rounded-2xl border border-ink/[0.06] px-4 py-3.5">
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-medium text-muted">
                      Hábitos de la semana
                    </p>
                    <p className="text-xs tabular-nums text-sage">5 / 7</p>
                  </div>
                  <div className="mt-3 flex items-center gap-2">
                    {Array.from({ length: 7 }, (_, index) => (
                      <span
                        key={index}
                        className={`h-1.5 flex-1 rounded-full ${
                          index < 5 ? "bg-sage" : "bg-ink/[0.08]"
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <FloatingCard
            className="-left-6 top-12 animate-float"
            icon={<Lightbulb className="h-4 w-4" strokeWidth={2} />}
            title="Idea capturada"
            caption="Crear una rutina matinal"
            iconClass="bg-sage-soft text-sage"
          />
          <FloatingCard
            className="-right-6 bottom-14 animate-float-delay"
            icon={<Flame className="h-4 w-4" strokeWidth={2} />}
            title="12 días de racha"
            caption="Construyendo hábitos"
            iconClass="bg-ink text-white"
          />
        </div>
      </Container>
    </section>
  );
}

function TaskRow({ label, done }: { label: string; done?: boolean }) {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-ink/[0.06] bg-background px-4 py-3 transition-colors duration-300 hover:border-sage/30">
      <span
        className={`grid h-5 w-5 shrink-0 place-items-center rounded-full border transition-colors duration-300 ${
          done
            ? "border-sage bg-sage text-white"
            : "border-ink/20 bg-transparent"
        }`}
      >
        {done && <Check className="h-3 w-3" strokeWidth={3} />}
      </span>
      <span
        className={`text-sm ${
          done ? "text-muted line-through" : "text-foreground"
        }`}
      >
        {label}
      </span>
    </div>
  );
}

function FloatingCard({
  className,
  icon,
  title,
  caption,
  iconClass,
}: {
  className: string;
  icon: ReactNode;
  title: string;
  caption: string;
  iconClass: string;
}) {
  return (
    <div
      className={`absolute hidden items-center gap-3 rounded-2xl border border-ink/[0.08] bg-white px-4 py-3 shadow-window md:flex ${className}`}
    >
      <span
        className={`grid h-9 w-9 place-items-center rounded-xl ${iconClass}`}
      >
        {icon}
      </span>
      <div>
        <p className="text-sm font-semibold">{title}</p>
        <p className="text-xs text-muted">{caption}</p>
      </div>
    </div>
  );
}
