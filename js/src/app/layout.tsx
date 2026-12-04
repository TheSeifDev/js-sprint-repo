import type { Metadata } from "next";
import { IBM_Plex_Sans_Arabic, Geist_Mono, Inter, Shippori_Mincho } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";

// Phantoms identity — Inter (Latin) · IBM Plex Sans Arabic (Arabic) · Shippori Mincho (kanji)
const inter = Inter({
  variable: "--font-inter-x",
  subsets: ["latin"],
});

const plexArabic = IBM_Plex_Sans_Arabic({
  variable: "--font-plex-ar-x",
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["arabic", "latin"],
});

const mincho = Shippori_Mincho({
  variable: "--font-mincho-x",
  weight: ["400", "500", "700", "800"],
  subsets: ["latin", "japanese"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Phantoms — JavaScript Sprint · 21 Daily Missions",
  description:
    "The Phantoms JavaScript Sprint: a 3-week plan for HTML/CSS developers, restructured into 21 daily missions (W1D1 → W3D7) of 45–90 minutes — every daily task fully translated into Arabic — with weekly quizzes, guided exercises with solutions, and 3 real projects, from first console.log to a live weather app. Curated from roadmap.sh, MDN and W3Schools.",
  keywords: [
    "JavaScript",
    "learn JavaScript",
    "JavaScript roadmap",
    "study plan",
    "frontend",
    "React preparation",
    "HTML CSS to JavaScript",
    "daily JavaScript plan",
  ],
  icons: {
    icon: "/icon.png",
  },
  openGraph: {
    title: "Phantoms — JavaScript Sprint",
    description: "21 daily missions · 3 projects · 3 quizzes — from HTML/CSS to React-ready.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${plexArabic.variable} ${mincho.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster
          position="bottom-right"
          theme="dark"
          closeButton
          toastOptions={{
            classNames: {
              toast:
                "!bg-ink-soft !border !border-crimson/30 !text-snow !shadow-xl !shadow-black/50 !rounded-xl",
              title: "!text-snow !font-semibold",
              description: "!text-snow-mute",
              closeButton: "!bg-ink-mid !border-ink-line !text-snow-mute hover:!text-crimson",
            },
          }}
        />
      </body>
    </html>
  );
}
