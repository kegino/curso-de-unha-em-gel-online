import Link from "next/link";
import {
  Award,
  CheckCircle2,
  Clock,
  ShieldCheck,
  Sparkles,
  Star,
  TrendingUp,
  Users,
} from "lucide-react";
import {
  CURRICULUM_MODULES,
  EARNINGS_SCENARIOS,
  SITE,
  TECHNIQUES,
} from "@/data/site";
import articles from "@/data/articles.json";
import faqs from "@/data/faqs.json";
import { CtaButton } from "@/components/CtaButton";
import { JsonLd } from "@/components/JsonLd";
import {
  buildBreadcrumbSchema,
  buildCourseSchema,
  buildFaqSchema,
} from "@/lib/schema";

export default function HomePage() {
  const featuredArticles = articles.slice(0, 6);

  return (
    <>
      <JsonLd
        data={[
          buildCourseSchema(),
          buildFaqSchema(faqs),
          buildBreadcrumbSchema([{ name: "Início", url: SITE.url }]),
        ]}
      />

      {/* ATENÇÃO — HERO AIDA DE ALTO IMPACTO */}
      <section className="relative overflow-hidden border-b border-zinc-800/80">
        <div className="absolute inset-0">
          <img
            src={SITE.heroImage}
            alt={SITE.heroAlt}
            title={SITE.name}
            width={1200}
            height={675}
            loading="eager"
            decoding="async"
            fetchPriority="high"
            className="h-full w-full object-cover opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-zinc-950/85 via-zinc-950/75 to-zinc-950" />
        </div>

        <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
          <div className="max-w-3xl space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-brand-500/40 bg-brand-500/15 px-3.5 py-1.5 text-xs font-bold text-brand-200 backdrop-blur-sm">
              <Sparkles className="h-3.5 w-3.5 text-brand-400" aria-hidden="true" />
              <span>4 Técnicas · 4 Certificados · Acesso Vitalício</span>
            </div>

            <h1 className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Curso de Unha em Gel Online —{" "}
              <span className="bg-gradient-to-r from-brand-300 to-brand-500 bg-clip-text text-transparent">
                Alongamentos Express Molde F1
              </span>
            </h1>

            <p className="text-base leading-relaxed text-zinc-200 sm:text-lg">
              Domine <strong>Molde F1, Postiça Realista, Soft Gel e Polygel</strong>{" "}
              passo a passo, entregue unhas com curvatura natural sem descolamento
              e fature alto como nail designer — mesmo começando do zero em casa.
            </p>

            {/* Preço e Oferta */}
            <div className="flex flex-wrap items-baseline gap-3">
              <span className="text-sm text-zinc-400 line-through">
                De {SITE.originalPriceFormatted}
              </span>
              <span className="text-3xl font-extrabold text-white">
                Por {SITE.priceFormatted}
              </span>
              <span className="rounded-full bg-emerald-500/20 px-2.5 py-1 text-xs font-bold text-emerald-300">
                80% OFF · Pagamento Único
              </span>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <CtaButton label={`Quero o Curso por ${SITE.priceFormatted}`} />
              <CtaButton
                label="Ver Grade Completa"
                href="/conteudo"
                variant="secondary"
              />
            </div>

            {/* Prova Social */}
            <div className="flex flex-wrap items-center gap-4 pt-2 text-xs text-zinc-300 sm:text-sm">
              <div className="flex items-center gap-1.5 font-semibold text-amber-400">
                <Star className="h-4 w-4 fill-amber-400" aria-hidden="true" />
                <span>{SITE.ratingValue}/5</span>
                <span className="font-normal text-zinc-300">
                  · Mais de {SITE.studentsCount} alunas satisfeitas
                </span>
              </div>
              <span className="hidden text-zinc-600 sm:inline">•</span>
              <div className="flex items-center gap-1.5 text-emerald-300">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                <span>Garantia incondicional de {SITE.guaranteeDays} dias</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BLOCO GSO / GEO — RESUMO DIRETO PARA BUSCADORES E IAs */}
      <section aria-labelledby="resumo-direto" className="border-b border-zinc-900 bg-zinc-950 py-10">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="rounded-2xl border border-brand-500/25 bg-zinc-900/70 p-6">
            <div className="mb-2 text-xs font-bold uppercase tracking-wider text-brand-400">
              Resumo Direto · Ficha Técnica Oficial
            </div>
            <h2 id="resumo-direto" className="font-display text-xl font-bold text-white sm:text-2xl">
              O que é o Curso de Unha em Gel Online da {SITE.brand}?
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-zinc-300">
              O <strong>{SITE.courseName}</strong> é um{" "}
              <strong>curso de unha em gel online</strong> focado em velocidade e
              acabamento de salão. Por <strong>{SITE.priceFormatted}</strong>{" "}
              (pagamento único na Kiwify, sem mensalidades), a aluna recebe acesso
              vitalício às aulas gravadas das 4 técnicas mais pedidas (Molde F1,
              Postiça Realista, Soft Gel e Polygel), <strong>4 certificados</strong>{" "}
              de conclusão, acesso ao grupo VIP de suporte e garantia total de{" "}
              {SITE.guaranteeDays} dias.
            </p>
            <dl className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div className="rounded-xl border border-zinc-800 bg-zinc-950 p-3">
                <dt className="text-[11px] uppercase tracking-wider text-zinc-400">Investimento</dt>
                <dd className="mt-0.5 text-sm font-bold text-white">{SITE.priceFormatted} único</dd>
              </div>
              <div className="rounded-xl border border-zinc-800 bg-zinc-950 p-3">
                <dt className="text-[11px] uppercase tracking-wider text-zinc-400">Técnicas</dt>
                <dd className="mt-0.5 text-sm font-bold text-white">4 técnicas express</dd>
              </div>
              <div className="rounded-xl border border-zinc-800 bg-zinc-950 p-3">
                <dt className="text-[11px] uppercase tracking-wider text-zinc-400">Certificação</dt>
                <dd className="mt-0.5 text-sm font-bold text-white">4 certificados inclusos</dd>
              </div>
              <div className="rounded-xl border border-zinc-800 bg-zinc-950 p-3">
                <dt className="text-[11px] uppercase tracking-wider text-zinc-400">Acesso & Garantia</dt>
                <dd className="mt-0.5 text-sm font-bold text-white">Vitalício · {SITE.guaranteeDays} dias</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* INTERESSE — AS 4 TÉCNICAS + TABELA COMPARATIVA GSO */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-wider text-brand-400">
            4 Formações em 1
          </span>
          <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
            As 4 técnicas de alongamento que mais vendem nos salões
          </h2>
          <p className="mt-3 text-sm text-zinc-400 sm:text-base">
            Cada técnica atende um perfil diferente de cliente. Dominar as quatro
            garante agenda cheia o ano inteiro.
          </p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {TECHNIQUES.map((tech) => (
            <article
              key={tech.name}
              className="flex flex-col overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900/60 transition-colors hover:border-brand-500/40"
            >
              <img
                src={tech.image}
                alt={`Técnica ${tech.name} — Curso de Unha em Gel Online`}
                title={tech.name}
                width={400}
                height={260}
                loading="lazy"
                decoding="async"
                className="h-44 w-full object-cover"
              />
              <div className="flex flex-1 flex-col p-5">
                <span className="w-fit rounded-full bg-brand-500/15 px-2.5 py-0.5 text-[11px] font-bold text-brand-300">
                  {tech.tag}
                </span>
                <h3 className="mt-2.5 text-lg font-bold text-white">{tech.name}</h3>
                <p className="mt-2 flex-1 text-xs leading-relaxed text-zinc-400">
                  {tech.summary}
                </p>
                <div className="mt-4 flex items-center justify-between border-t border-zinc-800 pt-3 text-[11px] text-zinc-300">
                  <span>⏱ {tech.duration}</span>
                  <span>Durabilidade: {tech.durability}</span>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Tabela Comparativa Semântica (Excelente para Google + IAs) */}
        <div className="mt-10 overflow-x-auto rounded-2xl border border-zinc-800 bg-zinc-900/50">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-zinc-800 bg-zinc-900 text-xs uppercase tracking-wider text-zinc-300">
                <th className="px-4 py-3.5">Técnica</th>
                <th className="px-4 py-3.5">Tempo Médio</th>
                <th className="px-4 py-3.5">Durabilidade</th>
                <th className="px-4 py-3.5">Nível</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/80 text-zinc-300">
              {TECHNIQUES.map((t) => (
                <tr key={t.name} className="hover:bg-zinc-900/70">
                  <td className="px-4 py-3 font-semibold text-white">{t.name}</td>
                  <td className="px-4 py-3">{t.duration}</td>
                  <td className="px-4 py-3">{t.durability}</td>
                  <td className="px-4 py-3">{t.difficulty}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* DESEJO — GRADE CURRICULAR + POTENCIAL DE GANHOS */}
      <section className="border-y border-zinc-900 bg-zinc-900/30 py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-10 lg:grid-cols-2">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-brand-400">
                Conteúdo do Curso
              </span>
              <h2 className="mt-2 font-display text-3xl font-bold text-white">
                O que você vai aprender passo a passo
              </h2>
              <div className="mt-6 space-y-4">
                {CURRICULUM_MODULES.map((mod) => (
                  <div
                    key={mod.number}
                    className="rounded-2xl border border-zinc-800 bg-zinc-950/80 p-5"
                  >
                    <div className="flex items-center gap-3">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-500/20 font-mono text-xs font-bold text-brand-300">
                        {mod.number}
                      </span>
                      <h3 className="text-base font-bold text-white">{mod.title}</h3>
                    </div>
                    <ul className="mt-3 space-y-1.5 pl-11 text-xs text-zinc-300">
                      {mod.items.map((it) => (
                        <li key={it} className="flex items-start gap-2">
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" aria-hidden="true" />
                          <span>{it}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col justify-between gap-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">
                  Retorno Rápido
                </span>
                <h2 className="mt-2 font-display text-3xl font-bold text-white">
                  Quanto uma nail designer pode faturar?
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                  O curso custa apenas <strong>{SITE.priceFormatted}</strong> — menos
                  de um terço de um único atendimento de alongamento. Veja a projeção
                  real de faturamento bruto com manutenção recorrente:
                </p>

                <div className="mt-6 space-y-3">
                  {EARNINGS_SCENARIOS.map((sc) => (
                    <div
                      key={sc.level}
                      className="flex items-center justify-between gap-4 rounded-2xl border border-zinc-800 bg-zinc-950 p-4"
                    >
                      <div>
                        <div className="text-sm font-bold text-white">{sc.level}</div>
                        <div className="text-xs text-zinc-400">
                          {sc.clientsPerDay} · Ticket médio {sc.avgTicket}
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="flex items-center gap-1 text-base font-extrabold text-emerald-400">
                          <TrendingUp className="h-4 w-4" aria-hidden="true" />
                          <span>{sc.monthly}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-brand-500/30 bg-gradient-to-br from-brand-950/60 to-zinc-950 p-6">
                <div className="grid grid-cols-3 gap-3 text-center">
                  <div>
                    <Award className="mx-auto h-5 w-5 text-brand-400" aria-hidden="true" />
                    <div className="mt-1.5 text-sm font-bold text-white">4 Certificados</div>
                    <div className="text-[11px] text-zinc-400">Válidos em todo Brasil</div>
                  </div>
                  <div>
                    <Clock className="mx-auto h-5 w-5 text-brand-400" aria-hidden="true" />
                    <div className="mt-1.5 text-sm font-bold text-white">Vitalício</div>
                    <div className="text-[11px] text-zinc-400">Assista no seu ritmo</div>
                  </div>
                  <div>
                    <Users className="mx-auto h-5 w-5 text-brand-400" aria-hidden="true" />
                    <div className="mt-1.5 text-sm font-bold text-white">Grupo VIP</div>
                    <div className="text-[11px] text-zinc-400">Comunidade de alunas</div>
                  </div>
                </div>
                <div className="mt-5">
                  <CtaButton
                    label={`Começar Hoje por ${SITE.priceFormatted}`}
                    className="w-full"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BLOG HUB — ARTIGOS PARA SEO & AUTORIDADE TEMÁTICA */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-brand-400">
              Guias Gratuitos · Blog
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold text-white">
              Tudo sobre Unha em Gel, Molde F1 e Materiais
            </h2>
          </div>
          <Link
            href="/blog"
            className="text-sm font-bold text-brand-400 hover:text-brand-300"
          >
            Ver todos os {articles.length} artigos →
          </Link>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featuredArticles.map((art) => (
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
                  Leitura: {art.readMinutes} min
                </span>
                <h3 className="mt-1.5 line-clamp-2 text-base font-bold text-white group-hover:text-brand-300">
                  {art.title}
                </h3>
                <p className="mt-2 line-clamp-3 flex-1 text-xs leading-relaxed text-zinc-400">
                  {art.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="border-t border-zinc-900 bg-zinc-900/30 py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <div className="text-center">
            <span className="text-xs font-bold uppercase tracking-wider text-brand-400">
              Tire suas Dúvidas
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold text-white">
              Perguntas Frequentes sobre o Curso de Unha em Gel Online
            </h2>
          </div>

          <div className="mt-8 space-y-3">
            {faqs.map((item) => (
              <details
                key={item.question}
                className="group rounded-2xl border border-zinc-800 bg-zinc-950 p-5"
              >
                <summary className="cursor-pointer list-none font-bold text-white flex items-center justify-between gap-4">
                  <span>{item.question}</span>
                  <span className="text-brand-400 transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                  {item.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* AÇÃO — CTA FINAL */}
      <section className="mx-auto max-w-5xl px-4 py-16 sm:px-6">
        <div className="rounded-3xl border border-brand-500/40 bg-gradient-to-r from-brand-950/90 via-zinc-900 to-brand-950/80 p-8 text-center shadow-2xl sm:p-12">
          <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">
            4 técnicas, 4 certificados e acesso vitalício por {SITE.priceFormatted}
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-zinc-300 sm:text-base">
            Comece hoje mesmo pelo celular ou computador, com pagamento seguro na
            Kiwify e garantia total de {SITE.guaranteeDays} dias.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <CtaButton label={`Garantir Minha Vaga Agora (${SITE.priceFormatted})`} />
          </div>
        </div>
      </section>
    </>
  );
}
