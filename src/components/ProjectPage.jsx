import { useEffect } from 'react'
import { projects } from '../data'
import Reveal from './Reveal'
import Gallery from './Gallery'

const pill =
  'inline-block rounded-full border border-violet px-6 py-2.5 transition hover:bg-glow/30 hover:shadow-[0_0_18px_rgba(168,85,247,.45)]'

function List({ title, items }) {
  return (
    <div className="rounded-2xl bg-panel p-6 md:p-8">
      <h2 className="mb-4 font-display text-base font-semibold text-lilac">{title}</h2>
      <ul className="space-y-3">
        {items.map((i) => (
          <li key={i} className="flex gap-3">
            <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-glow" />
            <span>{i}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function ProjectPage({ slug, lang, text }) {
  const index = projects.findIndex((p) => p.slug === slug)
  const p = projects[index]
  const next = projects[(index + 1) % projects.length]

  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [slug])

  if (!p) {
    return (
      <section className="flex min-h-screen items-center justify-center">
        <a className={pill} href="#projetos">{text.back}</a>
      </section>
    )
  }

  return (
    <section className="mx-auto flex min-h-screen max-w-5xl flex-col justify-center gap-8 px-4 py-16">
      <a href="#projetos" className="w-fit text-sm text-lilac transition hover:text-white">← {text.back}</a>
      <Reveal>
        <h1 className="mb-3 font-display text-3xl font-semibold md:text-5xl">{p.name}</h1>
        <ul className="mb-4 flex flex-wrap gap-2">
          {p.tags.map((tag) => (
            <li key={tag} className="rounded-full border border-violet px-3.5 py-1 text-sm text-lilac">{tag}</li>
          ))}
        </ul>
        <p className="max-w-[60ch] text-lg text-mute">{p.summary[lang]}</p>
      </Reveal>
      <Gallery images={p.images} name={p.name} text={text} />
      <Reveal delay={100} className="grid gap-5 md:grid-cols-2">
        <List title={text.built} items={p.built[lang]} />
        <List title={text.learned} items={p.learned[lang]} />
      </Reveal>
      <div className="flex flex-wrap items-center gap-3">
        {p.repo && <a className={pill} href={p.repo} target="_blank" rel="noreferrer">{text.repo}</a>}
        {p.demo && <a className={pill} href={p.demo} target="_blank" rel="noreferrer">{text.demo}</a>}
        <a className="ml-auto text-sm text-lilac transition hover:text-white" href={`#/projeto/${next.slug}`}>
          {text.next}: {next.name} →
        </a>
      </div>
    </section>
  )
}
