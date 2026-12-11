import type { Metadata } from "next";
import { EARNINGS_SCENARIOS, SITE } from "@/data/site";
import { CtaButton } from "@/components/CtaButton";
import { JsonLd } from "@/components/JsonLd";
import { buildBreadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Como Funciona o Curso de Unha em Gel Online e Quanto Dá para Ganhar",
  description:
    "Entenda como acessar as aulas imediatamente pela Kiwify, emitir os 4 certificados e veja projeções reais de faturamento atendendo com alongamento em gel.",
  alternates: { canonical: "/como-funciona" },
};

const STEPS = [
  {
    step: "1",
    title: "Inscrição segura na Kiwify",
    desc: `Clique no botão de inscrição e finalize por ${SITE.priceFormatted} (Pix ou cartão). A confirmação via Pix libera o acesso na hora.`,
  },
  {
    step: "2",
    title: "Acesso imediato por e-mail",
    desc: "Você recebe seu login da área de membros para assistir pelo celular, tablet ou computador quantas vezes quiser — acesso vitalício.",
  },
  {
    step: "3",
    title: "Prática guiada nas 4 técnicas",
    desc: "Siga o passo a passo de Molde F1, Postiça Realista, Soft Gel e Polygel e tire dúvidas no grupo VIP de alunas.",
  },
  {
    step: "4",
    title: "Emissão dos 4 certificados e primeiros atendimentos",
    desc: "Conclua as aulas, baixe seus 4 certificados e comece a cobrar de R$ 90 a R$ 150 por aplicação + manutenção mensal.",
  },
];

export default function ComoFuncionaPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-12 px-4 py-12 sm:px-6">
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Início", url: SITE.url },
          { name: "Como Funciona", url: `${SITE.url}/como-funciona` },
        ])}
      />

      <header className="space-y-4">
        <span className="text-xs font-bold uppercase tracking-wider text-brand-400">
          Passo a Passo
        </span>
        <h1 className="font-display text-3xl font-bold text-white sm:text-5xl">
          Como funciona o Curso de Unha em Gel Online
        </h1>
        <p className="max-w-3xl text-zinc-300">
          Em menos de 5 minutos após a inscrição você já está assistindo à
          primeira aula e planejando seus primeiros atendimentos.
        </p>
      </header>

      <div className="grid gap-5 sm:grid-cols-2">
        {STEPS.map((s) => (
          <div key={s.step} className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-brand-600 text-sm font-bold text-white">
              {s.step}
            </span>
            <h2 className="mt-3 text-lg font-bold text-white">{s.title}</h2>
            <p className="mt-2 text-sm text-zinc-300">{s.desc}</p>
          </div>
        ))}
      </div>

      <section className="space-y-4">
        <h2 className="font-display text-2xl font-bold text-white">
          Projeção de faturamento como Nail Designer
        </h2>
        <div className="grid gap-4 sm:grid-cols-3">
          {EARNINGS_SCENARIOS.map((sc) => (
            <div key={sc.level} className="rounded-2xl border border-zinc-800 bg-zinc-950 p-5">
              <div className="text-sm font-bold text-white">{sc.level}</div>
              <div className="mt-1 text-xs text-zinc-400">{sc.clientsPerDay}</div>
              <div className="mt-3 text-2xl font-extrabold text-emerald-400">{sc.monthly}</div>
              <div className="text-xs text-zinc-400">Ticket médio {sc.avgTicket}</div>
            </div>
          ))}
        </div>
      </section>

      <div className="text-center">
        <CtaButton label={`Começar Agora por ${SITE.priceFormatted}`} />
      </div>
    </div>
  );
}
