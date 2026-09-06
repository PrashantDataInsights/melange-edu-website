import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import { MelangeAssistant } from "@/src/components/chatbot/MelangeAssistant";
import { Header } from "@/src/components/layout/Header";
import { Footer } from "@/src/components/layout/Footer";
import { JsonLd } from "@/src/components/ui/JsonLd";
import { ScrollReveal } from "@/src/components/ui/ScrollReveal";
import { siteConfig } from "@/src/config/site";
import { organizationSchema, websiteSchema } from "@/src/lib/schema";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-playfair",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: "MELANGE EDU | Academic & Research Support",
    template: "%s | MELANGE EDU",
  },
  description:
    "Personalized academic mentoring, research guidance, data-analysis support, editing and publication assistance from MELANGE EDU.",
  icons: {
    icon: [{ url: "/logo.jpeg", type: "image/jpeg" }],
    apple: [{ url: "/logo.jpeg", type: "image/jpeg" }],
  },
  openGraph: {
    title: "MELANGE EDU | Academic & Research Support",
    description:
      "Research-focused guidance for coursework, dissertations, thesis work, publication, editing and analysis.",
    url: siteConfig.siteUrl,
    siteName: siteConfig.companyName,
    images: [{ url: "/hero-academic-world.png", width: 1536, height: 1024, alt: "Floating academic research objects in MELANGE EDU brand colors" }],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "MELANGE EDU | Academic & Research Support",
    description:
      "Academic mentoring, research guidance, editing, data-analysis and publication support.",
    images: ["/hero-academic-world.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${inter.variable} ${playfair.variable}`}>
      <body>
        <JsonLd data={[organizationSchema(), websiteSchema()]} />
        <ScrollReveal />
        <Header />
        <main id="main-content">{children}</main>
        <Footer />
        <MelangeAssistant />
      </body>
    </html>
  );
}
