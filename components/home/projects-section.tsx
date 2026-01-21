import Link from "next/link"
import { ArrowRight, Building2, ShoppingBag, Factory, Stethoscope } from "lucide-react"

const projects = [
  {
    icon: Building2,
    industry: "Inmobiliaria",
    problem: "Gestion de propiedades dispersa en Excel",
    solution: "CRM inmobiliario con portal de clientes",
    result: "Redujo tiempos de respuesta 60%",
    href: "/proyectos/inmobiliaria",
  },
  {
    icon: ShoppingBag,
    industry: "Retail",
    problem: "Inventario sin sincronizar entre sucursales",
    solution: "Sistema multi-sucursal con reportes",
    result: "Control de inventario en tiempo real",
    href: "/proyectos/retail",
  },
  {
    icon: Factory,
    industry: "Manufactura",
    problem: "Ordenes de produccion en papel",
    solution: "Sistema de produccion con trazabilidad",
    result: "Mejoro eficiencia operativa 40%",
    href: "/proyectos/manufactura",
  },
  {
    icon: Stethoscope,
    industry: "Salud",
    problem: "Citas y expedientes en sistemas separados",
    solution: "Plataforma integrada de gestion clinica",
    result: "Ahorro de 15 horas semanales",
    href: "/proyectos/salud",
  },
]

export function ProjectsSection() {
  return (
    <section className="py-24 bg-kora-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold font-serif text-kora-text mb-4">
            Casos de <span className="gradient-text">exito</span>
          </h2>
          <p className="text-kora-text-secondary text-lg max-w-2xl mx-auto">
            Proyectos reales con resultados medibles.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <div
              key={index}
              className="glass-card rounded-2xl p-6 transition-all duration-300 hover:border-kora-purple/50 glow-purple-hover group"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-kora-dark flex items-center justify-center border border-kora-border group-hover:border-kora-purple/50 transition-colors shrink-0">
                  <project.icon className="w-6 h-6 text-kora-purple" />
                </div>
                <div className="flex-1">
                  <span className="text-xs text-kora-glow font-medium uppercase tracking-wider">
                    {project.industry}
                  </span>
                  <h3 className="text-lg font-semibold text-kora-text font-serif mt-1 mb-3">
                    {project.problem}
                  </h3>
                  <p className="text-kora-text-secondary text-sm mb-3">
                    <span className="text-kora-text">Solucion:</span> {project.solution}
                  </p>
                  <p className="text-kora-success text-sm font-medium mb-4">
                    {project.result}
                  </p>
                  <Link
                    href={project.href}
                    className="inline-flex items-center gap-2 text-sm text-kora-purple hover:text-kora-magenta transition-colors group-hover:gap-3"
                  >
                    Ver caso completo
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <Link href="/proyectos" className="btn-secondary">
            Ver todos los proyectos
          </Link>
        </div>
      </div>
    </section>
  )
}
