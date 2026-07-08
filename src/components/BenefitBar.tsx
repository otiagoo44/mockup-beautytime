import { benefitBar } from "../data";
import { IconFlower } from "./primitives";

export default function BenefitBar() {
  const items = [...benefitBar, ...benefitBar];
  return (
    <section id="beneficios" className="overflow-hidden bg-brown-dark py-4">
      <div className="flex w-max animate-marquee">
        {items.map((b, i) => (
          <div key={i} className="flex items-center whitespace-nowrap">
            <span className="px-8 text-sm font-medium uppercase tracking-[0.18em] text-cream-light/90">
              {b}
            </span>
            <IconFlower className="h-4 w-4 shrink-0 text-gold" />
          </div>
        ))}
      </div>
    </section>
  );
}
