import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Heron Coffee",
    short_name: "Heron",
    description:
      "Heron is a small coffee shop. Small-batch beans, roasted on Tuesdays, served all week on Linden Street.",
    start_url: "/heron-coffee/",
    display: "standalone",
    background_color: "#f2f5ef",
    theme_color: "#f2f5ef",
    icons: [
      {
        src: "/heron-coffee/icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/heron-coffee/icon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
      {
        src: "/heron-coffee/icon-512-maskable.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
