import type { Metadata } from "next";
import { Inter, Poppins, JetBrains_Mono, Cairo } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "./context/LanguageContext";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-poppins",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jetbrains",
  display: "swap",
});

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-cairo",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ahmed Fouda — AI & ML Engineer | Portfolio",
  description:
    "Portfolio of Ahmed Mohammed Fouda — AI & ML Engineer and UI/UX Designer. Machine Learning, Computer Vision, Generative AI, RAG, and intelligent applications.",
  keywords: [
    "Ahmed Fouda",
    "AI Engineer",
    "Machine Learning",
    "Computer Vision",
    "Generative AI",
    "RAG",
    "LLM",
    "UI/UX Designer",
    "Portfolio",
    "Egypt",
    "Mansoura University",
  ],
  authors: [{ name: "Ahmed Mohammed Fouda" }],
  openGraph: {
    title: "Ahmed Fouda — AI & ML Engineer | Portfolio",
    description:
      "AI & ML Engineer specializing in Machine Learning, Computer Vision, and Generative AI.",
    type: "website",
    locale: "en_US",
  },
  icons: {
    icon: "/favicon.svg",
  },
};

export const viewport = {
  themeColor: "#050505",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" dir="ltr" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
      </head>
      <body
        className={`${inter.variable} ${poppins.variable} ${jetbrains.variable} ${cairo.variable} font-sans antialiased`}
      >
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
