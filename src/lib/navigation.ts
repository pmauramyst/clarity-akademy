import { siteEmail } from "@/lib/site";

export type NavLink = {
  label: string;
  href: string;
};

export const primaryNav: NavLink[] = [
  { label: "Pilares", href: "#pilares" },
  { label: "Espacio", href: "#espacio" },
  { label: "Método", href: "#metodo" },
  { label: "Testimonios", href: "#testimonios" },
];

export const legalNav: NavLink[] = [
  { label: "Privacidad", href: "#" },
  { label: "Términos", href: "#" },
  { label: "Contacto", href: `mailto:${siteEmail}` },
];
