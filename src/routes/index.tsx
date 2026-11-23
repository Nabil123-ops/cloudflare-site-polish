import { createFileRoute } from "@tanstack/react-router"
import HomePageClient from "@/components/site/HomePageClient"

const TITLE = "Cleaning Company in Beirut | Nada Clear Pro – Best Cleaning Services in Lebanon"
const DESC =
  "Nada Clear Pro is a professional cleaning company in Beirut offering sofa, furniture, glass, home, and office cleaning. Reliable, spotless results across Lebanon."

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
})

function Index() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-slate-100 to-white">
      <div className="site-glow fixed inset-0 pointer-events-none z-0" />
      <div className="relative z-10 fade-in">
        <HomePageClient />
      </div>
    </div>
  )
}
