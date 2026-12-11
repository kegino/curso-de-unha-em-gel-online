import type { Metadata } from "next";
import { SITE } from "@/data/site";

export const metadata: Metadata = {
  title: "Termos de Uso",
  description: `Termos e condições de uso do portal informativo ${SITE.domain}.`,
  alternates: { canonical: "/termos-de-uso" },
};

export default function TermosPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-5 px-4 py-12 text-sm leading-relaxed text-zinc-300 sm:px-6">
      <h1 className="font-display text-3xl font-bold text-white">Termos de Uso</h1>
      <p>
        Ao acessar <strong>{SITE.domain}</strong>, você concorda que todo o
        conteúdo editorial tem caráter informativo e educacional sobre técnicas
        de alongamento de unhas em gel.
      </p>
      <p>
        Os valores, condições de pagamento e garantia de {SITE.guaranteeDays}{" "}
        dias exibidos referem-se à oferta vigente do produtor na plataforma
        Kiwify e podem ser alterados pelo produtor a qualquer momento.
      </p>
      <p>
        As projeções de faturamento apresentadas são exemplos matemáticos
        ilustrativos e variam conforme dedicação, prática, região e agenda de
        cada profissional.
      </p>
    </div>
  );
}
