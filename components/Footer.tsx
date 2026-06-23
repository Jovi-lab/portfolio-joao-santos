import { Award, BriefcaseBusiness, Github, Linkedin } from "lucide-react";
import { isWorkanaEnabled, profileLinks } from "@/data/profile";

const footerLinks = [
  { label: "LinkedIn", href: profileLinks.linkedin, icon: Linkedin },
  { label: "GitHub", href: profileLinks.github, icon: Github },
  { label: "Credly", href: profileLinks.credly, icon: Award },
  ...(isWorkanaEnabled
    ? [{ label: "Workana", href: profileLinks.workana, icon: BriefcaseBusiness }]
    : []),
];

export function Footer() {
  return (
    <footer className="bg-ink py-8">
      <div className="section-shell flex flex-col gap-5 text-sm text-slate-400 md:flex-row md:items-center md:justify-between">
        <p>© 2026 João Santos. Desenvolvido com foco em aprendizado e evolução.</p>
        <div className="flex flex-wrap gap-3">
          {footerLinks.map(({ label, href, icon: Icon }) => (
            <a
              aria-label={`Abrir ${label} de João Santos em nova aba`}
              className="grid h-10 w-10 place-items-center rounded-lg border border-slate-700 text-slate-300 transition hover:border-teal-300 hover:text-white"
              href={href}
              key={label}
              rel="noopener noreferrer"
              target="_blank"
              title={label}
            >
              <Icon aria-hidden="true" size={18} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
