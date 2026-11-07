import { site } from "../data/site.ts"

export function Contact() {
  return (
    <section id="contacto" className="scroll-mt-16 bg-accent text-bg">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-14 sm:px-8 sm:py-16 lg:grid-cols-[1fr_auto] lg:items-end">
        <div>
          <h2 className="font-display text-6xl leading-[0.85] tracking-tight sm:text-8xl">Escríbeme.</h2>
          <a href={`mailto:${site.email}`} className="mt-6 inline-block text-lg font-medium break-all underline decoration-bg/40 underline-offset-4 sm:text-2xl">
            {site.email}
          </a>
        </div>
        <div className="text-sm font-medium">
          <a href={site.whatsapp} target="_blank" rel="noreferrer" className="block hover:underline">
            WhatsApp · {site.phone}
          </a>
          <p className="mt-2">{site.location}</p>
          <p className="mt-6 text-bg/70">
            {site.name} · {new Date().getFullYear()}
          </p>
        </div>
      </div>
    </section>
  )
}
