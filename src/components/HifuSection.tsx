import { Reveal, Eyebrow, Placeholder, IconFlower } from "./primitives";

const beneficios = [
  "Efecto lifting sin cirugía.",
  "Ayuda a mejorar flacidez, líneas de expresión y arrugas.",
  "Resultados visibles y naturales.",
  "Sin agujas ni tiempo de recuperación.",
];

export default function HifuSection() {
  return (
    <section id="hifu" className="relative overflow-hidden bg-cream py-20 lg:py-28">
      <div className="pointer-events-none absolute right-0 top-1/4 h-72 w-72 rounded-full bg-gold/15 blur-[110px]" />
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 lg:grid-cols-2 lg:px-8">
        {/* Images */}
        <Reveal variant="scale" className="order-2 lg:order-1">
          <div className="grid grid-cols-2 gap-4">
            <div className="group overflow-hidden rounded-2xl">
              <Placeholder
                label="Imagen real del equipo Ultramed HIFU 22HD"
                ratio="aspect-[3/4]"
                className="transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <div className="group mt-8 overflow-hidden rounded-2xl">
              <Placeholder
                label="Foto real de tratamiento facial"
                ratio="aspect-[3/4]"
                className="transition-transform duration-700 group-hover:scale-105"
              />
            </div>
          </div>
        </Reveal>

        {/* Text */}
        <div className="order-1 lg:order-2">
          <Reveal>
            <Eyebrow>Tecnología destacada</Eyebrow>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="mt-5 font-serif text-4xl leading-tight text-brown-dark sm:text-5xl">
              ¿Qué es Ultramed HIFU 22HD?
            </h2>
          </Reveal>
          <Reveal delay={140}>
            <p className="mt-6 text-base leading-relaxed text-brown-dark/70 sm:text-lg">
              Es una tecnología estética utilizada en tratamientos faciales y
              corporales no invasivos. El objetivo es trabajar zonas específicas
              para ayudar a mejorar la apariencia de firmeza, flacidez y definición,
              sin cirugía.
            </p>
          </Reveal>

          <Reveal delay={200}>
            <h3 className="mt-9 text-sm font-semibold uppercase tracking-[0.18em] text-brown">
              Beneficios comunicados por Beauty Time
            </h3>
          </Reveal>

          <ul className="mt-5 space-y-3">
            {beneficios.map((b, i) => (
              <Reveal key={b} delay={240 + i * 70}>
                <li className="flex items-start gap-3 rounded-xl border border-brown/10 bg-cream-light/70 px-4 py-3">
                  <IconFlower className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
                  <span className="text-sm text-brown-dark/85">{b}</span>
                </li>
              </Reveal>
            ))}
          </ul>

          <Reveal delay={200}>
            <p className="mt-6 rounded-xl bg-brown-dark/5 px-4 py-3 text-xs italic leading-relaxed text-brown-dark/60">
              La indicación del tratamiento y los resultados pueden variar según
              cada persona. Por eso, se recomienda consultar antes de reservar.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
