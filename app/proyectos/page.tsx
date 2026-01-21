"use client"

import { useState } from "react"
import Link from "next/link"
import {
  Building2,
  ShoppingBag,
  Factory,
  Stethoscope,
  GraduationCap,
  Truck,
  Globe,
  Settings,
  ShoppingCart,
  Zap,
  BarChart3,
  ArrowRight,
} from "lucide-react"

const categories = [
  { id: "all", label: "Todos", icon: null },
  { id: "web", label: "Web", icon: Globe },
  { id: "sistema", label: "Sistema", icon: Settings },
  { id: "ecommerce", label: "E-commerce", icon: ShoppingCart },
  { id: "automatizacion", label: "Automatizacion", icon: Zap },
  { id: "bi", label: "BI", icon: BarChart3 },
]

const projects = [
  {
    id: "inmobiliaria",
    icon: Building2,
    industry: "Inmobiliaria",
    title: "CRM Inmobiliario con Portal de Clientes",
    problem: "Gestion de propiedades dispersa en Excel y WhatsApp",
    solution: "Sistema centralizado con CRM, portal de clientes y automatizaciones",
    result: "Redujo tiempos de respuesta 60%",
    category: "sistema",
    stack: ["Next.js", "PostgreSQL", "n8n", "WhatsApp API"],
  },
  {
    id: "retail",
    icon: ShoppingBag,
    industry: "Retail",
    title: "Sistema Multi-sucursal con Inventario",
    problem: "Inventario sin sincronizar entre 5 sucursales",
    solution: "Sistema de gestion con inventario en tiempo real y reportes",
    result: "Control de inventario en tiempo real",
    category: "sistema",
    stack: ["React", "Node.js", "MongoDB", "Redis"],
  },
  {
    id: "manufactura",
    icon: Factory,
    industry: "Manufactura",
    title: "Sistema de Produccion con Trazabilidad",
    problem: "Ordenes de produccion en papel sin visibilidad",
    solution: "Sistema digital con trazabilidad completa y dashboard",
    result: "Mejoro eficiencia operativa 40%",
    category: "sistema",
    stack: ["Next.js", "PostgreSQL", "IoT Sensors"],
  },
  {
    id: "salud",
    icon: Stethoscope,
    industry: "Salud",
    title: "Plataforma de Gestion Clinica",
    problem: "Citas y expedientes en sistemas separados",
    solution: "Plataforma integrada con agenda, expedientes y facturacion",
    result: "Ahorro de 15 horas semanales administrativas",
    category: "sistema",
    stack: ["React", "Node.js", "PostgreSQL", "HL7"],
  },
  {
    id: "educacion",
    icon: GraduationCap,
    industry: "Educacion",
    title: "E-commerce de Cursos Online",
    problem: "Venta manual de cursos por WhatsApp",
    solution: "Plataforma de cursos con pagos automaticos y certificados",
    result: "Incremento de ventas 3x en 6 meses",
    category: "ecommerce",
    stack: ["Next.js", "Stripe", "Vercel", "PostgreSQL"],
  },
  {
    id: "logistica",
    icon: Truck,
    industry: "Logistica",
    title: "Dashboard de Operaciones",
    problem: "Sin visibilidad de metricas de entregas",
    solution: "Dashboard en tiempo real con KPIs y alertas",
    result: "Mejoro puntualidad de entregas 25%",
    category: "bi",
    stack: ["Next.js", "PostgreSQL", "Recharts", "n8n"],
  },
  {
    id: "restaurante",
    icon: ShoppingBag,
    industry: "Restaurantes",
    title: "Sistema de Pedidos Online",
    problem: "Pedidos por telefono con errores frecuentes",
    solution: "App web de pedidos con integracion a cocina",
    result: "Redujo errores de pedidos 90%",
    category: "web",
    stack: ["Next.js", "Supabase", "Twilio"],
  },
  {
    id: "consultoria",
    icon: Building2,
    industry: "Consultoria",
    title: "Automatizacion de Reportes",
    problem: "10 horas semanales generando reportes manualmente",
    solution: "Automatizacion completa con n8n y Google Sheets",
    result: "Ahorro de 10 horas semanales",
    category: "automatizacion",
    stack: ["n8n", "Google Sheets", "Slack", "Notion"],
  },
]

export default function ProyectosPage() {
  const [activeCategory, setActiveCategory] = useState("all")

  const filteredProjects =
    activeCategory === "all"
      ? projects
      : projects.filter((p) => p.category === activeCategory)

  return (
    <div className="pt-16">
      {/* Header */}
      <section className="py-20 relative">
        <div className="absolute inset-0 gradient-bg-subtle opacity-50" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold font-serif text-kora-text mb-6">
            Casos de <span className="gradient-text">exito</span>
          </h1>
          <p className="text-kora-text-secondary text-lg max-w-2xl mx-auto leading-relaxed">
            Proyectos reales con resultados medibles. Conoce como hemos ayudado a otros negocios.
          </p>
        </div>
      </section>

      {/* Filters */}
      <section className="py-8 border-b border-kora-border sticky top-16 bg-kora-dark/95 backdrop-blur-lg z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-3">
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                  activeCategory === cat.id
                    ? "gradient-hero text-white"
                    : "bg-kora-surface border border-kora-border text-kora-text-secondary hover:border-kora-purple/50"
                }`}
              >
                {cat.icon && <cat.icon className="w-4 h-4" />}
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-6">
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                className="glass-card rounded-2xl p-6 transition-all duration-300 hover:border-kora-purple/50 glow-purple-hover group"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-kora-dark flex items-center justify-center border border-kora-border group-hover:border-kora-purple/50 transition-colors shrink-0">
                    <project.icon className="w-6 h-6 text-kora-purple" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs text-kora-glow font-medium uppercase tracking-wider">
                        {project.industry}
                      </span>
                      <span className="text-xs text-kora-text-secondary">
                        {categories.find((c) => c.id === project.category)?.label}
                      </span>
                    </div>
                    <h3 className="text-lg font-semibold text-kora-text font-serif mb-3">
                      {project.title}
                    </h3>

                    <div className="space-y-2 mb-4">
                      <p className="text-kora-text-secondary text-sm">
                        <span className="text-kora-text">Problema:</span> {project.problem}
                      </p>
                      <p className="text-kora-text-secondary text-sm">
                        <span className="text-kora-text">Solucion:</span> {project.solution}
                      </p>
                    </div>

                    <p className="text-kora-success text-sm font-medium mb-4">
                      {project.result}
                    </p>

                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.stack.map((tech, i) => (
                        <span
                          key={i}
                          className="text-xs px-2 py-1 rounded-full bg-kora-dark border border-kora-border text-kora-text-secondary"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <Link
                      href={`/cotizar?referencia=${project.id}`}
                      className="inline-flex items-center gap-2 text-sm text-kora-purple hover:text-kora-magenta transition-colors group-hover:gap-3"
                    >
                      Quiero algo asi
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredProjects.length === 0 && (
            <div className="text-center py-12">
              <p className="text-kora-text-secondary">
                No hay proyectos en esta categoria aun.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-kora-surface">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold font-serif text-kora-text mb-6">
            Tu proyecto puede ser el siguiente
          </h2>
          <p className="text-kora-text-secondary text-lg mb-8 max-w-2xl mx-auto">
            Cuentanos que necesitas y te mostramos como podemos ayudarte.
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
