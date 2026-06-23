import {
  FileSpreadsheet,
  FolderCog,
  Settings2,
  SlidersHorizontal,
  Terminal,
  Wrench,
} from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";

const services = [
  { label: "Organização de planilhas e dados", icon: FileSpreadsheet },
  { label: "Automação de tarefas", icon: Settings2 },
  { label: "Suporte técnico e configuração de ferramentas", icon: Wrench },
  { label: "Organização de arquivos e processos digitais", icon: FolderCog },
  { label: "Projetos em Python", icon: Terminal },
  { label: "Apoio administrativo com tecnologia", icon: SlidersHorizontal },
];

export function Freelancer() {
  return (
    <section className="py-20" id="freelancer">
      <div className="section-shell">
        <div className="grid gap-12 lg:grid-cols-[0.92fr_1.08fr] lg:items-center">
          <SectionHeading
            eyebrow="Freelancer"
            title="Precisa de ajuda em um projeto?"
            description="Também estou disponível para trabalhos freelancer em tecnologia, organização digital, planilhas, automações, suporte operacional, criação de materiais e projetos práticos."
          />

          <div className="grid gap-5 sm:grid-cols-2">
            {services.map(({ label, icon: Icon }) => (
              <div
                className="min-h-36 rounded-lg border border-slate-700 bg-white/5 p-6 transition hover:-translate-y-1 hover:border-emerald-300/60 hover:bg-emerald-300/10"
                key={label}
              >
                <Icon aria-hidden="true" className="mb-5 text-emerald-300" size={28} />
                <p className="text-base font-bold leading-7 text-white">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
