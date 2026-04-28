"use client";

import { useState } from "react";
import { Send, ChevronDown } from "lucide-react";
import { chatMessages } from "@/lib/data";

const typeColors = {
  global: "bg-accent-blue/20 text-accent-blue",
  team: "bg-success/20 text-success",
  private: "bg-warning/20 text-warning",
};

export default function ChatPage() {
  const [typeFilter, setTypeFilter] = useState("all");
  const [serverFilter, setServerFilter] = useState("all");
  const [newMessage, setNewMessage] = useState("");

  const filtered = chatMessages.filter((m) => {
    const matchesType = typeFilter === "all" || m.type === typeFilter;
    const matchesServer = serverFilter === "all" || m.server === serverFilter;
    return matchesType && matchesServer;
  });

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold">Chat</h1>
          <p className="text-sm text-text-secondary mt-1">Monitor all server chat messages in real-time</p>
        </div>
      </div>

      <div className="flex items-center gap-3 mb-4">
        <div className="relative">
          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="appearance-none pl-4 pr-10 py-2.5 bg-bg-card rounded-lg border border-border text-sm text-text-secondary focus:outline-none focus:border-accent-blue/50 cursor-pointer"
          >
            <option value="all">All types</option>
            <option value="global">Global</option>
            <option value="team">Team</option>
            <option value="private">Private</option>
          </select>
          <ChevronDown className="w-4 h-4 absolute right-3 top-1/2 -translate-y-1/2 text-text-muted pointer-events-none" />
        </div>
        <div className="relative">
          <select
            value={serverFilter}
            onChange={(e) => setServerFilter(e.target.value)}
            className="appearance-none pl-4 pr-10 py-2.5 bg-bg-card rounded-lg border border-border text-sm text-text-secondary focus:outline-none focus:border-accent-blue/50 cursor-pointer"
          >
            <option value="all">All servers</option>
            <option value="Main">Main</option>
            <option value="Modded 2x">Modded 2x</option>
            <option value="Vanilla">Vanilla</option>
          </select>
          <ChevronDown className="w-4 h-4 absolute right-3 top-1/2 -translate-y-1/2 text-text-muted pointer-events-none" />
        </div>
      </div>

      <div className="rounded-xl border border-border bg-bg-card backdrop-blur-xl overflow-hidden">
        <div className="divide-y divide-border/50">
          {filtered.map((msg) => (
            <div key={msg.id} className="flex items-start gap-4 px-5 py-3.5 hover:bg-white/[0.02] transition-colors">
              <div className="w-8 h-8 rounded-lg bg-bg-secondary flex items-center justify-center text-xs font-medium text-text-secondary flex-shrink-0 mt-0.5">
                {msg.player[0]}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-sm font-semibold text-text-primary">{msg.player}</span>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-medium uppercase ${typeColors[msg.type]}`}>
                    {msg.type}
                  </span>
                  <span className="text-xs text-text-muted ml-auto">{msg.server}</span>
                  <span className="text-xs text-text-muted">{msg.time}</span>
                </div>
                <p className="text-sm text-text-secondary">{msg.message}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Send message */}
        <div className="border-t border-border p-4">
          <div className="flex items-center gap-3">
            <input
              type="text"
              placeholder="Send a message to global chat..."
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              className="flex-1 px-4 py-2.5 bg-bg-primary/50 rounded-lg border border-border text-sm placeholder:text-text-muted focus:outline-none focus:border-accent-blue/50"
            />
            <button className="flex items-center gap-2 px-4 py-2.5 bg-accent-blue hover:bg-accent-blue-hover text-white rounded-lg text-sm font-medium transition-colors">
              <Send className="w-4 h-4" />
              Send
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
