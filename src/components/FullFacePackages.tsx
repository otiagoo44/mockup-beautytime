import { Reveal, Eyebrow, IconArrow } from "./primitives";
import { paquetes, waLink } from "../data";

export default function FullFacePackages() {
  return (
    <section className="bg-cream py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal className="flex justify-center">
            <Eyebrow>Paquetes destacados</Eyebrow>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="mt-5 font-serif text-4xl leading-tight text-brown-dark sm:text-5xl">
              Paquetes faciales destacados
            </h2>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {paquetes.map((p, i) => (
            <Reveal key={p.detalle} delay={(i % 3) * 90}>
              <div
                className={`group relative flex h-full flex-col rounded-2xl border p-7 transition-all duration-300 hover:-translate-y-1.5 ${
                  p.destacado
                    ? "border-gold bg-brown-dark text-cream-light shadow-xl shadow-brown/25"
                    : "border-brown/12 bg-cream-light hover:border-gold/50 hover:shadow-xl hover:shadow-brown/10"
                }`}
              >
                {p.destacado && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gold px-4 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-brown-dark">
                    Más completo
                  </span>
                )}
                <span
                  className={`text-[11px] font-semibold uppercase tracking-[0.2em] ${
                    p.destacado ? "text-gold" : "text-brown/60"
                  }`}
                >
                  {p.nombre}
                </span>
                <h3
                  className={`mt-2 font-serif text-2xl leading-tight ${
                    p.destacado ? "text-cream-light" : "text-brown-dark"
                  }`}
                >
                  {p.detalle}
                </h3>
                <p
                  className={`mt-3 flex-1 text-sm leading-relaxed ${
                    p.destacado ? "text-cream-light/75" : "text-brown-dark/65"
                  }`}
                >
                  {p.desc}
                </p>
                <div
                  className={`mt-5 font-serif text-3xl font-semibold ${
                    p.destacado ? "text-gold" : "text-coffee"
                  }`}
                >
                  {p.precio}
                </div>
                <a
                  href={waLink(
                    `Hola Beauty Time, quiero consultar el paquete: ${p.detalle} (${p.precio}).`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`mt-6 inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-medium transition-all duration-300 hover:-translate-y-0.5 ${
                    p.destacado
                      ? "bg-gold text-brown-dark hover:bg-gold/90"
                      : "border border-brown/25 text-brown-dark hover:border-gold hover:text-coffee"
                  }`}
                >
                  Consultar paquete
                  <IconArrow className="h-4 w-4" />
                </a>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={100}>
          <p className="mt-10 text-center text-xs italic text-brown-dark/55">
            Precios promocionales sujetos a confirmación por WhatsApp. Los
            resultados y la indicación del tratamiento pueden variar según
            evaluación.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
