import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "../utils/cn";
import { waLink } from "../data";

/* ---------- Scroll reveal ---------- */
export function Reveal({
  children,
  className,
  delay = 0,
  variant = "up",
  as: Tag = "div",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  variant?: "up" | "scale";
  as?: any;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setVisible(true);
            obs.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -60px 0px" }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <Tag
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={cn(
        variant === "scale" ? "reveal-scale" : "reveal",
        visible && "is-visible",
        className
      )}
    >
      {children}
    </Tag>
  );
}

/* ---------- WhatsApp Button ---------- */
export function WaButton({
  message,
  children,
  variant = "primary",
  className,
  size = "md",
}: {
  message: string;
  children: ReactNode;
  variant?: "primary" | "outline" | "dark" | "ghost";
  className?: string;
  size?: "sm" | "md" | "lg";
}) {
  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-sm",
    lg: "px-8 py-4 text-base",
  };
  const variants = {
    primary:
      "bg-brown text-cream-light hover:bg-coffee shadow-lg shadow-brown/25 hover:shadow-xl hover:shadow-brown/30",
    dark: "bg-brown-dark text-cream-light hover:bg-ink shadow-lg shadow-brown-dark/25",
    outline:
      "border border-brown/40 text-brown-dark hover:border-gold hover:text-coffee bg-transparent",
    ghost: "text-brown-dark hover:text-coffee",
  };
  return (
    <a
      href={waLink(message)}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "group inline-flex items-center justify-center gap-2 rounded-full font-medium tracking-wide transition-all duration-300 hover:-translate-y-0.5",
        sizes[size],
        variants[variant],
        className
      )}
    >
      {children}
    </a>
  );
}

/* ---------- Image placeholder ---------- */
export function Placeholder({
  label,
  className,
  ratio = "aspect-[4/5]",
}: {
  label: string;
  className?: string;
  ratio?: string;
}) {
  return (
    <div
      className={cn(
        "relative flex items-center justify-center overflow-hidden rounded-2xl border border-gold/30 bg-gradient-to-br from-cream via-cream-light to-cream text-center",
        ratio,
        className
      )}
    >
      <div
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(45deg, #8a552e 0, #8a552e 1px, transparent 1px, transparent 14px)",
        }}
      />
      <div className="relative z-10 flex flex-col items-center gap-2 px-5">
        <IconFlower className="h-7 w-7 text-gold" />
        <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-brown/70">
          Imagen real
        </span>
        <span className="max-w-[16rem] font-serif text-lg leading-tight text-brown-dark">
          {label}
        </span>
      </div>
    </div>
  );
}

/* ---------- Section heading ---------- */
export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <div className="inline-flex items-center gap-2 text-[12px] font-medium uppercase tracking-[0.28em] text-brown">
      <span className="h-px w-6 bg-gold" />
      {children}
    </div>
  );
}

/* ---------- Icons ---------- */
export function IconFlower({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className}>
      <path
        d="M24 26c-5 0-9-4-9-9 0-5 4-11 9-13 5 2 9 8 9 13 0 5-4 9-9 9Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M24 26c0 8 5 14 12 16-3-7-3-13 0-18M24 26c0 8-5 14-12 16 3-7 3-13 0-18"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="24" cy="16" r="2.4" fill="currentColor" />
    </svg>
  );
}

export function IconWhatsApp({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M17.5 14.4c-.3-.15-1.77-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.14-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.06 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.22 1.36.19 1.87.12.57-.09 1.77-.72 2.02-1.42.25-.7.25-1.29.17-1.42-.07-.13-.27-.2-.57-.35Z" />
      <path d="M12 2a10 10 0 0 0-8.6 15.06L2 22l5.06-1.33A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.18-1.15l-.3-.18-3 .79.8-2.93-.2-.31A8.2 8.2 0 1 1 12 20.2Z" />
    </svg>
  );
}

export function IconArrow({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      <path
        d="M5 12h14m-6-6 6 6-6 6"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
