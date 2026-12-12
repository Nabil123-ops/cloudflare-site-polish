import { useState, type FormEvent } from "react";
import { useQuery } from "@tanstack/react-query";
import { Star, ArrowUpRight } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

async function getReviews() {
  const { data, error } = await supabase
    .from("reviews")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(50);
  if (error) throw error;
  return data;
}
export default function Reviews() {
  const {
    data: reviews = [],
    isPending,
    isError,
    refetch,
  } = useQuery({ queryKey: ["reviews"], queryFn: getReviews, retry: 1 });
  const [stars, setStars] = useState(5);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name")).trim(),
      comment = String(data.get("comment")).trim();
    if (!name || !comment) {
      setMessage("Enter your name and a review.");
      return;
    }
    setBusy(true);
    try {
      const { error } = await supabase.from("reviews").insert({ name, comment, stars });
      if (error) throw error;
      form.reset();
      setStars(5);
      setMessage("Thank you for your review!");
      void refetch();
    } catch {
      setMessage("We couldn’t post your review. Please try again.");
    } finally {
      setBusy(false);
    }
  }
  return (
    <section className="wrap section compact reviews">
      <form className="panel" onSubmit={submit}>
        <h2>Write a review</h2>
        <fieldset className="fields" disabled={busy}>
          <div className="stars" role="group" aria-label="Your rating">
            {[1, 2, 3, 4, 5].map((i) => (
              <button
                type="button"
                key={i}
                aria-pressed={i === stars}
                aria-label={i + " star" + (i > 1 ? "s" : "")}
                onClick={() => setStars(i)}
              >
                <Star size={30} fill={i <= stars ? "currentColor" : "none"} />
              </button>
            ))}
          </div>
          <label>
            Display name
            <input name="name" maxLength={80} required placeholder="Your name" />
          </label>
          <label>
            Your review
            <textarea
              name="comment"
              maxLength={1000}
              required
              rows={4}
              placeholder="How was your experience?"
            />
          </label>
          <button type="submit" className="action">
            {busy ? "Posting…" : "Post review"} <ArrowUpRight />
          </button>
          <small>Your name, rating and review will be public.</small>
          <div role="status">{message}</div>
        </fieldset>
      </form>
      <div className="comments">
        {isPending ? (
          <p>Loading reviews…</p>
        ) : isError ? (
          <p>
            Reviews are unavailable.{" "}
            <button className="text-link" onClick={() => void refetch()}>
              Try again
            </button>
          </p>
        ) : reviews.length === 0 ? (
          <p>Be the first to review your visit.</p>
        ) : (
          <h2>
            {(reviews.reduce((sum, r) => sum + r.stars, 0) / reviews.length).toFixed(1)} / 5{" "}
            <small>
              from {reviews.length} recent {reviews.length === 1 ? "review" : "reviews"}
            </small>
          </h2>
        )}
        {reviews.map((r) => (
          <article key={r.id}>
            <strong>{r.name}</strong>
            <time dateTime={r.created_at}>{new Date(r.created_at).toLocaleDateString()}</time>
            <div className="stars" aria-label={r.stars + " out of 5"}>
              {Array.from({ length: r.stars }, (_, i) => (
                <Star key={i} size={17} fill="currentColor" />
              ))}
            </div>
            <p>{r.comment}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
