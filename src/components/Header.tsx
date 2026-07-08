import { useEffect, useState } from "react";
import { cn } from "../utils/cn";
import { nav } from "../data";
import { WaButton, IconWhatsApp, IconFlower } from "./primitives";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <header
      className={cn(
        "animate-fade-down fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled
          ? "bg-cream-light/85 shadow-[0_8px_30px_-12px_rgba(59,42,33,0.25)] backdrop-blur-xl"
          : "bg-transparent"
      )}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
        {/* Logo */}
        <a href="#inicio" className="flex items-center gap-3">
          <IconFlower className="h-9 w-9 text-brown" />
          <div className="leading-none">
            <div className="font-serif text-xl font-semibold tracking-[0.18em] text-brown-dark">
              BEAUTY TIME
            </div>
            <div className="mt-0.5 text-[9px] font-medium uppercase tracking-[0.32em] text-brown/70">
              Medicina Estética y Láser
            </div>
          </div>
        </a>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-7 xl:flex">
          {nav.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className="group relative text-sm font-medium tracking-wide text-brown-dark/80 transition-colors hover:text-coffee"
            >
              {n.label}
              <span className="absolute -bottom-1 left-0 h-px w-0 bg-gold transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <WaButton
            message="Hola Beauty Time, quiero hacer una consulta 👋"
            className="hidden sm:inline-flex"
            size="sm"
          >
            <IconWhatsApp className="h-4 w-4" />
            Consultar por WhatsApp
          </WaButton>

          {/* Hamburger */}
          <button
            aria-label="Abrir menú"
            onClick={() => setOpen((o) => !o)}
            className="flex h-11 w-11 flex-col items-center justify-center gap-1.5 rounded-full border border-brown/20 xl:hidden"
          >
            <span
              className={cn(
                "h-0.5 w-5 bg-brown-dark transition-all duration-300",
                open && "translate-y-2 rotate-45"
              )}
            />
            <span
              className={cn(
                "h-0.5 w-5 bg-brown-dark transition-all duration-300",
                open && "opacity-0"
              )}
            />
            <span
              className={cn(
                "h-0.5 w-5 bg-brown-dark transition-all duration-300",
                open && "-translate-y-2 -rotate-45"
              )}
            />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={cn(
          "fixed inset-0 top-0 z-40 xl:hidden",
          open ? "pointer-events-auto" : "pointer-events-none"
        )}
      >
        <div
          className={cn(
            "absolute inset-0 bg-brown-dark/40 backdrop-blur-sm transition-opacity duration-300",
            open ? "opacity-100" : "opacity-0"
          )}
          onClick={() => setOpen(false)}
        />
        <nav
          className={cn(
            "absolute right-0 top-0 flex h-full w-[80%] max-w-sm flex-col gap-1 bg-cream-light px-6 pb-8 pt-24 shadow-2xl transition-transform duration-400 ease-out",
            open ? "translate-x-0" : "translate-x-full"
          )}
        >
          {nav.map((n) => (
            <a
              key={n.href}
              href={n.href}
              onClick={() => setOpen(false)}
              className="border-b border-brown/10 py-3.5 font-serif text-2xl text-brown-dark transition-colors hover:text-coffee"
            >
              {n.label}
            </a>
          ))}
          <WaButton
            message="Hola Beauty Time, quiero hacer una consulta 👋"
            className="mt-6 w-full"
            size="lg"
          >
            <IconWhatsApp className="h-5 w-5" />
            Consultar por WhatsApp
          </WaButton>
        </nav>
      </div>
    </header>
  );
}
