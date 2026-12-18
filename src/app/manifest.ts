import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "CircleTake",
    short_name: "CircleTake",
    description: "Script to shot list to AI video takes. Circle the best take, export the cut.",
    start_url: "/",
    display: "standalone",
    background_color: "#2A2D33",
    theme_color: "#2A2D33",
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
      {
        src: "/icons/icon-maskable-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
