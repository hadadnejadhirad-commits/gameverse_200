import type {Metadata} from "next";
import "./globals.css";
import "./enhancements.css";

const siteUrl = "https://hadadnejadhad-commits.github.io/gameverse_200/";

export const metadata: Metadata = {
  metadataBase: new URL("https://hadadnejadhirad-commits.github.io/gameverse_200/"),
  title: {
    default: "HIREX UNIVERSE | One Universe. Infinite Adventures.",
    template: "%s | HIREX UNIVERSE",
  },
  description:
    "Explore HIREX UNIVERSE: a bilingual collection of games, curated categories, favorites, and original playable adventures.",
  applicationName: "HIREX UNIVERSE",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "HIREX UNIVERSE",
    title: "HIREX UNIVERSE | One Universe. Infinite Adventures.",
    description:
      "Explore a growing universe of games, curated categories, favorites, and original playable adventures.",
    images: [{ url: "/images/hirex-universe-hero.svg", alt: "HIREX UNIVERSE" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "HIREX UNIVERSE | One Universe. Infinite Adventures.",
    description:
      "Explore a growing universe of games and original playable adventures.",
    images: ["/images/hirex-universe-hero.svg"],
  },
  icons: {
    icon: "/favicon.svg",
    apple: "/icons/hirex-app-icon.svg",
  },
  manifest: "/site.webmanifest",
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fa" dir="rtl">
      <body>{children}</body>
    </html>
  );
}
