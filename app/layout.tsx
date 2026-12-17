import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Baetul Fadla - Designer & Web Developer",
  description:
    "Portfolio Baetul Fadla: UI/UX design, web development, and selected visual projects.",
  keywords: [
    "Baetul Fadla",
    "Creative Technologist",
    "Full-Stack Frontend Engineer",
    "Design Engineer",
    "Next.js 15",
    "React 19",
    "Tailwind CSS",
    "Framer Motion",
    "Tactile UI",
    "Web Audio API",
    "WebGL",
  ],
  authors: [{ name: "Baetul Fadla", url: "https://baetul.dev" }],
  creator: "Baetul Fadla",
  openGraph: {
    title: "Baetul Fadla - Portfolio",
    description:
      "Selected work in UI/UX design, web development, and visual communication.",
    url: "https://baetul.dev",
    siteName: "Baetul Fadla Portfolio",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Baetul Fadla — Designer & Web Developer",
    description:
      "Baetul Fadla's portfolio featuring UI/UX design, web development, and visual work.",
    creator: "@baetulfadla",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;700;800&family=Outfit:wght@500;600;700;800&family=Sora:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-[#0B0B10] text-white antialiased">{children}</body>
    </html>
  );
}
