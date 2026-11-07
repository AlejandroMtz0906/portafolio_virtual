import { jobs } from "../data/site.ts"

export function Experience() {
  return (
    <section id="experiencia" className="scroll-mt-16 border-t border-line">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-16">
        <div className="flex items-end justify-between gap-6">
          <h2 className="font-display text-4xl leading-none tracking-tight sm:text-6xl">Experiencia</h2>
          <p className="hidden max-w-xs text-right text-sm text-muted sm:block">
            Obras públicas e inventario prehospitalario.
          </p>
        </div>

        <div className="mt-8">
          {jobs.map((job, index) => (
            <article key={job.id} className="border-t border-line py-8">
              <div className="flex flex-wrap items-baseline justify-between gap-3">
                <p className="font-mono text-[11px] tracking-[0.18em] text-accent">
                  {String(index + 1).padStart(2, "0")} / {job.year}
                </p>
                <p className="text-sm text-muted">
                  {job.period} · {job.duration}
                </p>
              </div>

              <h3 className="mt-3 font-display text-3xl tracking-tight sm:text-5xl">{job.title}</h3>
              <p className="mt-2 text-sm text-muted">
                {job.role} · {job.org} · {job.place}
              </p>

              {job.figure ? (
                <p className="mt-5 max-w-2xl text-sm leading-relaxed text-muted">
                  <span className="mr-2 font-display text-4xl tracking-tight text-accent">{job.figure.value}</span>
                  {job.figure.label}
                </p>
              ) : null}

              <ul className="mt-6 grid gap-x-10 gap-y-3 lg:grid-cols-2">
                {job.highlights.map((item) => (
                  <li key={item} className="text-[15px] leading-relaxed text-ink/90">
                    <span className="mr-2 text-accent" aria-hidden="true">
                      —
                    </span>
                    {item}
                  </li>
                ))}
              </ul>

              <ul className="mt-5 flex flex-wrap gap-2">
                {job.tags.map((tag) => (
                  <li key={tag} className="bg-card px-2.5 py-1 font-mono text-[11px] tracking-wide text-muted">
                    {tag}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
