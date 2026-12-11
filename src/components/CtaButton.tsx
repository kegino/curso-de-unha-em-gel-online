import { ArrowRight, Sparkles } from "lucide-react";
import { SITE } from "@/data/site";

interface CtaButtonProps {
  label?: string;
  href?: string;
  variant?: "primary" | "secondary";
  className?: string;
}

export function CtaButton({
  label = `Garantir Vaga por ${SITE.priceFormatted}`,
  href = SITE.affiliateUrl,
  variant = "primary",
  className = "",
}: CtaButtonProps) {
  const isExternal = href.startsWith("http");
  const styles =
    variant === "primary"
      ? "inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-brand-600 to-brand-500 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-brand-600/30 transition-all duration-200 hover:scale-[1.02] hover:from-brand-500 hover:to-brand-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400"
      : "inline-flex items-center justify-center gap-2 rounded-full border border-zinc-700 bg-zinc-900/80 px-6 py-3.5 text-sm font-semibold text-zinc-100 transition-all duration-200 hover:border-brand-400/60 hover:bg-zinc-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400";

  return (
    <a
      href={href}
      target={isExternal ? "_blank" : undefined}
      rel={isExternal ? "sponsored nofollow noopener noreferrer" : undefined}
      className={`${styles} ${className}`}
    >
      {variant === "primary" && <Sparkles className="h-4 w-4 shrink-0" aria-hidden="true" />}
      <span>{label}</span>
      <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
    </a>
  );
}
