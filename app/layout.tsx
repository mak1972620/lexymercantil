import type { Metadata } from "next"
import { Inter, Lora } from "next/font/google"
import { Toaster } from "@/components/ui/sonner"
import "./globals.css"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
})

const lora = Lora({
  subsets: ["latin"],
  variable: "--font-lora",
  display: "swap",
})

export const metadata: Metadata = {
  title: "LexyMercantil | Abogados en Derecho Mercantil y Corporativo",
  description:
    "Despacho especializado en derecho mercantil, corporativo y societario. Asesoría legal estratégica para empresas y emprendedores.",
  generator: "v0.app",
}

export const viewport = {
  themeColor: "#1a2440",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es" className={`${inter.variable} ${lora.variable} bg-background`}>
      <body className="font-sans antialiased">
        {children}
        <Toaster />
      </body>
    </html>
  )
}
