import { MessageSquare, BarChart2, Clock } from "lucide-react"

const pains = [
  {
    icon: MessageSquare,
    pain: "Tu negocio vive en WhatsApp y Excel",
    solution: "Lo centralizamos en un sistema ordenado",
    color: "text-kora-purple",
  },
  {
    icon: BarChart2,
    pain: "No sabes que esta funcionando",
    solution: "Metricas y analitica en tiempo real",
    color: "text-kora-magenta",
  },
  {
    icon: Clock,
    pain: "Pierdes tiempo en procesos repetidos",
    solution: "Automatizamos lo que te quita horas",
    color: "text-kora-glow",
  },
]

export function PainsSection() {
  return (
    <section className="py-24 bg-kora-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold font-serif text-kora-text mb-4">
            Que resuelve <span className="gradient-text">KORA</span>
          </h2>
          <p className="text-kora-text-secondary text-lg max-w-2xl mx-auto">
            Entendemos tus problemas reales. No vendemos tecnologia, vendemos soluciones.
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {pains.map((item, index) => (
            <div
              key={index}
              className="glass-card rounded-2xl p-8 transition-all duration-300 hover:border-kora-purple/50 glow-purple-hover group"
            >
              <div className={`w-12 h-12 rounded-xl bg-kora-dark flex items-center justify-center mb-6 ${item.color} border border-kora-border group-hover:border-kora-purple/50 transition-colors`}>
                <item.icon className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-semibold text-kora-text mb-3 font-serif">
                {item.pain}
              </h3>
              <p className="text-kora-text-secondary leading-relaxed">
                {item.solution}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
