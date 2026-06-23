import { Award, Medal } from "lucide-react";
import { ExternalLink } from "@/components/ExternalLink";
import { SectionHeading } from "@/components/SectionHeading";
import { profileLinks } from "@/data/profile";

export function Certifications() {
  return (
    <section className="py-20" id="certificacoes">
      <div className="section-shell">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1fr] lg:items-center">
          <SectionHeading
            eyebrow="Certificações"
            title="Certificações e aprendizado contínuo"
            description="Acompanhe certificados, badges e trajetórias de aprendizado no perfil Credly."
          />

          <div className="rounded-lg border border-slate-700 bg-white/5 p-6 transition hover:border-emerald-300/60 hover:bg-emerald-300/10">
            <div className="mb-5 grid h-14 w-14 place-items-center rounded-lg border border-emerald-300/45 bg-emerald-300/10 text-emerald-200">
              <Medal aria-hidden="true" size={30} />
            </div>
            <h3 className="text-2xl font-bold text-white">
              Evolução contínua em tecnologia
            </h3>
            <p className="mt-4 text-base leading-8 text-slate-300">
              O perfil Credly reúne badges e trilhas de aprendizado conforme a
              evolução técnica em tecnologia.
            </p>
            <div className="mt-7">
              <ExternalLink
                ariaLabel="Abrir Credly de João Santos em nova aba"
                href={profileLinks.credly}
                variant="primary"
              >
                <Award aria-hidden="true" size={18} />
                Ver Credly
              </ExternalLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
