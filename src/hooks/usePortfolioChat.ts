"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { AIModeType } from "@/lib/ai-context";

export interface RAGSourceRef {
  title: string;
  category: string;
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  sources?: RAGSourceRef[];
}

interface UsePortfolioChatOptions {
  mode?: AIModeType;
  systemInstruction?: string;
  temperature?: number;
}

export function usePortfolioChat(options?: UsePortfolioChatOptions) {
  const mode = options?.mode ?? "portfolio";
  const systemInstruction = options?.systemInstruction;
  const temperature = options?.temperature;
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [aiMode, setAiMode] = useState<"checking" | "gemini-live" | "demo">(
    "checking"
  );
  const [lastSources, setLastSources] = useState<RAGSourceRef[]>([]);
  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    let active = true;
    fetch("/api/chat")
      .then((res) => res.json())
      .then((data: { configured?: boolean }) => {
        if (active) {
          setAiMode(data.configured ? "gemini-live" : "demo");
        }
      })
      .catch(() => {
        if (active) setAiMode("demo");
      });
    return () => {
      active = false;
    };
  }, []);

  const stopGenerating = useCallback(() => {
    abortRef.current?.abort();
    setIsLoading(false);
  }, []);

  const sendMessage = useCallback(
    async (text: string) => {
      const trimmed = text.trim();
      if (!trimmed || isLoading) return;

      setError(null);
      const userMsg: ChatMessage = {
        id: `user-${Date.now()}`,
        role: "user",
        content: trimmed,
      };
      const assistantId = `assistant-${Date.now()}`;
      const nextMessages = [...messages, userMsg];

      setMessages([
        ...nextMessages,
        { id: assistantId, role: "assistant", content: "" },
      ]);
      setIsLoading(true);

      abortRef.current?.abort();
      const controller = new AbortController();
      abortRef.current = controller;

      try {
        const res = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          signal: controller.signal,
          body: JSON.stringify({
            mode,
            messages: nextMessages.map((m) => ({
              role: m.role,
              content: m.content,
            })),
            systemInstruction,
            temperature,
          }),
        });

        const modeHeader = res.headers.get("X-AI-Mode");
        if (modeHeader === "gemini-live" || modeHeader === "demo") {
          setAiMode(modeHeader);
        }

        let parsedSources: RAGSourceRef[] = [];
        const rawSources = res.headers.get("X-RAG-Sources");
        if (rawSources) {
          try {
            parsedSources = JSON.parse(
              decodeURIComponent(rawSources)
            ) as RAGSourceRef[];
          } catch {
            parsedSources = [];
          }
        }
        setLastSources(parsedSources);

        if (!res.ok || !res.body) {
          throw new Error("Failed to get AI response");
        }

        const reader = res.body.getReader();
        const decoder = new TextDecoder();
        let accumulated = "";

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          accumulated += decoder.decode(value, { stream: true });
          setMessages((prev) =>
            prev.map((m) =>
              m.id === assistantId
                ? { ...m, content: accumulated, sources: parsedSources }
                : m
            )
          );
        }
      } catch (err) {
        if ((err as Error).name !== "AbortError") {
          setError("Something went wrong while streaming the response.");
          setMessages((prev) =>
            prev.filter((m) => m.id !== assistantId || m.content.length > 0)
          );
        }
      } finally {
        setIsLoading(false);
      }
    },
    [isLoading, messages, mode, systemInstruction, temperature]
  );

  const clearMessages = useCallback(() => {
    abortRef.current?.abort();
    setMessages([]);
    setLastSources([]);
    setError(null);
    setIsLoading(false);
  }, []);

  return {
    messages,
    isLoading,
    error,
    aiMode,
    lastSources,
    sendMessage,
    stopGenerating,
    clearMessages,
  };
}
