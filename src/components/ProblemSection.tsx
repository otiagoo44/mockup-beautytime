import { Reveal, Eyebrow, WaButton, IconArrow } from "./primitives";

const cards = [
  { tipo: "Problema", t: "Rostro con menor firmeza", d: "La piel puede perder tono y aparecer líneas de expresión con el tiempo." },
  { tipo: "Problema", t: "Papada o mandíbula poco definida", d: "El contorno facial puede lucir menos marcado." },
  { tipo: "Problema", t: "Flacidez corporal", d: "Cuello, escote, abdomen, brazos o piernas con flacidez localizada." },
  { tipo: "Deseo", t: "Resultado natural sin cirugía", d: "Un cambio progresivo y natural, con recuperación mínima." },
];

export default function ProblemSection() {
  return (
    <section className="relative bg-cream-light py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal className="flex justify-center">
            <Eyebrow>Lo que muchas personas buscan</Eyebrow>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="mt-5 font-serif text-4xl leading-tight text-brown-dark sm:text-5xl">
              Sentirse más firme sin pasar por una cirugía
            </h2>
          </Reveal>
          <Reveal delay={140}>
            <p className="mt-6 text-base leading-relaxed text-brown-dark/70 sm:text-lg">
              Con el tiempo, la piel puede perder firmeza y aparecer flacidez,
              líneas de expresión o menor definición en zonas como rostro, papada,
              cuello, mandíbula, abdomen o brazos. HIFU es una alternativa estética
              no quirúrgica para quienes buscan un cambio natural y progresivo.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((c, i) => {
            const isDeseo = c.tipo === "Deseo";
            return (
              <Reveal key={c.t} delay={i * 90}>
                <div
                  className={`group h-full rounded-2xl border p-6 transition-all duration-300 hover:-translate-y-1.5 ${
                    isDeseo
                      ? "border-gold/50 bg-brown-dark text-cream-light"
                      : "border-brown/15 bg-cream/50 hover:border-gold/40"
                  }`}
                >
                  <span
                    className={`text-[11px] font-semibold uppercase tracking-[0.2em] ${
                      isDeseo ? "text-gold" : "text-brown/60"
                    }`}
                  >
                    {c.tipo}
                  </span>
                  <h3
                    className={`mt-3 font-serif text-2xl leading-tight ${
                      isDeseo ? "text-cream-light" : "text-brown-dark"
                    }`}
                  >
                    {c.t}
                  </h3>
                  <p
                    className={`mt-3 text-sm leading-relaxed ${
                      isDeseo ? "text-cream-light/75" : "text-brown-dark/65"
                    }`}
                  >
                    {c.d}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={120} className="mt-12 flex justify-center">
          <WaButton
            message="Hola Beauty Time, quiero consultar cuál es la mejor zona para mi objetivo."
            variant="dark"
            size="lg"
          >
            Quiero consultar mi zona
            <IconArrow className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </WaButton>
        </Reveal>
      </div>
    </section>
  );
}
