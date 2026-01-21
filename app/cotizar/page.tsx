"use client"

import { useState } from "react"
import { Metadata } from "next"
import Link from "next/link"
import {
  Globe,
  Settings,
  ShoppingCart,
  Zap,
  BarChart3,
  Check,
  ArrowLeft,
  ArrowRight,
  MessageCircle,
  User,
  Lock,
  CreditCard,
  Bell,
  FileText,
  Building2,
  Clock,
  DollarSign,
} from "lucide-react"

const projectTypes = [
  {
    id: "web",
    icon: Globe,
    title: "Web de ventas",
    description: "Landing page o sitio web",
  },
  {
    id: "sistema",
    icon: Settings,
    title: "Sistema a medida",
    description: "CRM, ERP, gestion",
  },
  {
    id: "ecommerce",
    icon: ShoppingCart,
    title: "E-commerce",
    description: "Tienda online",
  },
  {
    id: "automatizacion",
    icon: Zap,
    title: "Automatizacion",
    description: "Flujos y conexiones",
  },
  {
    id: "bi",
    icon: BarChart3,
    title: "Dashboard / BI",
    description: "Metricas y reportes",
  },
]

const scopeOptions = [
  { id: "login", label: "Login / Roles de usuario", icon: Lock },
  { id: "admin", label: "Panel de administracion", icon: User },
  { id: "pagos", label: "Pagos online", icon: CreditCard },
  { id: "notificaciones", label: "WhatsApp / Email", icon: Bell },
  { id: "reportes", label: "Reportes y exportacion", icon: FileText },
  { id: "multisucursal", label: "Multi-sucursal", icon: Building2 },
]

const timeOptions = [
  { id: "urgente", label: "2-3 semanas", description: "Urgente" },
  { id: "normal", label: "1-2 meses", description: "Normal" },
  { id: "flexible", label: "3+ meses", description: "Flexible" },
]

const sizeOptions = [
  { id: "pequeno", label: "Pequeno", description: "Funcionalidades basicas" },
  { id: "mediano", label: "Mediano", description: "Varias funcionalidades" },
  { id: "grande", label: "Grande", description: "Sistema completo" },
]

const budgetOptions = [
  { id: "10-30", label: "$10k - $30k MXN" },
  { id: "30-70", label: "$30k - $70k MXN" },
  { id: "70-150", label: "$70k - $150k MXN" },
  { id: "150+", label: "$150k+ MXN" },
]

export default function CotizarPage() {
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    projectType: "",
    scope: [] as string[],
    time: "",
    size: "",
    budget: "",
    name: "",
    business: "",
    city: "",
    whatsapp: "",
    email: "",
  })
  const [isSubmitted, setIsSubmitted] = useState(false)

  const totalSteps = 5

  const updateFormData = (field: string, value: string | string[]) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const toggleScope = (id: string) => {
    const current = formData.scope
    if (current.includes(id)) {
      updateFormData(
        "scope",
        current.filter((s) => s !== id)
      )
    } else {
      updateFormData("scope", [...current, id])
    }
  }

  const canProceed = () => {
    switch (step) {
      case 1:
        return formData.projectType !== ""
      case 2:
        return true // scope is optional
      case 3:
        return formData.time !== "" && formData.size !== ""
      case 4:
        return formData.budget !== ""
      case 5:
        return (
          formData.name !== "" &&
          formData.business !== "" &&
          formData.whatsapp !== "" &&
          formData.email !== ""
        )
      default:
        return false
    }
  }

  const handleSubmit = () => {
    // In a real app, this would send to an API
    console.log("[v0] Form submitted:", formData)
    setIsSubmitted(true)
  }

  if (isSubmitted) {
    return (
      <div className="pt-16 min-h-screen flex items-center justify-center">
        <div className="max-w-lg mx-auto px-4 text-center">
          <div className="w-20 h-20 rounded-full bg-kora-success/20 flex items-center justify-center mx-auto mb-6">
            <Check className="w-10 h-10 text-kora-success" />
          </div>
          <h1 className="text-3xl font-bold font-serif text-kora-text mb-4">
            Solicitud enviada
          </h1>
          <p className="text-kora-text-secondary mb-8 leading-relaxed">
            Recibimos tu informacion. Te respondemos en menos de 24 horas habiles con una
            propuesta inicial.
          </p>
          <div className="glass-card rounded-2xl p-6 mb-8 text-left">
            <h3 className="font-semibold text-kora-text mb-4">Resumen:</h3>
            <ul className="space-y-2 text-sm text-kora-text-secondary">
              <li>
                <span className="text-kora-text">Tipo:</span>{" "}
                {projectTypes.find((p) => p.id === formData.projectType)?.title}
              </li>
              <li>
                <span className="text-kora-text">Tiempo:</span>{" "}
                {timeOptions.find((t) => t.id === formData.time)?.label}
              </li>
              <li>
                <span className="text-kora-text">Tamano:</span>{" "}
                {sizeOptions.find((s) => s.id === formData.size)?.label}
              </li>
              <li>
                <span className="text-kora-text">Presupuesto:</span>{" "}
                {budgetOptions.find((b) => b.id === formData.budget)?.label}
              </li>
            </ul>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href={`https://wa.me/521234567890?text=Hola%2C%20acabo%20de%20enviar%20una%20cotizacion%20para%20${encodeURIComponent(
                projectTypes.find((p) => p.id === formData.projectType)?.title || ""
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary flex items-center gap-2"
            >
              <MessageCircle className="w-4 h-4 text-kora-success" />
              Escribir por WhatsApp
            </a>
            <Link href="/" className="text-kora-text-secondary hover:text-kora-text text-sm">
              Volver al inicio
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="pt-16 min-h-screen">
      {/* Header */}
      <section className="py-12 relative">
        <div className="absolute inset-0 gradient-bg-subtle opacity-30" />
        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl sm:text-4xl font-bold font-serif text-kora-text mb-4">
            Cotiza tu <span className="gradient-text">proyecto</span>
          </h1>
          <p className="text-kora-text-secondary">
            Respondemos en menos de 24 horas habiles
          </p>
        </div>
      </section>

      {/* Progress */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-kora-text-secondary">
            Paso {step} de {totalSteps}
          </span>
          <span className="text-sm text-kora-text-secondary">
            {Math.round((step / totalSteps) * 100)}%
          </span>
        </div>
        <div className="h-2 bg-kora-surface rounded-full overflow-hidden">
          <div
            className="h-full gradient-hero transition-all duration-300"
            style={{ width: `${(step / totalSteps) * 100}%` }}
          />
        </div>
      </div>

      {/* Form */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        {/* Step 1: Project Type */}
        {step === 1 && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold font-serif text-kora-text mb-6">
              Que tipo de proyecto necesitas?
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {projectTypes.map((type) => (
                <button
                  key={type.id}
                  type="button"
                  onClick={() => updateFormData("projectType", type.id)}
                  className={`glass-card rounded-2xl p-6 text-left transition-all duration-300 ${
                    formData.projectType === type.id
                      ? "border-kora-purple glow-purple"
                      : "hover:border-kora-purple/50"
                  }`}
                >
                  <div className="w-12 h-12 rounded-xl gradient-hero flex items-center justify-center mb-4">
                    <type.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold text-kora-text font-serif mb-1">
                    {type.title}
                  </h3>
                  <p className="text-kora-text-secondary text-sm">{type.description}</p>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 2: Scope */}
        {step === 2 && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold font-serif text-kora-text mb-2">
              Que funcionalidades necesitas?
            </h2>
            <p className="text-kora-text-secondary mb-6">
              Selecciona todas las que apliquen (opcional)
            </p>
            <div className="grid sm:grid-cols-2 gap-4">
              {scopeOptions.map((option) => (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => toggleScope(option.id)}
                  className={`glass-card rounded-xl p-4 text-left transition-all duration-300 flex items-center gap-4 ${
                    formData.scope.includes(option.id)
                      ? "border-kora-purple glow-purple"
                      : "hover:border-kora-purple/50"
                  }`}
                >
                  <div
                    className={`w-10 h-10 rounded-lg flex items-center justify-center border ${
                      formData.scope.includes(option.id)
                        ? "bg-kora-purple border-kora-purple"
                        : "bg-kora-dark border-kora-border"
                    }`}
                  >
                    {formData.scope.includes(option.id) ? (
                      <Check className="w-5 h-5 text-white" />
                    ) : (
                      <option.icon className="w-5 h-5 text-kora-text-secondary" />
                    )}
                  </div>
                  <span className="text-kora-text font-medium">{option.label}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 3: Time & Size */}
        {step === 3 && (
          <div className="space-y-8">
            <div>
              <h2 className="text-2xl font-bold font-serif text-kora-text mb-2">
                <Clock className="w-6 h-6 inline mr-2 text-kora-purple" />
                En cuanto tiempo lo necesitas?
              </h2>
              <div className="grid sm:grid-cols-3 gap-4 mt-6">
                {timeOptions.map((option) => (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => updateFormData("time", option.id)}
                    className={`glass-card rounded-xl p-4 text-center transition-all duration-300 ${
                      formData.time === option.id
                        ? "border-kora-purple glow-purple"
                        : "hover:border-kora-purple/50"
                    }`}
                  >
                    <p className="text-lg font-semibold text-kora-text">{option.label}</p>
                    <p className="text-sm text-kora-text-secondary">{option.description}</p>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-bold font-serif text-kora-text mb-2">
                Que tamano tiene el proyecto?
              </h2>
              <div className="grid sm:grid-cols-3 gap-4 mt-6">
                {sizeOptions.map((option) => (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => updateFormData("size", option.id)}
                    className={`glass-card rounded-xl p-4 text-center transition-all duration-300 ${
                      formData.size === option.id
                        ? "border-kora-purple glow-purple"
                        : "hover:border-kora-purple/50"
                    }`}
                  >
                    <p className="text-lg font-semibold text-kora-text">{option.label}</p>
                    <p className="text-sm text-kora-text-secondary">{option.description}</p>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Step 4: Budget */}
        {step === 4 && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold font-serif text-kora-text mb-2">
              <DollarSign className="w-6 h-6 inline mr-2 text-kora-purple" />
              Cual es tu rango de presupuesto?
            </h2>
            <p className="text-kora-text-secondary mb-6">
              Esto nos ayuda a proponerte la mejor solucion
            </p>
            <div className="grid sm:grid-cols-2 gap-4">
              {budgetOptions.map((option) => (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => updateFormData("budget", option.id)}
                  className={`glass-card rounded-xl p-6 text-center transition-all duration-300 ${
                    formData.budget === option.id
                      ? "border-kora-purple glow-purple"
                      : "hover:border-kora-purple/50"
                  }`}
                >
                  <p className="text-xl font-bold font-mono text-kora-text">{option.label}</p>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 5: Contact */}
        {step === 5 && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold font-serif text-kora-text mb-6">
              Datos de contacto
            </h2>
            <div className="glass-card rounded-2xl p-6 space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="name" className="block text-sm text-kora-text-secondary mb-2">
                    Tu nombre *
                  </label>
                  <input
                    type="text"
                    id="name"
                    value={formData.name}
                    onChange={(e) => updateFormData("name", e.target.value)}
                    className="w-full bg-kora-dark border border-kora-border rounded-xl px-4 py-3 text-kora-text focus:border-kora-purple focus:ring-1 focus:ring-kora-purple outline-none transition-colors"
                    placeholder="Juan Perez"
                  />
                </div>
                <div>
                  <label htmlFor="business" className="block text-sm text-kora-text-secondary mb-2">
                    Nombre del negocio *
                  </label>
                  <input
                    type="text"
                    id="business"
                    value={formData.business}
                    onChange={(e) => updateFormData("business", e.target.value)}
                    className="w-full bg-kora-dark border border-kora-border rounded-xl px-4 py-3 text-kora-text focus:border-kora-purple focus:ring-1 focus:ring-kora-purple outline-none transition-colors"
                    placeholder="Mi Empresa SA"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="city" className="block text-sm text-kora-text-secondary mb-2">
                  Ciudad
                </label>
                <input
                  type="text"
                  id="city"
                  value={formData.city}
                  onChange={(e) => updateFormData("city", e.target.value)}
                  className="w-full bg-kora-dark border border-kora-border rounded-xl px-4 py-3 text-kora-text focus:border-kora-purple focus:ring-1 focus:ring-kora-purple outline-none transition-colors"
                  placeholder="Ciudad de Mexico"
                />
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="whatsapp" className="block text-sm text-kora-text-secondary mb-2">
                    WhatsApp *
                  </label>
                  <input
                    type="tel"
                    id="whatsapp"
                    value={formData.whatsapp}
                    onChange={(e) => updateFormData("whatsapp", e.target.value)}
                    className="w-full bg-kora-dark border border-kora-border rounded-xl px-4 py-3 text-kora-text focus:border-kora-purple focus:ring-1 focus:ring-kora-purple outline-none transition-colors"
                    placeholder="55 1234 5678"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm text-kora-text-secondary mb-2">
                    Correo electronico *
                  </label>
                  <input
                    type="email"
                    id="email"
                    value={formData.email}
                    onChange={(e) => updateFormData("email", e.target.value)}
                    className="w-full bg-kora-dark border border-kora-border rounded-xl px-4 py-3 text-kora-text focus:border-kora-purple focus:ring-1 focus:ring-kora-purple outline-none transition-colors"
                    placeholder="juan@miempresa.com"
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Navigation */}
        <div className="flex items-center justify-between mt-8">
          {step > 1 ? (
            <button
              type="button"
              onClick={() => setStep(step - 1)}
              className="flex items-center gap-2 text-kora-text-secondary hover:text-kora-text transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Anterior
            </button>
          ) : (
            <div />
          )}

          {step < totalSteps ? (
            <button
              type="button"
              onClick={() => setStep(step + 1)}
              disabled={!canProceed()}
              className={`btn-primary flex items-center gap-2 ${
                !canProceed() ? "opacity-50 cursor-not-allowed" : ""
              }`}
            >
              Siguiente
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={handleSubmit}
              disabled={!canProceed()}
              className={`btn-primary flex items-center gap-2 ${
                !canProceed() ? "opacity-50 cursor-not-allowed" : ""
              }`}
            >
              Enviar solicitud
              <Check className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
