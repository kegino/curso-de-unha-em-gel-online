import type { Metadata } from "next";
import { SITE } from "@/data/site";

export const metadata: Metadata = {
  title: "Política de Afiliados",
  description: `Transparência sobre links de afiliado Kiwify no portal ${SITE.domain}.`,
  alternates: { canonical: "/politica-de-afiliados" },
};

export default function AfiliadosPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-5 px-4 py-12 text-sm leading-relaxed text-zinc-300 sm:px-6">
      <h1 className="font-display text-3xl font-bold text-white">Política de Afiliados</h1>
      <p>
        Em conformidade com as boas práticas de transparência digital,
        informamos que <strong>{SITE.domain}</strong> participa de programas de
        afiliados da plataforma <strong>Kiwify</strong>.
      </p>
      <p>
        Isso significa que, ao realizar uma inscrição pelos links presentes em
        nossas páginas, podemos receber uma comissão pela indicação —{" "}
        <strong>sem nenhum custo adicional para você</strong>. O preço final,
        os bônus, os 4 certificados e a garantia de {SITE.guaranteeDays} dias
        são exatamente os mesmos da página oficial do produtor.
      </p>
    </div>
  );
}
