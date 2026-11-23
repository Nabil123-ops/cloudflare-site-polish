import { createFileRoute } from "@tanstack/react-router"
export const Route = createFileRoute("/gallery")({
  head: () => ({ meta: [
    { title: "Cleaning Before & After Gallery | Nada Clear Pro – Beirut Cleaning Results" }, { name: "description", content: "Explore real before and after cleaning results from Nada Clear Pro in Beirut. Professional sofa cleaning, furniture restoration, window cleaning, stain removal and deep cleaning transformations." },
    { property: "og:title", content: "Cleaning Before & After Gallery | Nada Clear Pro – Beirut Cleaning Results" }, { property: "og:description", content: "Explore real before and after cleaning results from Nada Clear Pro in Beirut. Professional sofa cleaning, furniture restoration, window cleaning, stain removal and deep cleaning transformations." },
  ] }),
  component: PageComponent,
})
import Navigation from "@/components/site/navigation"
import FloatingWhatsApp from "@/components/site/floating-whatsapp"
import { Sofa, Sparkles, Droplets } from "lucide-react"
import { motion } from "framer-motion"

;

const fadeUp = { hidden: { opacity: 0, y: 50 }, visible: { opacity: 1, y: 0 } }

const galleryItems = [
  {
    category: "Furniture",
    items: [
      {
        before: "/dirty-stained-sofa.png",
        after: "/pristine-cleaned-sofa.png",
        title: "Living Room Sofa",
        description: "Deep stain removal and fabric restoration",
        link: "/dirty-stained-sofa.png"
      },
      {
        before: "/dirty-mattress-before.png",
        after: "/clean-fresh-mattress.png",
        title: "Bedroom Mattress",
        description: "Deep sanitization and odor elimination",
        link: "/clean-fresh-mattress.png"
      },
      {
        before: "/clean-dining-chair.png",
        after: "/clean-dining-chair.png",
        title: "Dining Chair Set",
        description: "Food stain removal and fabric protection",
        link: "/clean-dining-chair.png"
      }
    ]
  },
  {
    category: "Windows & Glass",
    items: [
      {
        before: "https://image2url.com/r2/default/images/1773128040707-827dfd91-3929-4738-aa4e-614c8b4431e6.jpg",
        after: "https://image2url.com/r2/default/images/1773128117842-af631bb0-9fc0-474e-9407-c329301bb636.jpg",
        title: "Living Room Windows",
        description: "Streak-free cleaning with UV protection",
        link: "https://www.nadaclear.pro/gallery#windows"
      },
      {
        before: "/dirty-glass-door.png",
        after: "/sparkling-clean-glass-door.png",
        title: "Glass Sliding Door",
        description: "Complete transparency restoration",
        link: "/sparkling-clean-glass-door.png"
      },
      {
        before: "/placeholder.svg?height=200&width=200",
        after: "/placeholder.svg?height=200&width=200",
        title: "Bathroom Mirrors",
        description: "Anti-fog treatment and perfect clarity",
        link: "/placeholder.svg?height=200&width=200"
      }
    ]
  },
  {
    category: "Stain Removal",
    items: [
      {
        before: "/placeholder.svg?height=300&width=300",
        after: "/placeholder.svg?height=300&width=300",
        title: "Red Wine Stain Removal",
        description: "Complete elimination of red wine spill on white carpet",
        link: "/placeholder.svg?height=300&width=300"
      },
      {
        before: "/placeholder.svg?height=300&width=300",
        after: "/placeholder.svg?height=300&width=300",
        title: "Pet Stain & Odor Removal",
        description: "Eliminated stains and odors, restoring furniture completely",
        link: "/placeholder.svg?height=300&width=300"
      }
    ]
  }
]

function PageComponent() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />

      {/* Hero */}
      <section className="py-28 bg-gradient-to-br from-blue-50 to-white text-center">
        <motion.h1
          className="text-5xl font-bold text-gray-900 mb-6 animate-[pulse_2s_infinite]"
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          transition={{ duration: 1 }}
        >
          Our Work Gallery
        </motion.h1>
        <motion.p
          className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          Explore the remarkable transformations from Nada Clear Pro in Beirut. Each before and after shows our professional cleaning results.
        </motion.p>
      </section>

      {/* Gallery Sections */}
      {galleryItems.map((section, i) => (
        <section key={i} className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Section Header */}
            <div className="flex items-center mb-12">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mr-4">
                {section.category === "Furniture" && <Sofa className="h-6 w-6 text-blue-600" />}
                {section.category === "Windows & Glass" && <Sparkles className="h-6 w-6 text-blue-600" />}
                {section.category === "Stain Removal" && <Droplets className="h-6 w-6 text-blue-600" />}
              </div>
              <div>
                <h2 className="text-3xl font-bold text-gray-900">{section.category} Results</h2>
                <p className="text-gray-600">Professional {section.category.toLowerCase()} transformations</p>
              </div>
            </div>

            {/* Cards */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {section.items.map((item, idx) => (
                <motion.a
                  key={idx}
                  href={item.link}
                  target="_blank"
                  className="bg-gray-50 rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-shadow duration-500 cursor-pointer"
                  whileHover={{ scale: 1.03 }}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.2 }}
                >
                  <div className="grid grid-cols-2">
                    <div className="relative">
                      <img src={item.before} alt={`${item.title} before`} className="w-full h-64 object-cover" />
                      <div className="absolute top-2 left-2 bg-red-500 text-white px-2 py-1 rounded text-sm">BEFORE</div>
                    </div>
                    <div className="relative">
                      <img src={item.after} alt={`${item.title} after`} className="w-full h-64 object-cover" />
                      <div className="absolute top-2 left-2 bg-green-500 text-white px-2 py-1 rounded text-sm">AFTER</div>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="font-semibold text-gray-900 mb-1">{item.title}</h3>
                    <p className="text-sm text-gray-600">{item.description}</p>
                  </div>
                </motion.a>
              ))}
            </div>
          </div>
        </section>
      ))}

      <FloatingWhatsApp />
    </div>
  )
}
