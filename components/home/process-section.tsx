import { Search, FileText, Palette, Code2, Rocket, Headphones } from "lucide-react"

const steps = [
  {
    number: "01",
    icon: Search,
    title: "Diagnostico",
    description: "Entendemos tu negocio, procesos y objetivos para definir el alcance.",
  },
  {
    number: "02",
    icon: FileText,
    title: "Propuesta",
    description: "Te presentamos solucion, tiempos y costos claros. Sin sorpresas.",
  },
  {
    number: "03",
    icon: Palette,
    title: "Diseno",
    description: "Creamos mockups y prototipos para validar antes de desarrollar.",
  },
  {
    number: "04",
    icon: Code2,
    title: "Desarrollo",
    description: "Construimos por fases con entregas semanales y feedback continuo.",
  },
  {
    number: "05",
    icon: Rocket,
    title: "Entrega",
    description: "Lanzamos, capacitamos y te entregamos documentacion completa.",
  },
  {
    number: "06",
    icon: Headphones,
    title: "Soporte",
    description: "Te acompanamos con mantenimiento, mejoras y soporte continuo.",
  },
]

export function ProcessSection() {
  return (
    <section className="py-24 relative">
      <div className="absolute inset-0 gradient-bg-subtle opacity-30" />
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold font-serif text-kora-text mb-4">
            Como <span className="gradient-text">trabajamos</span>
          </h2>
          <p className="text-kora-text-secondary text-lg max-w-2xl mx-auto">
            Un proceso claro y ordenado para que sepas exactamente que esperar.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {steps.map((step, index) => (
            <div
              key={index}
              className="relative group"
            >
              <div className="glass-card rounded-2xl p-6 transition-all duration-300 hover:border-kora-purple/50 glow-purple-hover h-full">
                <div className="flex items-start gap-4">
                  <div className="relative">
                    <span className="text-5xl font-bold font-mono text-kora-purple/20 group-hover:text-kora-purple/40 transition-colors">
                      {step.number}
                    </span>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <step.icon className="w-6 h-6 text-kora-purple" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-kora-text font-serif mb-2">
                      {step.title}
                    </h3>
                    <p className="text-kora-text-secondary text-sm leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {/* Trust elements */}
        <div className="mt-12 glass-card rounded-2xl p-6">
          <div className="flex flex-wrap items-center justify-center gap-8 text-sm text-kora-text-secondary">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-kora-success" />
              <span>Entregas semanales</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-kora-success" />
              <span>Hitos claros</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-kora-success" />
              <span>Cambios controlados</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-kora-success" />
              <span>Comunicacion directa</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
