"use client";

import { getWhatsAppUrl } from "@/data/site";

export default function WhatsAppLink({
  message,
  label = "general",
  className,
  ariaLabel,
  children,
}) {
  const href = getWhatsAppUrl(message);

  function handleClick() {
    if (typeof window !== "undefined" && typeof window.gtag === "function") {
      window.gtag("event", "whatsapp_enquiry", {
        event_category: "engagement",
        event_label: label,
      });
    }
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      aria-label={ariaLabel}
      onClick={handleClick}
    >
      {children}
    </a>
  );
}
