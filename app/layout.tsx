import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  metadataBase: new URL("https://aureoo.com.ng"),
  title: {
    default: "Aureoo — Crafting Digital Experiences & Visuals",
    template: "%s | Aureoo",
  },
  description:
    "A multi-disciplinary studio specializing in high-performance Web Development, Photography, and Video Editing.",
  openGraph: {
    type: "website",
    locale: "en_NG",
    url: "https://aureoo.com.ng",
    siteName: "Aureoo",
    title: "Aureoo — Crafting Digital Experiences & Visuals",
    description:
      "A multi-disciplinary studio specializing in high-performance Web Development, Photography, and Video Editing.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Aureoo — Web Development, Photography & Video Editing",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Aureoo — Crafting Digital Experiences & Visuals",
    description:
      "A multi-disciplinary studio specializing in high-performance Web Development, Photography, and Video Editing.",
    images: ["/og-image.png"],
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },
  manifest: "/site.webmanifest",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-brand-black text-brand-white antialiased">
        {/* We will insert <Navbar /> here in the next step */}
        <Navbar></Navbar>
        <main className="min-h-screen">{children}</main>
        <Footer></Footer>
        {/* We will insert <Footer /> here later */}
      </body>
    </html>
  );
}
