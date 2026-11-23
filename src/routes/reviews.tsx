import { createFileRoute } from "@tanstack/react-router"
import { Star } from "lucide-react"
import Navigation from "@/components/site/navigation"
import FloatingWhatsApp from "@/components/site/floating-whatsapp"
import Reviews from "@/components/site/reviews"

const TITLE = "Review Us | Leave a Review for Nada Clear Pro Beirut"
const DESC = "Read what our customers say about Nada Clear Pro and leave your own review with a star rating."

export const Route = createFileRoute("/reviews")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
    ],
  }),
  component: ReviewsPage,
})

function ReviewsPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <section className="py-20 bg-gradient-to-br from-blue-50 to-white text-center px-4 fade-in">
        <div className="flex justify-center gap-1 mb-4">
          {[1, 2, 3, 4, 5].map((i) => (
            <Star key={i} className="w-8 h-8 text-yellow-500 fill-yellow-500" />
          ))}
        </div>
        <h1 className="text-5xl md:text-6xl font-extrabold mb-4 text-blue-900">Review Us</h1>
        <p className="text-xl text-gray-700 max-w-2xl mx-auto">
          Happy with our cleaning? Leave a review with your name and stars — it helps other families in Beirut find us.
        </p>
      </section>
      <Reviews />
      <FloatingWhatsApp />
    </div>
  )
}
