import { Link } from "@tanstack/react-router";
import { ArrowUpRight, ArrowRight, Plus, Check, Play } from "lucide-react";
import { useState } from "react";
import { services } from "@/lib/cleaning";

export function ServiceGrid({ preview = false }: { preview?: boolean }) {
  return (
    <div className="services-grid">
      {services.slice(0, preview ? 3 : services.length).map((s) => (
        <article key={s.id} id={s.id} className="service-card">
          <div className="card-photo">
            <img loading="lazy" src={"/" + s.image + ".webp"} alt={s.alt} />
          </div>
          {preview ? (
            <h3>
              <Link to="/services" hash={s.id}>
                {s.title}
                <ArrowUpRight />
              </Link>
            </h3>
          ) : (
            <>
              <h2>{s.title}</h2>
              <p>{s.description}</p>
              <ul>
                {s.details.map((detail) => (
                  <li key={detail}>
                    <Check size={16} />
                    {detail}
                  </li>
                ))}
              </ul>
              <Link to="/booking" search={{ service: s.id }} className="text-link">
                Book this service <ArrowRight />
              </Link>
            </>
          )}
        </article>
      ))}
    </div>
  );
}

const questions = [
  [
    "Where do you offer cleaning in Lebanon?",
    "Our team is based in Ein el Ramaneh and serves Beirut and surrounding areas. Send your neighborhood or a location pin on WhatsApp so we can confirm availability for your address.",
  ],
  [
    "How much will a visit cost?",
    "The price depends on the size of the space, the materials and the work involved. For a free quote, tell us the number of rooms, sofa seats or windows and mention any stains or access restrictions.",
  ],
  [
    "Can I request more than one service?",
    "Yes. Select “Multiple services” on the quote form and list what you need, such as a deep clean and mattress cleaning. We’ll confirm how much time to allow.",
  ],
  [
    "How do I request a same-day cleaning?",
    "Call or send a WhatsApp message with your area and the work you need. We answer Monday through Saturday from 9 am to 5 pm and can check the day’s schedule.",
  ],
];
export function Questions() {
  return (
    <section className="wrap section questions">
      <div>
        <span className="kicker">Good to know</span>
        <h2>Before your visit</h2>
        <Link className="text-link" to="/contact">
          Ask us a question <ArrowRight />
        </Link>
      </div>
      <div>
        {questions.map(([q, a]) => (
          <details key={q}>
            <summary>
              {q}
              <Plus size={21} />
            </summary>
            <p>{a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

const videos = [
  [
    "https://image2url.com/r2/default/videos/1773209899340-6a99c6ba-3a3a-48e8-9a9e-265c0578a602.mp4",
    "pristine-cleaned-sofa",
  ],
  [
    "https://image2url.com/r2/default/videos/1773209940563-88ef4438-516f-4f25-82b7-ac0662297f33.mp4",
    "spotless-windows",
  ],
  [
    "https://image2url.com/r2/default/videos/1773209975721-cd15fe5f-835f-48a0-b1c7-dc2b5f6c2573.mp4",
    "cleaning-service-hero",
  ],
  [
    "https://image2url.com/r2/default/videos/1773210016691-333bdb74-7286-4ad8-9449-fabd34ac2dd2.mp4",
    "beirut-office-cleaning-team",
  ],
] as const;
export function WorkFilms({ onGallery = false }: { onGallery?: boolean }) {
  const [playing, setPlaying] = useState<number | null>(null);
  const [failed, setFailed] = useState<number[]>([]);
  return (
    <section className="wash" id="films">
      <div className="wrap section">
        <div className="heading">
          <div>
            <span className="kicker">On location</span>
            <h2>Our team in action</h2>
          </div>
          {onGallery ? (
            <Link className="text-link" to="/services">
              Services <ArrowUpRight />
            </Link>
          ) : (
            <Link className="text-link" to="/gallery">
              View gallery <ArrowUpRight />
            </Link>
          )}
        </div>
        <div className="films">
          {videos.map(([src, poster], i) => (
            <div className="film" key={src}>
              {failed.includes(i) ? (
                <Link to="/gallery" hash="photos">
                  Video unavailable. See photos <ArrowRight />
                </Link>
              ) : playing === i ? (
                <video
                  aria-label={"Cleaning demonstration " + (i + 1)}
                  controls
                  autoPlay
                  muted
                  playsInline
                  src={src}
                  onError={() => setFailed((old) => [...old, i])}
                />
              ) : (
                <button aria-label={"Play cleaning video " + (i + 1)} onClick={() => setPlaying(i)}>
                  <img loading="lazy" src={"/" + poster + ".webp"} alt="" />
                  <Play size={48} fill="currentColor" />
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
