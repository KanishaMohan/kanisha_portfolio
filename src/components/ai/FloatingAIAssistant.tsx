"use client";

import { useState, useRef, useEffect } from "react";
import { m, AnimatePresence } from "framer-motion";
import { Bot, Send, Sparkles, Trash2, X } from "lucide-react";
import { usePortfolioChat } from "@/hooks/usePortfolioChat";
import { cn } from "@/lib/utils";

const quickChips = [
  "Is Kanisha a good candidate?",
  "Tell me about Directino Solutions",
  "What are her core skills?",
  "How to contact her?",
];

export function FloatingAIAssistant() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const { messages, isLoading, aiMode, sendMessage, clearMessages } =
    usePortfolioChat();
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOpen = () => setOpen(true);
    window.addEventListener("open-kani-ai", handleOpen);
    return () => window.removeEventListener("open-kani-ai", handleOpen);
  }, []);

  useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [messages, open]);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!input.trim() || isLoading) return;
    const text = input;
    setInput("");
    void sendMessage(text);
  }

  return (
    <div className="fixed bottom-4 right-4 z-50 sm:bottom-5 sm:right-5">
      <AnimatePresence>
        {open && (
          <m.div
            initial={{ opacity: 0, y: 16, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.94 }}
            transition={{ type: "spring", stiffness: 360, damping: 28 }}
            className="mb-3 flex h-[440px] max-h-[75vh] w-[calc(100vw-2rem)] max-w-[380px] flex-col overflow-hidden rounded-2xl border border-[#383D3D] bg-[#131718] shadow-2xl shadow-black/75"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#383D3D]/80 bg-[#080A0A]/80 px-4 py-3">
              <div className="flex items-center gap-2.5">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-[#C8FF29]/35 bg-[#C8FF29]/12 text-[#C8FF29]">
                  <Bot className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-xs font-bold text-[#F2EFE8]">
                    Ask Kanisha&apos;s AI
                  </p>
                  <p className="font-mono text-[10px] text-[#F2EFE8]/60">
                    {aiMode === "gemini-live" ? "Live AI" : "Demo Mode"} ·
                    English &amp; Tanglish
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1.5">
                {messages.length > 0 && (
                  <button
                    type="button"
                    aria-label="Clear chat"
                    onClick={clearMessages}
                    className="rounded-lg p-1.5 text-[#F2EFE8]/55 transition-colors hover:bg-[#1C2223] hover:text-[#FF4E26]"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                )}
                <button
                  type="button"
                  aria-label="Close AI assistant"
                  onClick={() => setOpen(false)}
                  className="rounded-lg p-1.5 text-[#F2EFE8]/55 transition-colors hover:bg-[#1C2223] hover:text-[#F2EFE8]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Messages */}
            <div
              ref={listRef}
              className="flex-1 space-y-3 overflow-y-auto px-3.5 py-3.5 text-xs"
            >
              {messages.length === 0 ? (
                <div className="space-y-3 py-5 text-center">
                  <p className="text-[#F2EFE8]/80">
                    Ask anything about Kanisha&apos;s projects, skills, or
                    experience — in English or Tanglish!
                  </p>
                  <div className="flex flex-wrap justify-center gap-1.5">
                    {quickChips.map((chip) => (
                      <button
                        key={chip}
                        type="button"
                        onClick={() => void sendMessage(chip)}
                        className="rounded-lg border border-[#383D3D] bg-[#080A0A]/75 px-2.5 py-1.5 text-[11px] text-[#F2EFE8]/80 transition-colors hover:border-[#FF4E26] hover:text-[#F2EFE8]"
                      >
                        {chip}
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={cn(
                      "max-w-[85%] whitespace-pre-wrap rounded-xl border px-3 py-2 leading-relaxed",
                      msg.role === "user"
                        ? "ml-auto border-[#FF4E26]/35 bg-[#FF4E26]/15 text-[#F2EFE8]"
                        : "mr-auto border-[#383D3D] bg-[#080A0A]/80 text-[#F2EFE8]/90"
                    )}
                  >
                    {msg.content || (
                      <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#C8FF29]">
                        <span className="h-1.5 w-1.5 animate-ping rounded-full bg-[#C8FF29]" />
                        Replying...
                      </span>
                    )}
                  </div>
                ))
              )}
            </div>

            {/* Input */}
            <form
              onSubmit={handleSubmit}
              className="flex items-center gap-2 border-t border-[#383D3D]/80 bg-[#080A0A]/80 p-2.5"
            >
              <input
                type="text"
                maxLength={600}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about Kanisha (English / Tanglish)..."
                className="flex-1 rounded-xl border border-[#383D3D] bg-[#131718] px-3 py-2 text-xs text-[#F2EFE8] placeholder:text-[#F2EFE8]/35 focus:border-[#FF4E26] focus:outline-none"
              />
              <button
                type="submit"
                disabled={isLoading || !input.trim()}
                aria-label="Send message"
                className="rounded-xl bg-[#FF4E26] p-2 text-[#080A0A] transition-transform hover:scale-[1.03] disabled:opacity-40"
              >
                <Send className="h-3.5 w-3.5" />
              </button>
            </form>
          </m.div>
        )}
      </AnimatePresence>

      {/* Floating Toggle Button */}
      <m.button
        type="button"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setOpen((prev) => !prev)}
        aria-label="Toggle AI Assistant"
        className="flex items-center gap-2 rounded-full bg-[#C8FF29] px-4 py-3 text-xs font-bold text-[#080A0A] shadow-lg shadow-[#C8FF29]/25"
      >
        <Sparkles className="h-4 w-4" />
        <span>{open ? "Close AI" : "Ask AI"}</span>
      </m.button>
    </div>
  );
}
