import Link from "next/link"
import { CheckCircle2, LayoutDashboard, BarChart3, Settings2, Users } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 gradient-bg-subtle" />
      
      {/* Animated glow orb */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-kora-purple/20 rounded-full blur-3xl animate-pulse-glow" />
      <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-kora-magenta/15 rounded-full blur-3xl" />
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Content */}
          <div className="space-y-8">
            <div className="space-y-6 animate-fade-up">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-serif leading-tight text-balance">
                Desarrollo digital{" "}
                <span className="gradient-text">con criterio.</span>
              </h1>
              <p className="text-xl text-kora-text-secondary leading-relaxed max-w-lg">
                Webs, sistemas y automatizacion para que tu negocio venda mas y opere mejor.
              </p>
            </div>
            
            {/* CTAs */}
            <div className="flex flex-wrap gap-4 animate-fade-up animation-delay-200">
              <Link href="/cotizar" className="btn-primary text-base">
                Cotizar proyecto
              </Link>
              <Link href="/servicios" className="btn-secondary text-base">
                Ver servicios
              </Link>
            </div>
            
            {/* Trust badges */}
            <div className="flex flex-wrap items-center gap-6 text-sm text-kora-text-secondary animate-fade-up animation-delay-300">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-kora-success" />
                <span>Entrega por fases</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-kora-success" />
                <span>Contrato</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-kora-success" />
                <span>Soporte mensual</span>
              </div>
            </div>
          </div>
          
          {/* Right: Dashboard mockup */}
          <div className="relative animate-fade-up animation-delay-400">
            <div className="glass-card rounded-2xl p-6 glow-purple">
              {/* Dashboard header */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl gradient-hero flex items-center justify-center">
                    <span className="text-white font-bold font-serif">K</span>
                  </div>
                  <div>
                    <p className="text-kora-text font-semibold text-sm">Dashboard KORA</p>
                    <p className="text-kora-text-secondary text-xs">Sistema de gestion</p>
                  </div>
                </div>
                <Settings2 className="w-5 h-5 text-kora-text-secondary" />
              </div>
              
              {/* Stats grid */}
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="bg-kora-dark/50 rounded-xl p-4 border border-kora-border">
                  <div className="flex items-center gap-2 mb-2">
                    <BarChart3 className="w-4 h-4 text-kora-purple" />
                    <span className="text-kora-text-secondary text-xs">Ventas</span>
                  </div>
                  <p className="text-2xl font-bold font-mono text-kora-text">$124.5k</p>
                  <p className="text-kora-success text-xs">+23% este mes</p>
                </div>
                <div className="bg-kora-dark/50 rounded-xl p-4 border border-kora-border">
                  <div className="flex items-center gap-2 mb-2">
                    <Users className="w-4 h-4 text-kora-magenta" />
                    <span className="text-kora-text-secondary text-xs">Clientes</span>
                  </div>
                  <p className="text-2xl font-bold font-mono text-kora-text">1,847</p>
                  <p className="text-kora-success text-xs">+12% este mes</p>
                </div>
              </div>
              
              {/* Chart placeholder */}
              <div className="bg-kora-dark/50 rounded-xl p-4 border border-kora-border">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-kora-text-secondary text-xs">Rendimiento semanal</span>
                  <LayoutDashboard className="w-4 h-4 text-kora-glow" />
                </div>
                <div className="flex items-end gap-2 h-20">
                  {[40, 65, 45, 80, 55, 90, 70].map((height, i) => (
                    <div
                      key={i}
                      className="flex-1 rounded-t gradient-hero opacity-80"
                      style={{ height: `${height}%` }}
                    />
                  ))}
                </div>
                <div className="flex justify-between mt-2 text-xs text-kora-text-secondary">
                  <span>Lun</span>
                  <span>Mar</span>
                  <span>Mie</span>
                  <span>Jue</span>
                  <span>Vie</span>
                  <span>Sab</span>
                  <span>Dom</span>
                </div>
              </div>
            </div>
            
            {/* Floating elements */}
            <div className="absolute -top-4 -right-4 glass-card rounded-xl p-3 animate-pulse-glow">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-kora-success" />
                <span className="text-xs text-kora-text">Sistema activo</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
