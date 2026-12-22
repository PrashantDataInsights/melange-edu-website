import { siteConfig } from "@/src/config/site";

export function buildWhatsAppLink(
  message: string = siteConfig.whatsappDefaultMessage,
  phoneNumber: string = siteConfig.whatsappNumber
) {

  const cleanNumber = phoneNumber.replace(/\D/g, "");
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
}

export function buildServiceMessage(serviceName: string) {
  return `Hello MELANGE EDU, I would like to discuss ${serviceName}. My academic level is __ and my deadline is __.`;
}
