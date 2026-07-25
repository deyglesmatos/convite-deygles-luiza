import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Chá de Casa Nova — Deygles & Luiza",
    short_name: "Deygles & Luiza",
    description:
      "Convite para o Chá de Casa Nova de Deygles e Luiza em 01 de novembro de 2026.",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#fafbf8",
    theme_color: "#7d9b68",
    orientation: "portrait-primary",
    lang: "pt-BR",
    icons: [
      {
        src: "/icons/icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icons/icon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
      {
        src: "/icons/maskable-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
