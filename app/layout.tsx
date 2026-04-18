import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import SmoothScroll from "@/components/layout/SmoothScroll";
import AnchorHandler from "@/components/layout/AnchorHandler";
import ScrollProgress from "@/components/ui/ScrollProgress";
import RootProviders from "@/components/ui/RootProviders"; // ← correct path

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "Pitara Filmz — Video Production Studio",
  description:
    "Pitara Filmz is a full-service video production studio based in M.P, India. We craft commercials, corporate films, documentaries, and music videos that move people.",
  keywords: [
    "video production",
    "film studio",
    "M.P",
    "commercial films",
    "music videos",
    "documentary",
    "corporate films",
    "Pitara Filmz",
  ],
  authors: [{ name: "Pitara Filmz" }],
  creator: "Pitara Filmz",
  openGraph: {
    title: "Pitara Filmz — Video Production Studio",
    description:
      "A full-service video production studio crafting cinematic stories from M.P, India.",
    url: "https://pitarafilmz.com",
    siteName: "Pitara Filmz",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Pitara Filmz — Video Production Studio",
    description:
      "A full-service video production studio crafting cinematic stories from M.P, India.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={poppins.className}>
      <body>
        <RootProviders>
          <SmoothScroll>
            <AnchorHandler />
            <ScrollProgress />
            <Navbar />
            <main>{children}</main>
            <Footer />
          </SmoothScroll>
        </RootProviders>
      </body>
    </html>
  );
}