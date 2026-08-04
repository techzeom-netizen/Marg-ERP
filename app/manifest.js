import { siteUrl } from "../src/lib/seo";

export default function manifest() {
  return {
    name: "Marg ERP",
    short_name: "Marg ERP",
    description:
      "GST billing, inventory management, accounting and ERP software for growing businesses.",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#d91f2b",
    icons: [
      {
        src: `${siteUrl}/assets/images/MargERPLogo.png`,
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: `${siteUrl}/assets/images/MargERPLogo.png`,
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
