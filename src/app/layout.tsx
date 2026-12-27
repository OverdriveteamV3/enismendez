import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { MotionReadyProvider } from "@/components/MotionReadyProvider";
import { ScrollToTopOnLoad } from "@/components/ScrollToTopOnLoad";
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
  title: "Enis Mendez — Full-Stack · UI/UX · Cloud",
  description:
    "Interactive professional resume and project portfolio — full-stack development, UI/UX, and Vercel-deployed applications.",
  openGraph: {
    title: "Enis Mendez — Portfolio & Resume",
    description: "Full-stack development, UI/UX design, and cloud infrastructure.",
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
        className={`${geistSans.variable} ${geistMono.variable} mesh-bg min-h-screen antialiased`}
        suppressHydrationWarning
      >
        <MotionReadyProvider>
          <ScrollToTopOnLoad />
          {children}
        </MotionReadyProvider>
      </body>
    </html>
  );
}