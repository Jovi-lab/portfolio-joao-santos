import { ArrowUpRight } from "lucide-react";

type ExternalLinkProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "quiet";
  ariaLabel?: string;
};

const variantClass = {
  primary:
    "bg-teal-300 text-ink shadow-glow hover:bg-teal-200 hover:shadow-[0_18px_50px_rgba(45,212,191,0.22)]",
  secondary:
    "border border-slate-600 bg-white/5 text-white hover:border-violet-300 hover:bg-violet-300/10",
  quiet:
    "border border-slate-700 bg-panel/70 text-slate-200 hover:border-emerald-300 hover:bg-emerald-300/10",
};

export function ExternalLink({
  href,
  children,
  variant = "secondary",
  ariaLabel,
}: ExternalLinkProps) {
  return (
    <a
      aria-label={ariaLabel}
      className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold transition ${variantClass[variant]}`}
      href={href}
      rel="noopener noreferrer"
      target="_blank"
    >
      {children}
      <ArrowUpRight aria-hidden="true" size={17} />
    </a>
  );
}
