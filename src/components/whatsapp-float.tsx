import { businessLinks } from "@/data/business";

export function WhatsAppFloat() {
  return (
    <a
      className="whatsapp-float"
      href={businessLinks.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Hablar con Store Cabrera por WhatsApp (abre una pestaña nueva)"
    >
      <svg
        viewBox="0 0 32 32"
        width="29"
        height="29"
        aria-hidden="true"
        fill="none"
      >
        <path
          d="M27.5 15.5A11.5 11.5 0 0 1 10.2 25.4L4 27l1.7-6A11.5 11.5 0 1 1 27.5 15.5Z"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path
          d="m11 9 2 4-1.5 1.5c1 2.2 2.6 3.8 4.8 4.8L18 18l4 2c-.3 2-1.6 3-3.5 2.4-4.8-1.3-8.6-5.1-10-10-.5-1.8.5-3.2 2.5-3.4Z"
          fill="currentColor"
        />
      </svg>
    </a>
  );
}
