import type { Metadata } from "next";
import { SITE } from "@/data/site";

export const metadata: Metadata = {
  title: "Política de Privacidade",
  description: `Política de privacidade e tratamento de dados (LGPD) do site ${SITE.domain}.`,
  alternates: { canonical: "/politica-de-privacidade" },
};

export default function PrivacidadePage() {
  return (
    <div className="mx-auto max-w-3xl space-y-5 px-4 py-12 text-sm leading-relaxed text-zinc-300 sm:px-6">
      <h1 className="font-display text-3xl font-bold text-white">Política de Privacidade</h1>
      <p>
        O site <strong>{SITE.domain}</strong> respeita a sua privacidade e segue
        a Lei Geral de Proteção de Dados (LGPD — Lei nº 13.709/2018).
      </p>
      <p>
        Não coletamos dados bancários ou informações sensíveis neste site. Ao
        clicar nos botões de inscrição, você é direcionada para o ambiente
        criptografado da plataforma de pagamentos <strong>Kiwify</strong>, que
        processa a compra com segurança e envia o acesso do curso ao seu e-mail.
      </p>
      <p>
        Podemos utilizar cookies técnicos e estatísticas anônimas de acesso para
        melhorar a velocidade e a qualidade dos conteúdos publicados.
      </p>
    </div>
  );
}
