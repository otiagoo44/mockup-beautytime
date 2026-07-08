import { Reveal, Eyebrow, Placeholder } from "./primitives";

const items = [
  { label: "Foto de profesional aplicando HIFU", tag: "Procedimiento", span: "sm:row-span-2 aspect-[3/4] sm:aspect-auto" },
  { label: "Foto real del equipo Ultramed HIFU 22HD", tag: "Equipo", span: "aspect-[4/3]" },
  { label: "Foto real de la cabina estética", tag: "Consultorio", span: "aspect-[4/3]" },
  { label: "Antes/después autorizado por clienta", tag: "Resultado autorizado", span: "aspect-[4/3]" },
  { label: "Imagen promocional de precios HIFU", tag: "Promo precios", span: "aspect-[4/3]" },
  { label: "Post de Instagram @beautytime_py", tag: "Instagram", span: "sm:col-span-2 aspect-[16/9]" },
];

export default function GalleryMockup() {
  return (
    <section className="bg-cream-light py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal className="flex justify-center">
            <Eyebrow>Prueba visual</Eyebrow>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="mt-5 font-serif text-4xl leading-tight text-brown-dark sm:text-5xl">
              Mostrá resultados, proceso y confianza en un solo lugar
            </h2>
          </Reveal>
          <Reveal delay={140}>
            <p className="mt-5 text-base leading-relaxed text-brown-dark/70">
              Esta sección puede mostrar fotos reales del procedimiento, el equipo
              utilizado, la cabina y resultados autorizados por clientas.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid auto-rows-auto grid-cols-1 gap-4 sm:grid-cols-3">
          {items.map((it, i) => (
            <Reveal
              key={it.label}
              variant="scale"
              delay={i * 80}
              className={it.span}
            >
              <div className="group relative h-full w-full overflow-hidden rounded-2xl">
                <Placeholder label={it.label} ratio="h-full min-h-[180px]" className="h-full" />
                <div className="pointer-events-none absolute inset-0 flex items-end bg-gradient-to-t from-brown-dark/70 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <span className="p-4 text-sm font-medium text-cream-light">
                    {it.tag}
                  </span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={100}>
          <p className="mt-8 text-center text-xs italic text-brown-dark/55">
            No usar antes/después sin autorización de la clienta.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
