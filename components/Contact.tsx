import { ArrowUpRight, Linkedin } from "lucide-react";
import { profileLinks } from "@/data/profile";

export function Contact() {
  return (
    <section className="border-y border-white/10 bg-[#091321]/72 py-20" id="contato">
      <div className="section-shell">
        <div className="grid gap-10 lg:grid-cols-[1fr_0.95fr] lg:items-center">
          <div>
            <div className="mb-5 inline-grid h-14 w-14 place-items-center rounded-lg border border-violet-300/45 bg-violet-300/10 text-violet-200">
              <Linkedin aria-hidden="true" size={28} />
            </div>
            <p className="text-sm font-semibold uppercase text-teal-300">Contato</p>
            <h2 className="mt-3 text-3xl font-bold text-white md:text-4xl">
              Vamos conversar?
            </h2>
            <p className="mt-5 max-w-3xl text-base leading-8 text-slate-300 md:text-lg">
              Para oportunidades, projetos e conexões profissionais, entre em
              contato pelo LinkedIn.
            </p>
          </div>

          <div>
            <a
              aria-label="Abrir LinkedIn de João Santos em nova aba"
              className="inline-flex min-h-14 items-center justify-center gap-3 rounded-lg bg-teal-300 px-6 py-4 text-base font-bold text-ink shadow-glow transition hover:bg-teal-200"
              href={profileLinks.linkedin}
              rel="noopener noreferrer"
              target="_blank"
            >
              <Linkedin aria-hidden="true" size={20} />
              Conversar pelo LinkedIn
              <ArrowUpRight aria-hidden="true" size={18} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
