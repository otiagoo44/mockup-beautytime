import { IconFlower, IconWhatsApp } from "./primitives";
import { INSTAGRAM_HANDLE, INSTAGRAM_URL, nav, waLink } from "../data";

const servicios = [
  "HIFU 22HD",
  "Depilación láser",
  "Tratamientos faciales",
  "Tratamientos corporales",
  "Medicina estética",
];

export default function Footer() {
  return (
    <footer className="bg-ink text-cream-light/80">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:grid-cols-2 lg:grid-cols-4 lg:px-8">
        {/* Brand */}
        <div className="sm:col-span-2 lg:col-span-1">
          <div className="flex items-center gap-3">
            <IconFlower className="h-9 w-9 text-gold" />
            <div className="leading-none">
              <div className="font-serif text-xl font-semibold tracking-[0.18em] text-cream-light">
                BEAUTY TIME
              </div>
              <div className="mt-0.5 text-[9px] font-medium uppercase tracking-[0.3em] text-cream-light/50">
                Medicina Estética y Láser
              </div>
            </div>
          </div>
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-cream-light/60">
            Tratamientos faciales y corporales con Ultramed HIFU 22HD. Efecto
            lifting sin cirugía y sin agujas.
          </p>
        </div>

        {/* Nav */}
        <div>
          <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
            Navegación
          </h4>
          <ul className="mt-4 space-y-2.5 text-sm">
            {nav.map((n) => (
              <li key={n.href}>
                <a
                  href={n.href}
                  className="transition-colors hover:text-gold"
                >
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Servicios */}
        <div>
          <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
            Servicios
          </h4>
          <ul className="mt-4 space-y-2.5 text-sm text-cream-light/60">
            {servicios.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </div>

        {/* Contacto */}
        <div>
          <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
            Contacto
          </h4>
          <ul className="mt-4 space-y-3 text-sm">
            <li>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 transition-colors hover:text-gold"
              >
                <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4">
                  <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="1.6" />
                  <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.6" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
                </svg>
                Instagram {INSTAGRAM_HANDLE}
              </a>
            </li>
            <li>
              <a
                href={waLink("Hola Beauty Time 👋")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 transition-colors hover:text-gold"
              >
                <IconWhatsApp className="h-4 w-4" />
                WhatsApp: a confirmar
              </a>
            </li>
            <li className="text-cream-light/60">Ubicación: a confirmar</li>
            <li className="text-cream-light/60">Horarios: a confirmar</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-cream-light/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 py-6 text-xs text-cream-light/50 sm:flex-row lg:px-8">
          <p>© 2026 Beauty Time · Medicina Estética y Láser. Mockup de demostración.</p>
          <a
            href="#inicio"
            className="inline-flex items-center gap-2 transition-colors hover:text-gold"
          >
            Volver arriba
            <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4">
              <path d="M12 19V5m-6 6 6-6 6 6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </div>
      </div>
    </footer>
  );
}
