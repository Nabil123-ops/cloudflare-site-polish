import { createFileRoute } from "@tanstack/react-router"
export const Route = createFileRoute("/about")({
  head: () => ({ meta: [
    { title: "About Nada Clear Pro | Professional Cleaning Company in Beirut, Lebanon" }, { name: "description", content: "Discover Nada Clear Pro — Beirut’s trusted cleaning company for furniture cleaning, glass cleaning, stain removal, and home care services. Established in 2024 in Ein el Ramaneh, Beirut." },
    { property: "og:title", content: "About Nada Clear Pro | Professional Cleaning Company in Beirut, Lebanon" }, { property: "og:description", content: "Discover Nada Clear Pro — Beirut’s trusted cleaning company for furniture cleaning, glass cleaning, stain removal, and home care services. Established in 2024 in Ein el Ramaneh, Beirut." },
  ] }),
  component: PageComponent,
})
import Navigation from "@/components/site/navigation"
import FloatingWhatsApp from "@/components/site/floating-whatsapp"
import { Button } from "@/components/ui/button"
import {
  Phone,
  MessageCircle,
  Heart,
  Users,
  Award,
  MapPin,
  Calendar,
  Sparkles
} from "lucide-react"
import { Link } from "@tanstack/react-router"
import { motion } from "framer-motion"

// ===============================
// 🔥 SEO METADATA FOR ABOUT PAGE
// ===============================


// ===============================
// 🔥 High-End About Page Component
// ===============================
function PageComponent() {
  // JSON-LD SCHEMA (structured data for SEO)
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "Nada Clear Pro",
    image: "https://www.nadaclear.pro/logo.png",
    url: "https://www.nadaclear.pro",
    telephone: "+96176633225",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Ein El Ramaneh",
      addressLocality: "Beirut",
      addressCountry: "LB",
    },
    description:
      "Professional cleaning company in Beirut specializing in furniture cleaning, glass cleaning, and stain removal.",
    areaServed: "Beirut, Lebanon",
    openingHours: "Mo-Sa 09:00-17:00",
    priceRange: "$$",
  }

  // Motion animation presets
  const fadeInUp = { hidden: { opacity: 0, y: 50 }, visible: { opacity: 1, y: 0 } }

  return (
    <div className="min-h-screen bg-white text-gray-900">
      {/* JSON-LD for SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />

      {/* Navigation */}
      <Navigation />

      {/* Hero Section */}
      <motion.section
        className="py-24 bg-gradient-to-br from-blue-50 to-white"
        initial="hidden"
        animate="visible"
        variants={fadeInUp}
        transition={{ duration: 1 }}
      >
        <div className="max-w-5xl mx-auto px-6 text-center">
          <h1 className="text-5xl md:text-6xl font-extrabold mb-6 text-blue-900 animate-[pulse_2s_infinite]">
            About Nada Clear Pro
          </h1>
          <p className="text-xl md:text-2xl text-gray-700 leading-relaxed">
            Beirut’s trusted cleaning partner. Founded in 2024 with a mission to deliver exceptional cleaning results
            that exceed expectations.
          </p>
        </div>
      </motion.section>

      {/* Our Story Section */}
      <motion.section
        className="py-24 bg-white"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeInUp}
        transition={{ duration: 1 }}
      >
        <div className="max-w-7xl mx-auto px-6 lg:grid lg:grid-cols-2 lg:gap-16 items-center">
          <div className="space-y-6">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Our Story</h2>
            <p>
              Nada Clear Pro was founded in 2024 with a simple belief: every home and office in Beirut deserves
              exceptional cleaning services. Our journey began in Ein el Ramaneh with a vision to transform the cleaning
              industry in Lebanon through attention to detail and genuine care.
            </p>
            <p>
              From a small local team to Beirut’s most trusted cleaning company, our growth is fueled by the trust of
              our clients and our commitment to excellence. Today, we proudly serve homes and businesses across Beirut
              with unmatched reliability and quality.
            </p>
          </div>

          <div className="relative mt-12 lg:mt-0">
            <img
              src="/beirut-office-cleaning-team.png"
              alt="Nada Clear Pro team in Beirut"
              className="w-full h-auto rounded-2xl shadow-xl border-2 border-blue-100"
            />
            <div className="absolute -bottom-8 -right-8 bg-blue-600 text-white p-4 rounded-xl shadow-xl animate-bounce">
              <div className="flex items-center gap-2">
                <Calendar className="h-5 w-5" />
                <span className="font-semibold">Est. 2024</span>
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      {/* Core Values Section */}
      <motion.section
        className="py-24 bg-gray-50"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeInUp}
        transition={{ duration: 1 }}
      >
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Our Core Values</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-16">
            The principles that guide everything we do — excellence, reliability, and customer care.
          </p>

          <div className="grid md:grid-cols-3 gap-12">
            {[
              { icon: Heart, title: "Customer-Focused", description: "We deliver services that exceed expectations." },
              { icon: Award, title: "Quality Commitment", description: "Flawless results with premium tools & eco-products." },
              { icon: MapPin, title: "Local Roots", description: "Understanding Beirut homes like no one else." }
            ].map((val, i) => (
              <motion.div
                key={i}
                className="bg-white p-10 rounded-3xl shadow-lg border border-gray-100 hover:scale-105 transition-transform duration-500"
                whileHover={{ scale: 1.05 }}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.2 }}
              >
                <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <val.icon className="h-10 w-10 text-blue-600" />
                </div>
                <h3 className="text-2xl font-semibold mb-3">{val.title}</h3>
                <p className="text-gray-600">{val.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Why Beirut Trusts Us */}
      <motion.section
        className="py-24 bg-white"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeInUp}
        transition={{ duration: 1 }}
      >
        <div className="max-w-7xl mx-auto px-6 lg:grid lg:grid-cols-2 lg:gap-16 items-center">
          <div className="relative">
            <img
              src="/furniture-cleaning-results.png"
              alt="Professional cleaning results"
              className="w-full h-auto rounded-2xl shadow-2xl border-2 border-blue-50"
            />
          </div>

          <div className="space-y-8 mt-12 lg:mt-0">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Why Beirut Trusts Us</h2>

            {[
              { icon: Sparkles, title: "Attention to Detail", text: "Every corner, every surface — cleaned to perfection." },
              { icon: Users, title: "Friendly Team", text: "Professional, respectful, and always smiling." },
              { icon: Award, title: "Reliable Results", text: "Consistency and excellence — every single visit." }
            ].map((val, i) => (
              <motion.div
                key={i}
                className="flex gap-4 items-center"
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
              >
                <div className="w-14 h-14 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <val.icon className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold">{val.title}</h3>
                  <p className="text-gray-600">{val.text}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Mission Section */}
      <motion.section
        className="py-24 bg-blue-600 text-center"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeInUp}
        transition={{ duration: 1 }}
      >
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white animate-[pulse_3s_infinite]">Our Mission</h2>
          <p className="text-xl md:text-2xl text-blue-100 mb-8 leading-relaxed">
            To become Beirut's most trusted cleaning company by delivering exceptional results and building lasting
            relationships.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Button
              asChild
              size="lg"
              variant="secondary"
              className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-4"
            >
              <Link to="/services">Discover Our Services</Link>
            </Button>

            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-blue-600 px-8 py-4 bg-transparent"
            >
              <Link to="/contact">Get In Touch</Link>
            </Button>
          </div>
        </div>
      </motion.section>

      {/* Contact CTA */}
      <motion.section
        className="py-20 bg-gray-50 text-center"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeInUp}
        transition={{ duration: 1 }}
      >
        <div className="max-w-4xl mx-auto px-6 space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Ready to Experience the Difference?</h2>
          <p className="text-lg md:text-xl text-gray-600 mb-8">
            Join the growing number of satisfied customers across Beirut.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Button asChild size="lg" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4">
              <a href="tel:+96176633225" className="flex items-center gap-2">
                <Phone className="h-5 w-5" />
                Call +961 76 633 225
              </a>
            </Button>

            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-green-500 text-green-600 hover:bg-green-50 px-8 py-4 bg-transparent"
            >
              <a
                href="https://wa.me/96176633225?text=Hello%20Nada%20Clear%20Pro,%20I%20would%20like%20to%20learn%20more%20about%20your%20services."
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2"
              >
                <MessageCircle className="h-5 w-5" />
                WhatsApp Us
              </a>
            </Button>
          </div>
        </div>
      </motion.section>

      {/* Floating WhatsApp */}
      <FloatingWhatsApp />
    </div>
  )
}
