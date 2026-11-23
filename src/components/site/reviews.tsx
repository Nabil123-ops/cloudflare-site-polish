
import { useEffect, useState } from "react"
import { supabase } from "@/integrations/supabase/client"
import { Star } from "lucide-react"

export default function Reviews() {
  const [reviews, setReviews] = useState<any[]>([])
  const [name, setName] = useState("")
  const [comment, setComment] = useState("")
  const [stars, setStars] = useState(5)

  useEffect(() => {
    loadReviews()
  }, [])

  async function loadReviews() {
    const { data } = await supabase
      .from("reviews")
      .select("*")
      .order("created_at", { ascending: false })

    if (data) setReviews(data)
  }

  async function submitReview() {
    if (!name || !comment) return

    await supabase.from("reviews").insert([
      { name, comment, stars }
    ])

    setName("")
    setComment("")
    setStars(5)

    loadReviews()
  }

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-5xl mx-auto px-6">

        <h2 className="text-3xl font-bold text-center mb-12">
          Customer Reviews
        </h2>

        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {reviews.map((r, i) => (
            <div key={i} className="bg-white p-6 rounded-xl shadow-sm border">

              <div className="flex mb-2">
                {Array.from({ length: r.stars }).map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                ))}
              </div>

              <p className="text-gray-600 mb-4">
                "{r.comment}"
              </p>

              <p className="font-semibold">
                — {r.name}
              </p>

            </div>
          ))}
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border max-w-xl mx-auto">

          <h3 className="text-xl font-bold mb-6 text-center">
            Leave a Review
          </h3>

          <input
            className="w-full border p-3 rounded mb-4"
            placeholder="Your Name"
            value={name}
            onChange={(e)=>setName(e.target.value)}
          />

          <textarea
            className="w-full border p-3 rounded mb-4"
            placeholder="Write your review"
            value={comment}
            onChange={(e)=>setComment(e.target.value)}
          />

          <select
            className="w-full border p-3 rounded mb-4"
            value={stars}
            onChange={(e)=>setStars(Number(e.target.value))}
          >
            <option value={5}>⭐⭐⭐⭐⭐</option>
            <option value={4}>⭐⭐⭐⭐</option>
            <option value={3}>⭐⭐⭐</option>
            <option value={2}>⭐⭐</option>
            <option value={1}>⭐</option>
          </select>

          <button
            onClick={submitReview}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded"
          >
            Submit Review
          </button>

        </div>

      </div>
    </section>
  )
}
