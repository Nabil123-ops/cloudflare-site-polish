import { useState, type FormEvent } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Phone,
  MessageCircle,
  MapPin,
  Clock,
  CheckCircle2,
  ArrowUpRight,
} from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { business, services } from "@/lib/cleaning";
import { Site, Socials } from "./navigation";
import { Questions } from "./sections";

const options = [
  ...services,
  { id: "multiple-services", title: "Multiple services" },
  { id: "consultation", title: "Free consultation" },
];
const slots = ["Morning (8AM - 12PM)", "Afternoon (12PM - 4PM)", "Evening (4PM - 8PM)"];
function beirutDate() {
  const date = new Intl.DateTimeFormat("sv-SE", {
    timeZone: "Asia/Beirut",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  });
  return date.format(new Date());
}
async function saveRequest(form: FormData, booking: boolean) {
  const get = (key: string) => String(form.get(key) ?? "").trim();
  const name = get("name"),
    phone = get("phone"),
    email = get("email"),
    message = get("message");
  const service = options.find((o) => o.id === get("service"))?.title;
  if (!name || phone.length < 3 || !service || (!booking && !message))
    return "Please complete all required fields.";
  if (!booking) {
    const { error } = await supabase
      .from("quotes")
      .insert({ name, phone, email: email || null, service, message });
    if (error) throw error;
    return null;
  }
  const address = get("address");
  if (!address || !email || !get("time"))
    return "Please fill in your address, email and preferred time.";
  if (get("date") < beirutDate()) return "Please choose today or a future date.";
  let image_url = null;
  const photo = form.get("photo");
  if (photo instanceof File && photo.name) {
    if (!photo.size || photo.size > 10 * 1024 * 1024)
      return "Choose a non-empty photo up to 10 MB.";
    const ext = photo.name.split(".").pop()?.toLowerCase();
    if (!ext || !["jpg", "jpeg", "png", "webp", "gif", "heic"].includes(ext))
      return "Choose a JPG, PNG, WebP, GIF or HEIC photo.";
    const path = "bookings/" + Date.now() + "-" + crypto.randomUUID() + "." + ext;
    const { error } = await supabase.storage
      .from("booking-images")
      .upload(path, photo, { contentType: photo.type });
    if (error)
      return "Photo upload failed. Try a different photo or send your request without one.";
    image_url = path;
  }
  const { error } = await supabase.from("bookings").insert({
    name,
    phone,
    email,
    address,
    preferred_date: get("date"),
    preferred_time: get("time"),
    message: [service, message].filter(Boolean).join("\n"),
    image_url,
    status: "pending",
  });
  if (error) throw error;
  return null;
}
function RequestForm({ booking, initial }: { booking: boolean; initial: string }) {
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    const form = new FormData(event.currentTarget);
    setBusy(true);
    setError("");
    try {
      const warning = await saveRequest(form, booking);
      if (warning) setError(warning);
      else {
        setSent(true);
        requestAnimationFrame(() => document.getElementById("sent")?.focus());
      }
    } catch {
      setError("We couldn’t send your request. Please try again or contact us on WhatsApp.");
    } finally {
      setBusy(false);
    }
  }
  if (sent)
    return (
      <section className="panel sent" id="sent" tabIndex={-1}>
        <CheckCircle2 size={48} />
        <h2>{booking ? "Booking request received" : "Quote request received"}</h2>
        <p>
          {booking
            ? "We’ll contact you to confirm the date and time. Your appointment is still pending."
            : "We’ll contact you about your cleaning estimate."}
        </p>
        <button className="text-link" onClick={() => setSent(false)}>
          Send another request <ArrowRight />
        </button>
      </section>
    );
  return (
    <form id="request-form" className="panel" onSubmit={submit}>
      <h2>{booking ? "Visit details" : "Request a free quote"}</h2>
      <fieldset className="fields" disabled={busy}>
        <div className="pair">
          <label>
            Full name
            <input
              autoComplete="name"
              required
              name="name"
              maxLength={120}
              placeholder="Your name"
            />
          </label>
          <label>
            Phone number
            <input
              autoComplete="tel"
              required
              type="tel"
              name="phone"
              minLength={3}
              maxLength={40}
              placeholder="+961 XX XXX XXX"
            />
          </label>
        </div>
        <label>
          Email address {!booking && <small>(optional)</small>}
          <input
            name="email"
            type="email"
            autoComplete="email"
            maxLength={255}
            required={booking}
            placeholder="you@example.com"
          />
        </label>
        <label>
          Cleaning service
          <select name="service" required defaultValue={initial}>
            <option value="" disabled>
              Select a service
            </option>
            {options.map((o) => (
              <option key={o.id} value={o.id}>
                {o.title}
              </option>
            ))}
          </select>
        </label>
        {booking && (
          <>
            <label>
              Address
              <input
                required
                name="address"
                autoComplete="street-address"
                maxLength={300}
                placeholder="Area, street, building and floor"
              />
            </label>
            <div className="pair">
              <label>
                Preferred date
                <input required type="date" min={beirutDate()} name="date" />
              </label>
              <label>
                Preferred time
                <select required name="time" defaultValue="">
                  <option value="" disabled>
                    Select a time
                  </option>
                  {slots.map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
              </label>
            </div>
            <label>
              Attach a photo <small>(optional, up to 10 MB)</small>
              <input type="file" name="photo" accept=".jpg,.jpeg,.png,.gif,.webp,.heic" />
            </label>
          </>
        )}
        <label>
          {booking ? (
            <>
              Extra details <small>(optional)</small>
            </>
          ) : (
            "What do you need cleaned?"
          )}
          <textarea
            name="message"
            rows={booking ? 3 : 4}
            maxLength={booking ? 1950 : 2000}
            required={!booking}
            placeholder={
              booking
                ? "Any access instructions or special requests?"
                : "Tell us your area, the size of the space and any special requests."
            }
          />
        </label>
        {error && <p role="alert">{error}</p>}
        <button type="submit" className="action">
          {busy ? "Sending…" : booking ? "Request appointment" : "Send quote request"}{" "}
          <ArrowUpRight />
        </button>
      </fieldset>
    </form>
  );
}

export function RequestPage({
  booking = false,
  initial = "",
}: {
  booking?: boolean;
  initial?: string;
}) {
  return (
    <Site>
      <div className="wash">
        <div className={booking ? "wrap section request appointment" : "wrap section request"}>
          <div>
            <span className="kicker">{booking ? "Appointments" : "Contact us"}</span>
            <h1>
              {booking ? (
                <>
                  Book a <span>cleaning</span>
                </>
              ) : (
                <>
                  Get in <span>touch</span>
                </>
              )}
            </h1>
            <p>
              {booking
                ? "Choose your preferred date and time in Beirut. Our team will contact you to confirm availability and price."
                : "Call, message us on WhatsApp or send a request for a free estimate. We aim to reply within two business hours."}
            </p>
            <div className="contact-options">
              <a href={"tel:" + business.phone}>
                <Phone />
                <div>
                  <small>Call our team</small>
                  {business.displayPhone}
                </div>
                <ArrowUpRight />
              </a>
              <a href={business.whatsapp}>
                <MessageCircle />
                <div>
                  <small>WhatsApp</small>Chat with us
                </div>
                <ArrowUpRight />
              </a>
              <div>
                <MapPin />
                <div>
                  <small>Serving Beirut and nearby areas</small>
                  {business.area}, Lebanon
                </div>
              </div>
              <div>
                <Clock />
                <div>
                  <small>Office hours · Closed Sunday</small>
                  {business.hours}
                </div>
              </div>
            </div>
            <Socials />
          </div>
          <RequestForm key={initial} booking={booking} initial={initial} />
        </div>
      </div>
      {booking ? (
        <div className="wrap section">
          <Link to="/contact" className="text-link">
            Need an estimate first? Get a free quote <ArrowRight />
          </Link>
        </div>
      ) : (
        <Questions />
      )}
    </Site>
  );
}
