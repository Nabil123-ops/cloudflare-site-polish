import { createFileRoute } from "@tanstack/react-router"
import { useEffect, useState } from "react"
import type { User } from "@supabase/supabase-js"
import { supabase } from "@/integrations/supabase/client"
import Navigation from "@/components/site/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title: "Admin Dashboard | Nada Clear Pro" },
      { name: "description", content: "Nada Clear Pro bookings dashboard." },
      { name: "robots", content: "noindex, nofollow" },
      { property: "og:title", content: "Admin Dashboard | Nada Clear Pro" },
      { property: "og:description", content: "Nada Clear Pro bookings dashboard." },
    ],
  }),
  component: AdminPage,
})

type Booking = {
  id: number
  name: string
  email: string
  phone: string
  address: string
  preferred_date: string
  preferred_time: string
  message: string | null
  image_url: string | null
  status: string
  created_at: string
}

type Quote = { id: number; name: string; phone: string; email: string | null; service: string | null; message: string; created_at: string }
type Review = { id: number; name: string; comment: string; stars: number; created_at: string }

function AdminPage() {
  const [tab, setTab] = useState<"bookings" | "quotes" | "reviews">("bookings")
  const [quotes, setQuotes] = useState<Quote[]>([])
  const [reviews, setReviews] = useState<Review[]>([])
  const [bookings, setBookings] = useState<Booking[]>([])
  const [images, setImages] = useState<Record<number, string>>({})
  const [loading, setLoading] = useState(true)
  const [user, setUser] = useState<User | null>(null)
  const [isAdmin, setIsAdmin] = useState(false)
  const [statusMessage, setStatusMessage] = useState("")
  const [mode, setMode] = useState<"login" | "signup">("login")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [search, setSearch] = useState("")

  useEffect(() => {
    const { data: sub } = supabase.auth.onAuthStateChange((_e, session) => {
      setUser(session?.user ?? null)
      setTimeout(() => void checkRole(session?.user ?? null), 0)
    })
    supabase.auth.getSession().then(({ data }) => {
      setUser(data.session?.user ?? null)
      void checkRole(data.session?.user ?? null)
    })
    return () => sub.subscription.unsubscribe()
  }, [])

  useEffect(() => {
    if (!isAdmin) return
    void fetchBookings()
    void fetchExtras()
    const channel = supabase
      .channel(`bookings-${Math.random().toString(36).slice(2)}`)
      .on("postgres_changes", { event: "*", schema: "public", table: "bookings" }, () => {
        void fetchBookings()
      })
      .on("postgres_changes", { event: "*", schema: "public", table: "quotes" }, () => void fetchExtras())
      .on("postgres_changes", { event: "*", schema: "public", table: "reviews" }, () => void fetchExtras())
      .subscribe()
    return () => {
      void supabase.removeChannel(channel)
    }
  }, [isAdmin])

  async function checkRole(u: User | null) {
    if (!u) {
      setIsAdmin(false)
      setLoading(false)
      return
    }
    const { data } = await supabase.rpc("has_role", { _user_id: u.id, _role: "admin" })
    setIsAdmin(Boolean(data))
    setLoading(false)
  }

  async function submitAuth(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setStatusMessage("")
    if (mode === "login") {
      const { error } = await supabase.auth.signInWithPassword({ email, password })
      setStatusMessage(error ? `❌ Login failed: ${error.message}` : "✅ Login successful")
    } else {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: { emailRedirectTo: `${window.location.origin}/admin` },
      })
      if (error) setStatusMessage(`❌ ${error.message}`)
      else if (!data.session) setStatusMessage("✅ Check your email to confirm your account, then log in.")
    }
    setLoading(false)
  }

  async function logout() {
    await supabase.auth.signOut()
    setIsAdmin(false)
    setStatusMessage("🔓 Logged out")
  }

  async function fetchBookings() {
    const { data } = await supabase.from("bookings").select("*").order("created_at", { ascending: false })
    const rows = (data ?? []) as Booking[]
    setBookings(rows)
    const withImg = rows.filter((b) => b.image_url)
    const entries = await Promise.all(
      withImg.map(async (b) => {
        const path = b.image_url as string
        if (path.startsWith("http")) return [b.id, path] as const
        const { data: signed } = await supabase.storage.from("booking-images").createSignedUrl(path, 3600)
        return [b.id, signed?.signedUrl ?? ""] as const
      }),
    )
    setImages(Object.fromEntries(entries))
  }

  async function fetchExtras() {
    const [q, r] = await Promise.all([
      supabase.from("quotes").select("*").order("created_at", { ascending: false }),
      supabase.from("reviews").select("*").order("created_at", { ascending: false }),
    ])
    setQuotes((q.data ?? []) as Quote[])
    setReviews((r.data ?? []) as Review[])
  }

  async function deleteQuote(id: number) {
    if (!window.confirm("Delete this quote request?")) return
    const { error } = await supabase.from("quotes").delete().eq("id", id)
    if (!error) setQuotes((prev) => prev.filter((x) => x.id !== id))
  }

  async function deleteReview(id: number) {
    if (!window.confirm("Delete this review?")) return
    const { error } = await supabase.from("reviews").delete().eq("id", id)
    if (!error) setReviews((prev) => prev.filter((x) => x.id !== id))
  }

  async function updateStatus(id: number, status: string) {
    const { error } = await supabase.from("bookings").update({ status }).eq("id", id)
    if (!error) setBookings((prev) => prev.map((b) => (b.id === id ? { ...b, status } : b)))
  }

  async function deleteBooking(id: number) {
    if (!window.confirm("Delete this booking?")) return
    const { error } = await supabase.from("bookings").delete().eq("id", id)
    if (!error) setBookings((prev) => prev.filter((b) => b.id !== id))
  }

  const q = search.toLowerCase()
  const filteredBookings = bookings.filter(
    (b) => b.name.toLowerCase().includes(q) || b.phone.includes(q) || b.email.toLowerCase().includes(q),
  )

  if (loading && !user) {
    return <div className="min-h-screen flex items-center justify-center text-gray-500">Loading...</div>
  }

  if (!user || !isAdmin) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-200 to-white px-4">
        <form
          onSubmit={submitAuth}
          className="bg-white/90 backdrop-blur-xl p-12 rounded-3xl shadow-2xl w-full max-w-md transition-all duration-500"
        >
          <h1 className="text-3xl font-bold mb-6 text-center text-blue-700">
            {mode === "login" ? "Admin Login 🔐" : "Create Admin Account"}
          </h1>

          {user && !isAdmin ? (
            <div className="text-center space-y-4">
              <p className="text-gray-600">This account ({user.email}) doesn't have admin access.</p>
              <Button type="button" onClick={logout} variant="outline" className="w-full">
                Log out
              </Button>
            </div>
          ) : (
            <>
              <Input
                type="email"
                placeholder="Email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mb-4 border-blue-300 focus:ring-2 focus:ring-blue-400"
              />
              <Input
                type="password"
                placeholder="Password"
                autoComplete={mode === "login" ? "current-password" : "new-password"}
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mb-6 border-blue-300 focus:ring-2 focus:ring-blue-400"
              />
              <Button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white shadow-lg transition-all"
                disabled={loading}
              >
                {loading ? "Please wait..." : mode === "login" ? "Login" : "Sign up"}
              </Button>
              <button
                type="button"
                onClick={() => setMode(mode === "login" ? "signup" : "login")}
                className="mt-4 w-full text-sm text-blue-600 hover:underline"
              >
                {mode === "login" ? "First time? Create the admin account" : "Already have an account? Log in"}
              </button>
            </>
          )}

          {statusMessage && (
            <p className={`text-center mt-4 ${statusMessage.startsWith("❌") ? "text-red-500" : "text-green-600"}`}>
              {statusMessage}
            </p>
          )}
        </form>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 to-white relative">
      <Navigation />

      <div className="max-w-7xl mx-auto py-10 px-4">
        <div className="flex justify-between items-center mb-8 gap-4">
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-800">Dashboard 📊</h1>
          <Button onClick={logout} variant="outline" className="hover:bg-gray-100 transition-all">
            Logout
          </Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <div className="bg-gradient-to-tr from-blue-50 to-blue-100 p-5 rounded-xl shadow hover:shadow-2xl transition">
            <p className="text-sm text-gray-500">Total Bookings</p>
            <p className="text-2xl font-bold">{bookings.length}</p>
          </div>
          <div className="bg-gradient-to-tr from-yellow-50 to-yellow-100 p-5 rounded-xl shadow hover:shadow-2xl transition">
            <p className="text-sm text-gray-500">Pending</p>
            <p className="text-2xl font-bold">{bookings.filter((b) => b.status === "pending").length}</p>
          </div>
          <div className="bg-gradient-to-tr from-green-50 to-green-100 p-5 rounded-xl shadow hover:shadow-2xl transition">
            <p className="text-sm text-gray-500">Confirmed</p>
            <p className="text-2xl font-bold">{bookings.filter((b) => b.status === "confirmed").length}</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-8">
          <div className="bg-gradient-to-tr from-sky-50 to-sky-100 p-5 rounded-xl shadow">
            <p className="text-sm text-gray-500">Quote Requests</p>
            <p className="text-2xl font-bold">{quotes.length}</p>
          </div>
          <div className="bg-gradient-to-tr from-amber-50 to-amber-100 p-5 rounded-xl shadow">
            <p className="text-sm text-gray-500">Reviews</p>
            <p className="text-2xl font-bold">{reviews.length}</p>
          </div>
        </div>

        <div className="flex gap-2 mb-6 flex-wrap">
          {(["bookings", "quotes", "reviews"] as const).map((k) => (
            <button
              key={k}
              onClick={() => setTab(k)}
              className={`px-5 py-2 rounded-full text-sm font-semibold capitalize transition ${tab === k ? "bg-blue-600 text-white shadow" : "bg-white text-gray-700 border hover:bg-blue-50"}`}
            >
              {k}
            </button>
          ))}
        </div>

        <Input
          placeholder="Search by name, phone or email..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="mb-6 border-gray-300 focus:ring-2 focus:ring-blue-400 rounded-xl"
        />

        {tab === "quotes" && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {quotes.filter((x) => x.name.toLowerCase().includes(q) || x.phone.includes(q) || (x.email ?? "").toLowerCase().includes(q)).map((x) => (
              <div key={x.id} className="bg-white/90 p-6 rounded-3xl shadow-xl border border-gray-200">
                <p className="font-bold text-lg text-gray-800">{x.name}</p>
                {x.email && <a href={`mailto:${x.email}`} className="text-sm text-blue-600 break-all hover:underline">✉️ {x.email}</a>}
                <p className="text-sm mt-1">📞 <a href={`tel:${x.phone}`} className="hover:underline">{x.phone}</a></p>
                {x.service && <p className="text-sm mt-2">🧽 {x.service}</p>}
                <p className="mt-3 text-sm text-gray-600 whitespace-pre-line">💬 {x.message}</p>
                <div className="flex gap-2 mt-4">
                  <Button asChild size="sm" className="bg-green-600 hover:bg-green-700 text-white">
                    <a href={`https://wa.me/${x.phone.replace(/[^0-9]/g, "")}`} target="_blank" rel="noreferrer">WhatsApp</a>
                  </Button>
                  <Button size="sm" variant="destructive" onClick={() => deleteQuote(x.id)}>Delete</Button>
                </div>
                <p className="text-xs text-gray-400 mt-4">Received: {new Date(x.created_at).toLocaleString()}</p>
              </div>
            ))}
            {quotes.length === 0 && <p className="text-center text-gray-500 py-12 col-span-full">No quote requests yet.</p>}
          </div>
        )}

        {tab === "reviews" && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {reviews.filter((x) => x.name.toLowerCase().includes(q)).map((x) => (
              <div key={x.id} className="bg-white/90 p-6 rounded-3xl shadow-xl border border-gray-200">
                <p className="text-yellow-500 text-lg">{"★".repeat(x.stars)}<span className="text-gray-300">{"★".repeat(5 - x.stars)}</span></p>
                <p className="mt-2 text-gray-700">"{x.comment}"</p>
                <p className="mt-3 font-semibold">— {x.name}</p>
                <div className="flex justify-between items-center mt-4">
                  <p className="text-xs text-gray-400">{new Date(x.created_at).toLocaleString()}</p>
                  <Button size="sm" variant="destructive" onClick={() => deleteReview(x.id)}>Delete</Button>
                </div>
              </div>
            ))}
            {reviews.length === 0 && <p className="text-center text-gray-500 py-12 col-span-full">No reviews yet.</p>}
          </div>
        )}

        {tab !== "bookings" ? null : filteredBookings.length === 0 ? (
          <p className="text-center text-gray-500 py-12">No bookings yet.</p>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredBookings.map((b) => (
              <div
                key={b.id}
                className="bg-white/90 backdrop-blur-xl p-6 rounded-3xl shadow-xl border border-gray-200 hover:shadow-2xl transition-all relative group"
              >
                <span
                  className={`absolute top-4 right-4 px-3 py-1 text-xs rounded-full font-semibold transition-all duration-300 ${
                    b.status === "pending" ? "bg-yellow-100 text-yellow-800 animate-pulse" : "bg-green-100 text-green-800"
                  }`}
                >
                  {b.status}
                </span>

                <p className="font-bold text-lg text-gray-800 pr-20">{b.name}</p>
                <p className="text-sm text-gray-500 break-all">{b.email}</p>
                <p className="text-sm mt-1">
                  📞 <a href={`tel:${b.phone}`} className="hover:underline">{b.phone}</a>
                </p>

                <div className="mt-4 text-sm space-y-1">
                  <p>📍 {b.address}</p>
                  <p>📅 {b.preferred_date}</p>
                  <p>⏰ {b.preferred_time}</p>
                </div>

                {b.message && <p className="mt-3 text-sm text-gray-600">💬 {b.message}</p>}

                {images[b.id] && (
                  <a href={images[b.id]} target="_blank" rel="noreferrer">
                    <img src={images[b.id]} alt="Booking" className="mt-4 w-full h-40 object-cover rounded-xl" />
                  </a>
                )}

                <div className="flex gap-2 mt-4">
                  {b.status !== "confirmed" && (
                    <Button
                      size="sm"
                      className="bg-green-600 hover:bg-green-700 text-white shadow-md transition-transform hover:-translate-y-1"
                      onClick={() => updateStatus(b.id, "confirmed")}
                    >
                      Confirm
                    </Button>
                  )}
                  <Button
                    size="sm"
                    variant="destructive"
                    className="shadow-md transition-transform hover:-translate-y-1"
                    onClick={() => deleteBooking(b.id)}
                  >
                    Delete
                  </Button>
                </div>

                <p className="text-xs text-gray-400 mt-4">Created: {new Date(b.created_at).toLocaleString()}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
