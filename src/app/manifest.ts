import type { MetadataRoute } from "next";

/** Lets phones install the shop to the home screen like an app. */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "نقشیران | فروشگاه تجهیزات نقشه‌برداری",
    short_name: "نقشیران",
    description: "فروشگاه تخصصی تجهیزات نقشه‌برداری در اصفهان",
    start_url: "/",
    display: "standalone",
    lang: "fa",
    dir: "rtl",
    background_color: "#0b1730",
    theme_color: "#0b1730",
    icons: [{ src: "/images/profile.png", sizes: "256x256", type: "image/png", purpose: "any" }],
  };
}
