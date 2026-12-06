import { useEffect, useState } from "react";

export default function Header({ lang, setLang, text }) {
  const [open, setOpen] = useState(false);

  const links = [
    ["#home", text.nav.home],
    ["#sobre", text.nav.about],
    ["#projetos", text.nav.projects],
    ["#contato", text.nav.contact],
  ];

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    const onResize = () => window.innerWidth >= 768 && setOpen(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  const langButtons = (
    <div className="flex rounded-full border border-violet bg-ink/75 p-1.5 backdrop-blur">
      {["pt", "en"].map((l) => (
        <button
          key={l}
          onClick={() => setLang(l)}
          aria-pressed={lang === l}
          className={`cursor-pointer rounded-full px-3 py-1 text-sm transition ${lang === l ? "bg-glow/35 text-white" : "text-mute hover:bg-glow/20"}`}
        >
          {l.toUpperCase()}
        </button>
      ))}
    </div>
  );

  return (
    <header className="sticky top-0 z-30 bg-gradient-to-b from-ink/95 via-ink/70 to-transparent px-4 py-3 md:px-10">
      <div className="relative flex items-center justify-between">
        <a href="#home" aria-label="Stelsol" onClick={() => setOpen(false)}>
          <img src="./logo.png" alt="Stelsol" className="w-20 md:w-24" />
        </a>

        <nav
          aria-label="Principal"
          className="absolute left-1/2 hidden -translate-x-1/2 gap-1 rounded-full border border-violet bg-ink/75 px-2 py-1.5 backdrop-blur md:flex"
        >
          {links.map(([href, label]) => (
            <a
              key={href}
              href={href}
              className="rounded-full px-4 py-1.5 text-sm transition hover:bg-glow/25"
            >
              {label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          {langButtons}

          <button
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={lang === "pt" ? "Abrir menu" : "Open menu"}
            className="flex size-11 cursor-pointer flex-col items-center justify-center gap-1.5 rounded-full border border-violet bg-ink/75 backdrop-blur md:hidden"
          >
            <span
              className={`h-0.5 w-5 rounded bg-lilac transition ${open ? "translate-y-2 rotate-45" : ""}`}
            />
            <span
              className={`h-0.5 w-5 rounded bg-lilac transition ${open ? "opacity-0" : ""}`}
            />
            <span
              className={`h-0.5 w-5 rounded bg-lilac transition ${open ? "-translate-y-2 -rotate-45" : ""}`}
            />
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="menu-mobile"
          aria-label="Principal"
          className="mt-3 flex flex-col rounded-2xl border border-violet bg-panel/95 p-2 shadow-[0_12px_40px_rgba(0,0,0,.5)] backdrop-blur md:hidden"
        >
          {links.map(([href, label]) => (
            <a
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              className="rounded-xl px-4 py-3 text-lg transition hover:bg-glow/25"
            >
              {label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
