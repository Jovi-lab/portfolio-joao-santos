import { Brain, Code2, FolderGit2, GraduationCap, Settings2, Workflow } from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";

const highlights = [
  { label: "Estudante de ADS", icon: GraduationCap },
  { label: "Python e Back-end", icon: Code2 },
  { label: "Automação e IA", icon: Brain },
  { label: "Organização de processos", icon: Workflow },
  { label: "Git e GitHub", icon: FolderGit2 },
  { label: "Projetos práticos", icon: Settings2 },
];

export function About() {
  return (
    <section className="border-t border-white/10 bg-[#091321]/72 py-20" id="sobre">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Sobre"
          title="Trajetória em construção, com foco em prática e organização"
        />

        <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_0.9fr]">
          <div className="space-y-6 text-base leading-8 text-slate-300">
            <p>
              Sou estudante de Análise e Desenvolvimento de Sistemas, com foco
              em Python, automação, lógica de programação e desenvolvimento
              back-end. Tenho experiência com rotinas administrativas e
              financeiras, o que fortalece minha visão de organização, processos
              e solução de problemas.
            </p>
            <p>
              Estou desenvolvendo projetos práticos para evoluir em programação
              orientada a objetos, integração com IA generativa, interfaces
              simples e aplicações voltadas à produtividade.
            </p>
            <div className="rounded-lg border border-teal-300/35 bg-teal-300/10 p-5 text-lg font-semibold leading-8 text-teal-50">
              “Aprendizado constante, organização e foco em transformar ideias
              em soluções práticas.”
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">Objetivo profissional</h3>
              <p className="mt-3">
                Busco oportunidades para contribuir e evoluir em áreas como
                desenvolvimento júnior, automação, suporte técnico, dados e
                soluções com inteligência artificial.
              </p>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {highlights.map(({ label, icon: Icon }) => (
              <div
                className="rounded-lg border border-slate-700 bg-panel/75 p-5 transition hover:-translate-y-1 hover:border-teal-300/60 hover:bg-white/5"
                key={label}
              >
                <Icon aria-hidden="true" className="mb-4 text-teal-300" size={26} />
                <p className="font-semibold text-white">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
