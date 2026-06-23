import { CheckCircle2, Github } from "lucide-react";
import { ExternalLink } from "@/components/ExternalLink";
import { ProjectVisual } from "@/components/ProjectVisual";
import { SectionHeading } from "@/components/SectionHeading";
import { projects } from "@/data/projects";

export function Projects() {
  return (
    <section className="border-y border-white/10 bg-[#091321]/72 py-20" id="projetos">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Projetos"
          title="Repositórios que mostram evolução técnica"
          description="Projetos usados para praticar fundamentos, organizar ideias e transformar estudo em entregas visíveis."
        />

        <div className="mt-12 grid gap-7 lg:grid-cols-2">
          {projects.map((project) => (
            <article
              className="flex flex-col rounded-lg border border-slate-700 bg-panel/90 p-5 shadow-xl shadow-black/20 transition hover:-translate-y-1 hover:border-teal-300/60 hover:shadow-glow md:p-6"
              key={project.title}
            >
              <ProjectVisual visual={project.visual} />

              <div className="flex flex-1 flex-col pt-7">
                <h3 className="text-2xl font-bold text-white">{project.title}</h3>
                <p className="mt-4 text-base leading-8 text-slate-300">
                  {project.description}
                </p>

                <div className="mt-6">
                  <h4 className="text-sm font-bold uppercase text-teal-300">
                    Destaques
                  </h4>
                  <div className="mt-3 grid gap-2">
                    {project.highlights.map((highlight) => (
                      <div
                        className="flex items-start gap-2 rounded-lg border border-slate-700 bg-white/5 px-3 py-2 text-sm font-semibold leading-6 text-slate-100"
                        key={highlight}
                      >
                        <CheckCircle2
                          aria-hidden="true"
                          className="mt-0.5 shrink-0 text-emerald-300"
                          size={17}
                        />
                        {highlight}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6">
                  <h4 className="text-sm font-bold uppercase text-teal-300">
                    Tecnologias
                  </h4>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {project.technologies.map((technology) => (
                      <span
                        className="rounded-lg border border-slate-700 bg-black/20 px-3 py-1.5 text-xs font-semibold text-slate-200"
                        key={technology}
                      >
                        {technology}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-7">
                  <ExternalLink
                    ariaLabel={`Abrir repositório ${project.title} em nova aba`}
                    href={project.repository}
                    variant="primary"
                  >
                    <Github aria-hidden="true" size={18} />
                    Ver no GitHub
                  </ExternalLink>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
