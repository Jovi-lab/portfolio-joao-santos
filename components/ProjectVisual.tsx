import {
  BookOpen,
  ChartNoAxesColumn,
  Code2,
  Gamepad2,
  GitBranch,
  Sparkles,
  Terminal,
} from "lucide-react";
import type { Project } from "@/data/projects";

type ProjectVisualProps = {
  visual: Project["visual"];
};

export function ProjectVisual({ visual }: ProjectVisualProps) {
  if (visual === "narrative") {
    return (
      <div
        aria-label="Ilustração de narrativa interativa com livro, jogo, terminal e inteligência artificial"
        className="relative h-60 overflow-hidden rounded-lg border border-teal-300/25 bg-[#071423] p-6"
        role="img"
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_18%,rgba(45,212,191,0.18),transparent_18rem),radial-gradient(circle_at_82%_28%,rgba(167,139,250,0.16),transparent_16rem)]" />
        <div className="relative grid h-full grid-cols-[1fr_0.8fr] gap-4">
          <div className="flex flex-col justify-between rounded-lg border border-slate-600/70 bg-black/20 p-5">
            <div className="flex items-center gap-3 text-teal-100">
              <BookOpen aria-hidden="true" size={34} />
              <span className="h-2 w-24 rounded-full bg-teal-300/70" />
            </div>
            <div className="space-y-3">
              <span className="block h-2 w-11/12 rounded-full bg-slate-300/65" />
              <span className="block h-2 w-9/12 rounded-full bg-slate-500/75" />
              <span className="block h-2 w-7/12 rounded-full bg-violet-300/65" />
            </div>
            <div className="flex gap-3">
              <span className="rounded-lg border border-emerald-300/40 bg-emerald-300/10 px-3 py-2 text-xs font-bold text-emerald-100">
                escolha A
              </span>
              <span className="rounded-lg border border-violet-300/40 bg-violet-300/10 px-3 py-2 text-xs font-bold text-violet-100">
                escolha B
              </span>
            </div>
          </div>

          <div className="grid gap-3">
            <div className="grid place-items-center rounded-lg border border-violet-300/35 bg-violet-300/10 text-violet-100">
              <Sparkles aria-hidden="true" size={34} />
            </div>
            <div className="grid place-items-center rounded-lg border border-emerald-300/35 bg-emerald-300/10 text-emerald-100">
              <Gamepad2 aria-hidden="true" size={34} />
            </div>
            <div className="flex items-center gap-3 rounded-lg border border-slate-600/70 bg-black/25 px-4 py-3 font-mono text-xs text-slate-200">
              <Terminal aria-hidden="true" className="text-teal-300" size={20} />
              <span>&gt; gerar cena</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      aria-label="Ilustração de terminal, código, Git e evolução de estudos em Python"
      className="relative h-60 overflow-hidden rounded-lg border border-emerald-300/25 bg-[#071423] p-6"
      role="img"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_20%,rgba(16,185,129,0.16),transparent_18rem),radial-gradient(circle_at_82%_30%,rgba(45,212,191,0.12),transparent_15rem)]" />
      <div className="relative grid h-full gap-4">
        <div className="rounded-lg border border-slate-600/70 bg-black/25">
          <div className="flex items-center gap-2 border-b border-slate-700 px-4 py-3">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-300" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-300" />
            <Terminal aria-hidden="true" className="ml-auto text-teal-300" size={20} />
          </div>
          <div className="grid gap-3 p-4 font-mono text-xs text-slate-200">
            <span>
              <span className="text-teal-300">&gt;</span> estudar fundamentos.py
            </span>
            <span className="h-2 w-10/12 rounded-full bg-slate-300/65" />
            <span className="h-2 w-8/12 rounded-full bg-violet-300/65" />
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3">
          <div className="grid place-items-center rounded-lg border border-teal-300/35 bg-teal-300/10 text-teal-100">
            <Code2 aria-hidden="true" size={30} />
          </div>
          <div className="grid place-items-center rounded-lg border border-emerald-300/35 bg-emerald-300/10 text-emerald-100">
            <GitBranch aria-hidden="true" size={30} />
          </div>
          <div className="grid place-items-center rounded-lg border border-violet-300/35 bg-violet-300/10 text-violet-100">
            <ChartNoAxesColumn aria-hidden="true" size={30} />
          </div>
        </div>
      </div>
    </div>
  );
}
