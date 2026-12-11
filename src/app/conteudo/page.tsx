import type { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";
import { CURRICULUM_MODULES, SITE, TECHNIQUES } from "@/data/site";
import { CtaButton } from "@/components/CtaButton";
import { JsonLd } from "@/components/JsonLd";
import { buildBreadcrumbSchema, buildCourseSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Grade Curricular — O que você aprende no Curso de Unha em Gel Online",
  description:
    "Veja todos os módulos do Curso de Unha em Gel Online Molde F1: preparação sem descolamento, Molde F1, Postiça Realista, Soft Gel, Polygel, francesinha e manutenção.",
  alternates: { canonical: "/conteudo" },
};

export default function ConteudoPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-12 px-4 py-12 sm:px-6">
      <JsonLd
        data={[
          buildCourseSchema(),
          buildBreadcrumbSchema([
            { name: "Início", url: SITE.url },
            { name: "Conteúdo", url: `${SITE.url}/conteudo` },
          ]),
        ]}
      />

      <header className="space-y-4">
        <span className="text-xs font-bold uppercase tracking-wider text-brand-400">
          Grade Curricular Completa
        </span>
        <h1 className="font-display text-3xl font-bold text-white sm:text-5xl">
          O que você vai aprender no {SITE.courseName}
        </h1>
        <p className="max-w-3xl text-zinc-300">
          Do preparo químico correto até o acabamento espelhado: cada módulo foi
          organizado para você dominar as 4 técnicas express com segurança.
        </p>
      </header>

      <div className="grid gap-6 md:grid-cols-2">
        {CURRICULUM_MODULES.map((mod) => (
          <section
            key={mod.number}
            className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-500/20 font-mono text-sm font-bold text-brand-300">
                {mod.number}
              </span>
              <h2 className="text-lg font-bold text-white">{mod.title}</h2>
            </div>
            <ul className="mt-4 space-y-2.5 text-sm text-zinc-300">
              {mod.items.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <section className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6">
        <h2 className="font-display text-2xl font-bold text-white">
          Comparativo das 4 Técnicas Inclusas
        </h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {TECHNIQUES.map((t) => (
            <div key={t.name} className="rounded-xl border border-zinc-800 bg-zinc-950 p-4">
              <div className="font-bold text-white">{t.name}</div>
              <p className="mt-1 text-xs text-zinc-400">{t.summary}</p>
              <div className="mt-2 text-xs text-brand-300">
                Tempo médio: {t.duration} · Durabilidade: {t.durability}
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="rounded-3xl border border-brand-500/30 bg-brand-950/40 p-8 text-center">
        <h2 className="font-display text-2xl font-bold text-white">
          Comece hoje com acesso vitalício por {SITE.priceFormatted}
        </h2>
        <div className="mt-5">
          <CtaButton />
        </div>
      </div>
    </div>
  );
}
