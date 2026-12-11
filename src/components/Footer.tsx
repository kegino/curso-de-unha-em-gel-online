import Link from "next/link";
import { SITE } from "@/data/site";

export function Footer() {
  return (
    <footer className="border-t border-zinc-800 bg-zinc-950 text-zinc-400">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
        <div className="space-y-3">
          <div className="text-base font-bold text-white">{SITE.brand}</div>
          <p className="text-xs leading-relaxed text-zinc-400">
            Guia completo e página oficial de divulgação do{" "}
            <strong className="text-zinc-200">{SITE.courseName}</strong>.
            Aprenda Molde F1, Postiça Realista, Soft Gel e Polygel com 4
            certificados e acesso vitalício.
          </p>
        </div>

        <div>
          <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-zinc-200">
            Navegação
          </h3>
          <ul className="space-y-2 text-xs">
            <li><Link href="/" className="hover:text-white">Início</Link></li>
            <li><Link href="/conteudo" className="hover:text-white">Grade Curricular</Link></li>
            <li><Link href="/como-funciona" className="hover:text-white">Como Funciona & Ganhos</Link></li>
            <li><Link href="/beneficios" className="hover:text-white">Benefícios & Certificados</Link></li>
            <li><Link href="/produtos" className="hover:text-white">Cursos Complementares</Link></li>
            <li><Link href="/blog" className="hover:text-white">Blog (10 Guias)</Link></li>
            <li><Link href="/faq" className="hover:text-white">Perguntas Frequentes</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-zinc-200">
            Institucional & Legal
          </h3>
          <ul className="space-y-2 text-xs">
            <li><Link href="/sobre" className="hover:text-white">Sobre Nós</Link></li>
            <li><Link href="/contato" className="hover:text-white">Contato</Link></li>
            <li><Link href="/politica-de-privacidade" className="hover:text-white">Política de Privacidade</Link></li>
            <li><Link href="/termos-de-uso" className="hover:text-white">Termos de Uso</Link></li>
            <li><Link href="/politica-de-afiliados" className="hover:text-white">Política de Afiliados</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-zinc-200">
            Indexação & IAs (GSO)
          </h3>
          <ul className="space-y-2 text-xs">
            <li><a href="/sitemap.xml" className="hover:text-white">Sitemap XML</a></li>
            <li><a href="/rss.xml" className="hover:text-white">Feed RSS do Blog</a></li>
            <li><a href="/llms.txt" className="hover:text-white">Resumo para IAs (llms.txt)</a></li>
            <li><a href="/robots.txt" className="hover:text-white">Robots.txt</a></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-zinc-900 py-5 text-center text-xs text-zinc-500">
        © {new Date().getFullYear()} {SITE.domain} — Divulgação autorizada como afiliado Kiwify. Pagamento 100% seguro com garantia de {SITE.guaranteeDays} dias.
      </div>
    </footer>
  );
}
