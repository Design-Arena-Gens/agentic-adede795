import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter"
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-poppins"
});

export const metadata: Metadata = {
  title: "Murad Khan — Building Smarter Systems for the Digital Age",
  description:
    "Portfolio of Murad Khan, Karachi-based IT solutions expert, full-stack web developer, and automation engineer delivering modern networks, automation, and AI integrations.",
  openGraph: {
    title: "Murad Khan — Building Smarter Systems for the Digital Age",
    description:
      "Explore Murad's work across networking, full-stack web development, automation systems, and on-demand AI integration.",
    url: "https://agentic-adede795.vercel.app",
    siteName: "Murad Khan Portfolio",
    locale: "en_US",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Murad Khan — Building Smarter Systems for the Digital Age",
    description:
      "IT solutions expert and developer specializing in modern web systems, automation, and AI integrations on demand."
  },
  metadataBase: new URL("https://agentic-adede795.vercel.app")
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${poppins.variable} bg-surface text-white`}
      >
        {children}
      </body>
    </html>
  );
}
