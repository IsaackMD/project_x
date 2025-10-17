"use client"

import { useScrollParallax } from "../hooks/use-scroll-parallax"
import backgroundImage from '../../public/imgs/abstract-flowing-water-waves-in-black-and-white.jpg';
export function HeaderSection() {
  const scrollY = useScrollParallax()

  const parallaxBg = scrollY * 0.5
  const parallaxText = scrollY * 0.2

  return (
    <section id="inicio" className="relative h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img
          src={backgroundImage}
          alt="Hero background"
          className="w-full h-full object-cover opacity-90 animate-ken-burns"
          style={{ transform: `translateY(${parallaxBg}px) scale(1.1)` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-background" />
      </div>

      <div
        className="absolute top-1/4 left-10 w-40 h-40 border-2 border-white/20 rounded-full pointer-events-none animate-pulse"
        style={{ transform: `translateY(${scrollY * 0.3}px)` }}
      />
      <div
        className="absolute bottom-1/4 right-20 w-24 h-24 border border-white/10 rounded-full pointer-events-none"
        style={{ transform: `translateY(${scrollY * 0.4}px)` }}
      />
      <div
        className="absolute top-1/3 right-1/4 w-16 h-16 bg-white/5 rounded-full pointer-events-none"
        style={{ transform: `translateY(${scrollY * 0.6}px)` }}
      />

      <div
        className="relative z-10 container mx-auto px-6 text-center"
        style={{ transform: `translateY(${parallaxText}px)` }}
      >
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-sans font-light text-white mb-6 max-w-4xl mx-auto leading-tight text-balance animate-in fade-in duration-1000">
          Transformando ideas en soluciones innovadoras
        </h1>
        <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto leading-relaxed text-pretty animate-in fade-in duration-1000 delay-300">
          Somos una empresa comprometida con la excelencia, la innovación y el desarrollo sostenible de nuestros
          clientes y comunidad.
        </p>
      </div>
    </section>
  )
}
