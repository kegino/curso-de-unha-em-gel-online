import Link from "next/link";
import { Sparkles } from "lucide-react";
import { SITE } from "@/data/site";

const NAV_LINKS = [
  { href: "/conteudo", label: "Conteúdo" },
  { href: "/como-funciona", label: "Como Funciona" },
  { href: "/beneficios", label: "Benefícios" },
  { href: "/produtos", label: "Cursos Extras" },
  { href: "/blog", label: "Blog" },
  { href: "/faq", label: "Dúvidas" },
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-zinc-800/80 bg-zinc-950/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
        <Link
          href="/"
          className="flex items-center gap-2.5 text-sm font-bold tracking-tight text-white"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 text-white shadow-md shadow-brand-600/30">
            <Sparkles className="h-4 w-4" aria-hidden="true" />
          </span>
          <span className="flex flex-col leading-tight">
            <span>Academia Nails</span>
            <span className="text-[11px] font-medium text-brand-300">
              Curso de Unha em Gel Online
            </span>
          </span>
        </Link>

        <nav aria-label="Navegação principal" className="hidden items-center gap-5 md:flex">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-zinc-300 transition-colors hover:text-white"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <a
          href={SITE.affiliateUrl}
          target="_blank"
          rel="sponsored nofollow noopener noreferrer"
          className="rounded-full bg-brand-600 px-4 py-2 text-xs font-bold text-white shadow-md shadow-brand-600/30 transition-colors hover:bg-brand-500 sm:text-sm"
        >
          Comprar {SITE.priceFormatted}
        </a>
      </div>
    </header>
  );
}
