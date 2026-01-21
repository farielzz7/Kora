import Link from "next/link"
import { Metadata } from "next"
import {
  Target,
  Eye,
  FileCheck,
  Users,
  Calendar,
  GitBranch,
  Shield,
  Zap,
} from "lucide-react"

export const metadata: Metadata = {
  title: "Nosotros | KORA",
  description:
    "Conoce a KORA: desarrollo digital con criterio. Orden, transparencia y resultados.",
}

const values = [
  {
    icon: Target,
    title: "Orden",
    description:
      "Trabajamos con metodologia clara, entregas por fases y comunicacion constante. Nada de sorpresas.",
  },
  {
    icon: Eye,
    title: "Transparencia",
    description:
      "Presupuestos claros, contratos detallados y visibilidad total del avance. Siempre sabes donde estas.",
  },
  {
    icon: Zap,
    title: "Resultados",
    description:
      "No hacemos tecnologia por hacerla. Cada proyecto tiene objetivos medibles y enfoque en ROI.",
  },
]

const workStyle = [
  {
    icon: Calendar,
    title: "Sprints semanales",
    description: "Entregas cada semana con demos y feedback. Ves avance real constantemente.",
  },
  {
    icon: GitBranch,
    title: "Hitos claros",
    description:
      "Dividimos el proyecto en fases con entregables especificos. Pagas por resultados.",
  },
  {
    icon: FileCheck,
    title: "Contrato detallado",
    description:
      "Todo por escrito: alcance, tiempos, costos, garantias. Sin letra pequena.",
  },
  {
    icon: Shield,
    title: "Garantia incluida",
    description: "90 dias de garantia en bugs. Si algo falla por nuestra culpa, lo arreglamos.",
  },
]

export default function NosotrosPage() {
  return (
    <div className="pt-16">
      {/* Header */}
      <section className="py-20 relative">
        <div className="absolute inset-0 gradient-bg-subtle opacity-50" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold font-serif text-kora-text mb-6">
            Desarrollo digital{" "}
            <span className="gradient-text">con criterio</span>
          </h1>
          <p className="text-kora-text-secondary text-lg max-w-2xl mx-auto leading-relaxed">
            No somos una fabrica de codigo. Somos un equipo que entiende negocios y construye
            soluciones que funcionan.
          </p>
        </div>
      </section>

      {/* Manifesto */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="glass-card rounded-2xl p-8 md:p-12">
            <h2 className="text-2xl font-bold font-serif text-kora-text mb-6">
              Manifiesto KORA
            </h2>
            <div className="space-y-4 text-kora-text-secondary leading-relaxed">
              <p className="text-lg">
                <span className="text-kora-text font-medium">
                  Creemos que la tecnologia debe resolver problemas reales,
                </span>{" "}
                no crear nuevos. Cada linea de codigo que escribimos tiene un proposito: hacer que
                tu negocio funcione mejor.
              </p>
              <p className="text-lg">
                <span className="text-kora-text font-medium">
                  Creemos en la transparencia absoluta.
                </span>{" "}
                Sin costos ocultos, sin promesas vacias, sin jerga tecnica innecesaria. Te
                explicamos todo en espanol.
              </p>
              <p className="text-lg">
                <span className="text-kora-text font-medium">
                  Creemos que un buen proyecto se entrega, no se abandona.
                </span>{" "}
                Por eso ofrecemos soporte continuo y nos aseguramos de que todo funcione despues
                del lanzamiento.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-kora-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold font-serif text-kora-text mb-4">
              Nuestros <span className="gradient-text">valores</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <div
                key={index}
                className="glass-card rounded-2xl p-8 transition-all duration-300 hover:border-kora-purple/50 glow-purple-hover text-center"
              >
                <div className="w-16 h-16 rounded-2xl gradient-hero flex items-center justify-center mx-auto mb-6">
                  <value.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-kora-text font-serif mb-3">
                  {value.title}
                </h3>
                <p className="text-kora-text-secondary leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How we work */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold font-serif text-kora-text mb-4">
              Como <span className="gradient-text">trabajamos</span>
            </h2>
            <p className="text-kora-text-secondary text-lg max-w-2xl mx-auto">
              Un proceso ordenado para que nunca te quedes con dudas.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {workStyle.map((item, index) => (
              <div
                key={index}
                className="glass-card rounded-2xl p-6 transition-all duration-300 hover:border-kora-purple/50 flex items-start gap-4"
              >
                <div className="w-12 h-12 rounded-xl bg-kora-dark flex items-center justify-center border border-kora-border shrink-0">
                  <item.icon className="w-6 h-6 text-kora-purple" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-kora-text font-serif mb-2">
                    {item.title}
                  </h3>
                  <p className="text-kora-text-secondary text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-24 bg-kora-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold font-serif text-kora-text mb-4">
              El <span className="gradient-text">equipo</span>
            </h2>
          </div>

          <div className="glass-card rounded-2xl p-8 md:p-12 text-center max-w-3xl mx-auto">
            <div className="w-20 h-20 rounded-full gradient-hero flex items-center justify-center mx-auto mb-6">
              <Users className="w-10 h-10 text-white" />
            </div>
            <h3 className="text-xl font-semibold text-kora-text font-serif mb-4">
              Red de especialistas
            </h3>
            <p className="text-kora-text-secondary leading-relaxed mb-6">
              Trabajamos con una red de desarrolladores, disenadores y especialistas en diferentes
              tecnologias. Cada proyecto tiene el equipo ideal segun sus necesidades.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              {["Next.js", "React", "Node.js", "PostgreSQL", "n8n", "Supabase", "Stripe"].map(
                (tech) => (
                  <span
                    key={tech}
                    className="text-sm px-3 py-1 rounded-full bg-kora-dark border border-kora-border text-kora-text-secondary"
                  >
                    {tech}
                  </span>
                )
              )}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 relative">
        <div className="absolute inset-0 gradient-bg-subtle opacity-30" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold font-serif text-kora-text mb-6">
            Listos para conocerte
          </h2>
          <p className="text-kora-text-secondary text-lg mb-8 max-w-2xl mx-auto">
            Agenda una llamada de 30 minutos. Te escuchamos, entendemos tu proyecto y te decimos
            si podemos ayudarte.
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
