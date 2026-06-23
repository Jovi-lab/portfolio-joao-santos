export type Project = {
  title: string;
  description: string;
  highlights: string[];
  technologies: string[];
  repository: string;
  visual: "narrative" | "terminal";
};

export const projects: Project[] = [
  {
    title: "Projeto Bíblico",
    description:
      "Jogo narrativo interativo inspirado em histórias bíblicas, desenvolvido com foco em programação orientada a objetos, narrativa interativa e recursos de IA generativa.",
    highlights: [
      "Narrativa interativa",
      "Programação orientada a objetos",
      "Recursos de IA generativa",
    ],
    technologies: ["Python", "POO", "IA Generativa", "JSON", "Git/GitHub"],
    repository: "https://github.com/Jovi-lab/projeto-biblico",
    visual: "narrative",
  },
  {
    title: "Estudos em Python",
    description:
      "Repositório com exercícios e projetos desenvolvidos durante os estudos em Python, com foco em fundamentos de programação, lógica, estruturas de dados, orientação a objetos, back-end e dados.",
    highlights: [
      "Fundamentos de Python",
      "Estruturas de dados",
      "Lógica e orientação a objetos",
    ],
    technologies: ["Python", "POO", "Estruturas de Dados", "Lógica", "Git/GitHub"],
    repository: "https://github.com/Jovi-lab/estudos-python",
    visual: "terminal",
  },
];
