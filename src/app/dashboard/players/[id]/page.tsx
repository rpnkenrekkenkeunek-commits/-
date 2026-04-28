"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Ban, VolumeX, LogOut, Search, Shield, Clock, Globe, Wifi, Star, Skull, Crosshair, Flag } from "lucide-react";
import { players } from "@/lib/data";

const nicknameHistory = [
  { name: "ShadowHunter", date: "2024-03-15" },
  { name: "Shadow_Hunter", date: "2024-02-20" },
  { name: "DarkShadow", date: "2024-01-10" },
  { name: "xShadowx", date: "2023-12-01" },
];

const sessionHistory = [
  { action: "connected", time: "10:05:01", date: "2024-03-15", ip: "185.12.45.67", reason: null },
  { action: "disconnected", time: "02:30:15", date: "2024-03-15", ip: "185.12.45.67", reason: "Quit" },
  { action: "connected", time: "18:45:00", date: "2024-03-14", ip: "185.12.45.67", reason: null },
  { action: "disconnected", time: "23:15:30", date: "2024-03-13", ip: "185.12.45.67", reason: "Timed out" },
  { action: "connected", time: "14:00:00", date: "2024-03-13", ip: "185.12.45.67", reason: null },
];

const combatLog = [
  { attacker: "ShadowHunter", target: "NightWolf_RU", weapon: "AK-47", distance: "45m", bodypart: "Head", time: "10:10:22" },
  { attacker: "ShadowHunter", target: "xXDestroyerXx", weapon: "LR-300", distance: "32m", bodypart: "Chest", time: "10:08:15" },
  { attacker: "peaceful_farmer", target: "ShadowHunter", weapon: "Compound Bow", distance: "15m", bodypart: "Head", time: "09:55:30" },
  { attacker: "ShadowHunter", target: "RoamKing", weapon: "M249", distance: "67m", bodypart: "Stomach", time: "09:45:00" },
  { attacker: "AK47_Master", target: "ShadowHunter", weapon: "AK-47", distance: "120m", bodypart: "Head", time: "09:30:12" },
];

const teamHistory = [
  { members: ["ShadowHunter", "RustLord2026", "peaceful_farmer"], period: "Current" },
  { members: ["ShadowHunter", "NightWolf_RU"], period: "Mar 10-12, 2024" },
  { members: ["ShadowHunter", "CraftMaster", "RoamKing"], period: "Mar 5-8, 2024" },
];

export default function PlayerProfilePage() {
  const params = useParams();
  const player = players.find((p) => p.id === params.id);

  if (!player) {
    return (
      <div className="flex items-center justify-center h-64">
        <p className="text-text-secondary">Player not found</p>
      </div>
    );
  }

  return (
    <div>
      <Link href="/dashboard/players" className="inline-flex items-center gap-2 text-sm text-text-secondary hover:text-text-primary mb-6 transition-colors">
        <ArrowLeft className="w-4 h-4" />
        Back to players
      </Link>

      {/* Header */}
      <div className="rounded-xl border border-border bg-bg-card backdrop-blur-xl p-6 mb-6">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-4">
            <div className="relative">
              <div className="w-16 h-16 rounded-xl bg-bg-secondary flex items-center justify-center text-2xl font-bold text-text-secondary">
                {player.name[0]}
              </div>
              <span className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-bg-card ${player.status === "online" ? "bg-success" : "bg-text-muted"}`} />
            </div>
            <div>
              <h1 className="text-2xl font-bold">{player.name}</h1>
              <p className="text-sm font-mono text-text-muted mt-1">{player.id}</p>
              <div className="flex items-center gap-3 mt-2">
                <span className="inline-flex px-2.5 py-1 rounded-md text-xs font-medium text-white" style={{ backgroundColor: player.serverColor }}>
                  {player.server}
                </span>
                <span className={`text-xs ${player.status === "online" ? "text-success" : "text-text-muted"}`}>
                  {player.status === "online" ? "Online" : "Offline"}
                </span>
                {player.premium && (
                  <span className="flex items-center gap-1 text-xs text-warning">
                    <Star className="w-3 h-3" /> Premium
                  </span>
                )}
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button className="flex items-center gap-2 px-4 py-2 bg-danger/20 text-danger rounded-lg text-sm font-medium hover:bg-danger/30 transition-colors">
              <Ban className="w-4 h-4" /> Ban
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-warning/20 text-warning rounded-lg text-sm font-medium hover:bg-warning/30 transition-colors">
              <VolumeX className="w-4 h-4" /> Mute
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-bg-secondary text-text-secondary rounded-lg text-sm font-medium hover:bg-bg-secondary/80 transition-colors border border-border">
              <LogOut className="w-4 h-4" /> Kick
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-accent-blue text-white rounded-lg text-sm font-medium hover:bg-accent-blue-hover transition-colors">
              <Search className="w-4 h-4" /> Check
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left column - Info */}
        <div className="space-y-6">
          {/* Steam Info */}
          <div className="rounded-xl border border-border bg-bg-card backdrop-blur-xl p-5">
            <h3 className="text-sm font-semibold mb-4 flex items-center gap-2">
              <Shield className="w-4 h-4 text-accent-blue" /> Steam Information
            </h3>
            <div className="space-y-3">
              <InfoRow label="VAC Bans" value={`${player.vacBans}`} valueClass={player.vacBans > 0 ? "text-danger" : "text-success"} />
              <InfoRow label="Game Bans" value={`${player.gameBans}`} valueClass={player.gameBans > 0 ? "text-danger" : "text-success"} />
              <InfoRow label="Profile" value={player.profileVisibility} />
              <InfoRow label="Created" value={player.createdAt} />
              <InfoRow label="Hours in Rust" value={`${player.hours}h`} />
              <InfoRow label="Hours (2 weeks)" value={`${player.hoursRecent}h`} />
            </div>
          </div>

          {/* Current State */}
          <div className="rounded-xl border border-border bg-bg-card backdrop-blur-xl p-5">
            <h3 className="text-sm font-semibold mb-4 flex items-center gap-2">
              <Globe className="w-4 h-4 text-accent-blue" /> Current State
            </h3>
            <div className="space-y-3">
              <InfoRow label="Server" value={player.server} />
              <InfoRow label="Ping" value={`${player.ping}ms`} />
              <InfoRow label="Status" value={player.alive ? "Alive" : "Dead"} valueClass={player.alive ? "text-success" : "text-danger"} />
              <InfoRow label="Position" value={player.position} />
              <InfoRow label="Language" value={player.language} />
            </div>
          </div>

          {/* Connection Info */}
          <div className="rounded-xl border border-border bg-bg-card backdrop-blur-xl p-5">
            <h3 className="text-sm font-semibold mb-4 flex items-center gap-2">
              <Wifi className="w-4 h-4 text-accent-blue" /> Connection
            </h3>
            <div className="space-y-3">
              <InfoRow label="IP" value={player.ip} mono />
              <InfoRow label="Country" value={`${player.countryFlag} ${player.country}`} />
              <InfoRow label="City" value={player.city} />
              <InfoRow label="Provider" value={player.provider} />
              <InfoRow label="First seen" value={player.firstSeen} />
            </div>
          </div>
        </div>

        {/* Middle column - Stats & Combat */}
        <div className="space-y-6">
          {/* Statistics */}
          <div className="rounded-xl border border-border bg-bg-card backdrop-blur-xl p-5">
            <h3 className="text-sm font-semibold mb-4 flex items-center gap-2">
              <Crosshair className="w-4 h-4 text-accent-blue" /> Statistics
            </h3>
            <div className="grid grid-cols-2 gap-4 mb-4">
              <StatCard label="K/D Ratio" value={player.kd.toFixed(2)} />
              <StatCard label="Kills" value={`${player.kills}`} />
              <StatCard label="Deaths" value={`${player.deaths}`} />
              <StatCard label="Reports" value="6" />
            </div>
          </div>

          {/* Combat Log */}
          <div className="rounded-xl border border-border bg-bg-card backdrop-blur-xl p-5">
            <h3 className="text-sm font-semibold mb-4 flex items-center gap-2">
              <Skull className="w-4 h-4 text-accent-blue" /> Recent Combatlog
            </h3>
            <div className="space-y-2">
              {combatLog.map((log, idx) => (
                <div key={idx} className="flex items-center gap-2 p-2.5 rounded-lg bg-bg-primary/50 text-xs">
                  <span className={`font-medium ${log.attacker === player.name ? "text-success" : "text-danger"}`}>
                    {log.attacker}
                  </span>
                  <span className="text-text-muted">→</span>
                  <span className={`font-medium ${log.target === player.name ? "text-danger" : "text-text-primary"}`}>
                    {log.target}
                  </span>
                  <span className="ml-auto text-text-muted">{log.weapon}</span>
                  <span className="text-text-muted">{log.distance}</span>
                  <span className="text-text-muted">{log.bodypart}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Team History */}
          <div className="rounded-xl border border-border bg-bg-card backdrop-blur-xl p-5">
            <h3 className="text-sm font-semibold mb-4 flex items-center gap-2">
              <Users className="w-4 h-4 text-accent-blue" /> Team History
            </h3>
            <div className="space-y-3">
              {teamHistory.map((team, idx) => (
                <div key={idx} className="p-3 rounded-lg bg-bg-primary/50">
                  <div className="text-xs text-text-muted mb-2">{team.period}</div>
                  <div className="flex flex-wrap gap-1.5">
                    {team.members.map((member) => (
                      <span key={member} className={`px-2 py-1 rounded text-xs ${member === player.name ? "bg-accent-blue/20 text-accent-blue" : "bg-bg-secondary text-text-secondary"}`}>
                        {member}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right column - History */}
        <div className="space-y-6">
          {/* Nickname History */}
          <div className="rounded-xl border border-border bg-bg-card backdrop-blur-xl p-5">
            <h3 className="text-sm font-semibold mb-4 flex items-center gap-2">
              <Flag className="w-4 h-4 text-accent-blue" /> Nickname History
            </h3>
            <div className="space-y-2">
              {nicknameHistory.map((entry, idx) => (
                <div key={idx} className="flex items-center justify-between p-2.5 rounded-lg bg-bg-primary/50">
                  <span className="text-sm text-text-primary">{entry.name}</span>
                  <span className="text-xs text-text-muted">{entry.date}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Session History */}
          <div className="rounded-xl border border-border bg-bg-card backdrop-blur-xl p-5">
            <h3 className="text-sm font-semibold mb-4 flex items-center gap-2">
              <Clock className="w-4 h-4 text-accent-blue" /> Session History
            </h3>
            <div className="space-y-2">
              {sessionHistory.map((session, idx) => (
                <div key={idx} className="flex items-center gap-3 p-2.5 rounded-lg bg-bg-primary/50">
                  <span className={`w-2 h-2 rounded-full ${session.action === "connected" ? "bg-success" : "bg-text-muted"}`} />
                  <div className="flex-1 min-w-0">
                    <div className="text-xs">
                      <span className={session.action === "connected" ? "text-success" : "text-text-secondary"}>
                        {session.action === "connected" ? "Connected" : "Disconnected"}
                      </span>
                      {session.reason && <span className="text-text-muted"> · {session.reason}</span>}
                    </div>
                    <div className="text-xs text-text-muted font-mono mt-0.5">{session.ip}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs text-text-muted">{session.time}</div>
                    <div className="text-xs text-text-muted">{session.date}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function InfoRow({ label, value, valueClass, mono }: { label: string; value: string; valueClass?: string; mono?: boolean }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-xs text-text-muted">{label}</span>
      <span className={`text-sm ${valueClass || "text-text-primary"} ${mono ? "font-mono" : ""}`}>{value}</span>
    </div>
  );
}

function StatCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="p-3 rounded-lg bg-bg-primary/50 text-center">
      <div className="text-lg font-bold text-text-primary">{value}</div>
      <div className="text-xs text-text-muted mt-0.5">{label}</div>
    </div>
  );
}

function Users({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  );
}
