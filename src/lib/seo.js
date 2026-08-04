export const siteUrl = "https://marg-erp.vercel.app";
const siteName = "Marg ERP";
const defaultAuthor = "Marg ERP";
const defaultThemeColor = "#d91f2b";
export const defaultLocale = "en_IN";
export const businessEmail = "support@margerp.com";
export const businessPhone = "011-30969600";
export const businessLocation = {
  city: "Delhi",
  region: "Delhi",
  country: "IN",
};

export const serviceAreas = [
  "India",
  "Bengaluru",
  "United States",
  "United Kingdom",
  "Canada",
  "Australia",
  "Worldwide",
];

export const commonSeoFaqs = [
  {
    question: "What does Marg ERP provide?",
    answer:
      "Marg ERP provides GST billing, inventory management, accounting, e-invoicing, payment reconciliation and ERP software workflows for retail, distribution and manufacturing businesses.",
  },
  {
    question: "Does Marg ERP support GST billing?",
    answer:
      "Yes. Marg ERP supports GST invoices, e-way bills, e-invoicing, accounting reports and return-related workflows.",
  },
  {
    question: "Is Marg ERP suitable for small businesses?",
    answer:
      "Yes. Marg ERP is designed for small and medium businesses that need fast billing, stock control, customer accounts and simple business reports.",
  },
];

export const seoImages = {
  home: "/seo-preview.png",
  about: "/assets/images/about-us.png",
  discover: "/assets/images/coding.png",
  tech: "/assets/images/next.png",
  contact: "/assets/images/MargERPLogo.png",
  blogs: "/assets/images/dataShare.png",
  webDevelopment: "/assets/images/landing01.png",
  cloud: "/assets/images/aws.jpg",
  mobile: "/assets/images/mobile.png",
};

export const seoServices = [
  {
    name: "Custom Web Development",
    description:
      "SEO-friendly business websites, landing pages, and web applications built with modern frontend and backend technology.",
    path: "/discover",
    image: seoImages.webDevelopment,
    keywords: [
      "custom web development company",
      "business website development",
      "Next.js development services",
      "SEO friendly website design",
    ],
  },
  {
    name: "Mobile App Development",
    description:
      "iOS, Android, and cross-platform mobile app development with scalable APIs, analytics, and launch support.",
    path: "/discover",
    image: seoImages.mobile,
    keywords: [
      "mobile app development company",
      "iOS Android app development",
      "mobile app developers India",
    ],
  },
  {
    name: "Cloud and DevOps Services",
    description:
      "Cloud architecture, AWS deployment, DevOps automation, monitoring, and migration support for growing digital products.",
    path: "/discover",
    image: seoImages.cloud,
    keywords: [
      "cloud consulting services",
      "AWS application development",
      "DevOps services India",
      "cloud migration planning",
    ],
  },
  {
    name: "Custom Software Development",
    description:
      "Business software, dashboards, portals, and integrations designed around measurable workflows and long-term maintainability.",
    path: "/discover",
    image: seoImages.discover,
    keywords: [
      "custom software development company",
      "enterprise software development",
      "software development services India",
    ],
  },
];

function absoluteUrl(path = "/") {
  if (path.startsWith("http")) {
    return path;
  }

  return `${siteUrl}${path.startsWith("/") ? path : `/${path}`}`;
}

function normalizeKeywords(keywords = []) {
  if (Array.isArray(keywords)) {
    return keywords;
  }

  return keywords
    .split(",")
    .map((keyword) => keyword.trim())
    .filter(Boolean);
}

function imageTypeFromUrl(url) {
  if (url.endsWith(".jpg") || url.endsWith(".jpeg")) {
    return "image/jpeg";
  }

  if (url.endsWith(".webp")) {
    return "image/webp";
  }

  return "image/png";
}

const previewImage = {
  url: absoluteUrl(seoImages.home),
  width: 1200,
  height: 630,
  type: "image/png",
  alt: "Marg ERP billing, inventory and accounting software",
};

export function createSeoMetadata({
  title,
  description,
  path = "/",
  image = previewImage.url,
  imageAlt,
  keywords = [],
  robots = {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  author = defaultAuthor,
  themeColor = defaultThemeColor,
  alternates = {},
  type = "website",
  publishedTime,
  modifiedTime,
  authors,
}) {
  const url = path === "/" ? siteUrl : `${siteUrl}${path}`;
  const imageUrl = absoluteUrl(image);
  const imageMeta = {
    url: imageUrl,
    width: 1200,
    height: 630,
    type: imageTypeFromUrl(imageUrl),
    alt: imageAlt || title,
  };

  return {
    metadataBase: new URL(siteUrl),
    title,
    description,
    applicationName: siteName,
    referrer: "origin-when-cross-origin",
    keywords: normalizeKeywords(keywords),
    authors: [{ name: author }],
    creator: author,
    publisher: siteName,
    category: "business software",
    classification: "GST billing, accounting, inventory management, ERP software",
    robots,
    alternates: {
      canonical: url,
      languages: {
        "en-IN": url,
        "x-default": url,
      },
      ...alternates,
    },
    formatDetection: {
      email: false,
      address: false,
      telephone: false,
    },
    openGraph: {
      title,
      description,
      url,
      siteName,
      type,
      images: [imageMeta],
      ...(publishedTime ? { publishedTime } : {}),
      ...(modifiedTime ? { modifiedTime } : {}),
      ...(authors ? { authors } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [imageUrl],
      creator: "@margerp",
    },
    other: {
      "og:image:secure_url": imageUrl,
      "theme-color": themeColor,
    },
  };
}

export const defaultSeoImage = previewImage;
export { absoluteUrl, siteName };

export const pageSeo = {
  home: {
    title: "Marg ERP | GST Billing, Inventory & Accounting Software",
    description:
      "Marg ERP style homepage for GST billing, inventory management, accounting, e-invoicing, payment reconciliation and ERP software solutions.",
    path: "/",
    image: seoImages.home,
    imageAlt: "Marg ERP billing and accounting software preview",
    keywords: [
      "Marg ERP",
      "GST billing software",
      "accounting software India",
      "inventory management software",
      "ERP software for retail",
      "pharmacy billing software",
      "distribution software",
      "manufacturing ERP software",
    ],
  },
  about: {
    title: "About Marg ERP | Billing, Inventory and Accounting Software",
    description:
      "Learn about Marg ERP billing, inventory, accounting and GST software for retailers, distributors and manufacturers.",
    path: "/about",
    image: seoImages.about,
    imageAlt: "Marg ERP business software overview",
    keywords: [
      "about Marg ERP",
      "billing software company",
      "GST software India",
      "inventory software company",
      "accounting software India",
      "ERP software India",
    ],
  },
  discover: {
    title: "Marg ERP Solutions | Retail, Distribution and Manufacturing Software",
    description:
      "Explore Marg ERP solutions for retail billing, distribution management, manufacturing inventory, GST accounting and business automation.",
    path: "/discover",
    image: seoImages.discover,
    imageAlt: "Custom software and IT solution development",
    keywords: [
      "Marg ERP solutions",
      "retail billing software",
      "distribution management software",
      "manufacturing inventory software",
      "GST accounting software",
      "business automation software",
      "ERP for distributors",
      "ERP for manufacturers",
      "ERP for retailers",
    ],
  },
  tech: {
    title: "Marg ERP Features | Billing, Inventory, GST and Reports",
    description:
      "See Marg ERP features for billing, barcode inventory, GST filing, mobile apps, digital payments, reports and ERP-to-ERP ordering.",
    path: "/techwelove",
    image: seoImages.tech,
    imageAlt: "Next.js and modern development technology stack",
    keywords: [
      "Marg ERP features",
      "GST billing features",
      "barcode inventory software",
      "ERP reports",
      "e-invoicing software",
      "digital payment reconciliation",
      "mobile ERP app",
      "ERP to ERP ordering",
    ],
  },
  contact: {
    title: "Contact Marg ERP | Request Billing Software Demo",
    description:
      "Contact Marg ERP to request a demo for billing, inventory, GST, accounting and ERP software.",
    path: "/contact",
    image: seoImages.contact,
    imageAlt: "Contact Marg ERP for billing software demo",
    keywords: [
      "contact Marg ERP",
      "Marg ERP demo",
      "billing software demo",
      "GST software enquiry",
      "inventory software quote",
      "ERP software demo",
      "accounting software enquiry",
    ],
  },
  blogs: {
    title: "Marg ERP Blogs | Billing, GST, Inventory and ERP Insights",
    description:
      "Read practical Marg ERP articles about GST billing, inventory management, accounting, retail operations and ERP workflows.",
    path: "/blogs",
    image: seoImages.blogs,
    imageAlt: "Marg ERP business software blog insights",
    keywords: [
      "Marg ERP blog",
      "GST billing blog",
      "inventory management tips",
      "accounting software insights",
      "retail ERP articles",
      "distribution ERP tips",
    ],
  },
};
