import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Accredian | Enterprise Learning & Upskilling Platform",
  description: "Next-Gen Employee Upskilling for your Enterprise. Cultivate high-performing teams with scalable learning programs, analytics, and measurable business impact.",
  keywords: ["corporate training", "employee upskilling", "enterprise learning", "accredian", "leadership development", "tech courses"],
  authors: [{ name: "Accredian" }],
  openGraph: {
    title: "Accredian | Enterprise Learning Platform",
    description: "Next-Gen Employee Upskilling for your Enterprise.",
    url: "https://accredian.com",
    siteName: "Accredian",
    images: [
      {
        url: "https://accredian.com/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Accredian Enterprise Learning",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Accredian | Enterprise Learning Platform",
    description: "Cultivate high-performing teams with scalable learning programs.",
    creator: "@accredian",
    images: ["https://accredian.com/twitter-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "https://accredian.com",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-slate-50 text-slate-900">

        {children}
      </body>
    </html>
  );
}
