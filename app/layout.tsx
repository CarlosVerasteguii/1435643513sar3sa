import type React from "react"
import type { Metadata } from "next"
import { Noto_Sans } from "next/font/google"
import "./globals.css"
import { Toaster } from "@/components/ui/toaster"

const notoSans = Noto_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-noto-sans",
  weight: ["400", "500", "600", "700"],
})

export const metadata: Metadata = {
  title: "Sistema CFE - Gestión de Proyectos Eléctricos",
  description:
    "Sistema empresarial para la gestión integral de proyectos de infraestructura eléctrica - Comisión Federal de Electricidad",
  generator: "CFE Enterprise System",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es">
      <body className={`font-sans ${notoSans.variable} antialiased`}>
        {children}
        <Toaster />
      </body>
    </html>
  )
}
