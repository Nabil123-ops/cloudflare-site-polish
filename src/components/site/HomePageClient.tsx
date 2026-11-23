
import Reviews from "@/components/site/reviews"
import Navigation from "@/components/site/navigation"
import FloatingWhatsApp from "@/components/site/floating-whatsapp"
import { Button } from "@/components/ui/button"
import { Phone, MessageCircle, Sparkles, Shield, Clock, MapPin, Star, ArrowRight, ChevronLeft, ChevronRight } from "lucide-react"
import { Link } from "@tanstack/react-router"

export default function HomePageClient() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-50 to-white py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-center lg:text-left">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
                Professional Cleaning Company in Beirut
              </h1>

              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Nada Clear Pro is a professional cleaning company in Beirut offering furniture cleaning,
                glass cleaning, deep cleaning, and home cleaning services across Beirut, Lebanon.
                Our expert cleaning team uses modern equipment to deliver crystal clear results
                for homes and offices.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Button asChild size="lg" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 text-lg">
                  <a href="tel:+96176633225" className="flex items-center gap-2">
                    <Phone className="h-5 w-5" />
                    Call Now
                  </a>
                </Button>

                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="border-blue-600 text-blue-600 hover:bg-blue-50 px-8 py-4 text-lg bg-transparent"
                >
                  <Link to="/services" className="flex items-center gap-2">
                    View Services
                    <ArrowRight className="h-5 w-5" />
                  </Link>
                </Button>
              </div>
            </div>

            <div className="relative">
              <img
                src="/cleaning-service-hero.png"
                alt="professional cleaning company in Beirut team cleaning furniture"
                className="w-full h-auto rounded-lg shadow-2xl"
              />

              <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-lg shadow-lg border border-gray-100">
                <div className="flex items-center gap-2">
                  <MapPin className="h-5 w-5 text-blue-600" />
                  <span className="font-semibold text-gray-900">
                    Ein el Ramaneh, Beirut
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* VIDEO SHOWCASE */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Real Cleaning Results from Our Beirut Cleaning Company
            </h2>

            <p className="text-xl text-gray-600">
              Watch our professional cleaning services in Beirut in action
            </p>
          </div>

          {/* STACKED VIDEOS */}
          <div className="flex flex-col gap-6">
            <video
              src="https://image2url.com/r2/default/videos/1773209899340-6a99c6ba-3a3a-48e8-9a9e-265c0578a602.mp4"
              autoPlay
              loop
              muted
              controls
              playsInline
              className="w-full h-auto rounded-xl"
            />

            <video
              src="https://image2url.com/r2/default/videos/1773209940563-88ef4438-516f-4f25-82b7-ac0662297f33.mp4"
              autoPlay
              loop
              muted
              controls
              playsInline
              className="w-full h-auto rounded-xl"
            />

            <video
              src="https://image2url.com/r2/default/videos/1773209975721-cd15fe5f-835f-48a0-b1c7-dc2b5f6c2573.mp4"
              autoPlay
              loop
              muted
              controls
              playsInline
              className="w-full h-auto rounded-xl"
            />

            <video
              src="https://image2url.com/r2/default/videos/1773210016691-333bdb74-7286-4ad8-9449-fabd34ac2dd2.mp4"
              autoPlay
              loop
              muted
              controls
              playsInline
              className="w-full h-auto rounded-xl"
            />
          </div>
        </div>
      </section>

      {/* SEO Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Best Cleaning Company in Beirut
          </h2>

          <p className="text-lg text-gray-600 leading-relaxed mb-6">
            If you are searching for a reliable cleaning company in Beirut,
            Nada Clear Pro offers professional furniture cleaning, glass cleaning,
            deep cleaning, and home cleaning services across Beirut, Lebanon.
            Our experienced team provides detailed cleaning solutions for homes,
            apartments, and offices.
          </p>

          <p className="text-lg text-gray-600 leading-relaxed">
            We use modern professional equipment to ensure every surface looks
            spotless and fresh. Our goal is to deliver high quality cleaning
            services in Beirut with reliable scheduling and excellent
            customer satisfaction.
          </p>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Choose Nada Clear Pro Cleaning Services
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <Sparkles className="h-10 w-10 text-blue-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-3">Crystal Clear Results</h3>
              <p className="text-gray-600">Professional cleaning equipment ensures your furniture and glass shine like new.</p>
            </div>

            <div className="text-center p-6">
              <Shield className="h-10 w-10 text-blue-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-3">Trusted Beirut Company</h3>
              <p className="text-gray-600">Local Beirut cleaning company committed to reliable service and quality work.</p>
            </div>

            <div className="text-center p-6">
              <Clock className="h-10 w-10 text-blue-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-3">Flexible Scheduling</h3>
              <p className="text-gray-600">We provide flexible cleaning appointments that fit your schedule.</p>
            </div>
          </div>
        </div>
      </section>

      <Reviews />

      {/* Testimonial */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto text-center px-4">
          <div className="flex justify-center mb-4">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="h-6 w-6 text-yellow-400 fill-current" />
            ))}
          </div>

          <blockquote className="text-2xl md:text-3xl font-medium text-gray-900 mb-6">
            "Nada Clear Pro transformed our office furniture and windows."
          </blockquote>

          <cite className="text-lg text-gray-600">
            — Sarah M., Beirut Business Owner
          </cite>
        </div>
      </section>

      <FloatingWhatsApp />
    </div>
  )
}
