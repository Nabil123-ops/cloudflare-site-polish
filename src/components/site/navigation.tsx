
import { useState } from "react"
import { Link } from "@tanstack/react-router"
import { useRouterState } from "@tanstack/react-router"
import { Button } from "@/components/ui/button"
import { Menu, X, Phone, MessageCircle } from "lucide-react"

export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const pathname = useRouterState({ select: (s) => s.location.pathname })

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen)

  const isActive = (path: string) => {
    if (path === "/" && pathname === "/") return true
    if (path !== "/" && pathname.startsWith(path)) return true
    return false
  }

  return (
    <nav className="bg-white shadow-sm border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">

          {/* Logo */}
          <div className="flex-shrink-0">
            <Link to="/">
              <h1 className="text-2xl font-bold text-gray-900 cursor-pointer">
                <span className="text-blue-600">Nada</span> Clear Pro
              </h1>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex">
            <div className="ml-10 flex items-baseline space-x-8">

              <Link
                to="/"
                className={`px-3 py-2 text-sm font-medium transition-colors ${
                  isActive("/") ? "text-blue-600 border-b-2 border-blue-600" : "text-gray-700 hover:text-blue-600"
                }`}
              >
                Home
              </Link>

              <Link
                to="/about"
                className={`px-3 py-2 text-sm font-medium transition-colors ${
                  isActive("/about") ? "text-blue-600 border-b-2 border-blue-600" : "text-gray-700 hover:text-blue-600"
                }`}
              >
                About Us
              </Link>

              <Link
                to="/services"
                className={`px-3 py-2 text-sm font-medium transition-colors ${
                  isActive("/services") ? "text-blue-600 border-b-2 border-blue-600" : "text-gray-700 hover:text-blue-600"
                }`}
              >
                Services
              </Link>

              <Link
                to="/gallery"
                className={`px-3 py-2 text-sm font-medium transition-colors ${
                  isActive("/gallery") ? "text-blue-600 border-b-2 border-blue-600" : "text-gray-700 hover:text-blue-600"
                }`}
              >
                Gallery
              </Link>

              <Link
                to="/reviews"
                className={`px-3 py-2 text-sm font-medium transition-colors ${
                  isActive("/reviews") ? "text-blue-600 border-b-2 border-blue-600" : "text-gray-700 hover:text-blue-600"
                }`}
              >
                Review Us
              </Link>

              <Link
                to="/contact"
                className={`px-3 py-2 text-sm font-medium transition-colors ${
                  isActive("/contact") ? "text-blue-600 border-b-2 border-blue-600" : "text-gray-700 hover:text-blue-600"
                }`}
              >
                Contact
              </Link>

              {/* ✅ BOOKING BUTTON */}
              <Link to="/booking">
                <span className="ml-2 bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-blue-700 transition">
                  Book Now
                </span>
              </Link>
            </div>
          </div>

          {/* Desktop Call Button */}
          <div className="hidden lg:block">
            <Button asChild className="bg-blue-600 hover:bg-blue-700 text-white">
              <a href="tel:+96176633225" className="flex items-center gap-2">
                <Phone className="h-4 w-4" />
                Call Now
              </a>
            </Button>
          </div>

          {/* Mobile & Tablet Menu Button */}
          <div className="lg:hidden flex items-center gap-2">
            <Button asChild size="sm" className="bg-blue-600 hover:bg-blue-700 text-white">
              <a href="tel:+96176633225" className="flex items-center gap-1">
                <Phone className="h-4 w-4" />
                <span className="text-xs">Call</span>
              </a>
            </Button>

            <Button variant="ghost" size="sm" onClick={toggleMenu} className="text-gray-700">
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>

        </div>

        {/* Mobile & Tablet Navigation */}
        {isMenuOpen && (
          <div className="lg:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-t border-gray-100">

              <Link to="/" className={`block px-3 py-2 text-base font-medium ${isActive("/") ? "text-blue-600 bg-blue-50" : "text-gray-700 hover:text-blue-600"}`} onClick={() => setIsMenuOpen(false)}>
                Home
              </Link>

              <Link to="/about" className={`block px-3 py-2 text-base font-medium ${isActive("/about") ? "text-blue-600 bg-blue-50" : "text-gray-700 hover:text-blue-600"}`} onClick={() => setIsMenuOpen(false)}>
                About Us
              </Link>

              <Link to="/services" className={`block px-3 py-2 text-base font-medium ${isActive("/services") ? "text-blue-600 bg-blue-50" : "text-gray-700 hover:text-blue-600"}`} onClick={() => setIsMenuOpen(false)}>
                Services
              </Link>

              <Link to="/gallery" className={`block px-3 py-2 text-base font-medium ${isActive("/gallery") ? "text-blue-600 bg-blue-50" : "text-gray-700 hover:text-blue-600"}`} onClick={() => setIsMenuOpen(false)}>
                Gallery
              </Link>

              <Link to="/reviews" className={`block px-3 py-2 text-base font-medium ${isActive("/reviews") ? "text-blue-600 bg-blue-50" : "text-gray-700 hover:text-blue-600"}`} onClick={() => setIsMenuOpen(false)}>
                Review Us
              </Link>

              <Link to="/contact" className={`block px-3 py-2 text-base font-medium ${isActive("/contact") ? "text-blue-600 bg-blue-50" : "text-gray-700 hover:text-blue-600"}`} onClick={() => setIsMenuOpen(false)}>
                Contact
              </Link>

              {/* ✅ BOOKING BUTTON (MOBILE/TABLET) */}
              <Link
                to="/booking"
                onClick={() => setIsMenuOpen(false)}
                className="block mx-3 mt-3 text-center bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
              >
                Book Appointment
              </Link>

              {/* 🔐 ADMIN (Hidden small link) */}
              <Link
                to="/admin"
                onClick={() => setIsMenuOpen(false)}
                className="block text-center text-xs text-gray-400 mt-2 hover:text-gray-600"
              >
                Admin
              </Link>

              <div className="pt-2 space-y-2">
                <Button asChild className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                  <a href="tel:+96176633225" className="flex items-center justify-center gap-2">
                    <Phone className="h-4 w-4" />
                    Call +961 76 633 225
                  </a>
                </Button>

                <Button
                  asChild
                  variant="outline"
                  className="w-full border-green-500 text-green-600 hover:bg-green-50 bg-transparent"
                >
                  <a
                    href="https://wa.me/96176633225?text=Hello%20Nada%20Clear%20Pro,%20I%20would%20like%20to%20inquire%20about%20your%20cleaning%20services."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2"
                  >
                    <MessageCircle className="h-4 w-4" />
                    WhatsApp Us
                  </a>
                </Button>
              </div>

            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
