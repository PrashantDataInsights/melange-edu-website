import { siteConfig } from "@/src/config/site";

export function buildWhatsAppLink(message: string = siteConfig.whatsappDefaultMessage) {
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function buildServiceMessage(serviceName: string) {
  return `Hello MELANGE EDU, I would like to discuss ${serviceName}. My academic level is ___ and my deadline is ___.`;
}
