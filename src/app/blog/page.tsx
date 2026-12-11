import type { Metadata } from "next";
import Link from "next/link";
import articles from "@/data/articles.json";
import { SITE } from "@/data/site";
import { JsonLd } from "@/components/JsonLd";
import { buildBreadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Blog — Guias Completos de Unha em Gel, Molde F1, Soft Gel e Polygel",
  description:
    "10 guias práticos e atualizados sobre curso de unha em gel online, Molde F1, Soft Gel vs Polygel, postiça realista, materiais para iniciantes e precificação.",
  alternates: { canonical: "/blog" },
};

export default function BlogIndexPage() {
  return (
    <div className="mx-auto max-w-6xl space-y-10 px-4 py-12 sm:px-6">
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Início", url: SITE.url },
          { name: "Blog", url: `${SITE.url}/blog` },
        ])}
      />

      <header className="space-y-3">
        <span className="text-xs font-bold uppercase tracking-wider text-brand-400">
          Hub de Conteúdo · {articles.length} Guias Completos
        </span>
        <h1 className="font-display text-3xl font-bold text-white sm:text-5xl">
          Blog do Curso de Unha em Gel Online
        </h1>
        <p className="max-w-3xl text-zinc-300">
          Artigos aprofundados para quem quer dominar alongamento de unhas em
          gel, evitar descolamento, montar o kit inicial e precificar com lucro.
        </p>
      </header>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {articles.map((art) => (
          <Link
            key={art.slug}
            href={`/blog/${art.slug}`}
            className="group flex flex-col overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900/50 transition-all hover:border-brand-500/40 hover:bg-zinc-900"
          >
            <img
              src={art.image}
              alt={art.imageAlt}
              title={art.title}
              width={420}
              height={240}
              loading="lazy"
              decoding="async"
              className="h-44 w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
            />
            <div className="flex flex-1 flex-col p-5">
              <span className="text-[11px] font-semibold text-brand-300">
                Leitura: {art.readMinutes} min · Atualizado em {art.updatedAt}
              </span>
              <h2 className="mt-1.5 text-base font-bold text-white group-hover:text-brand-300">
                {art.title}
              </h2>
              <p className="mt-2 line-clamp-3 flex-1 text-xs leading-relaxed text-zinc-400">
                {art.description}
              </p>
              <span className="mt-4 text-xs font-bold text-brand-400">
                Ler guia completo →
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
