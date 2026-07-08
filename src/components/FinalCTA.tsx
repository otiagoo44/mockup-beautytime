import { Reveal, WaButton, IconWhatsApp, IconFlower } from "./primitives";

export default function FinalCTA() {
  return (
    <section
      id="contacto"
      className="relative overflow-hidden bg-gradient-to-br from-brown-dark via-coffee to-brown-dark py-24 text-cream-light lg:py-32"
    >
      <div className="pointer-events-none absolute inset-0 opacity-10">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "repeating-linear-gradient(45deg, #c6a26a 0, #c6a26a 1px, transparent 1px, transparent 22px)",
          }}
        />
      </div>
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/15 blur-[130px]" />

      <div className="relative mx-auto max-w-3xl px-5 text-center lg:px-8">
        <Reveal className="flex justify-center">
          <IconFlower className="h-12 w-12 text-gold" />
        </Reveal>
        <Reveal delay={80}>
          <h2 className="mt-6 font-serif text-4xl leading-tight sm:text-5xl lg:text-6xl">
            Consultá qué tratamiento va mejor con tu objetivo
          </h2>
        </Reveal>
        <Reveal delay={140}>
          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-cream-light/75 sm:text-lg">
            Escribí a Beauty Time y consultá por HIFU facial, corporal, precios
            exclusivos o paquetes Full Face.
          </p>
        </Reveal>
        <Reveal delay={220}>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <WaButton
              message="Hola Beauty Time, quiero consultar qué tratamiento va mejor con mi objetivo."
              size="lg"
              className="gold-glow bg-gold text-brown-dark hover:bg-gold/90"
            >
              <IconWhatsApp className="h-5 w-5" />
              Consultar por WhatsApp
            </WaButton>
            <a
              href="#precios"
              className="inline-flex items-center justify-center rounded-full border border-cream-light/30 px-8 py-4 text-base font-medium text-cream-light transition-all duration-300 hover:-translate-y-0.5 hover:border-gold hover:text-gold"
            >
              Ver precios
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
