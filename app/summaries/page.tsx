import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function SummariesPage() {
  return (
    <div className="flex-1 p-8 animate-in slide-in-from-right duration-500">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-8 text-balance text-green-800">Summaries</h1>

          <Card className="mb-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
            <CardHeader>
              <CardTitle className="text-green-700">Summary Reports</CardTitle>
            </CardHeader>
            <CardContent>

              <a
                href="/xcsdebit-partone.pdf"
                download="xcsdebit-partone.pdf"
                className="flex flex-col items-center justify-center bg-gradient-to-br from-gray-100 via-gray-50 to-gray-200 rounded-2xl aspect-video shadow-inner p-6 hover:shadow-lg transition-shadow"
              >
                {/* أيقونة PDF كبيرة */}
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-20 w-20 text-red-600 mb-4"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 0C5.371 0 0 5.371 0 12s5.371 12 12 12 12-5.371 12-12S18.629 0 12 0zm3 17h-6v-2h6v2zm0-4h-6v-2h6v2zm0-4h-6V7h6v2z"/>
                </svg>

                {/* اسم الملف */}
                <span className="text-gray-800 font-medium text-lg text-center">
                  xcsdebit-partone.pdf
                </span>
              </a>

            </CardContent>
          </Card>


      </div>
    </div>
  )
}
