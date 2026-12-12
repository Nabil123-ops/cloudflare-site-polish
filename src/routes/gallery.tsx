import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Maximize2 } from "lucide-react";
import { Site } from "@/components/site/navigation";
import { pageHead } from "@/lib/cleaning";
import { WorkFilms } from "@/components/site/sections";
export const Route = createFileRoute("/gallery")({
  head: () =>
    pageHead(
      "/gallery",
      "Cleaning Gallery in Beirut | Nada Clear Pro",
      "Explore before and after upholstery photos and cleaning demonstrations for furniture, mattresses, windows and glass doors in Beirut.",
      "furniture-cleaning-results",
    ),
  component: Gallery,
});
const gallery = [
  {
    name: "Sofa upholstery",
    photo: "furniture-cleaning-results",
    alt: "Sofa cushion before and after stain treatment",
  },
  {
    name: "Dining chair",
    photo: "clean-dining-chair",
    alt: "Dining chair before and after deep cleaning",
  },
  { name: "Mattress cleaning", photo: "clean-fresh-mattress", alt: "Clean quilted mattress" },
  {
    name: "Sliding glass doors",
    photo: "sparkling-clean-glass-door",
    alt: "Clear glass doors overlooking the sea",
  },
  { name: "Window cleaning", photo: "spotless-windows", alt: "Polished window panes and frames" },
  {
    name: "Living room cleaning",
    photo: "cleaning-service-hero",
    alt: "Living room with a clean sofa and table",
  },
];
function Gallery() {
  return (
    <Site>
      <div className="wrap page-top">
        <span className="kicker">Our gallery</span>
        <h1>
          See our <span>work</span>
        </h1>
        <p>
          Compare upholstery before and after cleaning, then take a closer look at the finishes on
          fabric and glass.
        </p>
      </div>
      <section id="photos" className="wrap section compact">
        <div className="gallery">
          {gallery.map(({ name, photo, alt }) => (
            <a href={"/" + photo + ".webp"} key={photo} target="_blank" rel="noreferrer">
              <img src={"/" + photo + ".webp"} alt={alt} loading="lazy" />
              <h2>
                {name} <Maximize2 size={18} />
              </h2>
            </a>
          ))}
        </div>
        <Link to="/contact" className="text-link">
          Get a free estimate <ArrowRight />
        </Link>
      </section>
      <WorkFilms onGallery />
    </Site>
  );
}
