import { createFileRoute } from "@tanstack/react-router";
import { Site } from "@/components/site/navigation";
import { ServiceGrid, Questions } from "@/components/site/sections";
import { pageHead } from "@/lib/cleaning";

export const Route = createFileRoute("/services")({
  head: () =>
    pageHead(
      "/services",
      "Home, Sofa & Office Cleaning in Beirut | Nada Clear Pro",
      "Explore six cleaning services in Beirut, including apartment deep cleaning, sofa and mattress care, stain removal, glass and office cleaning.",
      "cleaning-service-hero",
    ),
  component: Services,
});
function Services() {
  return (
    <Site>
      <div className="page-top wrap">
        <span className="kicker">Beirut, Lebanon</span>
        <h1>
          Cleaning <span>services</span>
        </h1>
        <p>
          Choose a service to request a visit. For a custom quote, tell us about your space and what
          needs the most attention.
        </p>
      </div>
      <div className="wrap section compact">
        <ServiceGrid />
      </div>
      <Questions />
    </Site>
  );
}
