import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import articles from "@/data/articles.json";
import { SITE } from "@/data/site";
import { CtaButton } from "@/components/CtaButton";
import { JsonLd } from "@/components/JsonLd";
import { buildBlogPostingSchema, buildBreadcrumbSchema } from "@/lib/schema";

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const article = articles.find((a) => a.slug === params.slug);
  if (!article) return { title: "Artigo não encontrado" };

  return {
    title: article.title,
    description: article.description,
    alternates: { canonical: `/blog/${article.slug}` },
    openGraph: {
      type: "article",
      url: `${SITE.url}/blog/${article.slug}`,
      title: article.title,
      description: article.description,
      publishedTime: article.publishedAt,
      modifiedTime: article.updatedAt,
      images: [{ url: article.image, width: 1200, height: 675, alt: article.imageAlt }],
    },
  };
}

export default function BlogArticlePage({ params }: { params: { slug: string } }) {
  const article = articles.find((a) => a.slug === params.slug);
  if (!article) notFound();

  const related = articles.filter((a) => a.slug !== article.slug).slice(0, 3);

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <JsonLd
        data={[
          buildBlogPostingSchema(article),
          buildBreadcrumbSchema([
            { name: "Início", url: SITE.url },
            { name: "Blog", url: `${SITE.url}/blog` },
            { name: article.title, url: `${SITE.url}/blog/${article.slug}` },
          ]),
        ]}
      />

      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-xs text-zinc-400">
        <Link href="/" className="hover:text-white">Início</Link>
        <span>/</span>
        <Link href="/blog" className="hover:text-white">Blog</Link>
        <span>/</span>
        <span className="text-zinc-200">{article.title}</span>
      </nav>

      <article>
        <header className="space-y-4">
          <div className="flex flex-wrap items-center gap-3 text-xs text-brand-300">
            <span>Guia Prático · Unha em Gel</span>
            <span>•</span>
            <span>Leitura de {article.readMinutes} min</span>
            <span>•</span>
            <time dateTime={article.updatedAt}>Atualizado em {article.updatedAt}</time>
          </div>

          <h1 className="font-display text-3xl font-bold leading-tight text-white sm:text-4xl">
            {article.title}
          </h1>

          {/* Bloco GSO / GEO — Resposta Direta */}
          <div className="rounded-2xl border border-brand-500/30 bg-brand-500/10 p-4 text-sm leading-relaxed text-zinc-200">
            <div className="mb-1 text-[11px] font-bold uppercase tracking-wider text-brand-300">
              Resumo Direto
            </div>
            <p>{article.summary}</p>
          </div>

          <img
            src={article.image}
            alt={article.imageAlt}
            title={article.title}
            width={1000}
            height={560}
            loading="eager"
            decoding="async"
            fetchPriority="high"
            className="w-full rounded-2xl border border-zinc-800 object-cover"
          />
        </header>

        {/* Conteúdo completo do artigo */}
        <div
          className="article-prose mt-8"
          dangerouslySetInnerHTML={{ __html: article.bodyHtml }}
        />

        {/* CTA de Conversão no final do artigo */}
        <aside className="mt-10 rounded-3xl border border-brand-500/40 bg-gradient-to-r from-brand-950/90 to-zinc-900 p-6 sm:p-8">
          <div className="text-xs font-bold uppercase tracking-wider text-brand-300">
            Oferta Especial · {SITE.brand}
          </div>
          <h2 className="mt-1 font-display text-2xl font-bold text-white">
            Aprenda Molde F1, Postiça Realista, Soft Gel e Polygel por {SITE.priceFormatted}
          </h2>
          <p className="mt-2 text-sm text-zinc-300">
            Acesso vitalício, 4 certificados inclusos, grupo VIP de alunas e
            garantia de {SITE.guaranteeDays} dias pela Kiwify.
          </p>
          <div className="mt-5">
            <CtaButton label={`Quero o Curso Completo por ${SITE.priceFormatted}`} />
          </div>
        </aside>
      </article>

      {/* Links Internos (Artigos Relacionados) */}
      <section className="mt-14 border-t border-zinc-800 pt-10">
        <h2 className="font-display text-2xl font-bold text-white">
          Continue lendo
        </h2>
        <div className="mt-5 grid gap-5 sm:grid-cols-3">
          {related.map((rel) => (
            <Link
              key={rel.slug}
              href={`/blog/${rel.slug}`}
              className="group rounded-2xl border border-zinc-800 bg-zinc-900/50 p-4 transition-colors hover:border-brand-500/40"
            >
              <div className="text-sm font-bold text-white group-hover:text-brand-300">
                {rel.title}
              </div>
              <p className="mt-2 line-clamp-2 text-xs text-zinc-400">
                {rel.description}
              </p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
