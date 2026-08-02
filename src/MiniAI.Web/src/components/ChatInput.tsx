"use client";

import * as React from "react";
import { Send, Paperclip } from "lucide-react";

export function ChatInput() {
  const [input, setInput] = React.useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    // Logic gửi tin nhắn sẽ đặt ở đây
    setInput("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="relative flex items-end w-full max-w-4xl mx-auto bg-surface-border/30 dark:bg-surface-border/20 rounded-2xl border border-surface-border focus-within:ring-1 focus-within:ring-accent focus-within:border-accent transition-all"
    >
      <button
        type="button"
        className="p-3 m-1 text-foreground/50 hover:text-foreground hover:bg-surface-border rounded-xl transition-colors shrink-0"
        title="Đính kèm file"
      >
        <Paperclip className="w-5 h-5" />
      </button>

      <textarea
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Nhập tin nhắn cho MiniAI..."
        className="w-full max-h-48 py-3.5 px-2 bg-transparent outline-none resize-none overflow-y-auto text-foreground placeholder:text-foreground/40 leading-relaxed"
        rows={1}
        onKeyDown={(e) => {
          if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            handleSubmit(e);
          }
        }}
      />

      <button
        type="submit"
        disabled={!input.trim()}
        className="p-3 m-1 text-white bg-accent hover:bg-accent/90 disabled:opacity-50 disabled:hover:bg-accent rounded-xl transition-colors shrink-0"
        title="Gửi tin nhắn"
      >
        <Send className="w-5 h-5" />
      </button>
    </form>
  );
}
