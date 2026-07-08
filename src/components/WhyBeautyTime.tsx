import { Reveal, Eyebrow } from "./primitives";
import { porque } from "../data";

function Icon({ name, className }: { name: string; className?: string }) {
  const paths: Record<string, string> = {
    sparkle: "M12 3v18M3 12h18M6.5 6.5l11 11M17.5 6.5l-11 11",
    tag: "M4 4h7l9 9-7 7-9-9V4Zm4 4h.01",
    shield: "M12 3l7 3v6c0 4-3 7-7 9-4-2-7-5-7-9V6l7-3Z",
    chat: "M4 5h16v11H8l-4 4V5Z",
    diamond: "M6 3h12l3 6-9 12L3 9l3-6Z",
    target: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm0 4a5 5 0 1 0 0 10 5 5 0 0 0 0-10Zm0 4a1 1 0 1 0 0 2 1 1 0 0 0 0-2Z",
  };
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      <path
        d={paths[name]}
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function WhyBeautyTime() {
  return (
    <section className="bg-cream-light py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal className="flex justify-center">
            <Eyebrow>Por qué Beauty Time</Eyebrow>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="mt-5 font-serif text-4xl leading-tight text-brown-dark sm:text-5xl">
              Una experiencia estética clara, moderna y orientada a resultados
              naturales
            </h2>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {porque.map((p, i) => (
            <Reveal key={p.titulo} delay={(i % 3) * 90}>
              <div className="group flex h-full flex-col rounded-2xl border border-brown/12 bg-cream/40 p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-gold/50 hover:shadow-xl hover:shadow-brown/10">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brown-dark text-gold transition-colors group-hover:bg-coffee">
                  <Icon name={p.icon} className="h-6 w-6" />
                </div>
                <h3 className="mt-5 font-serif text-2xl leading-tight text-brown-dark">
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
    </section>
  );
}
