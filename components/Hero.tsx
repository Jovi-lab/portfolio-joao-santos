import { Brain, Code2, Mail, ServerCog, UserRound, Workflow } from "lucide-react";

const focusAreas = [
  {
    title: "Desenvolvimento em Python",
    description: "Fundamentos, POO e projetos práticos.",
    icon: Code2,
  },
  {
    title: "Automação e processos",
    description: "Organização digital e ganho de produtividade.",
    icon: Workflow,
  },
  {
    title: "Back-end e IA generativa",
    description: "Aplicações simples, lógica e integração de recursos.",
    icon: Brain,
  },
];

export function Hero() {
  return (
    <section
      className="relative overflow-hidden pb-24 pt-28 md:min-h-[92vh] md:pb-28 md:pt-32"
      id="inicio"
    >
      <div aria-hidden="true" className="tech-grid absolute inset-0 opacity-80" />
      <div className="section-shell relative grid items-center gap-14 lg:grid-cols-[1.08fr_0.92fr]">
        <div className="animate-rise">
          <div className="mb-8 flex flex-col gap-7 sm:flex-row sm:items-center">
            <img
              alt="Foto de João Santos"
              className="h-40 w-40 rounded-3xl border-2 border-teal-300/50 object-cover object-[50%_24%] shadow-[0_22px_70px_rgba(45,212,191,0.2)] ring-4 ring-white/10 sm:h-44 sm:w-44 md:h-[170px] md:w-[170px]"
              src="/images/joao-santos.png"
            />
            <div>
              <p className="text-sm font-semibold uppercase text-teal-300">
                Aberto a oportunidades em tecnologia
              </p>
              <h1 className="mt-4 max-w-4xl text-5xl font-black leading-none text-white sm:text-6xl lg:text-[66px]">
                João Santos
              </h1>
            </div>
          </div>

          <p className="mt-6 max-w-3xl text-2xl font-semibold leading-tight text-slate-100 md:text-[28px]">
            Estudante de ADS | Python, Automação e Back-end
          </p>
          <p className="mt-7 max-w-2xl text-lg leading-9 text-slate-300">
            Transformando aprendizado em projetos práticos, organizados e úteis.
            Foco em desenvolvimento aplicado, evolução profissional e soluções
            que conectam lógica, automação e produtividade.
          </p>
          <p className="mt-6 text-sm font-semibold text-emerald-200">
            Disponível para oportunidades e projetos freelancer.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-teal-300 px-6 py-3 text-sm font-bold text-ink shadow-glow transition hover:bg-teal-200"
              href="#projetos"
            >
              <Code2 aria-hidden="true" size={18} />
              Ver projetos
            </a>
            <a
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-slate-600 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition hover:border-violet-300 hover:bg-violet-300/10"
              href="#sobre"
            >
              <UserRound aria-hidden="true" size={18} />
              Sobre mim
            </a>
            <a
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-slate-600 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition hover:border-violet-300 hover:bg-violet-300/10"
              href="#contato"
            >
              <Mail aria-hidden="true" size={18} />
              Contatos
            </a>
          </div>
        </div>

        <div className="relative animate-rise lg:justify-self-end" style={{ animationDelay: "120ms" }}>
          <div
            aria-label="Painel profissional com áreas de atuação de João Santos"
            className="relative overflow-hidden rounded-3xl border border-teal-300/30 bg-gradient-to-br from-[#0b1728]/95 via-[#10172a]/95 to-[#111827]/95 p-6 shadow-[0_28px_90px_rgba(45,212,191,0.14)]"
            role="img"
          >
            <div aria-hidden="true" className="absolute -right-20 -top-20 h-56 w-56 rounded-full bg-teal-300/10 blur-3xl" />
            <div aria-hidden="true" className="absolute -bottom-24 left-10 h-56 w-56 rounded-full bg-violet-300/10 blur-3xl" />

            <div className="relative">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold uppercase text-teal-300">
                    Perfil profissional
                  </p>
                  <h2 className="mt-2 text-2xl font-black leading-tight text-white">
                    Tecnologia aplicada a soluções práticas
                  </h2>
                  <p className="mt-3 max-w-sm text-sm leading-7 text-slate-300">
                    Interesse em desenvolvimento júnior, automação, suporte técnico,
                    dados e soluções com inteligência artificial.
                  </p>
                </div>
                <div className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl border border-teal-300/40 bg-teal-300/10 text-teal-200">
                  <ServerCog aria-hidden="true" size={28} />
                </div>
              </div>

              <div className="mt-7 grid gap-3">
                {focusAreas.map(({ title, description, icon: Icon }) => (
                  <div
                    className="rounded-2xl border border-slate-700/80 bg-white/5 p-4 transition hover:border-teal-300/50 hover:bg-teal-300/10"
                    key={title}
                  >
                    <div className="flex items-start gap-3">
                      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-teal-300/35 bg-teal-300/10 text-teal-200">
                        <Icon aria-hidden="true" size={20} />
                      </span>
                      <div>
                        <h3 className="text-sm font-bold text-white">{title}</h3>
                        <p className="mt-1 text-sm leading-6 text-slate-400">
                          {description}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-7 rounded-2xl border border-slate-700 bg-black/20 p-4">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-slate-300">
                  <span>Momento atual</span>
                  <span className="rounded-full border border-emerald-300/35 bg-emerald-300/10 px-3 py-1 text-emerald-200">
                    aberto a oportunidades
                  </span>
                </div>
                <p className="text-sm leading-7 text-slate-300">
                  Construindo projetos para fortalecer base técnica, organização e
                  capacidade de resolver problemas reais com tecnologia.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
