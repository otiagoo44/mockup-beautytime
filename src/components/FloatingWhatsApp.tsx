import { useEffect, useState } from "react";
import { waLink } from "../data";
import { IconWhatsApp } from "./primitives";
import { cn } from "../utils/cn";

export default function FloatingWhatsApp() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <a
      href={waLink("Hola Beauty Time, quiero hacer una consulta 👋")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Consultar por WhatsApp"
      className={cn(
        "fixed bottom-5 right-5 z-40 flex items-center gap-2 rounded-full bg-brown px-4 py-3.5 text-cream-light shadow-xl shadow-brown/40 transition-all duration-500 hover:-translate-y-0.5 hover:bg-coffee",
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-16 opacity-0"
      )}
    >
      <IconWhatsApp className="h-6 w-6" />
      <span className="hidden text-sm font-medium sm:inline">Consultar</span>
      <span className="absolute -right-1 -top-1 flex h-3 w-3">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold opacity-75" />
        <span className="relative inline-flex h-3 w-3 rounded-full bg-gold" />
      </span>
    </a>
  );
}
