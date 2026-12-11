import type { Metadata } from "next";
import { SITE } from "@/data/site";

export const metadata: Metadata = {
  title: "Contato",
  description: `Entre em contato com a equipe do portal ${SITE.domain} para dúvidas sobre o Curso de Unha em Gel Online.`,
  alternates: { canonical: "/contato" },
};

export default function ContatoPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-6 px-4 py-12 sm:px-6">
      <h1 className="font-display text-3xl font-bold text-white sm:text-4xl">Contato</h1>
      <p className="text-zinc-300 leading-relaxed">
        Tem alguma dúvida sobre o conteúdo do curso, acesso à plataforma Kiwify
        ou parcerias? Fale com a nossa equipe pelo e-mail abaixo:
      </p>
      <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6 text-sm text-zinc-200">
        <div>
          <strong>E-mail:</strong>{" "}
          <a href={`mailto:${SITE.contactEmail}`} className="text-brand-400 underline">
            {SITE.contactEmail}
          </a>
        </div>
        <div className="mt-2 text-xs text-zinc-400">
          Para suporte técnico de alunas já matriculadas, acesse diretamente a
          área de membros da Kiwify ou o grupo VIP informado no e-mail de
          boas-vindas.
        </div>
      </div>
    </div>
  );
}
