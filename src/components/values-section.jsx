"use client";

import { useIntersectionObserver } from "../hooks/use-intersection-observer";

export function ValuesSection() {
  const values = [
    {
      number: "1",
      title: "Visión",
      description:
        "Ser líderes reconocidos en nuestro sector, impulsando la transformación digital y creando valor sostenible para nuestros clientes y la sociedad.",
    },
    {
      number: "2",
      title: "Misión",
      description:
        "Proporcionar soluciones innovadoras y de alta calidad que superen las expectativas de nuestros clientes, fomentando relaciones duraderas basadas en la confianza y el compromiso.",
    },
    {
      number: "3",
      title: "Valores",
      description:
        "Integridad, excelencia, innovación, trabajo en equipo y responsabilidad social son los pilares que guían cada una de nuestras acciones y decisiones.",
    },
  ];

  return (
    <section id="nosotros" className="py-24 md:py-32 bg-background">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-sans font-light mb-16 text-balance">
          Nuestros principios fundamentales
        </h2>

        <div className="grid md:grid-cols-3 gap-12 md:gap-16 ">
          {values.map((value) => (
            <ValueCard key={value.number} value={value} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ValueCard({ value }) {
  const { ref, isIntersecting } = useIntersectionObserver({
    threshold: 0.3,
    triggerOnce: true, // si tu hook no lo usa, simplemente se ignora
  });

  return (
    <div
      ref={ref}
      className={`space-y-4 transition-all duration-700 ${
        isIntersecting ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
      }`}
      style={{ transitionDelay: `${Number.parseInt(value.number) * 200}ms` }}
    >
      <div className="text-6xl md:text-7xl font-sans font-light text-foreground/20 transition-all duration-500 hover:text-foreground/40 hover:scale-110">
        {value.number}
      </div>
      <h3 className="text-xl md:text-2xl font-sans font-normal">{value.title}</h3>
      <p className="text-muted-foreground leading-relaxed text-pretty">{value.description}</p>
    </div>
  );
}
