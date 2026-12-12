// The published origin is shared by page metadata and server-side redirects.
export const siteOrigin = "https://nadaclear.pro";

export function pageRedirect(request: Request): Response | undefined {
  if (request.method !== "GET" && request.method !== "HEAD") return;

  const url = new URL(request.url);
  const primary = new URL(siteOrigin);
  const productionHost =
    url.hostname === primary.hostname || url.hostname === "www." + primary.hostname;

  // Keep previews and local development on their own hosts. Redirect the obsolete
  // sitemap entry in the same hop, preserving campaign and service parameters.
  const previous = url.href;
  if (productionHost && url.origin !== primary.origin) {
    url.protocol = primary.protocol;
    url.host = primary.host;
    url.port = "";
  }
  if (url.pathname === "/cleaning-company-beirut" || url.pathname === "/cleaning-company-beirut/") {
    url.pathname = "/";
  }

  return url.href !== previous ? Response.redirect(url, 301) : undefined;
}
