import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Play, Users, Target, Heart } from "lucide-react"

export default function AboutPage() {
  return (
    <div className="flex-1 p-8 animate-in slide-in-from-right duration-500">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-5xl font-bold mb-12 text-balance bg-gradient-to-r from-green-800 to-green-600 bg-clip-text text-transparent">
          About Our Educational Platform
        </h1>

        <Card className="mb-8 shadow-2xl hover:shadow-3xl transition-all duration-500 hover:scale-[1.02] rounded-2xl border-0 bg-gradient-to-br from-white to-gray-50">
          <CardHeader className="pb-4">
            <CardTitle className="text-2xl text-green-700 flex items-center space-x-2">
              <Users className="text-yellow-500" size={28} />
              <span>Our Story & Mission</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <div className="bg-gradient-to-br from-gray-100 via-gray-50 to-gray-200 rounded-2xl aspect-video flex items-center justify-center shadow-inner relative overflow-hidden group">
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                  <div className="text-gray-600 text-lg font-medium flex items-center space-x-2">
                    <Play className="text-green-600" size={24} />
                    <span>About Us Video</span>
                  </div>
                </div>

                <div className="flex items-center space-x-2 text-sm mt-4 p-3 bg-green-50 rounded-xl">
                  <span className="text-gray-600 font-medium">Video Link:</span>
                  <Link
                    href="#"
                    className="text-green-600 hover:text-green-800 hover:underline transition-all duration-300 font-semibold hover:scale-105"
                  >
                    https://example.com/about-our-story-video
                  </Link>
                </div>
              </div>

              <div className="text-center md:text-left">
                <div className="w-48 h-48 mx-auto md:mx-0 mb-6 bg-gradient-to-br from-blue-100 to-blue-200 rounded-full flex items-center justify-center shadow-lg">
                  <div className="text-6xl">🌟</div>
                </div>
                <h3 className="text-2xl font-bold text-green-800 mb-4">Empowering Minds, Shaping Futures</h3>
                <p className="text-gray-600 text-lg leading-relaxed">
                  We're dedicated to making quality education accessible to everyone, combining innovative technology
                  with proven teaching methods.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
