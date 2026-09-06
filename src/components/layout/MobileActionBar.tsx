"use client";

import { MessageCircle, Phone } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { siteConfig } from "@/src/config/site";
import { buildWhatsAppLink } from "@/src/lib/whatsapp";

export function MobileActionBar() {
  const pathname = usePathname();
  const hiddenOnContactPage = pathname === "/contact";
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (hiddenOnContactPage) return;

    function onScroll() {
      setVisible(window.scrollY > 420);
    }

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [hiddenOnContactPage]);

  if (hiddenOnContactPage) return null;

  return (
    <div
      aria-label="Quick contact actions"
      className={`mobile-action-bar ${visible ? "mobile-action-bar-visible" : ""}`}
    >
      <a href={`tel:${siteConfig.phoneRaw}`}>
        <Phone aria-hidden="true" size={18} />
        Call
      </a>
      <a href={buildWhatsAppLink()} target="_blank" rel="noreferrer">
        <MessageCircle aria-hidden="true" size={18} />
        WhatsApp
      </a>
    </div>
  );
}
