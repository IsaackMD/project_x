import { Link } from "react-router-dom";

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground py-12">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-xl font-sans mb-4">Empresa</h3>
            <p className="text-sm text-primary-foreground/80 leading-relaxed">
              Transformando el futuro a través de la innovación y el compromiso con la excelencia.
            </p>
          </div>

          <div>
            <h4 className="font-sans font-medium mb-4">Navegación</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="#inicio"
                  className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                >
                  Inicio
                </Link>
              </li>
              <li>
                <Link
                  href="#nosotros"
                  className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                >
                  Nosotros
                </Link>
              </li>
              <li>
                <Link
                  href="#proposito"
                  className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                >
                  Propósito
                </Link>
              </li>
              <li>
                <Link
                  href="#galeria"
                  className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                >
                  Galería
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-sans font-medium mb-4">Contacto</h4>
            <ul className="space-y-2 text-sm text-primary-foreground/80">
              <li>contacto@empresa.com</li>
              <li>+1 (234) 567-890</li>
              <li>Calle Principal 123</li>
            </ul>
          </div>

          <div>
            <h4 className="font-sans font-medium mb-4">Síguenos</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                  LinkedIn
                </a>
              </li>
              <li>
                <a href="#" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                  Twitter
                </a>
              </li>
              <li>
                <a href="#" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                  Instagram
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-primary-foreground/20 text-center text-sm text-primary-foreground/60">
          <p>© {new Date().getFullYear()} Empresa. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  )
}
