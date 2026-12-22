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
  phoneDisplay: "9571110016",
  phoneRaw: "+91 9571110016",
  whatsappNumber: "+91 9571110016",
  phones: [
    { display: "+91 89688 83916", raw: "+918968883916", whatsapp: "918968883916" },
    { display: "+91 95711 10016", raw: "+919571110016", whatsapp: "919571110016" },
     { display: "+91 95880 58502", raw: "+919588058502", whatsapp: "919588058502" },
    { display: "+91 95295 55543", raw: "+919529555543", whatsapp: "919529555543" },  
  ],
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
