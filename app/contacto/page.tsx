"use client"

import React from "react"

import { useState } from "react"
import Link from "next/link"
import { MessageCircle, Mail, Clock, MapPin, Send, Check } from "lucide-react"

export default function ContactoPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  })
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("[v0] Contact form submitted:", formData)
    setIsSubmitted(true)
  }

  const contactInfo = [
    {
      icon: MessageCircle,
      title: "WhatsApp",
      value: "+52 1 234 567 890",
      href: "https://wa.me/521234567890",
      color: "text-kora-success",
    },
    {
      icon: Mail,
      title: "Email",
      value: "hola@kora.mx",
      href: "mailto:hola@kora.mx",
      color: "text-kora-purple",
    },
    {
      icon: Clock,
      title: "Horario",
      value: "Lun - Vie, 9am - 6pm",
      href: null,
      color: "text-kora-magenta",
    },
    {
      icon: MapPin,
      title: "Ubicacion",
      value: "Ciudad de Mexico, Mexico",
      href: null,
      color: "text-kora-glow",
    },
  ]

  return (
    <div className="pt-16">
      {/* Header */}
      <section className="py-20 relative">
        <div className="absolute inset-0 gradient-bg-subtle opacity-50" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold font-serif text-kora-text mb-6">
            Hablemos de tu <span className="gradient-text">proyecto</span>
          </h1>
          <p className="text-kora-text-secondary text-lg max-w-2xl mx-auto leading-relaxed">
            Respuesta garantizada en menos de 24 horas habiles.
          </p>
        </div>
      </section>

      {/* Contact section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact info */}
            <div>
              <h2 className="text-2xl font-bold font-serif text-kora-text mb-8">
                Informacion de contacto
              </h2>

              <div className="space-y-6 mb-12">
                {contactInfo.map((item, index) => (
                  <div key={index} className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-kora-surface flex items-center justify-center border border-kora-border shrink-0">
                      <item.icon className={`w-6 h-6 ${item.color}`} />
                    </div>
                    <div>
                      <p className="text-sm text-kora-text-secondary mb-1">{item.title}</p>
                      {item.href ? (
                        <a
                          href={item.href}
                          target={item.href.startsWith("http") ? "_blank" : undefined}
                          rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                          className="text-kora-text hover:text-kora-purple transition-colors"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <p className="text-kora-text">{item.value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Quick actions */}
              <div className="glass-card rounded-2xl p-6">
                <h3 className="text-lg font-semibold text-kora-text font-serif mb-4">
                  Acciones rapidas
                </h3>
                <div className="space-y-3">
                  <a
                    href="https://wa.me/521234567890?text=Hola%2C%20quiero%20cotizar%20un%20proyecto"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 p-3 rounded-xl bg-kora-success/10 border border-kora-success/30 hover:border-kora-success/50 transition-colors"
                  >
                    <MessageCircle className="w-5 h-5 text-kora-success" />
                    <span className="text-kora-text">Escribir por WhatsApp</span>
                  </a>
                  <Link
                    href="/cotizar"
                    className="flex items-center gap-3 p-3 rounded-xl bg-kora-purple/10 border border-kora-purple/30 hover:border-kora-purple/50 transition-colors"
                  >
                    <Send className="w-5 h-5 text-kora-purple" />
                    <span className="text-kora-text">Usar el cotizador</span>
                  </Link>
                </div>
              </div>
            </div>

            {/* Contact form */}
            <div>
              {isSubmitted ? (
                <div className="glass-card rounded-2xl p-8 text-center">
                  <div className="w-16 h-16 rounded-full bg-kora-success/20 flex items-center justify-center mx-auto mb-6">
                    <Check className="w-8 h-8 text-kora-success" />
                  </div>
                  <h3 className="text-xl font-bold font-serif text-kora-text mb-4">
                    Mensaje enviado
                  </h3>
                  <p className="text-kora-text-secondary mb-6">
                    Recibimos tu mensaje. Te respondemos en menos de 24 horas habiles.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setIsSubmitted(false)
                      setFormData({ name: "", email: "", phone: "", message: "" })
                    }}
                    className="text-kora-purple hover:text-kora-magenta transition-colors"
                  >
                    Enviar otro mensaje
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="glass-card rounded-2xl p-8">
                  <h2 className="text-2xl font-bold font-serif text-kora-text mb-6">
                    Enviar mensaje
                  </h2>

                  <div className="space-y-4">
                    <div>
                      <label htmlFor="name" className="block text-sm text-kora-text-secondary mb-2">
                        Nombre *
                      </label>
                      <input
                        type="text"
                        id="name"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full bg-kora-dark border border-kora-border rounded-xl px-4 py-3 text-kora-text focus:border-kora-purple focus:ring-1 focus:ring-kora-purple outline-none transition-colors"
                        placeholder="Tu nombre"
                      />
                    </div>

                    <div>
                      <label htmlFor="email" className="block text-sm text-kora-text-secondary mb-2">
                        Email *
                      </label>
                      <input
                        type="email"
                        id="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full bg-kora-dark border border-kora-border rounded-xl px-4 py-3 text-kora-text focus:border-kora-purple focus:ring-1 focus:ring-kora-purple outline-none transition-colors"
                        placeholder="tu@email.com"
                      />
                    </div>

                    <div>
                      <label htmlFor="phone" className="block text-sm text-kora-text-secondary mb-2">
                        Telefono / WhatsApp
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full bg-kora-dark border border-kora-border rounded-xl px-4 py-3 text-kora-text focus:border-kora-purple focus:ring-1 focus:ring-kora-purple outline-none transition-colors"
                        placeholder="55 1234 5678"
                      />
                    </div>

                    <div>
                      <label htmlFor="message" className="block text-sm text-kora-text-secondary mb-2">
                        Mensaje *
                      </label>
                      <textarea
                        id="message"
                        required
                        rows={5}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="w-full bg-kora-dark border border-kora-border rounded-xl px-4 py-3 text-kora-text focus:border-kora-purple focus:ring-1 focus:ring-kora-purple outline-none transition-colors resize-none"
                        placeholder="Cuentanos sobre tu proyecto..."
                      />
                    </div>

                    <button type="submit" className="btn-primary w-full flex items-center justify-center gap-2">
                      Enviar mensaje
                      <Send className="w-4 h-4" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 bg-kora-surface">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold font-serif text-kora-text mb-4">
              Preguntas <span className="gradient-text">frecuentes</span>
            </h2>
          </div>

          <div className="space-y-4">
            <div className="glass-card rounded-2xl p-6">
              <h3 className="text-lg font-semibold text-kora-text font-serif mb-2">
                En cuanto tiempo responden?
              </h3>
              <p className="text-kora-text-secondary">
                Respondemos todos los mensajes en menos de 24 horas habiles. Si es urgente,
                escribenos por WhatsApp.
              </p>
            </div>

            <div className="glass-card rounded-2xl p-6">
              <h3 className="text-lg font-semibold text-kora-text font-serif mb-2">
                Hacen llamadas de descubrimiento?
              </h3>
              <p className="text-kora-text-secondary">
                Si, ofrecemos llamadas gratuitas de 30 minutos para entender tu proyecto y ver si
                podemos ayudarte.
              </p>
            </div>

            <div className="glass-card rounded-2xl p-6">
              <h3 className="text-lg font-semibold text-kora-text font-serif mb-2">
                Trabajan con clientes fuera de Mexico?
              </h3>
              <p className="text-kora-text-secondary">
                Si, trabajamos con clientes en toda America Latina y Estados Unidos. Las
                reuniones se hacen por videollamada.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
