import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";
import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";
import { ClerkProvider } from "@clerk/nextjs";
import { Suspense } from "react";

const outfit = Outfit({
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "LocalhostToLive - Share your Creations, Discover what's Launching",
  description:
    "A community platform for creators to showcase their apps, AI tools, SaaS products, and creative projects. Authentic launches, real builders, genuine feedback.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider>
      <html lang="en">
        <body className={`${outfit.className} antialiased`}>
          <Header />
          {children}
          <Suspense fallback={<div />}>
            <Footer />
          </Suspense>
        </body>
      </html>
    </ClerkProvider>
  );
}
