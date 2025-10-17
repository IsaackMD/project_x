import { Link } from "react-router-dom";
import { Button } from "./ui/button";

export function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-sm border-b border-border">
      <div className="container mx-auto px-6 py-4">
        <nav className="flex items-center justify-between">
          <Link to="/" className="text-xl font-sans tracking-tight">Empresa</Link>

          <div className="hidden md:flex items-center gap-8">
            <a href="#inicio" className="text-sm hover:text-muted-foreground transition-colors">Inicio</a>
            <a href="#nosotros" className="text-sm hover:text-muted-foreground transition-colors">Nosotros</a>
            <a href="#proposito" className="text-sm hover:text-muted-foreground transition-colors">Propósito</a>
            <a href="#galeria" className="text-sm hover:text-muted-foreground transition-colors">Galería</a>
            <a href="#contacto" className="text-sm hover:text-muted-foreground transition-colors">Contacto</a>
          </div>

          <Button variant="default" size="sm" asChild>
            <a href="#contacto">Contáctanos</a>
          </Button>
        </nav>
      </div>
    </header>
  );
}
