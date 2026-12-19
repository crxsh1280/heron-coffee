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
        src: "/heron-coffee/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "any",
      },
    ],
  };
}
