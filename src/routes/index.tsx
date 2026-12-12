import { createFileRoute } from "@tanstack/react-router";
import HomePageClient from "@/components/site/HomePageClient";
import { pageHead } from "@/lib/cleaning";

export const Route = createFileRoute("/")({
  head: () =>
    pageHead(
      "/",
      "Cleaning Company in Beirut, Lebanon | Nada Clear Pro",
      "Book professional home, office, sofa, mattress and window cleaning in Beirut, Lebanon. Contact Nada Clear Pro in Ein el Ramaneh for a free quote.",
    ),
  component: HomePageClient,
});
