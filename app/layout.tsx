import React from "react"
import type { Metadata, Viewport } from 'next'
import { Inter, Space_Grotesk, Sora } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { WhatsAppButton } from '@/components/whatsapp-button'

const inter = Inter({ subsets: ["latin"], variable: '--font-inter' })
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: '--font-space' })
const sora = Sora({ subsets: ["latin"], variable: '--font-sora' })

export const metadata: Metadata = {
  title: 'KORA | Desarrollo digital con criterio',
  description: 'Webs, sistemas y automatización para que tu negocio venda más y opere mejor. Entrega por fases, contrato y soporte mensual.',
  generator: 'KORA',
  keywords: ['desarrollo web', 'sistemas a medida', 'automatización', 'e-commerce', 'dashboards', 'BI'],
}

export const viewport: Viewport = {
  themeColor: '#0B0B12',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" className="dark">
      <body className={`${inter.variable} ${spaceGrotesk.variable} ${sora.variable} font-sans antialiased bg-kora-dark text-kora-text`}>
        <Navbar />
        <main>{children}</main>
        <Footer />
        <WhatsAppButton />
        <Analytics />
      </body>
    </html>
  )
}
