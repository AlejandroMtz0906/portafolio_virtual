import { skills } from "../data/site.ts"

const groups = ["Frontend", "Backend", "Datos", "Herramientas"]

export function Skills() {
  return (
    <section id="stack" className="scroll-mt-16 border-t border-line">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
        <h2 className="font-display text-4xl tracking-tight sm:text-5xl">Stack</h2>
        <div className="mt-8 grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-4">
          {groups.map((group) => (
            <div key={group} className="bg-bg py-2 sm:px-6 sm:first:pl-0">
              <h3 className="font-mono text-[11px] tracking-[0.16em] text-accent uppercase">{group}</h3>
              <ul className="mt-4 space-y-2">
                {skills
                  .filter((skill) => skill.group === group)
                  .map((skill) => (
                    <li key={skill.name} className="text-xl tracking-tight">
                      {skill.name}
                    </li>
                  ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
