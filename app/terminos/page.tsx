import { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Terminos y Condiciones | KORA",
  description: "Terminos y condiciones de uso de los servicios de KORA.",
}

export default function TerminosPage() {
  return (
    <div className="pt-16">
      <section className="py-20 relative">
        <div className="absolute inset-0 gradient-bg-subtle opacity-30" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold font-serif text-kora-text mb-6">
            Terminos y <span className="gradient-text">Condiciones</span>
          </h1>
          <p className="text-kora-text-secondary mb-2">
            Ultima actualizacion: Enero 2026
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="glass-card rounded-2xl p-8 space-y-8">
            <div>
              <h2 className="text-xl font-semibold text-kora-text font-serif mb-4">
                1. Servicios
              </h2>
              <p className="text-kora-text-secondary leading-relaxed">
                KORA ofrece servicios de desarrollo de software, diseno web, automatizacion y
                consultoria tecnologica. Los detalles especificos de cada proyecto se definen en
                el contrato o propuesta correspondiente.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-kora-text font-serif mb-4">
                2. Cotizaciones y contratos
              </h2>
              <p className="text-kora-text-secondary leading-relaxed">
                Las cotizaciones tienen una vigencia de 30 dias. Todo proyecto requiere un
                contrato firmado que especifica alcance, tiempos, costos y condiciones de pago.
                Los cambios al alcance se documentan en adendas al contrato.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-kora-text font-serif mb-4">
                3. Pagos
              </h2>
              <p className="text-kora-text-secondary leading-relaxed mb-4">
                Las condiciones de pago se especifican en cada contrato. Generalmente:
              </p>
              <ul className="list-disc list-inside text-kora-text-secondary space-y-2">
                <li>50% de anticipo para iniciar el proyecto</li>
                <li>Pagos parciales segun hitos definidos</li>
                <li>Saldo final contra entrega</li>
              </ul>
              <p className="text-kora-text-secondary leading-relaxed mt-4">
                Los retrasos en pagos pueden resultar en pausas del proyecto.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-kora-text font-serif mb-4">
                4. Propiedad intelectual
              </h2>
              <p className="text-kora-text-secondary leading-relaxed">
                Una vez completado el pago total, el cliente recibe todos los derechos sobre el
                codigo fuente y materiales desarrollados especificamente para su proyecto. KORA
                conserva el derecho de usar componentes genericos y librerias propias en otros
                proyectos.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-kora-text font-serif mb-4">
                5. Garantia
              </h2>
              <p className="text-kora-text-secondary leading-relaxed">
                Ofrecemos 90 dias de garantia contra defectos de software a partir de la entrega
                final. La garantia cubre errores en el codigo desarrollado, no incluye cambios en
                el alcance, actualizaciones de terceros o mal uso del sistema.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-kora-text font-serif mb-4">
                6. Confidencialidad
              </h2>
              <p className="text-kora-text-secondary leading-relaxed">
                Mantenemos confidencialidad sobre toda la informacion de negocio que nos
                compartas. No divulgamos detalles de proyectos sin autorizacion expresa. Podemos
                firmar acuerdos de confidencialidad (NDA) adicionales si lo requieres.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-kora-text font-serif mb-4">
                7. Cancelaciones
              </h2>
              <p className="text-kora-text-secondary leading-relaxed">
                En caso de cancelacion, el cliente paga por el trabajo realizado hasta la fecha.
                El anticipo no es reembolsable una vez iniciado el trabajo. Te entregamos todo el
                trabajo completado hasta el momento de la cancelacion.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-kora-text font-serif mb-4">
                8. Limitacion de responsabilidad
              </h2>
              <p className="text-kora-text-secondary leading-relaxed">
                KORA no es responsable por danos indirectos, perdida de datos o lucro cesante. La
                responsabilidad maxima se limita al monto pagado por el proyecto. No somos
                responsables por problemas causados por terceros, hosting externo o mal uso del
                sistema.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-kora-text font-serif mb-4">
                9. Planes de soporte mensual
              </h2>
              <p className="text-kora-text-secondary leading-relaxed">
                Los planes de soporte mensual se pueden cancelar con 30 dias de anticipacion. No
                hay permanencia minima. Las horas de mejoras no utilizadas no se acumulan para el
                siguiente mes.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-kora-text font-serif mb-4">
                10. Modificaciones
              </h2>
              <p className="text-kora-text-secondary leading-relaxed">
                Nos reservamos el derecho de modificar estos terminos. Los cambios se notifican
                en nuestro sitio web y aplican a proyectos nuevos desde la fecha de publicacion.
              </p>
            </div>

            <div className="pt-6 border-t border-kora-border">
              <p className="text-kora-text-secondary">
                Si tienes preguntas sobre estos terminos, contactanos en{" "}
                <a href="mailto:hola@kora.mx" className="text-kora-purple hover:text-kora-magenta">
                  hola@kora.mx
                </a>
              </p>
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
