
import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { MessageCircle, X } from "lucide-react"

export default function FloatingWhatsApp() {
  const [isVisible, setIsVisible] = useState(false)
  const [isExpanded, setIsExpanded] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true)
    }, 2000) // Show after 2 seconds

    return () => clearTimeout(timer)
  }, [])

  const handleWhatsAppClick = () => {
    const message = encodeURIComponent(
      "Hello Nada Clear Pro! I'm interested in your cleaning services. Could you please provide me with more information?",
    )
    window.open(`https://wa.me/96176633225?text=${message}`, "_blank")
  }

  const toggleExpanded = () => {
    setIsExpanded(!isExpanded)
  }

  if (!isVisible) return null

  return (
    <>
      {/* Floating WhatsApp Button */}
      <div className="fixed bottom-6 right-6 z-50">
        {isExpanded && (
          <div className="mb-4 bg-white rounded-lg shadow-lg border border-gray-200 p-4 max-w-xs animate-in slide-in-from-bottom-2">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
                <MessageCircle className="h-5 w-5 text-white" />
              </div>
              <div className="flex-1">
                <h4 className="font-semibold text-gray-900 text-sm mb-1">Need Help?</h4>
                <p className="text-gray-600 text-xs mb-3">Chat with us on WhatsApp for quick assistance!</p>
                <Button
                  onClick={handleWhatsAppClick}
                  size="sm"
                  className="w-full bg-green-500 hover:bg-green-600 text-white text-xs"
                >
                  Start Chat
                </Button>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={toggleExpanded}
                className="p-1 h-auto text-gray-400 hover:text-gray-600"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          </div>
        )}

        <Button
          onClick={isExpanded ? handleWhatsAppClick : toggleExpanded}
          className="w-14 h-14 rounded-full bg-green-500 hover:bg-green-600 text-white shadow-lg hover:shadow-xl transition-all duration-300 animate-bounce"
          style={{ animationDuration: "2s", animationIterationCount: "3" }}
        >
          <MessageCircle className="h-6 w-6" />
        </Button>
      </div>

      {/* Mobile Click-to-Call Banner (shows only on mobile) */}
      <div className="fixed bottom-0 left-0 right-0 bg-blue-600 text-white p-4 z-40 md:hidden">
        <div className="flex items-center justify-between">
          <div className="flex-1">
            <p className="font-semibold text-sm">Need immediate help?</p>
            <p className="text-blue-100 text-xs">Call us now for quick service</p>
          </div>
          <Button asChild variant="secondary" className="bg-white text-blue-600 hover:bg-gray-100 font-semibold">
            <a href="tel:+96176633225" className="flex items-center gap-2">
              <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
                <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
              </svg>
              Call Now
            </a>
          </Button>
        </div>
      </div>
    </>
  )
}
