import Link from "next/link"
import { Metadata } from "next"
import {
  Globe,
  Settings,
  ShoppingCart,
  Zap,
  BarChart3,
  Check,
  Clock,
  Users,
  ArrowRight,
  Server,
  Wrench,
  Search,
  CreditCard,
  LineChart,
} from "lucide-react"

export const metadata: Metadata = {
  title: "Servicios | KORA",
  description:
    "Servicios de desarrollo digital: webs de ventas, sistemas a medida, e-commerce, automatizacion y dashboards.",
}

const services = [
  {
    id: "web",
    icon: Globe,
    title: "Web de ventas",
    description:
      "Landing pages y sitios web optimizados para convertir visitantes en clientes. Diseno atractivo, carga rapida y optimizados para SEO.",
    includes: [
      "Diseno responsive y moderno",
      "Optimizacion SEO basica",
      "Formularios de contacto/cotizacion",
      "Integracion con analytics",
      "Certificado SSL",
      "Hosting por 1 ano",
    ],
    deliverables: [
      "Sitio web publicado",
      "Panel de administracion",
      "Manual de uso",
      "Codigo fuente",
    ],
    time: "2-4 semanas",
    ideal: "Negocios que necesitan presencia digital profesional para captar clientes.",
  },
  {
    id: "sistemas",
    icon: Settings,
    title: "Sistemas a medida",
    description:
      "Software desarrollado especificamente para tu operacion. Desde CRMs hasta sistemas de gestion completos con roles, reportes y automatizaciones.",
    includes: [
      "Analisis de requerimientos",
      "Diseno UX/UI personalizado",
      "Panel de administracion",
      "Sistema de roles y permisos",
      "Reportes y exportacion",
      "API para integraciones",
    ],
    deliverables: [
      "Sistema funcional",
      "Documentacion tecnica",
      "Manual de usuario",
      "Capacitacion del equipo",
    ],
    time: "6-12 semanas",
    ideal: "Empresas con procesos complejos que necesitan software hecho a su medida.",
  },
  {
    id: "ecommerce",
    icon: ShoppingCart,
    title: "E-commerce",
    description:
      "Tiendas online completas con carrito de compras, pasarelas de pago, gestion de inventario y panel de administracion.",
    includes: [
      "Catalogo de productos",
      "Carrito de compras",
      "Pasarela de pagos (Stripe, PayPal, Mercado Pago)",
      "Gestion de inventario",
      "Panel de pedidos",
      "Notificaciones automaticas",
    ],
    deliverables: [
      "Tienda online publicada",
      "Panel de administracion",
      "Integracion de pagos",
      "Manual de operacion",
    ],
    time: "4-8 semanas",
    ideal: "Negocios que venden productos fisicos o digitales y quieren vender en linea.",
  },
  {
    id: "automatizacion",
    icon: Zap,
    title: "Automatizacion",
    description:
      "Conectamos tus herramientas y automatizamos tareas repetitivas usando n8n, Make o integraciones personalizadas.",
    includes: [
      "Mapeo de procesos actuales",
      "Diseno de flujos automatizados",
      "Integracion entre sistemas",
      "Notificaciones y alertas",
      "Monitoreo de flujos",
      "Documentacion de procesos",
    ],
    deliverables: [
      "Flujos automatizados",
      "Dashboard de monitoreo",
      "Documentacion de flujos",
      "Capacitacion",
    ],
    time: "2-6 semanas",
    ideal: "Equipos que pierden tiempo en tareas manuales y repetitivas.",
  },
  {
    id: "dashboards",
    icon: BarChart3,
    title: "Dashboards / BI",
    description:
      "Paneles de control con tus metricas clave. Visualiza datos de ventas, operaciones, marketing y mas en tiempo real.",
    includes: [
      "Diseno de KPIs clave",
      "Conexion a fuentes de datos",
      "Graficas interactivas",
      "Filtros y segmentacion",
      "Exportacion de reportes",
      "Actualizacion en tiempo real",
    ],
    deliverables: [
      "Dashboard funcional",
      "Conexion a bases de datos",
      "Manual de interpretacion",
      "Capacitacion",
    ],
    time: "2-4 semanas",
    ideal: "Gerentes y tomadores de decisiones que necesitan visibilidad de su negocio.",
  },
]

const addons = [
  {
    icon: Server,
    title: "Hosting administrado",
    description: "Servidores seguros, backups automaticos y SSL incluido.",
  },
  {
    icon: Wrench,
    title: "Mantenimiento",
    description: "Actualizaciones, correcciones y mejoras continuas.",
  },
  {
    icon: Search,
    title: "SEO / Contenido",
    description: "Optimizacion para buscadores y estrategia de contenido.",
  },
  {
    icon: CreditCard,
    title: "Integraciones / Pagos",
    description: "Conexion con pasarelas de pago y sistemas externos.",
  },
  {
    icon: LineChart,
    title: "Business Intelligence",
    description: "Analisis avanzado de datos y reportes personalizados.",
  },
]

export default function ServiciosPage() {
  return (
    <div className="pt-16">
      {/* Header */}
      <section className="py-20 relative">
        <div className="absolute inset-0 gradient-bg-subtle opacity-50" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold font-serif text-kora-text mb-6">
            Servicios que <span className="gradient-text">escalan contigo</span>
          </h1>
          <p className="text-kora-text-secondary text-lg max-w-2xl mx-auto leading-relaxed">
            Soluciones digitales claras, con entregables definidos y tiempos reales.
          </p>
        </div>
      </section>

      {/* Services */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-24">
            {services.map((service, index) => (
              <div
                key={service.id}
                id={service.id}
                className="scroll-mt-24"
              >
                <div className={`grid lg:grid-cols-2 gap-12 items-start ${index % 2 === 1 ? "lg:flex-row-reverse" : ""}`}>
                  {/* Content */}
                  <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                    <div className="flex items-center gap-4 mb-6">
                      <div className="w-14 h-14 rounded-2xl gradient-hero flex items-center justify-center">
                        <service.icon className="w-7 h-7 text-white" />
                      </div>
                      <h2 className="text-3xl font-bold font-serif text-kora-text">
                        {service.title}
                      </h2>
                    </div>
                    <p className="text-kora-text-secondary text-lg leading-relaxed mb-8">
                      {service.description}
                    </p>

                    <div className="flex flex-wrap gap-4 mb-8">
                      <div className="flex items-center gap-2 text-kora-text-secondary">
                        <Clock className="w-5 h-5 text-kora-purple" />
                        <span>{service.time}</span>
                      </div>
                      <div className="flex items-center gap-2 text-kora-text-secondary">
                        <Users className="w-5 h-5 text-kora-magenta" />
                        <span>Ideal para: {service.ideal.split(" ").slice(0, 4).join(" ")}...</span>
                      </div>
                    </div>

                    <Link
                      href={`/cotizar?servicio=${service.id}`}
                      className="btn-primary inline-flex items-center gap-2"
                    >
                      Cotizar {service.title.toLowerCase()}
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>

                  {/* Details card */}
                  <div className={`glass-card rounded-2xl p-8 ${index % 2 === 1 ? "lg:order-1" : ""}`}>
                    <div className="space-y-8">
                      <div>
                        <h3 className="text-lg font-semibold text-kora-text font-serif mb-4">
                          Que incluye
                        </h3>
                        <ul className="space-y-3">
                          {service.includes.map((item, i) => (
                            <li key={i} className="flex items-start gap-3">
                              <Check className="w-5 h-5 text-kora-success shrink-0 mt-0.5" />
                              <span className="text-kora-text-secondary">{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="border-t border-kora-border pt-6">
                        <h3 className="text-lg font-semibold text-kora-text font-serif mb-4">
                          Entregables
                        </h3>
                        <ul className="space-y-2">
                          {service.deliverables.map((item, i) => (
                            <li key={i} className="flex items-center gap-2">
                              <div className="w-1.5 h-1.5 rounded-full bg-kora-purple" />
                              <span className="text-kora-text-secondary text-sm">{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="bg-kora-dark/50 rounded-xl p-4 border border-kora-border">
                        <p className="text-xs text-kora-text-secondary mb-1">Ideal para:</p>
                        <p className="text-sm text-kora-text">{service.ideal}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Add-ons */}
      <section className="py-24 bg-kora-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold font-serif text-kora-text mb-4">
              Add-ons y <span className="gradient-text">complementos</span>
            </h2>
            <p className="text-kora-text-secondary text-lg max-w-2xl mx-auto">
              Servicios adicionales para potenciar tu proyecto.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {addons.map((addon, index) => (
              <div
                key={index}
                className="glass-card rounded-2xl p-6 transition-all duration-300 hover:border-kora-purple/50 glow-purple-hover"
              >
                <div className="w-12 h-12 rounded-xl bg-kora-dark flex items-center justify-center border border-kora-border mb-4">
                  <addon.icon className="w-6 h-6 text-kora-purple" />
                </div>
                <h3 className="text-lg font-semibold text-kora-text font-serif mb-2">
                  {addon.title}
                </h3>
                <p className="text-kora-text-secondary text-sm leading-relaxed">
                  {addon.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 relative">
        <div className="absolute inset-0 gradient-bg-subtle opacity-30" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold font-serif text-kora-text mb-6">
            No estas seguro que necesitas?
          </h2>
          <p className="text-kora-text-secondary text-lg mb-8 max-w-2xl mx-auto">
            Agenda una llamada de diagnostico gratuita. Te ayudamos a definir que solucion es la mejor para tu negocio.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link href="/cotizar" className="btn-primary">
              Cotizar proyecto
            </Link>
            <Link href="/contacto" className="btn-secondary">
              Agendar llamada
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
