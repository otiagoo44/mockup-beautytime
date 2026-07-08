import { Reveal, WaButton, IconWhatsApp, IconArrow } from "./primitives";
import { precios } from "../data";

export default function PriceTable() {
  return (
    <section
      id="precios"
      className="relative overflow-hidden bg-brown-dark py-20 text-cream-light lg:py-28"
    >
      <div className="pointer-events-none absolute -left-20 top-10 h-72 w-72 rounded-full bg-gold/15 blur-[120px]" />
      <div className="pointer-events-none absolute -right-20 bottom-10 h-72 w-72 rounded-full bg-coffee/40 blur-[120px]" />

      <div className="relative mx-auto max-w-5xl px-5 lg:px-8">
        <div className="text-center">
          <Reveal className="flex justify-center">
            <span className="inline-flex items-center gap-2 text-[12px] font-medium uppercase tracking-[0.28em] text-gold">
              <span className="h-px w-6 bg-gold" />
              Precios exclusivos
              <span className="h-px w-6 bg-gold" />
            </span>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="mt-5 font-serif text-4xl leading-tight sm:text-5xl">
              Tratamientos HIFU por zona
            </h2>
          </Reveal>
        </div>

        <Reveal delay={140}>
          <div className="mt-12 grid gap-3 sm:grid-cols-2">
            {precios.map((p) => (
              <div
                key={p.zona}
                className="group flex items-center justify-between gap-4 rounded-xl border border-cream-light/10 bg-cream-light/[0.04] px-5 py-4 transition-all duration-300 hover:border-gold/50 hover:bg-cream-light/[0.08]"
              >
                <span className="text-sm font-medium text-cream-light/90 sm:text-base">
                  {p.zona}
                </span>
                <span className="font-serif text-xl font-semibold text-gold">
                  {p.precio}
                </span>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={120}>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <WaButton
              message="Hola Beauty Time, quiero consultar disponibilidad de precios HIFU."
              variant="primary"
              size="lg"
              className="bg-gold text-brown-dark hover:bg-gold/90"
            >
              <IconWhatsApp className="h-5 w-5" />
              Consultar disponibilidad
            </WaButton>
            <WaButton
              message="Hola Beauty Time, quiero saber qué zona me conviene según mi objetivo."
              variant="ghost"
              size="lg"
              className="border border-cream-light/25 text-cream-light hover:border-gold hover:text-gold"
            >
              Quiero saber qué zona me conviene
              <IconArrow className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </WaButton>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <p className="mt-10 text-center text-xs italic text-cream-light/55">
            Precios promocionales sujetos a confirmación por WhatsApp. Los
            resultados y la indicación del tratamiento pueden variar según
            evaluación.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
