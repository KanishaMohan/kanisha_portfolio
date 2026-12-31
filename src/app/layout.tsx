import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { MotionProvider } from "@/components/MotionProvider";
import { Navbar } from "@/components/Navbar";
import { PageTransition } from "@/components/PageTransition";
import { Footer } from "@/components/Footer";
import { FloatingAIAssistant } from "@/components/ai/FloatingAIAssistant";
import { AmbientSparks } from "@/components/ui/AmbientSparks";
import { portfolioData } from "@/data/portfolio";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: `${portfolioData.personal.name} | ${portfolioData.personal.role}`,
    template: `%s | ${portfolioData.personal.name}`,
  },
  description: portfolioData.personal.tagline,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased dark`}
    >
      <body className="relative min-h-full flex flex-col bg-[#080A0A] text-[#F2EFE8]">
        {/* Subtle Grid & Molten Rust / Acid Chrome Ambient Glows */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 -z-10 bg-grid-pattern"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none fixed -top-44 left-1/2 -z-10 h-[500px] w-[780px] -translate-x-1/2 rounded-full bg-[#FF4E26]/12 blur-[140px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none fixed bottom-0 right-0 -z-10 h-[340px] w-[440px] rounded-full bg-[#C8FF29]/[0.06] blur-[130px]"
        />
        <AmbientSparks />

        <MotionProvider>
          <Navbar />
          <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col overflow-x-hidden px-4 py-10 sm:px-6">
            <PageTransition>{children}</PageTransition>
          </main>
          <Footer />
          <FloatingAIAssistant />
        </MotionProvider>
      </body>
    </html>
  );
}
