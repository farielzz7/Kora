import Link from "next/link"
import { Globe, Settings, ShoppingCart, Zap, BarChart3, ArrowRight } from "lucide-react"

const services = [
  {
    icon: Globe,
    title: "Web de ventas",
    description: "Landing pages y sitios web que convierten visitantes en clientes.",
    includes: ["Diseno responsive", "SEO basico", "Formularios"],
    forWho: "Negocios que necesitan presencia digital",
    href: "/servicios#web",
  },
  {
    icon: Settings,
    title: "Sistemas a medida",
    description: "Software hecho a tu medida para gestionar tu operacion.",
    includes: ["Panel admin", "Roles y permisos", "Reportes"],
    forWho: "Empresas con procesos complejos",
    href: "/servicios#sistemas",
  },
  {
    icon: ShoppingCart,
    title: "E-commerce",
    description: "Tiendas online con carrito, pagos y gestion de inventario.",
    includes: ["Catalogo", "Pasarela de pagos", "Inventario"],
    forWho: "Negocios que venden productos",
    href: "/servicios#ecommerce",
  },
  {
    icon: Zap,
    title: "Automatizacion",
    description: "Conectamos tus herramientas y automatizamos tareas repetitivas.",
    includes: ["n8n / Make", "APIs", "Integraciones"],
    forWho: "Equipos que pierden tiempo en tareas manuales",
    href: "/servicios#automatizacion",
  },
  {
    icon: BarChart3,
    title: "Dashboards",
    description: "Paneles de control con metricas clave para tomar decisiones.",
    includes: ["Graficas", "KPIs", "Exportacion"],
    forWho: "Gerentes y tomadores de decisiones",
    href: "/servicios#dashboards",
  },
]

export function ServicesSection() {
  return (
    <section className="py-24 relative">
      <div className="absolute inset-0 gradient-bg-subtle opacity-50" />
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold font-serif text-kora-text mb-4">
            Servicios que <span className="gradient-text">escalan contigo</span>
          </h2>
          <p className="text-kora-text-secondary text-lg max-w-2xl mx-auto">
            Soluciones digitales para cada etapa de tu negocio.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className="glass-card rounded-2xl p-6 transition-all duration-300 hover:border-kora-purple/50 glow-purple-hover group flex flex-col"
            >
              <div className="w-12 h-12 rounded-xl gradient-hero flex items-center justify-center mb-4">
                <service.icon className="w-6 h-6 text-white" />
              </div>
              
              <h3 className="text-xl font-semibold text-kora-text mb-2 font-serif">
                {service.title}
              </h3>
              
              <p className="text-kora-text-secondary text-sm mb-4 leading-relaxed">
                {service.description}
              </p>
              
              <div className="mb-4">
                <p className="text-xs text-kora-text-secondary mb-2">Incluye:</p>
                <div className="flex flex-wrap gap-2">
                  {service.includes.map((item, i) => (
                    <span
                      key={i}
                      className="text-xs px-2 py-1 rounded-full bg-kora-dark border border-kora-border text-kora-text-secondary"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
              
              <p className="text-xs text-kora-glow mb-4">
                Ideal para: {service.forWho}
              </p>
              
              <div className="mt-auto pt-4 border-t border-kora-border">
                <Link
                  href="/cotizar"
                  className="flex items-center gap-2 text-sm text-kora-purple hover:text-kora-magenta transition-colors group-hover:gap-3"
                >
                  Cotizar
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <Link href="/servicios" className="btn-secondary">
            Ver todos los servicios
          </Link>
        </div>
      </div>
    </section>
  )
}
