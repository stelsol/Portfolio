export default function Header({ lang, setLang, text }) {
  const links = [
    ['#home', text.nav.home],
    ['#sobre', text.nav.about],
    ['#projetos', text.nav.projects],
    ['#contato', text.nav.contact],
  ]
  return (
    <header className="sticky top-0 z-10 flex flex-wrap items-center justify-center gap-3 px-4 py-3 md:justify-between md:px-10">
      <a href="#home" aria-label="Stelsol">
        <img src="./logo.png" alt="Stelsol" className="w-16 md:w-24" />
      </a>
      <nav aria-label="Principal" className="flex gap-1 rounded-full border border-violet bg-ink/75 px-2 py-1.5 backdrop-blur">
        {links.map(([href, label]) => (
          <a key={href} href={href} className="rounded-full px-2.5 py-1.5 text-sm transition hover:bg-glow/25 md:px-4">
            {label}
          </a>
        ))}
      </nav>
      <div className="flex rounded-full border border-violet bg-ink/75 p-1.5 backdrop-blur">
        {['pt', 'en'].map((l) => (
          <button
            key={l}
            onClick={() => setLang(l)}
            aria-pressed={lang === l}
            className={`cursor-pointer rounded-full px-3 py-1 text-sm transition ${lang === l ? 'bg-glow/35 text-white' : 'text-mute hover:bg-glow/20'}`}
          >
            {l.toUpperCase()}
          </button>
        ))}
      </div>
    </header>
  )
}
