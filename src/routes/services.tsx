import { createFileRoute, Link } from "@tanstack/react-router"
import { motion } from "framer-motion"
import { Sofa, BedDouble, Sparkles, Droplets, Home, Building2, CheckCircle, Phone, MessageCircle } from "lucide-react"
import Navigation from "@/components/site/navigation"
import FloatingWhatsApp from "@/components/site/floating-whatsapp"
import { Button } from "@/components/ui/button"

const TITLE = "Cleaning Services in Beirut | Sofa, Furniture & Glass Cleaning – Nada Clear Pro"
const DESC =
  "Professional cleaning services in Beirut: sofa and furniture cleaning, mattress cleaning, glass and window cleaning, stain removal, home and office cleaning by Nada Clear Pro."

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
    ],
  }),
  component: ServicesPage,
})

const fadeInUp = { hidden: { opacity: 0, y: 50 }, visible: { opacity: 1, y: 0 } }

const services = [
  { icon: Sofa, title: "Sofa & Furniture Cleaning", image: "/pristine-cleaned-sofa.png", desc: "Deep extraction cleaning for sofas, armchairs and upholstery that removes dirt, odors and allergens.", points: ["Fabric & leather care", "Odor removal", "Fast drying"] },
  { icon: BedDouble, title: "Mattress Cleaning", image: "/clean-fresh-mattress.png", desc: "Hygienic mattress cleaning that eliminates dust mites, stains and bacteria for healthier sleep.", points: ["Dust mite removal", "Stain treatment", "Sanitizing"] },
  { icon: Sparkles, title: "Glass & Window Cleaning", image: "/spotless-windows.png", desc: "Streak-free shine for windows, glass doors and facades using professional tools.", points: ["Streak-free finish", "Frames & tracks", "Glass doors"] },
  { icon: Droplets, title: "Stain Removal", image: "/clean-dining-chair.png", desc: "Targeted treatment for coffee, wine, ink and tough stains on fabrics and chairs.", points: ["Safe products", "Dining chairs", "Carpets & rugs"] },
  { icon: Home, title: "Home Deep Cleaning", image: "/cleaning-service-hero.png", desc: "Complete top-to-bottom cleaning for apartments and houses across Beirut.", points: ["Kitchens & bathrooms", "Floors & surfaces", "Move-in / move-out"] },
  { icon: Building2, title: "Office Cleaning", image: "/beirut-office-cleaning-team.png", desc: "Reliable cleaning for offices and commercial spaces on a schedule that suits you.", points: ["Flexible schedules", "Workstations", "Common areas"] },
]

function ServicesPage() {
  return (
    <div className="min-h-screen bg-white text-gray-900">
      <Navigation />

      <motion.section
        className="py-24 bg-gradient-to-br from-blue-50 to-white text-center px-4"
        initial="hidden"
        animate="visible"
        variants={fadeInUp}
        transition={{ duration: 1 }}
      >
        <h1 className="text-5xl md:text-6xl font-extrabold mb-6 text-blue-900">Our Cleaning Services</h1>
        <p className="text-xl md:text-2xl text-gray-700 max-w-3xl mx-auto">
          Premium cleaning solutions for homes and offices in Beirut — spotless results, every time.
        </p>
      </motion.section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              className="bg-white rounded-3xl shadow-xl hover:shadow-2xl transition-shadow duration-500 overflow-hidden border border-gray-100 flex flex-col"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              transition={{ duration: 0.6, delay: (i % 3) * 0.1 }}
            >
              <img src={s.image} alt={s.title} loading="lazy" className="h-52 w-full object-cover" />
              <div className="p-8 flex flex-col flex-1">
                <div className="flex items-center gap-3 mb-4">
                  <div className="bg-blue-100 p-3 rounded-xl">
                    <s.icon className="h-6 w-6 text-blue-600" />
                  </div>
                  <h2 className="text-xl font-bold">{s.title}</h2>
                </div>
                <p className="text-gray-600 mb-5">{s.desc}</p>
                <ul className="space-y-2 mb-6">
                  {s.points.map((p) => (
                    <li key={p} className="flex items-center gap-2 text-sm text-gray-700">
                      <CheckCircle className="h-4 w-4 text-green-500" /> {p}
                    </li>
                  ))}
                </ul>
                <Button asChild className="mt-auto bg-blue-600 hover:bg-blue-700 text-white">
                  <Link to="/booking">Book this service</Link>
                </Button>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="py-20 bg-blue-600 text-center px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Get a free quote today</h2>
        <p className="text-blue-100 text-lg mb-8">Call or WhatsApp us — we reply within 2 hours.</p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button asChild size="lg" className="bg-white text-blue-700 hover:bg-blue-50">
            <a href="tel:+96176633225"><Phone className="h-5 w-5" /> +961 76 633 225</a>
          </Button>
          <Button asChild size="lg" className="bg-green-500 hover:bg-green-600 text-white">
            <a href="https://wa.me/96176633225" target="_blank" rel="noreferrer"><MessageCircle className="h-5 w-5" /> WhatsApp</a>
          </Button>
        </div>
      </section>

      <FloatingWhatsApp />
    </div>
  )
}
