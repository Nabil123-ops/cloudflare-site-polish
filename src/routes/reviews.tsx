import { createFileRoute } from "@tanstack/react-router";
import { Site } from "@/components/site/navigation";
import Reviews from "@/components/site/reviews";
import { pageHead } from "@/lib/cleaning";
export const Route = createFileRoute("/reviews")({
  head: () =>
    pageHead(
      "/reviews",
      "Cleaning Service Reviews in Beirut | Nada Clear Pro",
      "Read customer feedback about Nada Clear Pro cleaning services in Beirut or share a rating and review of your recent visit.",
      "pristine-cleaned-sofa",
    ),
  component: () => (
    <Site>
      <div className="wrap page-top">
        <span className="kicker">Customer feedback</span>
        <h1>
          Client <span>reviews</span>
        </h1>
        <p>
          Tell us how your cleaning went. Your experience helps other customers in Beirut choose a
          service.
        </p>
      </div>
      <Reviews />
    </Site>
  ),
});
