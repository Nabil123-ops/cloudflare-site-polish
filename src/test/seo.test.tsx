import { readFileSync } from "node:fs";
import { QueryClient } from "@tanstack/react-query";
import { createMemoryHistory, createRouter, RouterContextProvider } from "@tanstack/react-router";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import HomePageClient from "@/components/site/HomePageClient";
import { routeTree } from "@/routeTree.gen";
import { pageHead } from "@/lib/cleaning";
import { pageRedirect, siteOrigin } from "@/lib/site-url";

describe("Canonical site address", () => {
  it.each([
    ["https://www.nadaclear.pro/", "/"],
    [
      "http://www.nadaclear.pro/booking?service=stain-removal&utm_source=ig",
      "/booking?service=stain-removal&utm_source=ig",
    ],
    ["http://nadaclear.pro/gallery", "/gallery"],
    ["https://www.nadaclear.pro/cleaning-company-beirut/?source=test", "/?source=test"],
    ["https://nadaclear.pro/cleaning-company-beirut", "/"],
  ])("permanently redirects %s in one hop", (from, to) => {
    for (const method of ["GET", "HEAD"]) {
      const result = pageRedirect(new Request(from, { method }));
      expect(result?.status).toBe(301);
      expect(result?.headers.get("location")).toBe(siteOrigin + to);
      expect(pageRedirect(new Request(siteOrigin + to, { method }))).toBeUndefined();
    }
  });
  it("leaves previews and form submissions untouched", () => {
    expect(pageRedirect(new Request("https://preview.example/contact"))).toBeUndefined();
    expect(
      pageRedirect(new Request("https://www.nadaclear.pro/booking", { method: "POST" })),
    ).toBeUndefined();
  });
  it("uses the same site origin for search, social and discovery links", () => {
    expect(siteOrigin).toBe("https://nadaclear.pro");
    const head = pageHead("/", "Cleaning", "Beirut");
    expect(head.links[0]?.href).toBe(siteOrigin + "/");
    expect(head.meta.find((item) => item.property === "og:url")?.content).toBe(siteOrigin + "/");
    expect(readFileSync("public/robots.txt", "utf8")).toContain(
      "Sitemap: " + siteOrigin + "/sitemap.xml",
    );
    const icon = readFileSync("public/apple-touch-icon.png");
    expect([icon.readUInt32BE(16), icon.readUInt32BE(20)]).toEqual([180, 180]);
  });
});

it("renders useful home page content, labels and descriptive links before hydration", async () => {
  const router = createRouter({
    routeTree,
    history: createMemoryHistory({ initialEntries: ["/"] }),
    context: { queryClient: new QueryClient() },
  });
  await router.load();
  const html = renderToStaticMarkup(
    <RouterContextProvider router={router}>
      <HomePageClient />
    </RouterContextProvider>,
  );
  const doc = new DOMParser().parseFromString(html, "text/html");
  expect(doc.querySelectorAll("h1")).toHaveLength(1);
  const intro = doc.querySelector("h1")!.textContent!.toLowerCase();
  const paragraphs = Array.from(doc.querySelectorAll("main p"), (p) => p.textContent)
    .join(" ")
    .toLowerCase();
  expect(paragraphs).toContain(intro);
  expect(doc.querySelectorAll("b,strong").length).toBeLessThanOrEqual(6);
  expect(doc.images.length).toBeGreaterThan(0);
  for (const image of doc.images) expect(image.alt.trim().length).toBeGreaterThan(8);
  const labels = Array.from(doc.querySelectorAll('a[href^="/"]'), (a) =>
    a.textContent!.trim().toLowerCase(),
  );
  expect(new Set(labels).size).toBe(labels.length);
});
