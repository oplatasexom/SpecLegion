import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "СпецЛегион — спецодежда, спецобувь и средства защиты",
    short_name: "СпецЛегион",
    description:
      "Спецодежда, спецобувь, средства индивидуальной защиты, пожарное оборудование и инструмент.",
    start_url: "/",
    display: "browser",
    lang: "ru",
    background_color: "#f4f6f9",
    theme_color: "#264065",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }],
  };
}
