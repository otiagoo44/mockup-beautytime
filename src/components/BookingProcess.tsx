import { Reveal, Eyebrow, WaButton, IconWhatsApp } from "./primitives";
import { proceso } from "../data";

export default function BookingProcess() {
  return (
    <section id="proceso" className="relative overflow-hidden bg-cream py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal className="flex justify-center">
            <Eyebrow>Cómo funciona</Eyebrow>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="mt-5 font-serif text-4xl leading-tight text-brown-dark sm:text-5xl">
              Cómo consultar o reservar
            </h2>
          </Reveal>
        </div>

        <div className="relative mt-16">
          {/* connecting line desktop */}
          <div className="absolute left-0 right-0 top-8 hidden h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent lg:block" />
          <div className="grid gap-8 lg:grid-cols-5">
            {proceso.map((p, i) => (
              <Reveal key={p.n} delay={i * 110}>
                <div className="relative flex flex-col items-center text-center">
                  <div className="relative z-10 flex h-16 w-16 items-center justify-center rounded-full border border-gold/50 bg-cream-light font-serif text-2xl font-semibold text-coffee shadow-lg shadow-brown/10">
                    {p.n}
                  </div>
                  <h3 className="mt-5 font-serif text-xl leading-tight text-brown-dark">
                    {p.titulo}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-brown-dark/65">
                    {p.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal delay={120} className="mt-14 flex justify-center">
          <WaButton
            message="Hola Beauty Time, quiero consultar y reservar un turno."
            size="lg"
          >
            <IconWhatsApp className="h-5 w-5" />
            Consultar ahora
          </WaButton>
        </Reveal>
      </div>
    </section>
  );
}
