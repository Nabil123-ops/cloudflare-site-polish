import { siteOrigin } from "./site-url";

export const business = {
  url: siteOrigin,
  phone: "+96176633225",
  displayPhone: "+961 76 633 225",
  area: "Ein el Ramaneh, Beirut",
  hours: "Mon–Sat, 9 am–5 pm",
  whatsapp:
    "https://wa.me/96176633225?text=Hello%20Nada%20Clear%20Pro%2C%20I%20would%20like%20a%20cleaning%20quote.",
  instagram: "https://www.instagram.com/nada.clearpro/",
  facebook: "https://www.facebook.com/share/179mBmZH8i/",
};

export const services = [
  {
    id: "home-cleaning",
    title: "Home deep cleaning",
    image: "cleaning-service-hero",
    alt: "Bright living room with a freshly cleaned sofa and table",
    description:
      "From kitchen worktops to bathroom tiles, plan a thorough clean of your apartment or house before a move or a fresh start.",
    quoteTip:
      "For a move, include the number of bedrooms and bathrooms. Tell us if the cupboards will be empty and whether you need the interiors cleaned before you unpack.",
    details: ["Kitchens & bathrooms", "Floors & surfaces", "Move-in & move-out cleaning"],
  },
  {
    id: "furniture-cleaning",
    title: "Sofa & furniture cleaning",
    image: "pristine-cleaned-sofa",
    alt: "Close-up of clean woven sofa cushions",
    description:
      "We check the upholstery first, then treat marks and lift dirt from seats, armrests and seams using a method suited to the material.",
    quoteTip:
      "Count each seat, including the long section of a corner sofa. Mention any loose cushions or matching chairs you want included in the estimate.",
    details: ["Sofas & armchairs", "Fabric & leather care", "Odor treatment"],
  },
  {
    id: "glass-window-cleaning",
    title: "Glass & window cleaning",
    image: "spotless-windows",
    alt: "Clean windows overlooking trees",
    description:
      "Clear away dust, fingerprints and water marks on windows and glass doors. Include the frames and tracks for a complete finish.",
    quoteTip:
      "For a balcony in Beirut, tell us how many panels open and which are fixed. A photo from inside helps us assess which surfaces we can reach.",
    details: ["Window panes", "Frames & tracks", "Sliding glass doors"],
  },
  {
    id: "office-cleaning",
    title: "Office cleaning",
    image: "beirut-office-cleaning-team",
    alt: "Cleaning team at work in a sunlit office",
    description:
      "Arrange a visit around your working hours. Tell us how many desks and shared areas you have, and which spaces need extra care.",
    details: ["Workstations", "Common areas", "Flexible scheduling"],
  },
  {
    id: "mattress-cleaning",
    title: "Mattress cleaning",
    image: "clean-fresh-mattress",
    alt: "Fresh white quilted mattress",
    description:
      "Deep cleaning helps lift dust and odors from the mattress surface. Tell us the size of the bed and any stains you want us to assess.",
    details: ["Dust removal", "Stain treatment", "Odor treatment"],
  },
  {
    id: "stain-removal",
    title: "Stain removal",
    image: "stained-dining-chair-before",
    alt: "Upholstered dining chair with marks to be treated",
    description:
      "Coffee on a chair or ink on a rug? Share a photo and the age of the stain so we can assess the fabric and explain what to expect.",
    details: ["Dining chairs", "Carpets & rugs", "Spot treatment"],
  },
];

export function pageHead(path: string, title: string, description: string, photo = "countertop") {
  const url = business.url + path;
  const image = business.url + "/" + photo + ".webp";
  const company = {
    "@type": "LocalBusiness",
    "@id": business.url + "/#company",
    name: "Nada Clear Pro",
    url: business.url,
    image: business.url + "/countertop.webp",
    telephone: business.phone,
    foundingDate: "2024",
    openingHours: "Mo-Sa 09:00-17:00",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Ein el Ramaneh",
      addressLocality: "Beirut",
      addressCountry: "LB",
    },
    areaServed: {
      "@type": "City",
      name: "Beirut",
      containedInPlace: { "@type": "Country", name: "Lebanon" },
    },
    sameAs: [business.instagram, business.facebook],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Cleaning services",
      itemListElement: services.map((s) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: s.title, url: business.url + "/services#" + s.id },
      })),
    },
  };
  const page = {
    "@type": path === "/about" ? "AboutPage" : path === "/contact" ? "ContactPage" : "WebPage",
    "@id": url + "#page",
    url,
    name: title,
    description,
    inLanguage: "en",
    about: { "@id": company["@id"] },
  };
  return {
    links: [{ rel: "canonical", href: url }],
    meta: [
      { title },
      { name: "description", content: description },
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { property: "og:site_name", content: company.name },
      { property: "og:type", content: "website" },
      { property: "og:url", content: url },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:image", content: image },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: image },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({ "@context": "https://schema.org", "@graph": [company, page] }),
      },
    ],
  };
}
