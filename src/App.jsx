import { useEffect, useState } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Reveal from "./components/Reveal";
import Stars from "./components/Stars";
import Avatar from "./components/Avatar";
import Carousel from "./components/Carousel";
import ProjectPage from "./components/ProjectPage";
import { contacts, projects, skills, t } from "./data";

const Section = ({ id, title, children }) => (
  <section
    id={id}
    className="mx-auto flex min-h-screen max-w-6xl flex-col justify-start px-4 pb-16 pt-28"
  >
    <Reveal>
      <h2 className="mb-6 text-center font-display text-xl font-semibold tracking-wide text-lilac md:text-2xl">
        {title}
      </h2>
      {children}
    </Reveal>
  </section>
);

const Box = ({ children, className = "" }) => (
  <div className={`rounded-2xl bg-panel p-6 md:p-10 ${className}`}>
    {children}
  </div>
);

// Rotas por hash
function useHash() {
  const [hash, setHash] = useState(window.location.hash);
  useEffect(() => {
    const on = () => setHash(window.location.hash);
    window.addEventListener("hashchange", on);
    return () => window.removeEventListener("hashchange", on);
  }, []);
  return hash;
}

export default function App() {
  const [lang, setLang] = useState(() => {
    try {
      return localStorage.getItem("lang") || "pt";
    } catch {
      return "pt";
    }
  });
  const text = t[lang];
  const hash = useHash();
  const slug = hash.startsWith("#/projeto/")
    ? hash.replace("#/projeto/", "")
    : null;

  useEffect(() => {
    document.documentElement.lang = lang === "pt" ? "pt-BR" : "en";
    try {
      localStorage.setItem("lang", lang);
    } catch {}
  }, [lang]);

  useEffect(() => {
    if (slug || !hash || hash.startsWith("#/")) return;
    document.getElementById(hash.slice(1))?.scrollIntoView();
  }, [slug, hash]);

  const pill =
    "rounded-full border border-violet px-7 py-3 transition hover:bg-glow/30 hover:shadow-[0_0_18px_rgba(168,85,247,.45)]";

  return (
    <>
      <Stars />
      <Header lang={lang} setLang={setLang} text={text} />
      <main>
        {slug ? (
          <ProjectPage slug={slug} lang={lang} text={text} />
        ) : (
          <>
            <Hero text={text} />

            <Section id="sobre" title={text.about}>
              <Box className="grid min-h-[62vh] items-center gap-10 md:grid-cols-[auto_1fr] md:gap-14">
                <Avatar />
                <div className="space-y-6">
                  <div className="space-y-4 text-lg md:text-xl">
                    {text.aboutText.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </div>
                  <ul className="flex flex-wrap gap-2">
                    {skills.map((s) => (
                      <li
                        key={s}
                        className="rounded-full border border-violet px-4 py-1.5 text-sm text-lilac"
                      >
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>
              </Box>
            </Section>

            <Section id="projetos" title={text.projects}>
              <p className="mb-8 text-center text-mute">{text.projectsText}</p>
              <Carousel prevLabel={text.carPrev} nextLabel={text.carNext}>
                {projects.map((p) => (
                  <a
                    key={p.slug}
                    href={`#/projeto/${p.slug}`}
                    className="group flex h-full min-h-[470px] flex-col overflow-hidden rounded-3xl border border-transparent bg-panel transition duration-300 hover:-translate-y-2 hover:border-violet hover:shadow-[0_14px_44px_rgba(124,58,237,.35)]"
                  >
                    <div className="relative aspect-video w-full overflow-hidden bg-gradient-to-br from-panel2 via-violet/40 to-glow/50">
                      {p.images[0] ? (
                        <img
                          src={p.images[0]}
                          alt=""
                          loading="lazy"
                          className="size-full object-cover transition duration-500 group-hover:scale-105"
                        />
                      ) : (
                        <span className="flex size-full items-center justify-center font-display text-5xl text-white/80">
                          {p.name[0]}
                        </span>
                      )}
                    </div>
                    <div className="flex flex-1 flex-col p-7">
                      <h3 className="mb-3 font-display text-xl font-semibold">
                        {p.name}
                      </h3>
                      <p className="mb-5 flex-1 leading-relaxed text-mute">
                        {p.summary[lang]}
                      </p>
                      <small className="mb-4 text-sm text-lilac">
                        {p.tags.join(" · ")}
                      </small>
                      <span className="text-sm text-lilac transition group-hover:translate-x-1">
                        {text.open} →
                      </span>
                    </div>
                  </a>
                ))}
              </Carousel>
            </Section>

            <Section id="contato" title={text.contact}>
              <Box className="flex min-h-[50vh] flex-col items-center justify-center">
                <p className="mb-8 text-center text-lg text-mute md:text-xl">
                  {text.contactText}
                </p>
                <div className="flex flex-wrap justify-center gap-3">
                  <a
                    className={pill}
                    href={contacts.github}
                    target="_blank"
                    rel="noreferrer"
                  >
                    GitHub
                  </a>
                  <a
                    className={pill}
                    href={contacts.linkedin}
                    target="_blank"
                    rel="noreferrer"
                  >
                    LinkedIn
                  </a>
                  <a className={pill} href={`mailto:${contacts.email}`}>
                    {text.email}
                  </a>
                </div>
              </Box>
            </Section>
          </>
        )}
      </main>
      <footer className="mx-auto mb-8 max-w-6xl rounded-2xl bg-panel p-5 text-center text-sm text-mute">
        {text.footer}
      </footer>
    </>
  );
}
