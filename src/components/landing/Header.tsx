"use client";

import Link from "next/link";
import { Shield } from "lucide-react";

export function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-border backdrop-blur-xl bg-bg-primary/80">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-accent-blue flex items-center justify-center">
            <Shield className="w-5 h-5 text-white" />
          </div>
          <span className="text-lg font-bold text-text-primary">RustPanel</span>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          <Link href="/pricing" className="text-text-secondary hover:text-text-primary transition-colors text-sm font-medium">
            Pricing
          </Link>
          <Link href="#" className="text-text-secondary hover:text-text-primary transition-colors text-sm font-medium">
            Docs
          </Link>
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-bg-card border border-border text-xs text-text-secondary">
            <span className="w-2 h-2 rounded-full bg-success animate-pulse" />
            <span>152 servers online</span>
            <span className="text-text-muted">·</span>
            <span>12.4k players</span>
            <span className="text-text-muted">·</span>
            <span>284 users</span>
          </div>
          <Link
            href="/dashboard"
            className="px-4 py-2 bg-accent-blue hover:bg-accent-blue-hover text-white text-sm font-medium rounded-lg transition-colors"
          >
            Open app
          </Link>
        </nav>

        <button className="md:hidden text-text-secondary">
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>
    </header>
  );
}
