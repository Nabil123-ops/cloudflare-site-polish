import { useRef, useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, X, Phone, ArrowUpRight, Instagram, Facebook, MessageCircle } from "lucide-react";
import { business } from "@/lib/cleaning";
import FloatingWhatsApp from "./floating-whatsapp";

const pages = [
  ["/", "Home"],
  ["/services", "Services"],
  ["/about", "About us"],
  ["/gallery", "Gallery"],
  ["/reviews", "Reviews"],
  ["/contact", "Contact"],
] as const;

const footerPages = [
  ["/services", "Cleaning options"],
  ["/about", "Our company"],
  ["/gallery", "Before and after"],
  ["/reviews", "Leave a review"],
  ["/contact", "Contact our team"],
] as const;

function Wordmark() {
  return (
    <span className="brand">
      <span>
        <span className="brand-name">Nada</span> Clear Pro
      </span>
    </span>
  );
}
export function Socials() {
  return (
    <div className="socials">
      <a href={business.instagram} aria-label="Instagram">
        <Instagram size={19} />
      </a>
      <a href={business.facebook} aria-label="Facebook">
        <Facebook size={19} />
      </a>
    </div>
  );
}
export default function Navigation() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  return (
    <header
      className="mast"
      onKeyDown={(e) => {
        if (open && e.key === "Escape") {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <div className="wrap nav-row">
        <Link to="/" aria-label="Nada Clear Pro home">
          <Wordmark />
        </Link>
        <div className="nav-actions">
          <a
            className="call"
            href={"tel:" + business.phone}
            aria-label={"Call " + business.displayPhone}
          >
            <Phone size={17} />
            <span>{business.displayPhone}</span>
          </a>
          <Link to="/booking" className="action">
            Book now <ArrowUpRight />
          </Link>
          <button
            className="menu-btn"
            ref={toggle}
            aria-controls="main-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
        <nav id="main-nav" className={open ? "expanded" : ""} aria-label="Main">
          {pages.map(([to, name]) => (
            <Link key={to} to={to} activeOptions={{ exact: true }} onClick={() => setOpen(false)}>
              {name}
            </Link>
          ))}
          <a className="mobile-call" href={"tel:" + business.phone}>
            <Phone size={18} /> {business.displayPhone}
          </a>
          <a href={business.whatsapp} className="mobile-wa">
            <MessageCircle size={18} /> WhatsApp
          </a>
        </nav>
      </div>
    </header>
  );
}

export function Site({ children }: { children: ReactNode }) {
  return (
    <div className="site">
      <a href="#main" className="skip">
        Skip to content
      </a>
      <Navigation />
      <main id="main">{children}</main>
      <footer>
        <div className="wrap foot-grid">
          <div>
            <Wordmark />
            <p>Professional cleaning for homes and offices in Beirut, Lebanon.</p>
            <Socials />
          </div>
          <nav aria-label="Footer">
            <span className="footer-title">Explore</span>
            {footerPages.map(([to, name]) => (
              <Link key={to} to={to}>
                {name}
              </Link>
            ))}
          </nav>
          <div>
            <span className="footer-title">Get in touch</span>
            <a href={"tel:" + business.phone}>{business.displayPhone}</a>
            <a href={business.whatsapp}>WhatsApp</a>
            <span>{business.area}</span>
            <span>{business.hours}</span>
          </div>
          <div>
            <Link className="action" to="/booking">
              Book a cleaning <ArrowUpRight />
            </Link>
            <Link to="/contact">Request a free quote</Link>
          </div>
        </div>
        <div className="wrap foot-end">
          © {new Date().getFullYear()} Nada Clear Pro<Link to="/admin">Admin</Link>
        </div>
      </footer>
      <FloatingWhatsApp />
    </div>
  );
}
