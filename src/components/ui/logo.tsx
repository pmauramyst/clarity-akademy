import Link from "next/link";
import { Sparkles } from "lucide-react";

type LogoProps = {
  dark?: boolean;
};

export function Logo({ dark = false }: LogoProps) {
  return (
    <Link href="/" className="group flex items-center gap-2.5" aria-label="Clarity Akademy — Inicio">
      <span
        className={`grid h-8 w-8 place-items-center rounded-[10px] shadow-soft transition-transform duration-300 group-hover:scale-105 ${
          dark ? "bg-white text-navy" : "bg-ink text-white"
        }`}
      >
        <Sparkles className="h-4 w-4" strokeWidth={2} />
      </span>
      <span
        className={`text-[15px] font-semibold tracking-tight ${
          dark ? "text-white" : "text-foreground"
        }`}
      >
        Clarity Akademy
      </span>
    </Link>
  );
}
