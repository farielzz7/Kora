import Link from "next/link"
import { MessageCircle, Calendar, ArrowRight } from "lucide-react"

export function CtaSection() {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 gradient-bg-subtle" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-kora-purple/10 rounded-full blur-3xl" />
      
      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-serif text-kora-text mb-6 text-balance">
          Construyamos algo{" "}
          <span className="gradient-text">serio.</span>
        </h2>
        <p className="text-kora-text-secondary text-lg mb-10 max-w-2xl mx-auto leading-relaxed">
          Si buscas tecnologia que funcione y un equipo que responda, hablemos. Sin compromisos.
        </p>
        
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link href="/cotizar" className="btn-primary text-base flex items-center gap-2">
            Cotizar proyecto
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link href="/contacto" className="btn-secondary text-base flex items-center gap-2">
            <Calendar className="w-4 h-4" />
            Agenda llamada
          </Link>
          <a
            href="https://wa.me/521234567890"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary text-base flex items-center gap-2 border-kora-success/30 hover:border-kora-success/50 hover:bg-kora-success/10"
          >
            <MessageCircle className="w-4 h-4 text-kora-success" />
            <span className="text-kora-success">WhatsApp</span>
          </a>
        </div>
      </div>
    </section>
  )
}
