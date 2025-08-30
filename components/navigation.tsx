"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Home, User, Award, CreditCard, Banknote, FileText } from "lucide-react"

const navItems = [
  { name: "Home", href: "/", icon: Home },
  { name: "Account", href: "/account", icon: User },
  { name: "Certificate", href: "/certificate", icon: Award },
  { name: "Loans", href: "/loans", icon: Banknote },
  { name: "Cards", href: "/cards", icon: CreditCard },
  { name: "Summaries", href: "/summaries", icon: FileText },
]

export function Navigation() {
  const pathname = usePathname()

  return (
    <nav className="fixed top-0 left-0 right-0 bg-gradient-to-r from-green-800 via-green-700 to-green-600 text-white z-50 h-16 shadow-xl border-b border-green-600">
      <div className="flex items-center h-full px-6">
        <div className="flex space-x-8">
          {navItems.map((item) => {
            const Icon = item.icon
            return (
              <Link
                key={item.name}
                href={item.href}
                className={`flex items-center space-x-2 px-4 py-2 rounded-xl transition-all duration-300 hover:bg-white/20 hover:scale-105 hover:shadow-lg ${
                  pathname === item.href
                    ? "bg-white/25 text-white font-semibold shadow-lg scale-105"
                    : "hover:text-yellow-200"
                }`}
              >
                <Icon size={18} className="transition-transform duration-300 hover:rotate-12" />
                <span className="font-medium">{item.name}</span>
              </Link>
            )
          })}
        </div>
      </div>
    </nav>
  )
}
