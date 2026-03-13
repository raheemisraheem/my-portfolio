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
  title: "Abdul Raheem | MERN Stack Developer",
  description: "Portfolio of Abdul Raheem, a MERN Stack Developer specializing in MongoDB, Express.js, React, and Node.js.",
  openGraph: {
    title: "Abdul Raheem | MERN Stack Developer",
    description: "Portfolio of Abdul Raheem, a MERN Stack Developer specializing in MongoDB, Express.js, React, and Node.js.",
    url: "https://your-future-domain.vercel.app", 
    siteName: "Abdul Raheem Portfolio",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
          className={`${geistSans.variable} ${geistMono.variable} antialiased`}
          suppressHydrationWarning
      
      >
        {children}
      </body>
    </html>
  );
}
