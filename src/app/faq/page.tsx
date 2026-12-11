import type { Metadata } from "next";
import faqs from "@/data/faqs.json";
import { SITE } from "@/data/site";
import { CtaButton } from "@/components/CtaButton";
import { JsonLd } from "@/components/JsonLd";
import { buildBreadcrumbSchema, buildFaqSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Perguntas Frequentes (FAQ) — Curso de Unha em Gel Online",
  description:
    "Respostas diretas sobre certificados, acesso vitalício, garantia de 7 dias, materiais para iniciantes e pagamento seguro na Kiwify do Curso de Unha em Gel Online.",
  alternates: { canonical: "/faq" },
};

export default function FaqPage() {
  return (
    <div className="mx-auto max-w-4xl space-y-10 px-4 py-12 sm:px-6">
      <JsonLd
        data={[
          buildFaqSchema(faqs),
          buildBreadcrumbSchema([
            { name: "Início", url: SITE.url },
            { name: "Perguntas Frequentes", url: `${SITE.url}/faq` },
          ]),
        ]}
      />

      <header className="space-y-3">
        <span className="text-xs font-bold uppercase tracking-wider text-brand-400">
          Dúvidas Comuns
        </span>
        <h1 className="font-display text-3xl font-bold text-white sm:text-5xl">
          Perguntas Frequentes sobre o Curso de Unha em Gel Online
        </h1>
      </header>

      <div className="space-y-3">
        {faqs.map((item) => (
          <details
            key={item.question}
            open
            className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5"
          >
            <summary className="cursor-pointer font-bold text-white">
              {item.question}
            </summary>
            <p className="mt-2.5 text-sm leading-relaxed text-zinc-300">
              {item.answer}
            </p>
          </details>
        ))}
      </div>

      <div className="rounded-3xl border border-brand-500/30 bg-brand-950/40 p-8 text-center">
        <h2 className="font-display text-2xl font-bold text-white">
          Pronta para começar hoje por {SITE.priceFormatted}?
        </h2>
        <div className="mt-5">
          <CtaButton />
        </div>
      </div>
    </div>
  );
}
