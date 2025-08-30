"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Info, MessageCircle, HelpCircle, Headphones } from "lucide-react"

const sidebarItems = [
  { name: "About Us", href: "/about", icon: Info },
  { name: "Contact Us", href: "/contact", icon: MessageCircle },
  { name: "FAQ", href: "/faq", icon: HelpCircle },
  { name: "Support", href: "/support", icon: Headphones },
]

export function Sidebar() {
  const pathname = usePathname()

  return (
    <aside className="fixed left-0 top-16 w-64 h-[calc(100vh-4rem)] bg-gradient-to-b from-green-800 via-green-850 to-green-900 text-white shadow-2xl border-r border-green-600">
      <div className="p-6">
        <nav className="space-y-3">
          {sidebarItems.map((item) => {
            const Icon = item.icon
            return (
              <Link
                key={item.name}
                href={item.href}
                className={`flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-300 hover:bg-gradient-to-r hover:from-green-700 hover:to-green-600 hover:translate-x-2 hover:shadow-lg group ${
                  pathname === item.href
                    ? "bg-gradient-to-r from-yellow-500 to-yellow-400 text-green-900 font-semibold shadow-lg transform translate-x-1"
                    : "hover:text-yellow-200"
                }`}
              >
                <Icon size={20} className="transition-all duration-300 group-hover:scale-110 group-hover:rotate-6" />
                <span className="font-medium">{item.name}</span>
              </Link>
            )
          })}
        </nav>
      </div>
    </aside>
  )
}
