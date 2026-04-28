"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Shield, Users, MessageSquare, AlertTriangle, Search, Image, Bell,
  BedDouble, VolumeX, Ban, BarChart3, Server, ScrollText, Puzzle,
  Settings, UserCog, CreditCard, TrendingUp
} from "lucide-react";

const moderationItems = [
  { href: "/dashboard/players", icon: Users, label: "Players" },
  { href: "/dashboard/chat", icon: MessageSquare, label: "Chat" },
  { href: "/dashboard/reports", icon: AlertTriangle, label: "Reports" },
  { href: "/dashboard/inspections", icon: Search, label: "Checks" },
  { href: "/dashboard/signs", icon: Image, label: "Drawings" },
  { href: "/dashboard/alerts", icon: Bell, label: "Alerts" },
  { href: "/dashboard/sleeping-bags", icon: BedDouble, label: "Sleeping bags" },
  { href: "/dashboard/mutes", icon: VolumeX, label: "Mutes" },
  { href: "/dashboard/bans", icon: Ban, label: "Bans" },
];

const controlItems = [
  { href: "/dashboard/statistics", icon: BarChart3, label: "Statistics" },
  { href: "/dashboard/staff-performance", icon: TrendingUp, label: "Staff Performance" },
  { href: "/dashboard/servers", icon: Server, label: "Servers" },
  { href: "/dashboard/audit-log", icon: ScrollText, label: "Audit log" },
  { href: "/dashboard/integrations", icon: Puzzle, label: "Integrations" },
  { href: "/dashboard/settings/general", icon: Settings, label: "General" },
  { href: "/dashboard/settings/staff", icon: UserCog, label: "Staff" },
  { href: "/dashboard/settings/billing", icon: CreditCard, label: "Billing" },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-60 h-screen fixed left-0 top-0 bg-bg-sidebar border-r border-border flex flex-col z-50">
      <div className="h-16 flex items-center gap-3 px-5 border-b border-border">
        <div className="w-9 h-9 rounded-lg bg-accent-blue flex items-center justify-center flex-shrink-0">
          <Shield className="w-5 h-5 text-white" />
        </div>
        <span className="text-base font-bold text-text-primary">RustPanel</span>
      </div>

      <div className="flex-1 overflow-y-auto py-4 px-3">
        <div className="relative mb-4">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
          <input
            type="text"
            placeholder="Search..."
            className="w-full pl-10 pr-3 py-2.5 bg-bg-primary/50 rounded-lg border border-border text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent-blue/50"
          />
        </div>

        <div className="text-[10px] uppercase tracking-[0.15em] text-text-muted font-semibold mb-2 px-3">Moderation</div>
        <nav className="space-y-0.5 mb-6">
          {moderationItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href || pathname.startsWith(item.href + "/");
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                  isActive
                    ? "bg-accent-blue/15 text-accent-blue"
                    : "text-text-secondary hover:text-text-primary hover:bg-white/5"
                }`}
              >
                <Icon className="w-[18px] h-[18px]" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="text-[10px] uppercase tracking-[0.15em] text-text-muted font-semibold mb-2 px-3">Control</div>
        <nav className="space-y-0.5">
          {controlItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href || pathname.startsWith(item.href + "/");
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                  isActive
                    ? "bg-accent-blue/15 text-accent-blue"
                    : "text-text-secondary hover:text-text-primary hover:bg-white/5"
                }`}
              >
                <Icon className="w-[18px] h-[18px]" />
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="p-4 border-t border-border">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-bg-secondary flex items-center justify-center text-xs font-bold text-text-secondary border border-border">
            A
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-sm font-semibold text-text-primary truncate">Admin</div>
            <div className="text-xs text-text-muted">Super Admin</div>
          </div>
        </div>
      </div>
    </aside>
  );
}
