import { createFileRoute } from "@tanstack/react-router";
import { RequestPage } from "@/components/site/request";
import { pageHead, services } from "@/lib/cleaning";
export const Route = createFileRoute("/booking")({
  validateSearch: (search: Record<string, unknown>): { service?: string } => {
    const selected = services.find((s) => s.id === search["service"]);
    return selected ? { service: selected.id } : {};
  },
  head: () =>
    pageHead(
      "/booking",
      "Book a Cleaning in Beirut, Lebanon | Nada Clear Pro",
      "Request a cleaning appointment in Beirut. Choose a service and preferred time, add a photo if needed and let Nada Clear Pro confirm your visit.",
    ),
  component: Booking,
});
function Booking() {
  const { service } = Route.useSearch();
  return <RequestPage booking initial={service ?? ""} />;
}
