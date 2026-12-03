import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "JavaScript in 3 Weeks — Sprint Plan for HTML/CSS Developers",
  description:
    "A 3-week JavaScript learning sprint for HTML/CSS beginners: 6 two-hour sessions, weekly quizzes, guided exercises with solutions, and 3 real projects — from first console.log to a live weather app. Curated from roadmap.sh, MDN and W3Schools.",
  keywords: [
    "JavaScript",
    "learn JavaScript",
    "JavaScript roadmap",
    "study plan",
    "frontend",
    "React preparation",
    "HTML CSS to JavaScript",
  ],
  icons: {
    icon: "https://z-cdn.chatglm.cn/z-ai/static/logo.svg",
  },
  openGraph: {
    title: "JavaScript in 3 Weeks",
    description: "6 sessions · 3 projects · 3 quizzes — from HTML/CSS to React-ready.",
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
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster
          position="bottom-right"
          theme="dark"
          closeButton
          toastOptions={{
            classNames: {
              toast:
                "!bg-stone-900 !border !border-amber-300/25 !text-stone-100 !shadow-xl !shadow-black/50 !rounded-xl",
              title: "!text-stone-100 !font-semibold",
              description: "!text-stone-400",
              closeButton: "!bg-stone-800 !border-stone-700 !text-stone-400 hover:!text-amber-200",
            },
          }}
        />
      </body>
    </html>
  );
}
