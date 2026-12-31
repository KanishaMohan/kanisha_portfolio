import type { Metadata } from "next";
import { Mail } from "lucide-react";
import { ContactClient } from "@/components/contact/ContactClient";
import { BlurText, FlipWords } from "@/components/ui/TextAnimations";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Kanisha Mohan for custom websites, full-stack web applications, and AI integrations.",
};

export default function ContactPage() {
  return (
    <div className="space-y-10 pb-12">
      <section className="flex flex-col justify-between gap-6 border-b border-[#383D3D]/70 pb-8 lg:flex-row lg:items-end">
        <div className="space-y-3">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FF4E26]/35 bg-[#FF4E26]/12 px-3 py-1 font-mono text-xs text-[#FF4E26]">
            <Mail className="h-3.5 w-3.5" />
            Contact
          </span>
          <h1 className="text-3xl font-bold tracking-tight text-[#F2EFE8] sm:text-5xl">
            <BlurText text="Let's Build" />{" "}
            <FlipWords
              words={[
                "Something Great.",
                "Your Next Product.",
                "An AI-Ready App.",
                "A Fast Website.",
              ]}
              className="text-[#FF4E26]"
            />
          </h1>
          <p className="max-w-xl text-sm leading-relaxed text-[#F2EFE8]/75 sm:text-base">
            Have a website, web app, or AI integration in mind? Send a message
            directly or reach out via email.
          </p>
        </div>

        <div className="inline-flex items-center gap-2.5 self-start rounded-2xl border border-[#383D3D] bg-[#131718] px-4 py-2.5 font-mono text-xs text-[#F2EFE8]/80 lg:self-end">
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#C8FF29] opacity-75" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#C8FF29]" />
          </span>
          Replies within 24h · IST
        </div>
      </section>

      <ContactClient />
    </div>
  );
}
