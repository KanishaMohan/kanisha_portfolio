"use client";

import { useEffect, useRef, useState } from "react";
import { m, AnimatePresence } from "framer-motion";
import {
  Bot,
  Check,
  Copy,
  Send,
  Sparkles,
  Square,
  Trash2,
  User,
} from "lucide-react";
import { usePortfolioChat } from "@/hooks/usePortfolioChat";
import { cn } from "@/lib/utils";

const portfolioPrompts = [
  "Is Kanisha a good candidate for a developer role?",
  "How does Directino Solutions' AI Course Studio work?",
  "What can Kanisha build for a client website?",
  "How can I contact or hire Kanisha?",
];

export function AILabClient() {
  const [input, setInput] = useState("");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const {
    messages,
    isLoading,
    error,
    aiMode,
    sendMessage,
    stopGenerating,
    clearMessages,
  } = usePortfolioChat({
    mode: "portfolio",
    temperature: 0.35,
  });

  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!input.trim() || isLoading) return;
    const text = input;
    setInput("");
    void sendMessage(text);
  }

  async function copyReply(id: string, content: string) {
    try {
      await navigator.clipboard.writeText(content);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId(null), 1600);
    } catch {
      // Clipboard unavailable
    }
  }

  return (
    <section className="mx-auto flex h-[620px] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-[#383D3D] bg-[#131718]">
      <div className="flex items-center justify-between border-b border-[#383D3D]/80 bg-[#080A0A]/65 px-5 py-3.5">
        <div className="flex items-center gap-3">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl border border-[#C8FF29]/35 bg-[#C8FF29]/12 text-[#C8FF29]">
            <Bot className="h-4 w-4" />
          </span>
          <div>
            <p className="text-sm font-bold text-[#F2EFE8]">
              Ask Kanisha&apos;s AI
            </p>
            <p className="font-mono text-[11px] text-[#F2EFE8]/60">
              {aiMode === "gemini-live" ? "Live AI" : "Demo Mode"} · English
              &amp; Tanglish
            </p>
          </div>
        </div>

        {messages.length > 0 && (
          <button
            type="button"
            onClick={clearMessages}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#383D3D] bg-[#1C2223] px-3 py-1.5 font-mono text-xs text-[#F2EFE8]/75 transition-colors hover:border-[#FF4E26] hover:text-[#FF4E26]"
          >
            <Trash2 className="h-3.5 w-3.5" />
            Clear
          </button>
        )}
      </div>

      <div
        ref={scrollRef}
        className="flex-1 space-y-5 overflow-y-auto px-5 py-6 sm:px-7"
      >
        {messages.length === 0 ? (
          <div className="flex h-full flex-col items-center justify-center space-y-6 text-center">
            <div className="rounded-2xl border border-[#FF4E26]/35 bg-[#FF4E26]/12 p-4 text-[#FF4E26]">
              <Sparkles className="h-7 w-7" />
            </div>

            <div className="max-w-md space-y-2">
              <p className="text-lg font-bold text-[#F2EFE8]">
                Ask About Kanisha
              </p>
              <p className="text-xs leading-relaxed text-[#F2EFE8]/65 sm:text-sm">
                Ask anything about Kanisha&apos;s projects, skills, and
                experience — in English or Tanglish.
              </p>
            </div>

            <div className="grid w-full max-w-2xl gap-2.5 sm:grid-cols-2">
              {portfolioPrompts.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => void sendMessage(prompt)}
                  className="rounded-2xl border border-[#383D3D] bg-[#080A0A]/65 p-3.5 text-left text-xs leading-relaxed text-[#F2EFE8]/85 transition-colors hover:border-[#FF4E26]/65 hover:bg-[#1C2223] hover:text-[#F2EFE8]"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <AnimatePresence initial={false}>
            {messages.map((msg) => (
              <m.div
                key={msg.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2 }}
                className={cn(
                  "flex items-start gap-3",
                  msg.role === "user" ? "flex-row-reverse" : "flex-row"
                )}
              >
                <div
                  className={cn(
                    "flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border",
                    msg.role === "user"
                      ? "border-[#FF4E26]/40 bg-[#FF4E26]/15 text-[#FF4E26]"
                      : "border-[#C8FF29]/40 bg-[#C8FF29]/12 text-[#C8FF29]"
                  )}
                >
                  {msg.role === "user" ? (
                    <User className="h-4 w-4" />
                  ) : (
                    <Bot className="h-4 w-4" />
                  )}
                </div>

                <div className="max-w-[82%] space-y-2">
                  <div
                    className={cn(
                      "whitespace-pre-wrap rounded-2xl border px-4 py-3 text-sm leading-relaxed",
                      msg.role === "user"
                        ? "border-[#FF4E26]/35 bg-[#FF4E26]/15 text-[#F2EFE8]"
                        : "border-[#383D3D] bg-[#080A0A]/80 text-[#F2EFE8]/90"
                    )}
                  >
                    {msg.content || (
                      <span className="inline-flex items-center gap-2 font-mono text-xs text-[#C8FF29]">
                        <span className="h-1.5 w-1.5 animate-ping rounded-full bg-[#C8FF29]" />
                        Replying...
                      </span>
                    )}
                  </div>

                  {msg.role === "assistant" && msg.content && (
                    <div className="flex justify-end px-1">
                      <button
                        type="button"
                        onClick={() => void copyReply(msg.id, msg.content)}
                        className="inline-flex items-center gap-1 font-mono text-[10px] text-[#F2EFE8]/50 transition-colors hover:text-[#F2EFE8]"
                      >
                        {copiedId === msg.id ? (
                          <>
                            <Check className="h-3 w-3 text-[#C8FF29]" />
                            Copied
                          </>
                        ) : (
                          <>
                            <Copy className="h-3 w-3" />
                            Copy
                          </>
                        )}
                      </button>
                    </div>
                  )}
                </div>
              </m.div>
            ))}
          </AnimatePresence>
        )}

        {error && (
          <p className="rounded-xl border border-[#FF4E26]/40 bg-[#FF4E26]/12 px-4 py-2 text-xs text-[#FF4E26]">
            {error}
          </p>
        )}
      </div>

      <form
        onSubmit={handleSubmit}
        className="border-t border-[#383D3D]/80 bg-[#080A0A]/80 p-4"
      >
        <div className="flex items-center gap-2.5">
          <input
            type="text"
            maxLength={1000}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about Kanisha (English or Tanglish)..."
            className="flex-1 rounded-xl border border-[#383D3D] bg-[#131718] px-4 py-3 text-sm text-[#F2EFE8] placeholder:text-[#F2EFE8]/35 transition-colors focus:border-[#FF4E26] focus:outline-none"
          />
          {isLoading ? (
            <button
              type="button"
              onClick={stopGenerating}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#FF4E26]/50 bg-[#FF4E26]/15 px-4 py-3 text-xs font-bold text-[#FF4E26] transition-colors hover:bg-[#FF4E26]/25"
            >
              <Square className="h-3.5 w-3.5 fill-current" />
              Stop
            </button>
          ) : (
            <button
              type="submit"
              disabled={!input.trim()}
              className="inline-flex items-center gap-2 rounded-xl bg-[#FF4E26] px-5 py-3 text-sm font-bold text-[#080A0A] shadow-lg shadow-[#FF4E26]/20 transition-all hover:scale-[1.02] disabled:opacity-45"
            >
              <Send className="h-4 w-4" />
              Send
            </button>
          )}
        </div>
      </form>
    </section>
  );
}
