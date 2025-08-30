import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function CertificatePage() {
  return (
    <div className="flex-1 p-8 animate-in slide-in-from-right duration-500">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-8 text-balance text-green-800">Certificate</h1>

        <Card className="mb-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
          <CardHeader>
            <CardTitle className="text-green-700">معلومات مهمه عن الشهادات</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg aspect-video mb-4 flex items-center justify-center shadow-inner">
              <div className="bg-gradient-to-br from-gray-100 via-gray-50 to-gray-200 rounded-2xl aspect-video flex items-center justify-center shadow-inner relative overflow-hidden group">
                <video 
                  src="/video.mp4" 
                  controls 
                  className="w-[800px] rounded-2xl shadow-lg"
                />

              </div>


            </div>

              <div className="flex items-center space-x-2 text-sm">
                <span className="text-gray-600">Video Link:</span>
                <Link
                  href="https://www.youtube.com/watch?v=x8EjS5sABMo"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-green-600 hover:text-green-800 hover:underline transition-colors font-medium"
                >
                  https://www.youtube.com/watch?v=x8EjS5sABMo
                </Link>
              </div>

          </CardContent>
        </Card>
      </div>
    </div>
  )
}
