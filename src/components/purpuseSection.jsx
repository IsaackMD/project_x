"use client";

import { useScrollParallax } from "../hooks/use-scroll-parallax";
import { useIntersectionObserver } from "../hooks/use-intersection-observer";
import img from '../../public/imgs/professional-business-team-collaboration-in-modern.jpg';
export function PurposeSection() {
  const scrollY = useScrollParallax();
  const { ref, isIntersecting } = useIntersectionObserver({
    threshold: 0.2,
    triggerOnce: true,
  });

  const parallaxOffset = scrollY * 0.3;

  return (
    <section id="proposito" className="py-24 md:py-32 bg-secondary/30 relative overflow-hidden">
      <div
        className="absolute top-20 right-10 w-32 h-32 border border-foreground/10 rounded-full pointer-events-none"
        style={{ transform: `translateY(${parallaxOffset}px)` }}
      />
      <div
        className="absolute bottom-40 left-10 w-24 h-24 border border-foreground/10 rounded-full pointer-events-none"
        style={{ transform: `translateY(${-parallaxOffset * 0.5}px)` }}
      />
      <div
        className="absolute top-1/2 right-1/4 w-16 h-16 bg-foreground/5 rounded-full pointer-events-none"
        style={{ transform: `translateY(${parallaxOffset * 0.7}px)` }}
      />

      <div className="container mx-auto px-6 relative z-10">
        <div
          ref={ref}
          className={`max-w-4xl mx-auto text-center space-y-8 transition-all duration-1000 ${
            isIntersecting ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
          }`}
        >
          <h2 className="text-3xl md:text-5xl font-sans font-light leading-tight text-balance">
            Uniendo innovación, sostenibilidad y excelencia
          </h2>

          <div className="relative w-full aspect-[16/9] overflow-hidden group">
            <img
              src={img}
              alt="Equipo de trabajo"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              style={{ transform: `translateY(${parallaxOffset * 0.1}px)` }}
            />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500" />
          </div>

          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-3xl mx-auto text-pretty">
            Nuestra empresa se dedica a crear soluciones que no solo resuelven problemas actuales, sino que anticipan
            las necesidades del futuro. Trabajamos con pasión y dedicación para ofrecer resultados excepcionales.
          </p>
        </div>
      </div>
    </section>
  );
}
