"use client";

import * as React from "react";
import { Plus, MessageSquare } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";

export function Sidebar() {
  return (
    <div className="w-64 bg-surface border-r border-surface-border flex flex-col h-full shrink-0">
      <div className="p-4">
        <button className="w-full flex items-center gap-2 bg-primary text-primary-foreground py-3 px-4 rounded-lg font-medium hover:opacity-90 transition-opacity">
          <Plus className="w-5 h-5" />
          New Chat
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-3 py-2 space-y-2">
        {/* Placeholder cho danh sách chat */}
        <div className="text-sm font-semibold text-foreground/50 px-2 py-2">
          Gần đây
        </div>
        {[1, 2, 3].map((item) => (
          <button
            key={item}
            className="w-full flex items-center gap-3 px-3 py-2 text-sm text-left text-foreground hover:bg-surface-border rounded-lg transition-colors truncate"
          >
            <MessageSquare className="w-4 h-4 shrink-0 opacity-70" />
            <span className="truncate">Lịch sử chat {item}</span>
          </button>
        ))}
      </div>

      <div className="p-4 border-t border-surface-border">
        <ThemeToggle />
      </div>
    </div>
  );
}
