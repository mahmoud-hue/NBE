import Link from "next/link"

export function Footer() {
  return (
    <footer className="bg-green-800 text-white py-8 mt-auto ml-64">
      <div className="max-w-6xl mx-auto px-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-4 md:mb-0">
            <p className="text-sm text-green-200">© 2024 Educational Platform. All rights reserved.</p>
          </div>
          <div className="flex space-x-6">
            <Link href="/about" className="text-sm text-green-200 hover:text-white transition-colors">
              About
            </Link>
            <Link href="/contact" className="text-sm text-green-200 hover:text-white transition-colors">
              Contact
            </Link>
            <Link href="/faq" className="text-sm text-green-200 hover:text-white transition-colors">
              FAQ
            </Link>
            <Link href="/support" className="text-sm text-green-200 hover:text-white transition-colors">
              Support
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
