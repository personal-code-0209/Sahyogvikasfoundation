import { MessageCircle, Phone } from "lucide-react";

export default function SocialDock() {
  return (
    <a
      aria-describedby="whatsapp-tooltip"
      aria-label="Chat with us on WhatsApp"
      className="whatsapp-float"
      href="https://wa.me/918368739942"
      rel="noopener noreferrer"
      target="_blank"
    >
      <span aria-hidden="true" className="whatsapp-mark">
        <MessageCircle className="whatsapp-bubble" size={34} strokeWidth={2.2} />
        <Phone className="whatsapp-phone" size={15} strokeWidth={2.8} />
      </span>
      <span className="whatsapp-tooltip" id="whatsapp-tooltip" role="tooltip">
        Chat with us on WhatsApp
      </span>
    </a>
  );
}
