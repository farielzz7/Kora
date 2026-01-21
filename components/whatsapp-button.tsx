"use client"

import { MessageCircle } from "lucide-react"

export function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/521234567890?text=Hola%2C%20me%20interesa%20cotizar%20un%20proyecto"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-kora-success rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform duration-300 group"
      aria-label="Contactar por WhatsApp"
    >
      <MessageCircle className="w-7 h-7 text-kora-dark" />
      <span className="absolute right-full mr-3 px-3 py-2 bg-kora-surface text-kora-text text-sm rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap border border-kora-border">
        Escríbenos
      </span>
    </a>
  )
}
