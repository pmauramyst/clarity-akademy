import Link from "next/link";
import { Container } from "@/components/ui/container";
import { Logo } from "@/components/ui/logo";
import { primaryNav, legalNav } from "@/lib/navigation";

export function Footer() {
  return (
    <footer className="bg-navy text-white/70">
      <Container>
        <div className="grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <Logo dark />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/60">
              Piensa con claridad. Vive con intención. Un espacio
              dedicado a tu desarrollo personal, tu organización y tu
              paz mental.
            </p>
          </div>

          <nav aria-label="Explorar">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-white/50">
              Explorar
            </h3>
            <ul className="mt-5 space-y-3">
              {primaryNav.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Legal">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-white/50">
              Legal
            </h3>
            <ul className="mt-5 space-y-3">
              {legalNav.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="flex flex-col items-center justify-between gap-3 border-t border-white/10 py-6 sm:flex-row">
          <p className="text-xs text-white/60">
            &copy; {new Date().getFullYear()} Clarity Akademy. Todos
            los derechos reservados.
          </p>
          <p className="text-xs text-white/60">Hecho con calma.</p>
        </div>
      </Container>
    </footer>
  );
}
