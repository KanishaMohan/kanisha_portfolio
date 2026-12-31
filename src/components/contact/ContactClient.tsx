"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { m, AnimatePresence } from "framer-motion";
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
  Sparkles,
} from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { AnimatedGridPattern } from "@/components/ui/AnimatedGridPattern";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { ShinyText } from "@/components/ui/TextAnimations";
import { cn } from "@/lib/utils";

type FieldErrors = {
  name?: string;
  email?: string;
  message?: string;
};

function isValidName(value: string): boolean {
  const trimmed = value.trim();
  return (
    trimmed.length >= 2 &&
    /^[a-zA-Z\s.'-]+$/.test(trimmed) &&
    (trimmed.match(/[a-zA-Z]/g)?.length ?? 0) >= 2
  );
}

function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/.test(value.trim());
}

function isValidMessage(value: string): boolean {
  const trimmed = value.trim();
  return trimmed.length >= 10 && /[a-zA-Z]{2,}/.test(trimmed);
}

function validateContactFields(
  name: string,
  email: string,
  message: string
): FieldErrors {
  const errors: FieldErrors = {};
  const trimmedMessage = message.trim();

  if (!isValidName(name)) {
    errors.name = "Enter a valid name (letters only, min 2 characters).";
  }

  if (!isValidEmail(email)) {
    errors.email = "Enter a valid email address.";
  }

  if (!isValidMessage(message)) {
    errors.message =
      trimmedMessage.length < 10
        ? `Enter at least 10 characters (${trimmedMessage.length}/10).`
        : "Please include a meaningful message with words.";
  }

  return errors;
}

export function ContactClient() {
  const { personal } = portfolioData;

  const [copiedField, setCopiedField] = useState<"email" | "phone" | null>(
    null
  );
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [feedback, setFeedback] = useState<string | null>(null);

  useEffect(() => {
    if (status !== "success") return;

    const timer = window.setTimeout(() => {
      setStatus("idle");
      setFeedback(null);
    }, 4500);

    return () => window.clearTimeout(timer);
  }, [status]);

  async function handleCopy(value: string, field: "email" | "phone") {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 1800);
    } catch {
      // Clipboard API unavailable
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (status === "submitting") return;

    const nextErrors = validateContactFields(name, email, message);
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setStatus("error");
      setFeedback("Please fix the highlighted fields before sending.");
      return;
    }

    setErrors({});
    setStatus("submitting");
    setFeedback(null);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          subject: subject.trim() || "Portfolio Inquiry",
          message: message.trim(),
        }),
      });

      const data = (await res.json()) as {
        success?: boolean;
        message?: string;
        error?: string;
      };

      if (!res.ok) {
        setStatus("error");
        setFeedback(data.error ?? "Please check your inputs and try again.");
        return;
      }

      setStatus("success");
      setFeedback(
        "Thanks for reaching out! Your message has been sent."
      );
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
      setErrors({});
    } catch {
      setStatus("error");
      setFeedback("Network error. Please try emailing directly.");
    }
  }

  return (
    <div className="grid items-start gap-8 lg:grid-cols-12">
      {/* Left Column: Open Editorial Comms Rail (No Heavy Boxes) */}
      <div className="space-y-8 lg:col-span-5">
        {/* Open Availability Header with Ambient Grid */}
        <m.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="relative overflow-hidden pb-6"
        >
          <AnimatedGridPattern
            numSquares={16}
            maxOpacity={0.1}
            duration={3.5}
            repeatDelay={0.8}
            className="inset-x-0 inset-y-[-20%] h-[160%] skew-y-6 text-[#C8FF29]/35 [mask-image:radial-gradient(240px_circle_at_left,white,transparent)]"
          />

          <div className="relative z-10 space-y-3.5">
            <div className="flex items-center gap-2.5">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#C8FF29] opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#C8FF29]" />
              </span>
              <span className="font-mono text-[11px] uppercase tracking-wider text-[#C8FF29]">
                Available for Projects &amp; Roles
              </span>
            </div>

            <p className="text-sm leading-relaxed text-[#F2EFE8]/85 sm:text-base">
              Custom websites, full-stack web apps, and practical AI
              integrations built for speed and clarity.
            </p>

            <div className="flex items-center gap-2 font-mono text-xs text-[#F2EFE8]/60">
              <MapPin className="h-3.5 w-3.5 text-[#FF4E26]" />
              {personal.location}
            </div>
          </div>
        </m.div>

        {/* Hairline-Divided Direct Channels with Ambient Light Sweeps */}
        <div className="border-b border-[#383D3D]/80">
          {/* Email Row */}
          <div className="relative flex items-center justify-between gap-3 py-5">
            <div className="absolute inset-x-0 top-0 h-[1px] overflow-hidden bg-[#383D3D]/80">
              <m.span
                aria-hidden="true"
                animate={{ x: ["-40%", "140%"] }}
                transition={{
                  repeat: Infinity,
                  repeatDelay: 2,
                  duration: 2.2,
                  ease: "easeInOut",
                }}
                className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-[#FF4E26] to-transparent"
              />
            </div>

            <div className="flex min-w-0 items-center gap-3.5">
              <Mail className="h-4 w-4 shrink-0 text-[#FF4E26]" />
              <div className="min-w-0">
                <p className="font-mono text-[10px] uppercase tracking-wider text-[#F2EFE8]/50">
                  Email
                </p>
                <p className="truncate text-sm font-medium text-[#F2EFE8]">
                  {personal.email}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => void handleCopy(personal.email, "email")}
              aria-label="Copy email address"
              className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-lg border border-[#383D3D] bg-[#131718] px-3 font-mono text-xs text-[#F2EFE8]/85 transition-colors hover:border-[#FF4E26]"
            >
              <AnimatePresence mode="wait" initial={false}>
                {copiedField === "email" ? (
                  <m.span
                    key="check-email"
                    initial={{ scale: 0.7, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.7, opacity: 0 }}
                    className="inline-flex items-center gap-1 text-[#C8FF29]"
                  >
                    <Check className="h-3.5 w-3.5" />
                    Copied
                  </m.span>
                ) : (
                  <m.span
                    key="copy-email"
                    initial={{ scale: 0.85, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.85, opacity: 0 }}
                    className="inline-flex items-center gap-1"
                  >
                    <Copy className="h-3.5 w-3.5" />
                    Copy
                  </m.span>
                )}
              </AnimatePresence>
            </button>
          </div>

          {/* Phone Row */}
          <div className="relative flex items-center justify-between gap-3 py-5">
            <div className="absolute inset-x-0 top-0 h-[1px] overflow-hidden bg-[#383D3D]/80">
              <m.span
                aria-hidden="true"
                animate={{ x: ["-40%", "140%"] }}
                transition={{
                  repeat: Infinity,
                  repeatDelay: 2,
                  delay: 0.8,
                  duration: 2.2,
                  ease: "easeInOut",
                }}
                className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-[#C8FF29] to-transparent"
              />
            </div>

            <div className="flex min-w-0 items-center gap-3.5">
              <Phone className="h-4 w-4 shrink-0 text-[#C8FF29]" />
              <div className="min-w-0">
                <p className="font-mono text-[10px] uppercase tracking-wider text-[#F2EFE8]/50">
                  Phone
                </p>
                <p className="truncate text-sm font-medium text-[#F2EFE8]">
                  {personal.phone}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => void handleCopy(personal.phone, "phone")}
              aria-label="Copy phone number"
              className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-lg border border-[#383D3D] bg-[#131718] px-3 font-mono text-xs text-[#F2EFE8]/85 transition-colors hover:border-[#C8FF29]"
            >
              <AnimatePresence mode="wait" initial={false}>
                {copiedField === "phone" ? (
                  <m.span
                    key="check-phone"
                    initial={{ scale: 0.7, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.7, opacity: 0 }}
                    className="inline-flex items-center gap-1 text-[#C8FF29]"
                  >
                    <Check className="h-3.5 w-3.5" />
                    Copied
                  </m.span>
                ) : (
                  <m.span
                    key="copy-phone"
                    initial={{ scale: 0.85, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.85, opacity: 0 }}
                    className="inline-flex items-center gap-1"
                  >
                    <Copy className="h-3.5 w-3.5" />
                    Copy
                  </m.span>
                )}
              </AnimatePresence>
            </button>
          </div>

          {/* LinkedIn & GitHub Row */}
          <div className="grid grid-cols-2 gap-6 border-t border-[#383D3D]/80 py-5">
            <Link
              href={personal.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between text-sm font-medium text-[#F2EFE8]/85 transition-colors hover:text-[#FF4E26]"
            >
              LinkedIn
              <ArrowUpRight className="h-4 w-4 text-[#F2EFE8]/50 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#FF4E26]" />
            </Link>
            <Link
              href={personal.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between text-sm font-medium text-[#F2EFE8]/85 transition-colors hover:text-[#FF4E26]"
            >
              GitHub
              <ArrowUpRight className="h-4 w-4 text-[#F2EFE8]/50 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#FF4E26]" />
            </Link>
          </div>

          {/* AI Assistant Row */}
          <button
            type="button"
            onClick={() => window.dispatchEvent(new CustomEvent("open-kani-ai"))}
            className="group relative flex w-full cursor-pointer items-center justify-between overflow-hidden border-t border-[#383D3D]/80 py-5 text-left text-sm font-medium text-[#F2EFE8] transition-colors hover:text-[#C8FF29]"
          >
            <span className="inline-flex items-center gap-2.5">
              <m.span
                animate={{ rotate: [0, 15, -15, 0] }}
                transition={{
                  repeat: Infinity,
                  repeatDelay: 2.5,
                  duration: 1.2,
                }}
              >
                <Sparkles className="h-4 w-4 text-[#C8FF29]" />
              </m.span>
              <span>Ask My AI Assistant</span>
            </span>
            <ArrowUpRight className="h-4 w-4 text-[#C8FF29] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>

      {/* Right Column: Open, Box-Free Contact Form */}
      <m.section
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.08 }}
        className="lg:col-span-7 lg:border-l lg:border-[#383D3D]/70 lg:pl-10"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 pb-6">
          <div>
            <h2 className="text-2xl font-bold tracking-tight">
              <ShinyText text="Send a Message" />
            </h2>
            <p className="mt-1 text-xs text-[#F2EFE8]/60">
              Have a project, question, or opportunity? Write to me below.
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#C8FF29]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#C8FF29]" />
            {status === "submitting"
              ? "Sending..."
              : status === "success"
                ? "Sent"
                : "Replies < 24h"}
          </span>
        </div>

        <form noValidate onSubmit={handleSubmit} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label
                htmlFor="contact-name"
                className="font-mono text-xs text-[#F2EFE8]/80"
              >
                Name *
              </label>
              <input
                id="contact-name"
                type="text"
                maxLength={100}
                value={name}
                onChange={(e) => {
                  const val = e.target.value;
                  setName(val);
                  if (errors.name && isValidName(val)) {
                    setErrors((prev) => ({ ...prev, name: undefined }));
                  }
                }}
                placeholder="Your name"
                aria-invalid={Boolean(errors.name)}
                className={cn(
                  "w-full rounded-xl border bg-[#131718] px-4 py-2.5 text-sm text-[#F2EFE8] placeholder:text-[#F2EFE8]/35 transition-colors focus:outline-none",
                  errors.name
                    ? "border-[#FF4E26]"
                    : "border-[#383D3D] focus:border-[#FF4E26]"
                )}
              />
              {errors.name && (
                <p className="font-mono text-[11px] text-[#FF4E26]">
                  {errors.name}
                </p>
              )}
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="contact-email"
                className="font-mono text-xs text-[#F2EFE8]/80"
              >
                Email *
              </label>
              <input
                id="contact-email"
                type="email"
                maxLength={160}
                value={email}
                onChange={(e) => {
                  const val = e.target.value;
                  setEmail(val);
                  if (errors.email && isValidEmail(val)) {
                    setErrors((prev) => ({ ...prev, email: undefined }));
                  }
                }}
                placeholder="you@example.com"
                aria-invalid={Boolean(errors.email)}
                className={cn(
                  "w-full rounded-xl border bg-[#131718] px-4 py-2.5 text-sm text-[#F2EFE8] placeholder:text-[#F2EFE8]/35 transition-colors focus:outline-none",
                  errors.email
                    ? "border-[#FF4E26]"
                    : "border-[#383D3D] focus:border-[#FF4E26]"
                )}
              />
              {errors.email && (
                <p className="font-mono text-[11px] text-[#FF4E26]">
                  {errors.email}
                </p>
              )}
            </div>
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="contact-subject"
              className="font-mono text-xs text-[#F2EFE8]/80"
            >
              Subject
            </label>
            <input
              id="contact-subject"
              type="text"
              maxLength={140}
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="What is this about?"
              className="w-full rounded-xl border border-[#383D3D] bg-[#131718] px-4 py-2.5 text-sm text-[#F2EFE8] placeholder:text-[#F2EFE8]/35 transition-colors focus:border-[#FF4E26] focus:outline-none"
            />
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label
                htmlFor="contact-message"
                className="font-mono text-xs text-[#F2EFE8]/80"
              >
                Message *
              </label>
              <span className="font-mono text-[11px] text-[#F2EFE8]/45">
                {message.trim().length} / 4000
              </span>
            </div>
            <textarea
              id="contact-message"
              rows={5}
              maxLength={4000}
              value={message}
              onChange={(e) => {
                const val = e.target.value;
                setMessage(val);
                if (errors.message && isValidMessage(val)) {
                  setErrors((prev) => ({ ...prev, message: undefined }));
                }
              }}
              placeholder="Write your message here..."
              aria-invalid={Boolean(errors.message)}
              className={cn(
                "w-full rounded-xl border bg-[#131718] px-4 py-3 text-sm text-[#F2EFE8] placeholder:text-[#F2EFE8]/35 transition-colors focus:outline-none",
                errors.message
                  ? "border-[#FF4E26]"
                  : "border-[#383D3D] focus:border-[#FF4E26]"
              )}
            />
            {errors.message && (
              <p className="font-mono text-[11px] text-[#FF4E26]">
                {errors.message}
              </p>
            )}
          </div>

          <AnimatePresence>
            {feedback && (
              <m.div
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className={cn(
                  "flex items-center gap-2.5 rounded-xl border px-4 py-3 text-xs font-medium",
                  status === "success"
                    ? "border-[#C8FF29]/45 bg-[#C8FF29]/12 text-[#C8FF29]"
                    : "border-[#FF4E26]/45 bg-[#FF4E26]/12 text-[#FF4E26]"
                )}
              >
                {status === "success" ? (
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                ) : (
                  <AlertCircle className="h-4 w-4 shrink-0" />
                )}
                <span>{feedback}</span>
              </m.div>
            )}
          </AnimatePresence>

          <div className="pt-2">
            <MagneticButton>
              <button
                type="submit"
                disabled={status === "submitting"}
                className="inline-flex min-w-[175px] items-center justify-center gap-2 rounded-xl bg-[#FF4E26] px-6 py-3 text-sm font-bold text-[#080A0A] shadow-lg shadow-[#FF4E26]/25 transition-all hover:shadow-[#FF4E26]/45 disabled:opacity-60"
              >
                <AnimatePresence mode="wait" initial={false}>
                  {status === "submitting" ? (
                    <m.span
                      key="submitting"
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      className="inline-flex items-center gap-2"
                    >
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Sending...
                    </m.span>
                  ) : status === "success" ? (
                    <m.span
                      key="sent"
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      className="inline-flex items-center gap-2"
                    >
                      <CheckCircle2 className="h-4 w-4" />
                      Sent!
                    </m.span>
                  ) : (
                    <m.span
                      key="idle"
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      className="inline-flex items-center gap-2"
                    >
                      <Send className="h-4 w-4" />
                      Send Message
                    </m.span>
                  )}
                </AnimatePresence>
              </button>
            </MagneticButton>
          </div>
        </form>
      </m.section>
    </div>
  );
}
