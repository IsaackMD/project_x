"use client";

import { useIntersectionObserver } from "../hooks/use-intersection-observer";
import img1 from '../../public/imgs/modern-office-natural-light.png';
import img2 from '../../public/imgs/business-meeting-professional-team-discussion.jpg';
import img3 from '../../public/imgs/technology-innovation-digital-workspace.jpg';
export function GallerySection() {
  const images = [
    {
      src: img1,
      alt: "Oficinas modernas",
      title: "Espacios Innovadores",
      description: "Diseñados para la creatividad",
    },
    {
      src: img2,
      alt: "Reunión de equipo",
      title: "Colaboración",
      description: "Trabajo en equipo excepcional",
    },
    {
      src: img3,
      alt: "Innovación tecnológica",
      title: "Tecnología",
      description: "Soluciones de vanguardia",
    },
  ];

  return (
    <section id="galeria" className="py-24 md:py-32 bg-background">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-sans font-light mb-16 text-balance">
          Un vistazo a nuestra empresa
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          {images.map((image, index) => (
            <GalleryItem key={index} image={image} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

function GalleryItem({ image, index }) {
  const { ref, isIntersecting } = useIntersectionObserver({
    threshold: 0.2,
    triggerOnce: true,
  });

  return (
    <div
      ref={ref}
      className={`relative aspect-square overflow-hidden group cursor-pointer transition-all duration-700 ${
        isIntersecting ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
      style={{ transitionDelay: `${index * 150}ms` }}
    >
      <img
        src={image.src || "/placeholder.svg"}
        alt={image.alt}
        className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110 group-hover:rotate-2"
      />

      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500">
        <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
          <h3 className="text-white text-2xl font-sans font-light mb-2">{image.title}</h3>
          <p className="text-white/80 text-sm">{image.description}</p>
        </div>
      </div>

      <div className="absolute inset-0 border-2 border-white/0 group-hover:border-white/20 transition-colors duration-500" />
    </div>
  );
}
