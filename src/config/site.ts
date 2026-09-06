export type SiteStats = {
  studentsSupported: number | null;
};

export const siteStats: SiteStats = {
  studentsSupported: null,
};

export const siteConfig = {
  companyName: "MELANGE EDU",
  tagline: "Your Success Is Our Dream",
  siteUrl: "https://www.melangeedu.com",
  phoneDisplay: "+91 89688 83916",
  phoneRaw: "+918968883916",
  whatsappNumber: "918968883916",
  whatsappDefaultMessage:
    "Hello MELANGE EDU, I would like academic/research support. Please help me with my requirement.",
  address: {
    street: "D, 63, Shanti Path, near Manshapoon Mahadev Mandir",
    locality: "Sector 7, Jawahar Nagar",
    city: "Jaipur",
    region: "Rajasthan",
    postalCode: "302004",
    country: "India",
  },
  email: "melangeeducation@gmail.com",
  businessHours: "Consultations are coordinated through WhatsApp.",
  siteStats,
  socialLinks: {
    facebook: "",
    instagram: "",
    linkedin: "",
  },
} as const;

export const fullAddress = [
  siteConfig.address.street,
  siteConfig.address.locality,
  `${siteConfig.address.city}, ${siteConfig.address.region} ${siteConfig.address.postalCode}`,
  siteConfig.address.country,
].join(", ");

export const googleMapsSearchUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  fullAddress
)}`;
