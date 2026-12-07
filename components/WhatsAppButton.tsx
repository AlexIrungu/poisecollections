import { whatsappLink } from "@/lib/site";
import { ChatIcon } from "./icons";

export default function WhatsAppButton({
  message,
  label = "Ask on WhatsApp",
  className = "",
}: {
  message?: string;
  label?: string;
  className?: string;
}) {
  return (
    <a
      href={whatsappLink(message)}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2 rounded-full border border-ink/15 px-6 py-3 font-medium transition-colors hover:border-ink ${className}`}
    >
      <ChatIcon />
      {label}
    </a>
  );
}

export function FloatingWhatsApp() {
  return (
    <a
      href={whatsappLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed right-4 bottom-4 z-50 flex size-14 items-center justify-center rounded-full bg-[#1f7a44] text-white shadow-lg transition-transform hover:scale-105 md:right-6 md:bottom-6"
    >
      <ChatIcon className="size-6" />
    </a>
  );
}
