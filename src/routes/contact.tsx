import { createFileRoute } from "@tanstack/react-router";
import { RequestPage } from "@/components/site/request";
import { pageHead } from "@/lib/cleaning";
export const Route = createFileRoute("/contact")({
  head: () =>
    pageHead(
      "/contact",
      "Get a Free Cleaning Quote in Beirut | Nada Clear Pro",
      "Call or WhatsApp +961 76 633 225 or request a free cleaning quote. Our team in Ein el Ramaneh, Beirut, answers Monday to Saturday, 9 am to 5 pm.",
    ),
  component: () => <RequestPage />,
});
