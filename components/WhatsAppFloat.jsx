import { MessageCircle } from "lucide-react";
import WhatsAppLink from "@/components/WhatsAppLink";

export default function WhatsAppFloat() {
  return (
    <WhatsAppLink
      className="whatsapp-float"
      label="floating-button"
      ariaLabel="Chat with Al Irfan Interiors on WhatsApp"
      message="Hello Al Irfan Interiors, I would like to enquire about your interior furnishing options and pricing."
    >
      <MessageCircle size={20} aria-hidden="true" />
      <span>WhatsApp Us</span>
    </WhatsAppLink>
  );
}
