import Link from "next/link"

const footerLinks = {
  servicios: [
    { href: "/servicios#web", label: "Web de ventas" },
    { href: "/servicios#sistemas", label: "Sistemas a medida" },
    { href: "/servicios#ecommerce", label: "E-commerce" },
    { href: "/servicios#automatizacion", label: "Automatizacion" },
    { href: "/servicios#dashboards", label: "Dashboards" },
  ],
  empresa: [
    { href: "/nosotros", label: "Nosotros" },
    { href: "/proyectos", label: "Proyectos" },
    { href: "/planes", label: "Planes" },
    { href: "/contacto", label: "Contacto" },
  ],
  legal: [
    { href: "/privacidad", label: "Privacidad" },
    { href: "/terminos", label: "Terminos" },
  ],
}

export function Footer() {
  return (
    <footer className="bg-kora-surface border-t border-kora-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg gradient-hero flex items-center justify-center">
                <span className="text-white font-bold text-lg font-serif">K</span>
              </div>
              <span className="text-xl font-bold font-serif text-kora-text">KORA</span>
            </Link>
            <p className="text-kora-text-secondary text-sm leading-relaxed mb-4">
              Desarrollo digital con criterio. Webs, sistemas y automatizacion para que tu negocio venda mas y opere mejor.
            </p>
            <Link href="/cotizar" className="btn-primary text-sm inline-block">
              Cotizar proyecto
            </Link>
          </div>

          {/* Servicios */}
          <div>
            <h3 className="text-kora-text font-semibold mb-4 font-serif">Servicios</h3>
            <ul className="space-y-3">
              {footerLinks.servicios.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-kora-text-secondary hover:text-kora-text transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Empresa */}
          <div>
            <h3 className="text-kora-text font-semibold mb-4 font-serif">Empresa</h3>
            <ul className="space-y-3">
              {footerLinks.empresa.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-kora-text-secondary hover:text-kora-text transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal + Contact */}
          <div>
            <h3 className="text-kora-text font-semibold mb-4 font-serif">Legal</h3>
            <ul className="space-y-3 mb-6">
              {footerLinks.legal.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-kora-text-secondary hover:text-kora-text transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <h3 className="text-kora-text font-semibold mb-4 font-serif">Contacto</h3>
            <a
              href="https://wa.me/521234567890"
              target="_blank"
              rel="noopener noreferrer"
              className="text-kora-success hover:text-kora-success/80 transition-colors text-sm"
            >
              WhatsApp
            </a>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-kora-border mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-kora-text-secondary text-sm">
            {new Date().getFullYear()} KORA. Todos los derechos reservados.
          </p>
          <div className="flex items-center gap-6">
            <span className="text-kora-text-secondary text-sm">Hecho con criterio en Mexico</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
