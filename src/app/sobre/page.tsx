import type { Metadata } from "next";
import { SITE } from "@/data/site";
import { CtaButton } from "@/components/CtaButton";

export const metadata: Metadata = {
  title: "Sobre Nós",
  description: `Conheça o portal ${SITE.domain}, dedicado a guias práticos e divulgação oficial do ${SITE.courseName}.`,
  alternates: { canonical: "/sobre" },
};

export default function SobrePage() {
  return (
    <div className="mx-auto max-w-3xl space-y-6 px-4 py-12 sm:px-6">
      <h1 className="font-display text-3xl font-bold text-white sm:text-4xl">Sobre Nós</h1>
      <p className="text-zinc-300 leading-relaxed">
        O portal <strong>{SITE.domain}</strong> foi criado para ajudar manicures
        e iniciantes a escolherem com clareza o melhor{" "}
        <strong>curso de unha em gel online</strong>, com guias práticos sobre
        Molde F1, Soft Gel, Polygel, Postiça Realista, materiais e precificação.
      </p>
      <p className="text-zinc-300 leading-relaxed">
        Atuamos como parceiros afiliados oficiais da formação{" "}
        <strong>{SITE.courseName} ({SITE.brand})</strong> na plataforma Kiwify,
        mantendo todas as informações de conteúdo, preço e garantia atualizadas
        de forma transparente.
      </p>
      <div className="pt-4">
        <CtaButton />
      </div>
    </div>
  );
}
