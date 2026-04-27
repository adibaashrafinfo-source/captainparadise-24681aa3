import { MessageCircle } from "lucide-react";

const WHATSAPP_NUMBER = "8801710233197";
const DEFAULT_MESSAGE = "আসসালামু আলাইকুম! আমি Captain Paradise সম্পর্কে জানতে চাই।";

const WhatsAppFloat = () => {
  const href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(DEFAULT_MESSAGE)}`;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-6 right-6 z-50 group"
    >
      <span className="absolute inset-0 rounded-full bg-[#25D366] opacity-60 animate-ping" />
      <span className="relative flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-2xl shadow-[#25D366]/40 transition-transform hover:scale-110">
        <MessageCircle className="h-7 w-7" fill="currentColor" />
      </span>
      <span className="absolute right-16 top-1/2 -translate-y-1/2 whitespace-nowrap rounded-lg bg-foreground px-3 py-1.5 text-xs font-semibold text-background opacity-0 shadow-lg transition-opacity group-hover:opacity-100 hidden md:block">
        WhatsApp চ্যাট করুন
      </span>
    </a>
  );
};

export default WhatsAppFloat;
