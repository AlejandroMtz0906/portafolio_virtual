import { education } from "../data/site.ts"

export function Education() {
  return (
    <section id="estudios" className="scroll-mt-16 border-t border-line">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
        <p className="font-mono text-[11px] tracking-[0.18em] text-accent uppercase">Estudios</p>
        <h2 className="mt-3 max-w-3xl font-display text-3xl leading-tight tracking-tight sm:text-5xl">
          {education.degree}
        </h2>
        <p className="mt-4 text-muted">{education.school}</p>
        <p className="mt-1 text-sm text-muted">{education.place}</p>
      </div>
    </section>
  )
}
