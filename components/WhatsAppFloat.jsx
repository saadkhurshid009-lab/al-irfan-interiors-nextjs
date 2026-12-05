import { MessageCircle } from "lucide-react";
import { whatsapp } from "@/data/site";
export default function WhatsAppFloat(){return <a className="whatsapp-float" href={whatsapp} target="_blank" rel="noreferrer" aria-label="Chat with Al Irfan Interiors on WhatsApp"><MessageCircle size={21}/><span>Let’s talk</span></a>}
