import * as React from "react";
import { User, Bot } from "lucide-react";

interface ChatMessageProps {
  role: "user" | "ai";
  content: string;
}

export function ChatMessage({ role, content }: ChatMessageProps) {
  const isUser = role === "user";

  return (
    <div
      className={`flex w-full ${isUser ? "justify-end" : "justify-start"} mb-6`}
    >
      <div
        className={`flex max-w-[80%] md:max-w-[70%] gap-4 ${
          isUser ? "flex-row-reverse" : "flex-row"
        }`}
      >
        <div className="shrink-0 mt-1">
          {isUser ? (
            <div className="w-8 h-8 rounded-full bg-foreground text-background flex items-center justify-center">
              <User className="w-5 h-5" />
            </div>
          ) : (
            <div className="w-8 h-8 rounded-full bg-accent text-white flex items-center justify-center">
              <Bot className="w-5 h-5" />
            </div>
          )}
        </div>
        <div
          className={`px-4 py-3 rounded-2xl ${
            isUser
              ? "bg-chat-user text-foreground"
              : "bg-chat-ai border border-surface-border text-foreground"
          }`}
        >
          <p className="text-base leading-relaxed whitespace-pre-wrap">
            {content}
          </p>
        </div>
      </div>
    </div>
  );
}
