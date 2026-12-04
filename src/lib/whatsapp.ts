import { site } from "@/config/site";
import { digitsOnly } from "@/lib/utils";

export function createWhatsAppUrl(message: string) {
  const number = digitsOnly(site.contact.whatsapp);
  if (!number) return null;
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}
