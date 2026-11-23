import { createFileRoute } from "@tanstack/react-router"
export const Route = createFileRoute("/booking")({
  head: () => ({ meta: [
    { title: "Book a Cleaning | Nada Clear Pro Beirut" }, { name: "description", content: "Nada Clear Pro – premium professional cleaning services in Beirut, Lebanon." },
    { property: "og:title", content: "Book a Cleaning | Nada Clear Pro Beirut" }, { property: "og:description", content: "Nada Clear Pro – premium professional cleaning services in Beirut, Lebanon." },
  ] }),
  component: PageComponent,
})

import { useState } from "react"
import Navigation from "@/components/site/navigation"
import FloatingWhatsApp from "@/components/site/floating-whatsapp"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { supabase } from "@/integrations/supabase/client"
import { UploadCloud, Calendar, Clock, User, Mail, Phone, MapPin, CheckCircle } from "lucide-react"

function PageComponent() {
  const [loading, setLoading] = useState(false)
  const [file, setFile] = useState<File | null>(null)
  const [success, setSuccess] = useState(false)

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    date: "",
    time: "",
    message: "",
  })

  const timeSlots = ["Morning (8AM - 12PM)", "Afternoon (12PM - 4PM)", "Evening (4PM - 8PM)"]

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFile(e.target.files?.[0] || null)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    let imageUrl = ""

    if (file) {
      if (file.size > 10 * 1024 * 1024) {
        alert("Image is too large (max 10MB) ❌")
        setLoading(false)
        return
      }
      const ext = (file.name.split(".").pop() || "jpg").toLowerCase()
      const allowed = ["jpg", "jpeg", "png", "webp", "gif", "heic"]
      if (!allowed.includes(ext)) {
        alert("Please upload a JPG, PNG, WEBP, GIF or HEIC image ❌")
        setLoading(false)
        return
      }
      const fileName = `bookings/${Date.now()}-${crypto.randomUUID()}.${ext}`
      const { error: uploadError } = await supabase.storage
        .from("booking-images")
        .upload(fileName, file, { contentType: file.type })
      if (uploadError) {
        alert("Error uploading file ❌")
        setLoading(false)
        return
      }
      imageUrl = fileName
    }

    if (!form.time) {
      alert("Please choose a time slot ⏰")
      setLoading(false)
      return
    }

    const { error } = await supabase.from("bookings").insert([
      {
        name: form.name,
        email: form.email,
        phone: form.phone,
        address: form.address,
        preferred_date: form.date,
        preferred_time: form.time,
        message: form.message || null,
        image_url: imageUrl || null,
        status: "pending",
      },
    ])

    if (error) {
      alert("Error sending booking ❌")
    } else {
      setSuccess(true)
      setForm({ name: "", email: "", phone: "", address: "", date: "", time: "", message: "" })
      setFile(null)
    }

    setLoading(false)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-white to-blue-50">
      <Navigation />

      <section className="py-20">
        <div className="max-w-5xl mx-auto px-4">

          {/* Success Popup */}
          {success && (
            <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
              <div className="bg-white rounded-3xl p-10 shadow-2xl text-center max-w-md animate-in fade-in zoom-in">
                <CheckCircle className="mx-auto text-green-500 mb-4" size={60} />
                <h2 className="text-2xl font-bold mb-2">Booking Confirmed 🎉</h2>
                <p className="text-gray-600 mb-6">We received your request and will contact you soon.</p>
                <Button onClick={() => setSuccess(false)} className="bg-blue-600 text-white w-full rounded-xl">Close</Button>
              </div>
            </div>
          )}

          <div className="text-center mb-14">
            <h1 className="text-5xl font-extrabold text-gray-900 mb-4">Book Your Cleaning ✨</h1>
            <p className="text-lg text-gray-600">Premium cleaning service in Beirut</p>
          </div>

          <form onSubmit={handleSubmit} className="bg-white/80 backdrop-blur-lg p-10 rounded-3xl shadow-2xl space-y-8">

            {/* Inputs */}
            <div className="grid md:grid-cols-2 gap-6">
              <Input name="name" placeholder="Full Name" value={form.name} onChange={handleChange} required />
              <Input name="email" type="email" placeholder="Email" value={form.email} onChange={handleChange} required />
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <Input name="phone" placeholder="Phone Number" value={form.phone} onChange={handleChange} required />
              <Input name="address" placeholder="Address" value={form.address} onChange={handleChange} required />
            </div>

            {/* Calendar Picker */}
            <div>
              <label className="text-sm font-medium text-gray-700 flex items-center gap-2 mb-2">
                <Calendar size={16}/> Select Date
              </label>
              <Input type="date" name="date" value={form.date} onChange={handleChange} required className="cursor-pointer" />
            </div>

            {/* Time Slots */}
            <div>
              <label className="text-sm font-medium text-gray-700 flex items-center gap-2 mb-3">
                <Clock size={16}/> Choose Time Slot
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {timeSlots.map((slot) => (
                  <button
                    type="button"
                    key={slot}
                    onClick={() => setForm({ ...form, time: slot })}
                    className={`p-4 rounded-xl border text-sm font-medium transition ${form.time === slot ? "bg-blue-600 text-white" : "bg-white hover:bg-blue-50"}`}
                  >
                    {slot}
                  </button>
                ))}
              </div>
            </div>

            <Textarea name="message" placeholder="Extra details (optional)..." value={form.message} onChange={handleChange} />

            {/* Upload */}
            <div className="border-2 border-dashed border-blue-300 rounded-2xl p-8 text-center bg-blue-50">
              <label className="cursor-pointer flex flex-col items-center gap-3">
                <UploadCloud className="h-10 w-10 text-blue-600" />
                <span>Upload Cleaning Photo</span>
                <input type="file" onChange={handleFileChange} className="hidden" />
              </label>
              {file && <p className="mt-2 text-sm">{file.name}</p>}
            </div>

            <Button type="submit" disabled={loading} className="w-full bg-gradient-to-r from-blue-600 to-blue-800 text-white py-4 rounded-2xl">
              {loading ? "Sending..." : "Book Appointment 🚀"}
            </Button>
          </form>
        </div>
      </section>

      <FloatingWhatsApp />
    </div>
  )
}
