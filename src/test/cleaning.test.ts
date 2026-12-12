import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { business, pageHead, services } from "@/lib/cleaning";
import { Route as Booking } from "@/routes/booking";
import { routeTree } from "@/routeTree.gen";
import { createRouter } from "@tanstack/react-router";
import { QueryClient } from "@tanstack/react-query";

describe("Public cleaning pages", () => {
  it("keeps the sitemap aligned with public routes", () => {
    const xml = readFileSync("public/sitemap.xml", "utf8");
    const locations = Array.from(xml.matchAll(/<loc>(.*?)<\/loc>/g), (match) => match[1]);
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    const paths = ["/", "/services", "/gallery", "/about", "/reviews", "/contact", "/booking"];
    expect(locations.sort()).toEqual(paths.map((path) => business.url + path).sort());
    for (const path of paths) {
      expect(router.matchRoutes(path).at(-1)?.routeId).toBe(path);
    }
  });
  it("keeps service names and photos available for the catalog and bookings", () => {
    const head = pageHead("/services", "Services", "Cleaning");
    const [company, page] = JSON.parse(head.scripts[0]!.children)["@graph"];
    expect(page.url).toBe(head.links[0]?.href);
    expect(company.hasOfferCatalog.itemListElement).toHaveLength(services.length);
    const validate = Booking.options.validateSearch;
    if (typeof validate !== "function") throw new Error("Missing booking service validator");
    for (const s of services) {
      expect(validate({ service: s.id })).toEqual({ service: s.id });
      expect(readFileSync("public/" + s.image + ".webp").length).toBeGreaterThan(0);
    }
    expect(validate({ service: "unknown" })).toEqual({});
  });
});
