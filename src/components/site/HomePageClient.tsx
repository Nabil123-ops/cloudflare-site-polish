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
    first: "Spotless spaces.",
    second: "Peace of mind.",
    text: "Professional home, office and furniture cleaning in Beirut. We take care of the details so you can enjoy your space.",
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
                {slide.first}
                <br />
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
              <b>0{index + 1}</b>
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
            We started in Ein el Ramaneh in 2024. Today we help families and businesses across
            Beirut care for their spaces, from a single stained armchair to a full office.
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
      <Questions />
    </Site>
  );
}
