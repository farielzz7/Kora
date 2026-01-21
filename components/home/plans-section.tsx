import Link from "next/link"
import { Check } from "lucide-react"

const plans = [
  {
    name: "Starter",
    description: "Presencia digital + soporte basico",
    price: "$2,500",
    period: "/mes",
    features: [
      "Hosting administrado",
      "SSL y seguridad",
      "Backups semanales",
      "Soporte por email",
      "Actualizaciones menores",
    ],
    cta: "Contratar",
    popular: false,
  },
  {
    name: "Pro",
    description: "Mantenimiento + mejoras continuas",
    price: "$5,500",
    period: "/mes",
    features: [
      "Todo de Starter",
      "Backups diarios",
      "Soporte prioritario",
      "4 horas de mejoras/mes",
      "Monitoreo 24/7",
      "Reportes mensuales",
    ],
    cta: "Contratar",
    popular: true,
  },
  {
    name: "Growth",
    description: "Automatizacion + analitica avanzada",
    price: "$12,000",
    period: "/mes",
    features: [
      "Todo de Pro",
      "8 horas de mejoras/mes",
      "Automatizaciones n8n",
      "Dashboard personalizado",
      "Integraciones API",
      "Account manager dedicado",
    ],
    cta: "Contratar",
    popular: false,
  },
]

export function PlansSection() {
  return (
    <section className="py-24 bg-kora-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold font-serif text-kora-text mb-4">
            Planes de <span className="gradient-text">renta mensual</span>
          </h2>
          <p className="text-kora-text-secondary text-lg max-w-2xl mx-auto">
            Mantén tu sistema funcionando sin preocupaciones. Soporte, mejoras y seguridad incluidos.
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`glass-card rounded-2xl p-8 transition-all duration-300 hover:border-kora-purple/50 glow-purple-hover relative flex flex-col ${
                plan.popular ? "border-kora-purple glow-purple" : ""
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="gradient-hero text-white text-xs font-medium px-3 py-1 rounded-full">
                    Mas popular
                  </span>
                </div>
              )}
              
              <div className="mb-6">
                <h3 className="text-xl font-semibold text-kora-text font-serif mb-1">
                  {plan.name}
                </h3>
                <p className="text-kora-text-secondary text-sm">
                  {plan.description}
                </p>
              </div>
              
              <div className="mb-6">
                <span className="text-4xl font-bold font-mono text-kora-text">
                  {plan.price}
                </span>
                <span className="text-kora-text-secondary text-sm">
                  {plan.period}
                </span>
              </div>
              
              <ul className="space-y-3 mb-8 flex-1">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-kora-success shrink-0 mt-0.5" />
                    <span className="text-kora-text-secondary text-sm">
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>
              
              <div className="space-y-3">
                <Link
                  href="/cotizar"
                  className={`block text-center py-3 rounded-xl font-medium transition-all ${
                    plan.popular
                      ? "btn-primary"
                      : "btn-secondary"
                  }`}
                >
                  {plan.cta}
                </Link>
                <Link
                  href="/planes"
                  className="block text-center text-sm text-kora-text-secondary hover:text-kora-text transition-colors"
                >
                  Ver detalle
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
