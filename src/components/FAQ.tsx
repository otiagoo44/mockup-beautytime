import { useState } from "react";
import { Reveal, Eyebrow, WaButton, IconWhatsApp } from "./primitives";
import { faqs } from "../data";
import { cn } from "../utils/cn";

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-cream py-20 lg:py-28">
      <div className="mx-auto max-w-3xl px-5 lg:px-8">
        <div className="text-center">
          <Reveal className="flex justify-center">
            <Eyebrow>Preguntas frecuentes</Eyebrow>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="mt-5 font-serif text-4xl leading-tight text-brown-dark sm:text-5xl">
              Todo lo que querés saber
            </h2>
          </Reveal>
        </div>

        <div className="mt-12 space-y-3">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <Reveal key={f.q} delay={(i % 4) * 60}>
                <div
                  className={cn(
                    "overflow-hidden rounded-2xl border transition-colors duration-300",
                    isOpen
                      ? "border-gold/50 bg-cream-light"
                      : "border-brown/12 bg-cream-light/60"
                  )}
                >
                  <button
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                  >
                    <span className="font-serif text-lg leading-snug text-brown-dark sm:text-xl">
                      {f.q}
                    </span>
                    <span
                      className={cn(
                        "flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-brown/25 text-brown-dark transition-transform duration-300",
                        isOpen && "rotate-45 border-gold bg-gold text-brown-dark"
                      )}
                    >
                      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none">
                        <path
                          d="M12 5v14M5 12h14"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                        />
                      </svg>
                    </span>
                  </button>
                  <div
                    className={cn(
                      "grid transition-all duration-400 ease-out",
                      isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    )}
                  >
                    <div className="overflow-hidden">
                      <p className="px-5 pb-5 text-sm leading-relaxed text-brown-dark/70">
                        {f.a}
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={100} className="mt-10 flex justify-center">
          <WaButton
            message="Hola Beauty Time, tengo una consulta antes de reservar."
            variant="dark"
            size="lg"
          >
            <IconWhatsApp className="h-5 w-5" />
            Tengo otra consulta
          </WaButton>
        </Reveal>
      </div>
    </section>
  );
}
