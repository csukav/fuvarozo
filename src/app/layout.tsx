import type { Metadata } from "next";
import { IBM_Plex_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["400", "600"],
});

export const metadata: Metadata = {
  title: "DunaFreight Logistics | Prémium fuvarozás Európában",
  description:
    "Modern, reszponzív bemutatkozó oldal magyar fuvarozó vállalkozásoknak Next.js és Tailwind CSS alapokon.",
  metadataBase: new URL("https://example.com"),
  keywords: [
    "fuvarozás",
    "logisztika",
    "szállítmányozás",
    "kamion",
    "Next.js",
  ],
  authors: [{ name: "DunaFreight" }],
  alternates: { canonical: "https://example.com" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="hu">
      <body
        className={`${spaceGrotesk.variable} ${plexMono.variable} antialiased bg-slate-950 text-slate-100`}
      >
        {children}
      </body>
    </html>
  );
}
