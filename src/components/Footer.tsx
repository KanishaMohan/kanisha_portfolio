"use client";

import { useState } from "react";
import Link from "next/link";
import { m, AnimatePresence } from "framer-motion";
import { ArrowRight, Check, Mail, MapPin } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

function GithubIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className="h-4 w-4"
      aria-hidden="true"
    >
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.69-3.87-1.54-3.87-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.19-3.08-.12-.29-.52-1.46.11-3.04 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.58.23 2.75.11 3.04.74.8 1.19 1.83 1.19 3.08 0 4.41-2.69 5.38-5.25 5.67.41.36.78 1.06.78 2.14 0 1.54-.01 2.79-.01 3.17 0 .31.21.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

function LinkedinIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className="h-4 w-4"
      aria-hidden="true"
    >
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
    </svg>
  );
}

export function Footer() {
  const { personal } = portfolioData;
  const [copied, setCopied] = useState(false);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(personal.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard unavailable
    }
  }

  return (
    <footer className="mt-auto border-t border-[#383D3D]/60 bg-[#080A0A]/90">
      <div className="mx-auto flex max-w-5xl flex-col gap-6 px-6 py-8 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1.5">
          <p className="text-sm font-semibold text-[#F2EFE8]">
            {personal.name}
          </p>
          <p className="flex items-center gap-1.5 text-xs text-[#F2EFE8]/60">
            <MapPin className="h-3.5 w-3.5 text-[#FF4E26]" />
            {personal.location}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href={personal.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="rounded-xl border border-[#383D3D] bg-[#131718] p-2 text-[#F2EFE8]/70 transition-colors hover:border-[#FF4E26] hover:text-[#F2EFE8]"
          >
            <GithubIcon />
          </Link>
          <Link
            href={personal.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="rounded-xl border border-[#383D3D] bg-[#131718] p-2 text-[#F2EFE8]/70 transition-colors hover:border-[#FF4E26] hover:text-[#F2EFE8]"
          >
            <LinkedinIcon />
          </Link>

          <div className="relative">
            <AnimatePresence>
              {copied && (
                <m.span
                  initial={{ opacity: 0, y: 6, scale: 0.92 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 4, scale: 0.92 }}
                  transition={{ duration: 0.18 }}
                  className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-lg border border-[#C8FF29]/50 bg-[#080A0A] px-2.5 py-1 font-mono text-[10px] font-semibold text-[#C8FF29] shadow-lg"
                >
                  Email Copied!
                </m.span>
              )}
            </AnimatePresence>

            <button
              type="button"
              onClick={() => void copyEmail()}
              aria-label="Copy email address"
              className="cursor-pointer rounded-xl border border-[#383D3D] bg-[#131718] p-2 text-[#F2EFE8]/70 transition-colors hover:border-[#C8FF29] hover:text-[#F2EFE8]"
            >
              {copied ? (
                <Check className="h-4 w-4 text-[#C8FF29]" />
              ) : (
                <Mail className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>

        <Link
          href="/contact"
          className="group inline-flex items-center gap-2 font-mono text-xs text-[#F2EFE8]/80 transition-colors hover:text-[#C8FF29]"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#C8FF29] opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#C8FF29]" />
          </span>
          <span>Available for Projects · Let&apos;s Talk</span>
          <ArrowRight className="h-3.5 w-3.5 text-[#FF4E26] transition-transform duration-200 group-hover:translate-x-0.5" />
        </Link>
      </div>
    </footer>
  );
}
