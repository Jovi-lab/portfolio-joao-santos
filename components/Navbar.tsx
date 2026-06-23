"use client";

import { Github, Linkedin, Menu, X } from "lucide-react";
import { useState } from "react";
import { navItems, profileLinks } from "@/data/profile";

const topLinks = [
  { label: "LinkedIn", href: profileLinks.linkedin, icon: Linkedin },
  { label: "GitHub", href: profileLinks.github, icon: Github },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => setIsOpen(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-ink/86 backdrop-blur-xl">
      <nav
        aria-label="Navegação principal"
        className="section-shell flex min-h-16 items-center justify-between gap-3"
      >
        <a
          className="inline-flex min-w-0 items-center gap-3 rounded-lg text-white transition hover:text-teal-200"
          href="#inicio"
          onClick={closeMenu}
        >
          <span className="grid h-10 w-10 shrink-0 place-items-center overflow-hidden rounded-full border border-teal-300/40 bg-teal-300/10">
            <img
              alt="Foto de João Santos"
              className="h-full w-full object-cover object-[50%_24%]"
              src="/images/joao-santos.png"
            />
          </span>
          <span className="hidden font-semibold sm:inline">João Santos</span>
        </a>

        <div className="hidden items-center gap-1 xl:flex">
          {navItems.map((item) => (
            <a
              className="rounded-lg px-3 py-2 text-sm font-medium text-slate-300 transition hover:bg-white/5 hover:text-white"
              href={item.href}
              key={item.href}
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="ml-auto flex items-center gap-2">
          <div className="hidden items-center gap-2 lg:flex">
            {topLinks.map(({ label, href, icon: Icon }) => (
              <a
                aria-label={`Abrir ${label} de João Santos em nova aba`}
                className="inline-flex min-h-10 min-w-28 items-center justify-center gap-2 rounded-lg border border-slate-700 bg-white/5 px-4 py-2 text-sm font-bold text-slate-100 transition hover:border-teal-300 hover:bg-teal-300/10"
                href={href}
                key={label}
                rel="noopener noreferrer"
                target="_blank"
              >
                <Icon aria-hidden="true" size={18} />
                {label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2 lg:hidden">
            {topLinks.map(({ label, href, icon: Icon }) => (
              <a
                aria-label={`Abrir ${label} de João Santos em nova aba`}
                className="grid h-10 w-10 place-items-center rounded-lg border border-slate-700 bg-white/5 text-sm font-bold text-slate-100 transition hover:border-teal-300 hover:bg-teal-300/10"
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

          <button
            aria-controls="menu-mobile"
            aria-expanded={isOpen}
            aria-label={isOpen ? "Fechar menu" : "Abrir menu"}
            className="grid h-10 w-10 place-items-center rounded-lg border border-slate-700 bg-white/5 text-white transition hover:border-teal-300 xl:hidden"
            onClick={() => setIsOpen((current) => !current)}
            type="button"
          >
            {isOpen ? <X aria-hidden="true" size={22} /> : <Menu aria-hidden="true" size={22} />}
          </button>
        </div>
      </nav>

      {isOpen ? (
        <div
          className="border-t border-white/10 bg-ink/96 px-4 py-4 shadow-2xl xl:hidden"
          id="menu-mobile"
        >
          <div className="section-shell flex flex-col gap-2">
            {navItems.map((item) => (
              <a
                className="rounded-lg px-3 py-3 text-base font-medium text-slate-200 transition hover:bg-white/10 hover:text-white"
                href={item.href}
                key={item.href}
                onClick={closeMenu}
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      ) : null}
    </header>
  );
}
