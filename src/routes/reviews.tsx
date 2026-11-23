import { createFileRoute } from "@tanstack/react-router"
export const Route = createFileRoute("/reviews")({
  head: () => ({ meta: [
    { title: "Customer Reviews | Nada Clear Pro Beirut" }, { name: "description", content: "Nada Clear Pro – premium professional cleaning services in Beirut, Lebanon." },
    { property: "og:title", content: "Customer Reviews | Nada Clear Pro Beirut" }, { property: "og:description", content: "Nada Clear Pro – premium professional cleaning services in Beirut, Lebanon." },
  ] }),
  component: PageComponent,
})
import Navigation from "@/components/site/navigation"
import FloatingWhatsApp from "@/components/site/floating-whatsapp"
import Reviews from "@/components/site/reviews"

function PageComponent() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <Reviews />
      <FloatingWhatsApp />
    </div>
  )
}
