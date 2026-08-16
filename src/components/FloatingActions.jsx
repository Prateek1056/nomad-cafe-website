import { Phone, CalendarCheck, MessageCircle } from "lucide-react";
import { business } from "../data/cafeData";

export default function FloatingActions() {
  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 border-t border-ink-line bg-ink/95 backdrop-blur-sm pb-[max(env(safe-area-inset-bottom),0px)]">
      <div
        className={`grid ${
          business.whatsappVerified ? "grid-cols-3" : "grid-cols-2"
        } divide-x divide-ink-line`}
      >
        <a
          href={`tel:${business.phoneTel}`}
          className="flex items-center justify-center gap-2 py-3.5 font-body text-sm font-medium text-cream/85 active:text-gold"
        >
          <Phone size={16} />
          Call
        </a>

        {business.whatsappVerified && (
          <a
            href={`https://wa.me/${business.phoneTel.replace("+", "")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 py-3.5 font-body text-sm font-medium text-cream/85 active:text-gold"
          >
            <MessageCircle size={16} />
            WhatsApp
          </a>
        )}

        <a
          href={business.links.reservation}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 py-3.5 font-body text-sm font-semibold text-gold active:text-gold-soft"
        >
          <CalendarCheck size={16} />
          Reserve
        </a>
      </div>
    </div>
  );
}
