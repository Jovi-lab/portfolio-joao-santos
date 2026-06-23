import {
  Bot,
  Braces,
  FileJson,
  GitBranch,
  Github,
  LayoutDashboard,
  LineChart,
  ListTree,
  Puzzle,
  Table2,
} from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";

const skills = [
  { label: "Python", icon: Braces },
  { label: "Programação Orientada a Objetos", icon: Puzzle },
  { label: "Git", icon: GitBranch },
  { label: "GitHub", icon: Github },
  { label: "Streamlit", icon: LayoutDashboard },
  { label: "JSON", icon: FileJson },
  { label: "IA Generativa", icon: Bot },
  { label: "Lógica de Programação", icon: ListTree },
  { label: "Excel", icon: Table2 },
  { label: "Power BI", icon: LineChart },
];

export function Skills() {
  return (
    <section className="py-20" id="tecnologias">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Tecnologias e ferramentas"
          title="Competências alinhadas a projetos práticos"
          description="Um conjunto enxuto de habilidades em estudo e aplicação, com foco em programação, automação, dados e organização."
        />

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {skills.map(({ label, icon: Icon }) => (
            <div
              className="group rounded-lg border border-slate-700 bg-white/5 p-5 transition hover:-translate-y-1 hover:border-violet-300/60 hover:bg-violet-300/10"
              key={label}
            >
              <Icon
                aria-hidden="true"
                className="mb-5 text-emerald-300 transition group-hover:text-violet-200"
                size={26}
              />
              <p className="text-sm font-bold leading-6 text-white">{label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
