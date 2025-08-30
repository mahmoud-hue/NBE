import type React from "react"
import type { Metadata } from "next"
import { Poppins } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
import { Navigation } from "@/components/navigation"
import { Sidebar } from "@/components/sidebar"
import { Suspense } from "react"

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
})

export const metadata: Metadata = {
  title: "Educational Platform",
  description: "Modern professional educational dashboard",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${poppins.variable} font-sans bg-stone-50 antialiased`}>
        <div className="min-h-screen flex flex-col">
          <Suspense fallback={<div>Loading...</div>}>
            <Navigation />
            <div className="flex flex-1 pt-16">
              <Sidebar />
              <main className="flex-1 ml-64 animate-in fade-in duration-300">{children}</main>
            </div>
          </Suspense>
        </div>
        <Analytics />
      </body>
    </html>
  )
}
