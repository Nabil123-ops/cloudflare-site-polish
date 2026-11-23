import { useEffect, useState } from "react"
import { supabase } from "@/integrations/supabase/client"
import { Star } from "lucide-react"

type Review = { id: number; name: string; comment: string; stars: number; created_at: string }

export default function Reviews() {
  const [reviews, setReviews] = useState<Review[]>([])
  const [name, setName] = useState("")
  const [comment, setComment] = useState("")
  const [stars, setStars] = useState(5)
  const [hover, setHover] = useState(0)
  const [sending, setSending] = useState(false)
  const [msg, setMsg] = useState("")

  useEffect(() => {
    void loadReviews()
  }, [])

  async function loadReviews() {
    const { data } = await supabase.from("reviews").select("*").order("created_at", { ascending: false }).limit(50)
    if (data) setReviews(data as Review[])
  }

  async function submitReview(e: React.FormEvent) {
    e.preventDefault()
    if (!name.trim() || !comment.trim()) return
    setSending(true)
    const { error } = await supabase.from("reviews").insert({ name: name.trim(), comment: comment.trim(), stars })
    setSending(false)
    if (error) {
      setMsg("❌ Could not post your review. Please try again.")
      return
    }
    setName("")
    setComment("")
    setStars(5)
    setMsg("✅ Thank you for your review!")
    void loadReviews()
  }

  const avg = reviews.length ? reviews.reduce((s, r) => s + r.stars, 0) / reviews.length : 0

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">Customer Reviews</h2>
          {reviews.length > 0 && (
            <div className="flex items-center justify-center gap-2 text-gray-600">
              <div className="flex">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star key={i} className={`w-5 h-5 ${i <= Math.round(avg) ? "text-yellow-500 fill-yellow-500" : "text-gray-300"}`} />
                ))}
              </div>
              <span className="font-semibold">{avg.toFixed(1)}</span>
              <span>· {reviews.length} review{reviews.length === 1 ? "" : "s"}</span>
            </div>
          )}
        </div>

        <div className="grid lg:grid-cols-5 gap-10">
          <form onSubmit={submitReview} className="lg:col-span-2 bg-white p-8 rounded-3xl shadow-xl border border-gray-100 h-fit">
            <h3 className="text-xl font-bold mb-6">Leave a Review</h3>
            <label className="block text-sm font-medium text-gray-700 mb-2">Your rating</label>
            <div className="flex gap-1 mb-5" onMouseLeave={() => setHover(0)}>
              {[1, 2, 3, 4, 5].map((i) => (
                <button
                  type="button"
                  key={i}
                  aria-label={`${i} star${i > 1 ? "s" : ""}`}
                  onMouseEnter={() => setHover(i)}
                  onClick={() => setStars(i)}
                  className="transition-transform hover:scale-110"
                >
                  <Star className={`w-8 h-8 ${i <= (hover || stars) ? "text-yellow-500 fill-yellow-500" : "text-gray-300"}`} />
                </button>
              ))}
            </div>
            <input
              className="w-full border border-gray-300 p-3 rounded-xl mb-4 focus:outline-none focus:ring-2 focus:ring-blue-400"
              placeholder="Your Name"
              maxLength={80}
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <textarea
              className="w-full border border-gray-300 p-3 rounded-xl mb-4 min-h-28 focus:outline-none focus:ring-2 focus:ring-blue-400"
              placeholder="Write your review"
              maxLength={1000}
              required
              value={comment}
              onChange={(e) => setComment(e.target.value)}
            />
            <button
              type="submit"
              disabled={sending}
              className="w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white py-3 rounded-xl font-semibold transition"
            >
              {sending ? "Posting..." : "Submit Review"}
            </button>
            {msg && <p className={`mt-3 text-sm text-center ${msg.startsWith("❌") ? "text-red-500" : "text-green-600"}`}>{msg}</p>}
          </form>

          <div className="lg:col-span-3 grid sm:grid-cols-2 gap-6 content-start">
            {reviews.length === 0 && <p className="text-gray-500 sm:col-span-2 text-center py-10">Be the first to leave a review!</p>}
            {reviews.map((r) => (
              <div key={r.id} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-lg transition">
                <div className="flex mb-3">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star key={i} className={`w-5 h-5 ${i <= r.stars ? "text-yellow-500 fill-yellow-500" : "text-gray-300"}`} />
                  ))}
                </div>
                <p className="text-gray-700 mb-4">"{r.comment}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-bold">
                    {r.name.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">{r.name}</p>
                    <p className="text-xs text-gray-400">{new Date(r.created_at).toLocaleDateString()}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
