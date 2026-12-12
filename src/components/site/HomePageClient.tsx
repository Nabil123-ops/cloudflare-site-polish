import { useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowLeft,
  ArrowUpRight,
  ShieldCheck,
  CalendarClock,
  Sparkles,
  MapPin,
  BadgeCheck,
  Play,
} from "lucide-react";
import { Site } from "./navigation";
import { ServiceGrid, Questions, WorkFilms } from "./sections";

const slides = [
  {
    image: "countertop",
    alt: "Blue gloved hand wiping a marble kitchen worktop",
    first: "Professional",
    second: "cleaning in Beirut",
    text: "From a single sofa to a whole apartment or office, tell us what needs cleaning and get a free estimate.",
  },
  {
    image: "cleaning-service-hero",
    alt: "Freshly cleaned living room and sofa",
    first: "Fresh fabrics.",
    second: "Familiar comfort.",
    text: "From the sofa everyone shares to the mattress you sleep on, we clean upholstery with care for the fabric.",
  },
  {
    image: "beirut-office-cleaning-team",
    alt: "Cleaners caring for desks and floors in an office",
    first: "A fresh start.",
    second: "Every workday.",
    text: "Plan office cleaning around your team’s schedule, from individual desks to the spaces everyone uses.",
  },
];
const benefits = [
  { Icon: ShieldCheck, title: "Trusted local team", text: "Based in Beirut" },
  { Icon: Sparkles, title: "Professional care", text: "Specialist equipment" },
  { Icon: CalendarClock, title: "Flexible scheduling", text: "Choose your time" },
  { Icon: BadgeCheck, title: "Free estimates", text: "Know the cost upfront" },
];

function Hero() {
  const [index, setIndex] = useState(0);
  const slide = slides[index]!;
  return (
    <>
      <section className="hero" aria-label="Cleaning highlights" aria-roledescription="carousel">
        <img
          key={slide.image}
          className="hero-image"
          src={"/" + slide.image + ".webp"}
          alt={slide.alt}
          fetchPriority="high"
        />
        <div className="wrap hero-inner">
          <div className="hero-copy">
            <div className="location">
              <MapPin size={17} /> Beirut, Lebanon
            </div>
            <div aria-live="polite" aria-atomic="true">
              <h1>
                {slide.first} <br />
                <span>{slide.second}</span>
              </h1>
              <p>{slide.text}</p>
            </div>
            <div className="actions">
              <Link to="/contact" hash="request-form" className="action">
                Get a free quote <ArrowUpRight />
              </Link>
              <a className="action light" href="#films">
                <Play size={16} fill="currentColor" />
                See our work
              </a>
            </div>
          </div>
          <div className="slide-controls">
            <button
              aria-label="Previous slide"
              onClick={() => setIndex((index + slides.length - 1) % slides.length)}
            >
              <ArrowLeft />
            </button>
            <div className="progress" aria-hidden="true">
              <span className="slide-index">0{index + 1}</span>
              <i>
                <span style={{ width: ((index + 1) / slides.length) * 100 + "%" }} />
              </i>
              03
            </div>
            <button aria-label="Next slide" onClick={() => setIndex((index + 1) % slides.length)}>
              <ArrowRight />
            </button>
          </div>
        </div>
      </section>
      <ul className="wrap benefits">
        {benefits.map(({ Icon, title, text }) => (
          <li key={title}>
            <span>
              <Icon />
            </span>
            <div>
              <strong>{title}</strong>
              <small>{text}</small>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
export default function HomePageClient() {
  return (
    <Site>
      <Hero />
      <section className="wrap section">
        <div className="heading">
          <div>
            <div className="kicker">Our services</div>
            <h2>What we clean</h2>
          </div>
          <Link to="/services" className="text-link">
            All services <ArrowRight />
          </Link>
        </div>
        <ServiceGrid preview />
      </section>
      <WorkFilms />
      <section className="wrap section story">
        <img
          loading="lazy"
          src="/beirut-office-cleaning-team.webp"
          alt="A team cleaning an office in daylight"
        />
        <div>
          <span className="kicker">About Nada Clear Pro</span>
          <h2>A cleaning company rooted in Beirut</h2>
          <p>
            Nada Clear Pro started in Ein el Ramaneh in 2024. We provide professional cleaning in
            Beirut for families, tenants and local businesses. Some customers call before handing
            back the keys to an apartment. Others need help with a favorite armchair or a shopfront
            that picks up dust from the street.
          </p>
          <p>
            If you have a deadline, start with that. Tell us when the movers arrive, when guests are
            due or when your office opens. We can then discuss which tasks to prioritize and how
            much time to leave for drying.
          </p>
          <div className="actions">
            <Link className="text-link" to="/about">
              Our story <ArrowRight />
            </Link>
            <Link to="/reviews" className="text-link">
              Customer reviews <ArrowRight />
            </Link>
          </div>
        </div>
      </section>
      <section className="wash">
        <div className="wrap section">
          <span className="kicker">Planning your visit</span>
          <h2>What to include in your quote request</h2>
          <div className="steps">
            <div>
              <span>01</span>
              <h3>Office cleaning</h3>
              <p>
                An office with ten desks and a busy reception area needs a different plan from a
                quiet meeting room. Include the number of workstations, shared kitchens and
                bathrooms. Let us know if you need a single visit or regular cleaning.
              </p>
              <p>
                Mention any rooms with restricted access. If staff will be working on site, tell us
                when meeting rooms are free so we can plan around them.
              </p>
            </div>
            <div>
              <span>02</span>
              <h3>Mattress cleaning</h3>
              <p>
                Give us the mattress size and tell us whether you want one side or both sides
                cleaned. For a child’s bed, a guest room or several beds in one apartment, list each
                size separately.
              </p>
              <p>
                Tell us when you need the bed again. Drying time varies with the material, the
                cleaning method and airflow in the room. We can discuss timing before you choose an
                appointment.
              </p>
            </div>
            <div>
              <span>03</span>
              <h3>Stain removal</h3>
              <p>
                Take one photo of the whole chair, rug or sofa and a second photo of the mark in
                daylight. If you know what caused it, tell us how long it has been there and which
                products you already tried.
              </p>
              <p>
                A photo of the fabric care label also helps. We can explain which marks may be
                difficult to lift before you decide whether to go ahead.
              </p>
            </div>
          </div>
          <Link className="text-link" to="/booking">
            Choose a visit date <ArrowRight />
          </Link>
        </div>
      </section>
      <Questions />
    </Site>
  );
}
