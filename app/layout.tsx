import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "🔥 Brutal CV Roaster — Get Your CV Destroyed",
  description:
    "Submit your CV and get absolutely roasted by our sarcastic AI HR recruiter. Brutal, constructive, and hilarious feedback.",
  keywords: ["CV", "resume", "roast", "AI", "feedback", "career"],
  openGraph: {
    title: "🔥 Brutal CV Roaster",
    description: "Get your CV roasted by a sarcastic AI HR recruiter",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} bg-zinc-950 text-white antialiased`}>
        {children}
      </body>
    </html>
  );
}
