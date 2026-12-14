import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://hulkfit.in"),
  title: "Hulk Fit: The Best Workout in the World",
  description:
    "Hulk Fit is a high-energy fitness studio in Kottakkal, Kerala. Run, lift and train with expert coaches. Book your first class today.",
  keywords: ["Hulk Fit", "gym Kottakkal", "fitness classes", "workout", "strength training"],
  manifest: "/site.webmanifest",
  icons: {
    // Browser tab favicon
    icon: [
      { url: "/favicon.ico",        sizes: "any",        type: "image/x-icon" },
      { url: "/favicon-16x16.png",  sizes: "16x16",      type: "image/png" },
      { url: "/favicon-32x32.png",  sizes: "32x32",      type: "image/png" },
      { url: "/favicon-48x48.png",  sizes: "48x48",      type: "image/png" },
    ],
    // iOS home-screen icon
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
    // Android / PWA
    other: [
      { rel: "icon", url: "/android-chrome-192x192.png", sizes: "192x192", type: "image/png" },
      { rel: "icon", url: "/android-chrome-512x512.png", sizes: "512x512", type: "image/png" },
    ],
  },
  openGraph: {
    title: "Hulk Fit: The Best Workout in the World",
    description:
      "One studio in Kottakkal, Kerala. Book your first class at Hulk Fit.",
    siteName: "Hulk Fit",
    images: [{ url: "/android-chrome-512x512.png", width: 512, height: 512 }],
  },
  twitter: {
    card: "summary",
    title: "Hulk Fit",
    description: "High-energy fitness studio in Kottakkal, Kerala.",
    images: ["/android-chrome-512x512.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        {/* theme-color for mobile browser chrome */}
        <meta name="theme-color" content="#65C900" />
        {/* msapplication tile for Windows pinned sites */}
        <meta name="msapplication-TileColor" content="#65C900" />
        <meta name="msapplication-TileImage" content="/android-chrome-192x192.png" />
      </head>
      <body>{children}</body>
    </html>
  );
}
