"use client";

import { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { useIntersectionObserver } from "../hooks/use-intersection-observer";

export function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const { ref: formRef, isIntersecting: formVisible } = useIntersectionObserver({
    threshold: 0.2,
    triggerOnce: true,
  });

  const { ref: infoRef, isIntersecting: infoVisible } = useIntersectionObserver({
    threshold: 0.2,
    triggerOnce: true,
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    // Aquí iría la lógica de envío del formulario
  };

  return (
    <section id="contacto" className="py-24 md:py-32 bg-secondary/30 relative overflow-hidden">
      <div className="absolute top-20 left-10 w-32 h-32 border border-foreground/5 rounded-full pointer-events-none" />
      <div className="absolute bottom-40 right-10 w-40 h-40 bg-foreground/5 rounded-full pointer-events-none blur-3xl" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-3xl mx-auto">
          <div
            ref={formRef}
            className={`text-center mb-12 transition-all duration-700 ${
              formVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <h2 className="text-3xl md:text-5xl font-sans font-light mb-6 text-balance">Hablemos de tu proyecto</h2>
            <p className="text-lg text-muted-foreground text-pretty">
              Estamos aquí para escucharte y ayudarte a alcanzar tus objetivos
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className={`space-y-6 transition-all duration-700 delay-200 ${
              formVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <div className="group">
              <Input
                type="text"
                placeholder="Nombre completo"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
                className="w-full transition-all duration-300 group-hover:border-foreground/40"
              />
            </div>

            <div className="group">
              <Input
                type="email"
                placeholder="Correo electrónico"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
                className="w-full transition-all duration-300 group-hover:border-foreground/40"
              />
            </div>

            <div className="group">
              <Textarea
                placeholder="Cuéntanos sobre tu proyecto o consulta"
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                required
                className="w-full min-h-[150px] transition-all duration-300 group-hover:border-foreground/40"
              />
            </div>

            <Button type="submit" size="lg" className="w-full md:w-auto transition-all duration-300 hover:scale-105">
              Enviar mensaje
            </Button>
          </form>

          <div
            ref={infoRef}
            className={`mt-16 pt-16 border-t border-border transition-all duration-700 delay-400 ${
              infoVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <div className="grid md:grid-cols-3 gap-8 text-center md:text-left">
              <div className="group transition-all duration-300 hover:translate-y-[-4px]">
                <h3 className="font-sans font-medium mb-2">Correo</h3>
                <a
                  href="mailto:contacto@empresa.com"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  contacto@empresa.com
                </a>
              </div>

              <div className="group transition-all duration-300 hover:translate-y-[-4px]">
                <h3 className="font-sans font-medium mb-2">Teléfono</h3>
                <a href="tel:+1234567890" className="text-muted-foreground hover:text-foreground transition-colors">
                  +1 (234) 567-890
                </a>
              </div>

              <div className="group transition-all duration-300 hover:translate-y-[-4px]">
                <h3 className="font-sans font-medium mb-2">Dirección</h3>
                <p className="text-muted-foreground">
                  Calle Principal 123
                  <br />
                  Ciudad, País
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
