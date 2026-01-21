import Link from "next/link"
import { Metadata } from "next"
import { Check, X, Shield, Clock, Zap, HeadphonesIcon, Server, RefreshCw } from "lucide-react"

export const metadata: Metadata = {
  title: "Planes | KORA",
  description:
    "Planes de renta mensual para mantenimiento, soporte y mejoras continuas de tu sistema o sitio web.",
}

const plans = [
  {
    name: "Starter",
    description: "Presencia digital + soporte basico",
    price: "$2,500",
    period: "MXN/mes",
    features: [
      { text: "Hosting administrado", included: true },
      { text: "SSL y seguridad basica", included: true },
      { text: "Backups semanales", included: true },
      { text: "Soporte por email (48h)", included: true },
      { text: "Actualizaciones de seguridad", included: true },
      { text: "Monitoreo basico", included: true },
      { text: "Horas de mejoras", included: false },
      { text: "Soporte prioritario", included: false },
      { text: "Automatizaciones", included: false },
      { text: "Dashboard personalizado", included: false },
    ],
    sla: "Respuesta en 48 horas habiles",
    popular: false,
  },
  {
    name: "Pro",
    description: "Mantenimiento + mejoras continuas",
    price: "$5,500",
    period: "MXN/mes",
    features: [
      { text: "Hosting administrado", included: true },
      { text: "SSL y seguridad avanzada", included: true },
      { text: "Backups diarios", included: true },
      { text: "Soporte prioritario (24h)", included: true },
      { text: "Actualizaciones de seguridad", included: true },
      { text: "Monitoreo 24/7", included: true },
      { text: "4 horas de mejoras/mes", included: true },
      { text: "Reportes mensuales", included: true },
      { text: "Automatizaciones", included: false },
      { text: "Dashboard personalizado", included: false },
    ],
    sla: "Respuesta en 24 horas habiles",
    popular: true,
  },
  {
    name: "Growth",
    description: "Automatizacion + analitica avanzada",
    price: "$12,000",
    period: "MXN/mes",
    features: [
      { text: "Hosting administrado premium", included: true },
      { text: "SSL y seguridad enterprise", included: true },
      { text: "Backups en tiempo real", included: true },
      { text: "Soporte prioritario (8h)", included: true },
      { text: "Actualizaciones de seguridad", included: true },
      { text: "Monitoreo 24/7 + alertas", included: true },
      { text: "8 horas de mejoras/mes", included: true },
      { text: "Reportes semanales", included: true },
      { text: "Automatizaciones n8n", included: true },
      { text: "Dashboard personalizado", included: true },
    ],
    sla: "Respuesta en 8 horas habiles",
    popular: false,
  },
]

const supportDetails = [
  {
    icon: Shield,
    title: "Correccion de bugs",
    description: "Garantia de funcionamiento. Corregimos errores sin costo adicional.",
  },
  {
    icon: RefreshCw,
    title: "Cambios menores",
    description: "Ajustes de texto, imagenes y configuraciones basicas.",
  },
  {
    icon: Zap,
    title: "Mejoras (horas incluidas)",
    description: "Nuevas funcionalidades segun horas de tu plan.",
  },
  {
    icon: Server,
    title: "Seguridad y backups",
    description: "Actualizaciones de seguridad y respaldos automaticos.",
  },
  {
    icon: Clock,
    title: "Monitoreo continuo",
    description: "Vigilamos tu sistema 24/7 para detectar problemas.",
  },
  {
    icon: HeadphonesIcon,
    title: "Soporte dedicado",
    description: "Equipo disponible para resolver tus dudas y problemas.",
  },
]

const faqs = [
  {
    question: "Puedo cancelar en cualquier momento?",
    answer:
      "Si, no hay permanencia minima. Puedes cancelar con 30 dias de anticipacion. Te entregamos todos tus datos y accesos.",
  },
  {
    question: "Que pasa si necesito mas horas de mejoras?",
    answer:
      "Las horas adicionales se facturan a $450 MXN/hora para planes Starter y Pro, y $400 MXN/hora para Growth. Te avisamos antes de exceder.",
  },
  {
    question: "Que tipo de soporte incluye cada plan?",
    answer:
      "Starter: email con respuesta en 48h. Pro: email y chat con respuesta en 24h. Growth: email, chat y llamadas con respuesta en 8h.",
  },
  {
    question: "Puedo cambiar de plan?",
    answer:
      "Si, puedes subir o bajar de plan en cualquier momento. El cambio se aplica en tu siguiente ciclo de facturacion.",
  },
  {
    question: "Que NO incluye el soporte?",
    answer:
      "No incluye desarrollo de nuevas funcionalidades mayores (proyectos completos), migraciones a otras plataformas, ni capacitacion extensa.",
  },
  {
    question: "Ofrecen descuento por pago anual?",
    answer:
      "Si, al pagar anual obtienes 2 meses gratis (equivalente a 17% de descuento).",
  },
]

export default function PlanesPage() {
  return (
    <div className="pt-16">
      {/* Header */}
      <section className="py-20 relative">
        <div className="absolute inset-0 gradient-bg-subtle opacity-50" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold font-serif text-kora-text mb-6">
            Planes de <span className="gradient-text">renta mensual</span>
          </h1>
          <p className="text-kora-text-secondary text-lg max-w-2xl mx-auto leading-relaxed">
            Manten tu sistema funcionando sin preocupaciones. Soporte, mejoras y seguridad incluidos.
          </p>
        </div>
      </section>

      {/* Plans comparison */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
                  <h3 className="text-2xl font-semibold text-kora-text font-serif mb-1">
                    {plan.name}
                  </h3>
                  <p className="text-kora-text-secondary text-sm">{plan.description}</p>
                </div>

                <div className="mb-6">
                  <span className="text-4xl font-bold font-mono text-kora-text">
                    {plan.price}
                  </span>
                  <span className="text-kora-text-secondary text-sm ml-1">{plan.period}</span>
                </div>

                <div className="bg-kora-dark/50 rounded-xl p-3 mb-6 border border-kora-border">
                  <p className="text-xs text-kora-text-secondary">SLA: {plan.sla}</p>
                </div>

                <ul className="space-y-3 mb-8 flex-1">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-3">
                      {feature.included ? (
                        <Check className="w-5 h-5 text-kora-success shrink-0 mt-0.5" />
                      ) : (
                        <X className="w-5 h-5 text-kora-text-secondary/50 shrink-0 mt-0.5" />
                      )}
                      <span
                        className={
                          feature.included ? "text-kora-text-secondary" : "text-kora-text-secondary/50"
                        }
                      >
                        {feature.text}
                      </span>
                    </li>
                  ))}
                </ul>

                <Link
                  href="/cotizar"
                  className={`block text-center py-3 rounded-xl font-medium transition-all ${
                    plan.popular ? "btn-primary" : "btn-secondary"
                  }`}
                >
                  Contratar {plan.name}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What support covers */}
      <section className="py-24 bg-kora-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold font-serif text-kora-text mb-4">
              Que cubre el <span className="gradient-text">soporte</span>
            </h2>
            <p className="text-kora-text-secondary text-lg max-w-2xl mx-auto">
              Todo lo que necesitas para mantener tu sistema funcionando.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {supportDetails.map((item, index) => (
              <div
                key={index}
                className="glass-card rounded-2xl p-6 transition-all duration-300 hover:border-kora-purple/50"
              >
                <div className="w-12 h-12 rounded-xl bg-kora-dark flex items-center justify-center border border-kora-border mb-4">
                  <item.icon className="w-6 h-6 text-kora-purple" />
                </div>
                <h3 className="text-lg font-semibold text-kora-text font-serif mb-2">
                  {item.title}
                </h3>
                <p className="text-kora-text-secondary text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold font-serif text-kora-text mb-4">
              Preguntas <span className="gradient-text">frecuentes</span>
            </h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="glass-card rounded-2xl p-6">
                <h3 className="text-lg font-semibold text-kora-text font-serif mb-2">
                  {faq.question}
                </h3>
                <p className="text-kora-text-secondary leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-kora-surface">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold font-serif text-kora-text mb-6">
            Listo para empezar?
          </h2>
          <p className="text-kora-text-secondary text-lg mb-8 max-w-2xl mx-auto">
            Contrata tu plan hoy y manten tu sistema funcionando sin preocupaciones.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link href="/cotizar" className="btn-primary">
              Contratar plan
            </Link>
            <Link href="/contacto" className="btn-secondary">
              Tengo dudas
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
