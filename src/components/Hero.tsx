import { Reveal, WaButton, Placeholder, IconWhatsApp, IconFlower } from "./primitives";

const mini = ["Sin cirugía", "Sin agujas", "Precios por zona", "Consulta por WhatsApp"];

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-gradient-to-b from-cream-light via-cream-light to-cream pt-28 lg:pt-36"
    >
      {/* decorative glow */}
      <div className="pointer-events-none absolute -right-40 top-10 h-96 w-96 rounded-full bg-gold/20 blur-[120px]" />
      <div className="pointer-events-none absolute -left-32 bottom-0 h-80 w-80 rounded-full bg-brown/10 blur-[120px]" />

      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 pb-20 lg:grid-cols-2 lg:gap-8 lg:px-8 lg:pb-28">
        {/* Text */}
        <div className="max-w-xl">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-brown/20 bg-cream-light/60 px-4 py-1.5 text-[11px] font-medium uppercase tracking-[0.2em] text-brown">
              <IconFlower className="h-4 w-4 text-gold" />
              Medicina estética · Láser · HIFU 22HD
            </span>
          </Reveal>

          <Reveal delay={80}>
            <h1 className="mt-6 font-serif text-5xl leading-[1.05] text-brown-dark text-shadow-soft sm:text-6xl lg:text-7xl">
              Efecto lifting
              <span className="block italic text-coffee">sin cirugía</span>
              con tecnología HIFU
            </h1>
          </Reveal>

          <Reveal delay={160}>
            <p className="mt-6 text-base leading-relaxed text-brown-dark/75 sm:text-lg">
              Beauty Time ofrece tratamientos estéticos faciales y corporales con
              Ultramed HIFU 22HD, orientados a mejorar la firmeza, flacidez y
              definición de zonas específicas, sin agujas y sin cirugía.
            </p>
          </Reveal>

          <Reveal delay={220}>
            <p className="mt-4 rounded-xl border-l-2 border-gold bg-cream/50 px-4 py-3 text-sm text-brown-dark/80">
              Consultá por WhatsApp qué zona querés tratar y recibí orientación
              antes de reservar.
            </p>
          </Reveal>

          <Reveal delay={300}>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <WaButton
                message="Hola Beauty Time, quiero consultar una evaluación para HIFU. ¿Me orientan?"
                size="lg"
              >
                <IconWhatsApp className="h-5 w-5" />
                Consultar evaluación por WhatsApp
              </WaButton>
              <a
                href="#precios"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-brown/30 px-8 py-4 text-base font-medium text-brown-dark transition-all duration-300 hover:-translate-y-0.5 hover:border-gold hover:text-coffee"
              >
                Ver precios exclusivos
              </a>
            </div>
          </Reveal>

          <Reveal delay={380}>
            <ul className="mt-9 flex flex-wrap gap-x-6 gap-y-2">
              {mini.map((m) => (
                <li
                  key={m}
                  className="flex items-center gap-2 text-sm font-medium text-brown-dark/80"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-gold" />
                  {m}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        {/* Visual */}
        <Reveal variant="scale" delay={200} className="relative">
          <div className="relative mx-auto max-w-md lg:max-w-none">
            <Placeholder
              label="Foto real de profesional aplicando HIFU facial"
              ratio="aspect-[4/5]"
              className="shadow-2xl shadow-brown/20"
            />

            {/* floating cards */}
            <div className="animate-floaty absolute -left-4 top-10 rounded-2xl border border-gold/40 bg-cream-light/90 px-4 py-3 shadow-xl backdrop-blur-sm sm:-left-8">
              <div className="text-[10px] uppercase tracking-widest text-brown/60">
                Tecnología
              </div>
              <div className="font-serif text-lg font-semibold text-brown-dark">
                HIFU 22HD
              </div>
            </div>

            <div className="animate-floaty-slow absolute -right-3 top-1/3 rounded-2xl border border-gold/40 bg-brown-dark/90 px-4 py-3 shadow-xl backdrop-blur-sm sm:-right-6">
              <div className="text-[10px] uppercase tracking-widest text-gold/80">
                Promo
              </div>
              <div className="font-serif text-lg font-semibold text-cream-light">
                Precios exclusivos
              </div>
            </div>

            <div className="animate-floaty absolute -bottom-5 left-1/2 -translate-x-1/2 rounded-2xl border border-gold/40 bg-cream-light/90 px-4 py-3 shadow-xl backdrop-blur-sm">
              <div className="flex items-center gap-2">
                <IconFlower className="h-5 w-5 text-gold" />
                <span className="font-serif text-base font-semibold text-brown-dark">
                  Resultados naturales
                </span>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
