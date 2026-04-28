"use client";

import { BarChart3, Users, Globe, TrendingUp, Clock } from "lucide-react";

const onlineData = [
  { time: "00:00", players: 45 }, { time: "02:00", players: 23 }, { time: "04:00", players: 12 },
  { time: "06:00", players: 18 }, { time: "08:00", players: 56 }, { time: "10:00", players: 127 },
  { time: "12:00", players: 189 }, { time: "14:00", players: 201 }, { time: "16:00", players: 234 },
  { time: "18:00", players: 267 }, { time: "20:00", players: 280 }, { time: "22:00", players: 198 },
];

const geoData = [
  { country: "Russia", flag: "🇷🇺", players: 1245, percentage: 38 },
  { country: "Ukraine", flag: "🇺🇦", players: 567, percentage: 17 },
  { country: "Germany", flag: "🇩🇪", players: 345, percentage: 11 },
  { country: "Poland", flag: "🇵🇱", players: 289, percentage: 9 },
  { country: "Turkey", flag: "🇹🇷", players: 234, percentage: 7 },
  { country: "France", flag: "🇫🇷", players: 189, percentage: 6 },
  { country: "Czech Republic", flag: "🇨🇿", players: 156, percentage: 5 },
  { country: "Kazakhstan", flag: "🇰🇿", players: 123, percentage: 4 },
];

const maxPlayers = Math.max(...onlineData.map(d => d.players));

export default function StatisticsPage() {
  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold">Statistics</h1>
          <p className="text-sm text-text-secondary mt-1">Server metrics and player analytics</p>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <MetricCard icon={Users} label="Online Now" value="280" change="+12%" positive />
        <MetricCard icon={TrendingUp} label="Peak Today" value="280" change="at 20:00" />
        <MetricCard icon={Users} label="Unique Today" value="1,247" change="+5%" positive />
        <MetricCard icon={Clock} label="Avg. Session" value="2h 34m" change="-8%" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Online Chart */}
        <div className="lg:col-span-2 rounded-xl border border-border bg-bg-card backdrop-blur-xl p-6">
          <h3 className="text-sm font-semibold mb-6 flex items-center gap-2">
            <BarChart3 className="w-4 h-4 text-accent-blue" /> Online Players (Today)
          </h3>
          <div className="flex items-end gap-2 h-48">
            {onlineData.map((d, idx) => (
              <div key={idx} className="flex-1 flex flex-col items-center gap-1">
                <span className="text-[10px] text-text-muted">{d.players}</span>
                <div
                  className="w-full rounded-t-md bg-accent-blue/60 hover:bg-accent-blue transition-colors min-h-[4px]"
                  style={{ height: `${(d.players / maxPlayers) * 100}%` }}
                />
                <span className="text-[10px] text-text-muted">{d.time}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Geography */}
        <div className="rounded-xl border border-border bg-bg-card backdrop-blur-xl p-6">
          <h3 className="text-sm font-semibold mb-4 flex items-center gap-2">
            <Globe className="w-4 h-4 text-accent-blue" /> Player Geography
          </h3>
          <div className="space-y-3">
            {geoData.map((geo, idx) => (
              <div key={idx}>
                <div className="flex items-center justify-between mb-1">
                  <div className="flex items-center gap-2">
                    <span className="text-sm">{geo.flag}</span>
                    <span className="text-sm text-text-secondary">{geo.country}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-text-muted">{geo.players}</span>
                    <span className="text-xs font-medium text-text-primary">{geo.percentage}%</span>
                  </div>
                </div>
                <div className="h-1.5 rounded-full bg-bg-secondary overflow-hidden">
                  <div className="h-full rounded-full bg-accent-blue/60" style={{ width: `${geo.percentage}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function MetricCard({ icon: Icon, label, value, change, positive }: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
  change: string;
  positive?: boolean;
}) {
  return (
    <div className="rounded-xl border border-border bg-bg-card backdrop-blur-xl p-5">
      <div className="flex items-center gap-3 mb-3">
        <div className="w-9 h-9 rounded-lg bg-accent-blue/15 flex items-center justify-center">
          <Icon className="w-4 h-4 text-accent-blue" />
        </div>
        <span className="text-xs text-text-muted uppercase tracking-wider">{label}</span>
      </div>
      <div className="text-2xl font-bold">{value}</div>
      <div className={`text-xs mt-1 ${positive ? "text-success" : "text-text-muted"}`}>{change}</div>
    </div>
  );
}
