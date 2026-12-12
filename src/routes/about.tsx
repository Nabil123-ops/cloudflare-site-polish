import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { Site } from "@/components/site/navigation";
import { pageHead } from "@/lib/cleaning";

export const Route = createFileRoute("/about")({
  head: () =>
    pageHead(
      "/about",
      "About Nada Clear Pro | Beirut Cleaning Company Since 2024",
      "Meet the Beirut cleaning team that started in Ein el Ramaneh in 2024. Learn how we care for homes, furniture and offices across Beirut, Lebanon.",
      "beirut-office-cleaning-team",
    ),
  component: About,
});
function About() {
  return (
    <Site>
      <section className="wrap section story introduction">
        <div>
          <span className="kicker">Our story · Est. 2024</span>
          <h1>
            About <br />
            <span>Nada Clear Pro</span>
          </h1>
          <p>
            We started as a small cleaning team in Ein el Ramaneh, Beirut. Our first priority was
            simple. We wanted people to feel comfortable letting us into their homes.
          </p>
          <p>
            That still guides how we work. We listen to what matters to you, check the materials
            we’ll be cleaning and agree on the work before we begin.
          </p>
          <Link to="/contact" className="action">
            Talk to our team <ArrowUpRight />
          </Link>
        </div>
        <img
          src="/beirut-office-cleaning-team.webp"
          alt="A professional team cleaning desks, windows and floors"
        />
      </section>
      <section className="wash">
        <div className="wrap section">
          <span className="kicker">Our approach</span>
          <h2>How a visit works</h2>
          <div className="steps">
            {[
              [
                "Tell us about your space",
                "Send your location and let us know what needs cleaning. A photo helps us assess fabrics, stains and hard-to-reach windows.",
              ],
              [
                "Agree on the details",
                "We discuss the price and timing with you. For offices, let us know when we can work around your team.",
              ],
              [
                "Care for each surface",
                "We match our equipment to the job, from deep extraction for upholstery to precision cleaning around window tracks.",
              ],
            ].map(([title, text], i) => (
              <div key={title}>
                <span>0{i + 1}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
          <Link to="/services" className="text-link">
            Explore our services <ArrowRight />
          </Link>
        </div>
      </section>
      <section className="wrap section story">
        <img
          loading="lazy"
          src="/cleaning-service-hero.webp"
          alt="Living room with a clean sofa and windows"
        />
        <div>
          <span className="kicker">Our service area</span>
          <h2>From Ein el Ramaneh to your door</h2>
          <p>
            We serve homes and workplaces across Beirut and nearby areas in Lebanon. Share your
            neighborhood with us to check when we can visit.
          </p>
          <Link className="text-link" to="/gallery">
            See the results <ArrowRight />
          </Link>
        </div>
      </section>
    </Site>
  );
}
