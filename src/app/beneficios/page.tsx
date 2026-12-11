import type { Metadata } from "next";
import { Award, CheckCircle2, Clock, ShieldCheck, Sparkles, Users } from "lucide-react";
import { SITE } from "@/data/site";
import { CtaButton } from "@/components/CtaButton";
import { JsonLd } from "@/components/JsonLd";
import { buildBreadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Benefícios, 4 Certificados e Garantia — Curso de Unha em Gel Online",
  description:
    "Confira todos os benefícios do curso Alongamentos Express Molde F1: 4 certificados válidos, acesso vitalício, grupo VIP, garantia de 7 dias e pagamento único de R$ 29,90.",
  alternates: { canonical: "/beneficios" },
};

const BENEFITS = [
  {
    icon: Award,
    title: "4 Certificados Inclusos",
    desc: "Certificação individual para Molde F1, Postiça Realista, Soft Gel e Polygel para exibir no seu espaço e redes sociais.",
  },
  {
    icon: Clock,
    title: "Acesso Vitalício Sem Mensalidade",
    desc: "Pague uma única vez R$ 29,90 e revise as aulas para sempre pelo celular ou computador.",
  },
  {
    icon: Users,
    title: "Grupo VIP de Alunas",
    desc: "Troque experiências, mostre seus treinos e tire dúvidas diretamente com outras profissionais.",
  },
  {
    icon: Sparkles,
    title: "Foco em Velocidade (Express)",
    desc: "Reduza o tempo em mesa para 45–60 minutos e atenda mais clientes no mesmo dia.",
  },
  {
    icon: ShieldCheck,
    title: "Garantia Incondicional de 7 Dias",
    desc: "Teste o conteúdo sem risco pela plataforma Kiwify: se não gostar, peça reembolso integral dentro de 7 dias.",
  },
  {
    icon: CheckCircle2,
    title: "Ideal para Iniciantes e Profissionais",
    desc: "Didática direta que funciona tanto para quem nunca segurou um pincel quanto para manicures que querem migrar para o gel.",
  },
];

export default function BeneficiosPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-12 px-4 py-12 sm:px-6">
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Início", url: SITE.url },
          { name: "Benefícios", url: `${SITE.url}/beneficios` },
        ])}
      />

      <header className="space-y-4">
        <span className="text-xs font-bold uppercase tracking-wider text-brand-400">
          Por que escolher a Academia Nails
        </span>
        <h1 className="font-display text-3xl font-bold text-white sm:text-5xl">
          Benefícios do Curso de Unha em Gel Online
        </h1>
        <p className="max-w-3xl text-zinc-300">
          Tudo o que você precisa para sair do zero com confiança, acelerar seu
          atendimento e construir renda recorrente no mercado de beleza.
        </p>
      </header>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {BENEFITS.map((b) => {
          const Icon = b.icon;
          return (
            <div key={b.title} className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-500/20 text-brand-400">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="mt-4 text-lg font-bold text-white">{b.title}</h2>
              <p className="mt-2 text-sm text-zinc-400">{b.desc}</p>
            </div>
          );
        })}
      </div>

      <div className="text-center">
        <CtaButton label={`Garantir Todos os Benefícios (${SITE.priceFormatted})`} />
      </div>
    </div>
  );
}
