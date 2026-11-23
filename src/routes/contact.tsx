import { createFileRoute } from "@tanstack/react-router"
export const Route = createFileRoute("/contact")({
  head: () => ({ meta: [
    { title: "Contact Nada Clear Pro | Cleaning Company in Beirut – Get a Free Quote" }, { name: "description", content: "Contact Nada Clear Pro for professional cleaning services in Beirut. Call or WhatsApp +961 76 633 225 for home cleaning, office cleaning, deep cleaning, stain removal, and glass cleaning." },
    { property: "og:title", content: "Contact Nada Clear Pro | Cleaning Company in Beirut – Get a Free Quote" }, { property: "og:description", content: "Contact Nada Clear Pro for professional cleaning services in Beirut. Call or WhatsApp +961 76 633 225 for home cleaning, office cleaning, deep cleaning, stain removal, and glass cleaning." },
  ] }),
  component: PageComponent,
})
import { supabase } from "@/integrations/supabase/client"
import Navigation from "@/components/site/navigation"
import FloatingWhatsApp from "@/components/site/floating-whatsapp"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Phone, MessageCircle, MapPin, Clock, Mail, Facebook, Instagram, CheckCircle, Star } from "lucide-react"
import { motion } from "framer-motion"
import { Link } from "@tanstack/react-router"



const fadeInUp = { hidden: { opacity: 0, y: 50 }, visible: { opacity: 1, y: 0 } }

async function sendQuote(e: React.FormEvent<HTMLFormElement>) {
  e.preventDefault()
  const formEl = e.currentTarget
  const f = new FormData(formEl)
  const get = (k: string) => String(f.get(k) ?? "").trim()
  const { error } = await supabase.from("quotes").insert({
    name: get("name"),
    phone: get("phone"),
    email: get("email") || null,
    service: get("service") || null,
    message: get("message"),
  })
  if (error) {
    alert("Could not send your request, please try WhatsApp ❌")
    return
  }
  alert("✅ Thank you! Your quote request was sent. We'll contact you soon.")
  formEl.reset()
}

function PageComponent() {
  return (
    <div className="min-h-screen bg-white text-gray-900">
      <Navigation />

      {/* Hero Section */}
      <motion.section
        className="py-24 bg-gradient-to-br from-blue-50 to-white text-center"
        initial="hidden"
        animate="visible"
        variants={fadeInUp}
        transition={{ duration: 1 }}
      >
        <h1 className="text-5xl md:text-6xl font-extrabold mb-6 text-blue-900 animate-[pulse_2s_infinite]">
          Get In Touch
        </h1>
        <p className="text-xl md:text-2xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
          Ready to experience professional cleaning services? Contact us today for a free quote and let us make your
          furniture and glass crystal clear.
        </p>
      </motion.section>

      {/* Contact Form & Info Section */}
      <motion.section
        className="py-24 bg-white"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeInUp}
        transition={{ duration: 1 }}
      >
        <div className="max-w-7xl mx-auto px-6 lg:grid lg:grid-cols-2 gap-16">
          {/* Contact Form */}
          <motion.div
            className="bg-gray-50 p-10 rounded-3xl shadow-xl hover:shadow-2xl transition-shadow duration-500"
            whileHover={{ scale: 1.02 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-8 text-gray-900">Request a Free Quote</h2>
            <form className="space-y-6" onSubmit={sendQuote}>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                    Full Name *
                  </label>
                  <Input type="text" id="name" name="name" required placeholder="Your full name" />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                    Phone Number *
                  </label>
                  <Input type="tel" id="phone" name="phone" required placeholder="+961 XX XXX XXX" />
                </div>
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                  Email Address
                </label>
                <Input type="email" id="email" name="email" placeholder="your.email@example.com" />
              </div>

              <div>
                <label htmlFor="service" className="block text-sm font-medium text-gray-700 mb-2">
                  Service Needed *
                </label>
                <select
                  id="service"
                  name="service"
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="">Select a service</option>
                  <option value="furniture-cleaning">Furniture Cleaning</option>
                  <option value="glass-window-cleaning">Glass & Window Cleaning</option>
                  <option value="stain-removal">Stain Removal</option>
                  <option value="multiple-services">Multiple Services</option>
                  <option value="consultation">Free Consultation</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                  Message *
                </label>
                <Textarea
                  id="message"
                  name="message"
                  rows={4}
                  required
                  placeholder="Please describe your cleaning needs, location, and preferred appointment time..."
                />
              </div>

              <Button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 text-lg font-semibold transition-all duration-300"
              >
                Send Quote Request
              </Button>

              <p className="text-sm text-gray-500 text-center">We'll respond within 2 hours during business hours</p>
            </form>
          </motion.div>

          {/* Contact Information */}
          <motion.div
            className="space-y-10"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-900">Contact Information</h2>
            {[
              {
                icon: Phone,
                title: "Phone & WhatsApp",
                details: "+961 76 633 225",
                buttons: [
                  { type: "call", label: "Call Now", href: "tel:+96176633225" },
                  {
                    type: "whatsapp",
                    label: "WhatsApp",
                    href: "https://wa.me/96176633225?text=Hello%20Nada%20Clear%20Pro,%20I%20would%20like%20to%20get%20a%20quote%20for%20your%20cleaning%20services."
                  }
                ]
              },
              {
                icon: MapPin,
                title: "Service Area",
                details: "Based in Ein el Ramaneh, Beirut\nServing all areas of Beirut and surrounding regions"
              },
              {
                icon: Clock,
                title: "Working Hours",
                details: "Mon - Sat: 9:00 AM - 5:00 PM\nSunday: Closed"
              },
              {
                icon: Mail,
                title: "Follow Us",
                details: "Stay updated with our latest work and tips",
                buttons: [
                  { type: "facebook", href: "https://www.facebook.com/share/179mBmZH8i/" },
                  { type: "instagram", href: "https://www.instagram.com/nada.clearpro?igsh=YzljYTk1ODg3Zg==" }
                ]
              }
            ].map((info, i) => (
              <motion.div
                key={i}
                className="flex flex-col md:flex-row gap-4 items-start"
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
              >
                <div className="w-14 h-14 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <info.icon className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">{info.title}</h3>
                  <p className="text-gray-600 whitespace-pre-line">{info.details}</p>
                  {info.buttons && (
                    <div className="flex gap-2 mt-2 flex-wrap">
                      {info.buttons.map((btn: { type: string; href: string; label?: string }, idx: number) => {
                        if (btn.type === "call")
                          return (
                            <Button key={idx} asChild size="sm" className="bg-blue-600 hover:bg-blue-700 text-white">
                              <a href={btn.href}>{btn.label}</a>
                            </Button>
                          )
                        if (btn.type === "whatsapp")
                          return (
                            <Button
                              key={idx}
                              asChild
                              size="sm"
                              variant="outline"
                              className="border-green-500 text-green-600 hover:bg-green-500 hover:text-white bg-transparent"
                            >
                              <a href={btn.href} target="_blank" rel="noopener noreferrer">
                                {btn.label}
                              </a>
                            </Button>
                          )
                        if (btn.type === "facebook")
                          return (
                            <a
                              key={idx}
                              href={btn.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center hover:bg-blue-700 transition-colors"
                            >
                              <Facebook className="h-5 w-5" />
                            </a>
                          )
                        if (btn.type === "instagram")
                          return (
                            <a
                              key={idx}
                              href={btn.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="w-10 h-10 bg-pink-500 text-white rounded-full flex items-center justify-center hover:bg-pink-600 transition-colors"
                            >
                              <Instagram className="h-5 w-5" />
                            </a>
                          )
                        return null
                      })}
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.section>

      {/* Why Choose Us */}
      <motion.section
        className="py-24 bg-gray-50"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeInUp}
      >
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-8 text-gray-900">Why Choose Nada Clear Pro?</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
            {[
              { icon: CheckCircle, title: "Quality Guaranteed", desc: "100% satisfaction guarantee on all our cleaning services." },
              { icon: Star, title: "Local Expertise", desc: "Based in Ein el Ramaneh, we understand Beirut homes perfectly." },
              { icon: Phone, title: "Quick Response", desc: "Fast response times and flexible scheduling for your convenience." },
              { icon: MessageCircle, title: "Easy Communication", desc: "Reach us via phone, WhatsApp, or our contact form." }
            ].map((item, i) => (
              <motion.div
                key={i}
                className="bg-white p-8 rounded-3xl shadow-xl hover:shadow-2xl transition-shadow duration-500"
                whileHover={{ scale: 1.05 }}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.2 }}
              >
                <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto mb-4">
                  <item.icon className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Emergency Contact */}
      <motion.section
        className="py-24 bg-blue-600 text-center text-white"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeInUp}
      >
        <h2 className="text-4xl md:text-5xl font-bold mb-6 animate-[pulse_3s_infinite]">
          Need Immediate Assistance?
        </h2>
        <p className="text-xl md:text-2xl mb-8 text-blue-100 leading-relaxed">
          For urgent cleaning needs or same-day service requests, contact us directly via phone or WhatsApp.
        </p>
        <div className="flex flex-col sm:flex-row gap-6 justify-center">
          <Button asChild size="lg" variant="secondary" className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-4">
            <a href="tel:+96176633225" className="flex items-center gap-2">
              <Phone className="h-5 w-5" />
              Call: +961 76 633 225
            </a>
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="border-white text-white hover:bg-white hover:text-blue-600 px-8 py-4 bg-transparent"
          >
            <a
              href="https://wa.me/96176633225?text=Hello%20Nada%20Clear%20Pro,%20I%20need%20urgent%20cleaning%20assistance."
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2"
            >
              <MessageCircle className="h-5 w-5" />
              WhatsApp Now
            </a>
          </Button>
        </div>
        <p className="text-blue-100 mt-4 text-sm">Available 7 days a week for emergency cleaning services</p>
      </motion.section>

      <FloatingWhatsApp />
    </div>
  )
}
