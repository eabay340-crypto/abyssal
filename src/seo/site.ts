/** Site SEO sabitleri — VITE_SITE_URL ile override edilebilir */
export const SITE_URL = (
  import.meta.env.VITE_SITE_URL || "https://abyssal.studio"
).replace(/\/$/, "");

export const SITE_NAME = "Abyssal";
export const SITE_LOCALE = "tr_TR";
export const OG_IMAGE = `${SITE_URL}/og-image.jpg`;
export const TWITTER_HANDLE = "@abyssalstudio";

export const DEFAULT_SEO = {
  title: "Abyssal | İstanbul Web Tasarım Ajansı & Marka UI",
  description:
    "Abyssal; İstanbul merkezli web tasarım ajansı. Marka kimliği, web deneyimi ve dijital ürün tasarımıyla derin, akılda kalan arayüzler craft ve tempo ile üretir.",
  path: "/",
  type: "website" as const,
};

export const ADMIN_SEO = {
  title: "Admin | Abyssal",
  description: "Abyssal form gelen kutusu. Bu sayfa arama motorlarına kapalıdır.",
  path: "/admin",
  type: "website" as const,
  noindex: true,
};

export const AGENCY = {
  name: "Abyssal",
  legalName: "Abyssal Web Tasarım Ajansı",
  description: DEFAULT_SEO.description,
  email: "hello@abyssal.studio",
  telephone: "+90-212-000-00-00",
  url: SITE_URL,
  logo: `${SITE_URL}/favicon.svg`,
  image: OG_IMAGE,
  address: {
    streetAddress: "Karaköy",
    addressLocality: "İstanbul",
    addressRegion: "İstanbul",
    postalCode: "34425",
    addressCountry: "TR",
  },
  geo: {
    latitude: 41.0255,
    longitude: 28.9744,
  },
  openingHours: ["Mo-Fr 10:00-19:00"],
  sameAs: [
    "https://www.instagram.com/abyssal.studio",
    "https://www.linkedin.com/company/abyssal-studio",
    "https://dribbble.com/abyssal",
  ],
  priceRange: "$$",
  areaServed: "TR",
};

export const SERVICES_SCHEMA = [
  {
    name: "Marka kimliği",
    description:
      "İsim, tipografi ve görsel dil — markanın derinliğini ilk bakışta hissettiren sistemler.",
  },
  {
    name: "Web deneyimi",
    description:
      "Hızlı, etkileyici ve hikâye odaklı web siteleri. Her ekran bir niyetle yer alır.",
  },
  {
    name: "Dijital ürün",
    description:
      "Arayüz ve etkileşim tasarımıyla ürününüzü net, akılda kalır hale getiririz.",
  },
] as const;
