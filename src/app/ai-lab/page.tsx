import type { Metadata } from "next";
import { Sparkles } from "lucide-react";
import { AILabClient } from "@/components/ai/AILabClient";
import { BlurText, ShinyText } from "@/components/ui/TextAnimations";

export const metadata: Metadata = {
  title: "AI Lab",
  description:
    "Dual-mode AI assistant built by Kanisha Mohan: RAG-grounded Portfolio AI and ChatGPT-style Tech & General Chat.",
};

export default function AILabPage() {
  return (
    <div className="space-y-8 pb-12">
      <section className="flex flex-col justify-between gap-4 border-b border-[#383D3D]/70 pb-6 lg:flex-row lg:items-end">
        <div className="space-y-3">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#C8FF29] px-3 py-1 font-mono text-xs font-bold text-[#080A0A]">
            <Sparkles className="h-3.5 w-3.5" />
            AI Lab · Dual-Mode RAG + Chat
          </span>
          <h1 className="text-3xl font-bold tracking-tight text-[#F2EFE8] sm:text-5xl">
            <BlurText text="Kani AI" /> <ShinyText text="Studio." />
          </h1>
          <p className="max-w-2xl text-sm leading-relaxed text-[#F2EFE8]/75 sm:text-base">
            Switch between <strong>Ask About Kanisha</strong> (dynamic RAG over
            my portfolio) and <strong>Tech &amp; General Chat</strong>{" "}
            (ChatGPT-style IT, coding, and general Q&amp;A).
          </p>
        </div>
      </section>

      <AILabClient />
    </div>
  );
}
