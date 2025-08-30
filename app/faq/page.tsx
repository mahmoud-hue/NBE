import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function FAQPage() {
  return (
    <div className="flex-1 p-8 animate-in slide-in-from-right duration-500">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-8 text-balance text-green-800">FAQ</h1>

        <Card className="mb-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
          <CardHeader>
            <CardTitle className="text-green-700">Frequently Asked Questions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg aspect-video mb-4 flex items-center justify-center shadow-inner">
              <div className="text-gray-600 text-lg font-medium">Placeholder Video - FAQ</div>
            </div>

            <div className="flex items-center space-x-2 text-sm">
              <span className="text-gray-600">Video Link:</span>
              <Link
                href="#"
                className="text-green-600 hover:text-green-800 hover:underline transition-colors font-medium"
              >
                https://example.com/faq-video
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
