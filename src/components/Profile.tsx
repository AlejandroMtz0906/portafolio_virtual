import { site } from "../data/site.ts"

export function Profile() {
  return (
    <section id="inicio" className="relative min-h-[calc(100svh-3.4rem)]">
      <img
        src="/alejandro.jpg"
        alt={site.name}
        className="absolute inset-0 h-full w-full object-cover object-[62%_18%]"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-bg via-bg/80 to-bg/20 sm:bg-gradient-to-r sm:from-bg sm:via-bg/88 sm:to-bg/15"
        aria-hidden="true"
      />

      <div className="relative flex min-h-[calc(100svh-3.4rem)] max-w-3xl flex-col justify-end px-5 pt-16 pb-8 sm:justify-center sm:px-10 sm:py-12">
        <p className="font-mono text-[11px] tracking-[0.22em] text-accent uppercase">{site.availability}</p>
        <h1 className="mt-4 font-display text-[clamp(3.8rem,8vw,7.2rem)] leading-[0.78] font-medium tracking-[-0.045em]">
          {site.given}
          <span className="mt-2 block text-[0.48em] leading-[0.9] font-normal italic">{site.family}</span>
        </h1>
        <p className="mt-5 max-w-md text-base leading-relaxed text-paper/80">{site.summary}</p>
        <div className="mt-7 flex flex-wrap gap-3">
          <a href="#experiencia" className="bg-accent px-5 py-3 text-sm font-medium text-bg">
            Ver experiencia
          </a>
          <a
            href="/alejandro-martinez-cv.pdf"
            download="Alejandro-Martinez-Ramos-CV.pdf"
            className="border border-paper/25 px-5 py-3 text-sm font-medium hover:border-accent"
          >
            Descargar CV
          </a>
        </div>
        <p className="mt-6 text-sm text-paper/70">
          {site.role}
          <span className="text-accent"> · </span>
          {site.location}
        </p>
      </div>
    </section>
  )
}
