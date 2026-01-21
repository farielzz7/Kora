import { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Privacidad | KORA",
  description: "Aviso de privacidad de KORA. Como manejamos y protegemos tu informacion.",
}

export default function PrivacidadPage() {
  return (
    <div className="pt-16">
      <section className="py-20 relative">
        <div className="absolute inset-0 gradient-bg-subtle opacity-30" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold font-serif text-kora-text mb-6">
            Aviso de <span className="gradient-text">Privacidad</span>
          </h1>
          <p className="text-kora-text-secondary mb-2">
            Ultima actualizacion: Enero 2026
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose prose-invert max-w-none">
            <div className="glass-card rounded-2xl p-8 space-y-8">
              <div>
                <h2 className="text-xl font-semibold text-kora-text font-serif mb-4">
                  1. Responsable del tratamiento
                </h2>
                <p className="text-kora-text-secondary leading-relaxed">
                  KORA es responsable del tratamiento de los datos personales que recabamos.
                  Puedes contactarnos en hola@kora.mx para cualquier duda sobre el manejo de tu
                  informacion.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-semibold text-kora-text font-serif mb-4">
                  2. Datos que recopilamos
                </h2>
                <p className="text-kora-text-secondary leading-relaxed mb-4">
                  Recopilamos los siguientes datos personales:
                </p>
                <ul className="list-disc list-inside text-kora-text-secondary space-y-2">
                  <li>Nombre y datos de contacto (email, telefono)</li>
                  <li>Informacion de tu negocio o empresa</li>
                  <li>Detalles del proyecto que nos compartes</li>
                  <li>Datos de navegacion en nuestro sitio web</li>
                </ul>
              </div>

              <div>
                <h2 className="text-xl font-semibold text-kora-text font-serif mb-4">
                  3. Finalidad del tratamiento
                </h2>
                <p className="text-kora-text-secondary leading-relaxed mb-4">
                  Utilizamos tu informacion para:
                </p>
                <ul className="list-disc list-inside text-kora-text-secondary space-y-2">
                  <li>Responder a tus consultas y cotizaciones</li>
                  <li>Proporcionar nuestros servicios de desarrollo</li>
                  <li>Enviarte informacion relevante sobre tu proyecto</li>
                  <li>Mejorar nuestros servicios y sitio web</li>
                </ul>
              </div>

              <div>
                <h2 className="text-xl font-semibold text-kora-text font-serif mb-4">
                  4. Comparticion de datos
                </h2>
                <p className="text-kora-text-secondary leading-relaxed">
                  No vendemos ni compartimos tu informacion personal con terceros para fines de
                  marketing. Solo compartimos datos con proveedores de servicios necesarios para
                  operar nuestro negocio (hosting, email, herramientas de comunicacion), quienes
                  estan obligados a proteger tu informacion.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-semibold text-kora-text font-serif mb-4">
                  5. Seguridad
                </h2>
                <p className="text-kora-text-secondary leading-relaxed">
                  Implementamos medidas de seguridad tecnicas y organizativas para proteger tu
                  informacion contra acceso no autorizado, perdida o alteracion. Utilizamos
                  conexiones cifradas (HTTPS) y almacenamiento seguro.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-semibold text-kora-text font-serif mb-4">
                  6. Tus derechos
                </h2>
                <p className="text-kora-text-secondary leading-relaxed mb-4">
                  Tienes derecho a:
                </p>
                <ul className="list-disc list-inside text-kora-text-secondary space-y-2">
                  <li>Acceder a tus datos personales</li>
                  <li>Rectificar datos inexactos</li>
                  <li>Solicitar la eliminacion de tus datos</li>
                  <li>Oponerte al tratamiento de tus datos</li>
                </ul>
                <p className="text-kora-text-secondary leading-relaxed mt-4">
                  Para ejercer estos derechos, contactanos en hola@kora.mx
                </p>
              </div>

              <div>
                <h2 className="text-xl font-semibold text-kora-text font-serif mb-4">
                  7. Cambios al aviso
                </h2>
                <p className="text-kora-text-secondary leading-relaxed">
                  Nos reservamos el derecho de actualizar este aviso de privacidad. Te
                  notificaremos sobre cambios significativos a traves de nuestro sitio web o por
                  email.
                </p>
              </div>

              <div className="pt-6 border-t border-kora-border">
                <p className="text-kora-text-secondary">
                  Si tienes preguntas sobre este aviso de privacidad, contactanos en{" "}
                  <a href="mailto:hola@kora.mx" className="text-kora-purple hover:text-kora-magenta">
                    hola@kora.mx
                  </a>
                </p>
              </div>
            </div>
          </div>

          <div className="mt-8">
            <Link href="/" className="text-kora-text-secondary hover:text-kora-text transition-colors">
              Volver al inicio
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
