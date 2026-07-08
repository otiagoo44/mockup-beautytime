import { Reveal, Eyebrow, IconArrow } from "./primitives";
import { zonas, waLink } from "../data";

export default function TreatmentZones() {
  return (
    <section id="tratamientos" className="bg-cream-light py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="max-w-2xl">
          <Reveal>
            <Eyebrow>Tratamientos por zona</Eyebrow>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="mt-5 font-serif text-4xl leading-tight text-brown-dark sm:text-5xl">
              Elegí la zona que querés tratar
            </h2>
          </Reveal>
          <Reveal delay={140}>
            <p className="mt-5 text-base leading-relaxed text-brown-dark/70">
              Beauty Time cuenta con opciones faciales y corporales para distintas
              necesidades estéticas.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {zonas.map((z, i) => (
            <Reveal key={z.nombre} delay={(i % 3) * 90}>
              <div className="group flex h-full flex-col rounded-2xl border border-brown/12 bg-cream/40 p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-gold/50 hover:shadow-xl hover:shadow-brown/10">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-serif text-2xl leading-tight text-brown-dark">
                    {z.nombre}
                  </h3>
                  <span className="rounded-full bg-brown-dark/5 px-3 py-1 text-xs font-semibold text-coffee">
                    {z.precio}
                  </span>
                </div>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-brown-dark/65">
                  {z.desc}
                </p>
                <a
                  href={waLink(
                    `Hola Beauty Time, quiero consultar el tratamiento de ${z.nombre}. ¿Me orientan?`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-brown transition-colors group-hover:text-coffee"
                >
                  Consultar {z.nombre.toLowerCase()}
                  <IconArrow className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
