import type { Metadata } from "next";
import { COMPLEMENTARY_PRODUCTS, SITE } from "@/data/site";
import { CtaButton } from "@/components/CtaButton";
import { JsonLd } from "@/components/JsonLd";
import { buildBreadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Cursos Complementares de Beleza, Manicure Russa, Fibra e Cílios",
  description:
    "Amplie seu faturamento com formações complementares selecionadas na Kiwify: Molde Russo, Apostila Fibra de Vidro, Cílios Express, Pack Cílios e Sobrancelhas.",
  alternates: { canonical: "/produtos" },
};

export default function ProdutosPage() {
  return (
    <div className="mx-auto max-w-6xl space-y-10 px-4 py-12 sm:px-6">
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Início", url: SITE.url },
          { name: "Cursos Extras", url: `${SITE.url}/produtos` },
        ])}
      />

      <header className="space-y-3">
        <span className="text-xs font-bold uppercase tracking-wider text-brand-400">
          Catálogo Selecionado · Kiwify
        </span>
        <h1 className="font-display text-3xl font-bold text-white sm:text-5xl">
          Cursos Complementares para Aumentar seu Ticket Médio
        </h1>
        <p className="max-w-3xl text-zinc-300">
          Além do <strong>{SITE.courseName}</strong>, conheça formações
          complementares de beleza para oferecer mais serviços para a mesma
          cliente.
        </p>
      </header>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {COMPLEMENTARY_PRODUCTS.map((prod) => (
          <article
            key={prod.name}
            className="flex flex-col overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900/60"
          >
            <img
              src={prod.image}
              alt={prod.name}
              title={prod.name}
              width={420}
              height={240}
              loading="lazy"
              decoding="async"
              className="h-48 w-full object-cover"
            />
            <div className="flex flex-1 flex-col p-5">
              <span className="w-fit rounded-full bg-brand-500/15 px-2.5 py-0.5 text-[11px] font-bold text-brand-300">
                {prod.tag}
              </span>
              <h2 className="mt-2.5 text-lg font-bold text-white">{prod.name}</h2>
              <p className="mt-2 flex-1 text-xs leading-relaxed text-zinc-400">
                {prod.description}
              </p>
              <div className="mt-5">
                <CtaButton
                  label="Ver Produto na Kiwify"
                  href={prod.url}
                  className="w-full py-2.5 text-xs"
                />
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
