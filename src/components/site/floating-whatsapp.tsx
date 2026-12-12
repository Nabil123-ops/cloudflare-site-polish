import { business } from "@/lib/cleaning";

export default function FloatingWhatsApp() {
  return (
    <a
      className="chat"
      href={business.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Nada Clear Pro on WhatsApp"
    >
      <svg width="31" height="31" viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <path
          d="M5.4 22.4a12.5 12.5 0 1 1 4.6 4.5L3.5 29Z"
          stroke="currentColor"
          strokeWidth="2.3"
          strokeLinejoin="round"
        />
        <path
          fill="currentColor"
          d="M11 9c-1 0-2.2 2.1-2.2 3.4 0 4 6.1 10.3 11.2 10.3 2 0 3.2-1.6 3.2-3.2 0-.6-3.5-2.3-4-2.1-.4.2-1.4 1.9-1.9 1.7-2.1-.8-4.2-2.8-4.8-4.3-.3-.6 1.7-1.6 1.5-2.3l-1.4-3.2C12.4 9 11.6 9 11 9Z"
        />
      </svg>
    </a>
  );
}
