"use client";

import { Server, Users, Gauge, MapPin, Calendar, Clock, Plus } from "lucide-react";
import { servers } from "@/lib/data";

export default function ServersPage() {
  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold">Servers</h1>
          <p className="text-sm text-text-secondary mt-1">{servers.filter(s => s.status === "online").length} of {servers.length} servers online</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2.5 bg-accent-blue hover:bg-accent-blue-hover text-white rounded-lg text-sm font-medium transition-colors">
          <Plus className="w-4 h-4" />
          Add server
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4">
        {servers.map((server) => (
          <div key={server.id} className="rounded-xl border border-border bg-bg-card backdrop-blur-xl p-6 hover:border-border-hover transition-all">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${server.status === "online" ? "bg-success/20" : "bg-text-muted/20"}`}>
                  <Server className={`w-5 h-5 ${server.status === "online" ? "text-success" : "text-text-muted"}`} />
                </div>
                <div>
                  <div className="text-base font-semibold text-text-primary">{server.name}</div>
                  <div className="text-xs font-mono text-text-muted">{server.ip}</div>
                </div>
              </div>
              <span className={`w-3 h-3 rounded-full ${server.status === "online" ? "bg-success" : "bg-text-muted"}`} />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <InfoItem icon={Users} label="Players" value={`${server.players}/${server.maxPlayers}`} />
              <InfoItem icon={Gauge} label="FPS" value={`${server.fps}`} />
              <InfoItem icon={MapPin} label="Map Size" value={`${server.size}`} />
              <InfoItem icon={Calendar} label="Wipe" value={server.wipeDate} />
              <InfoItem icon={Clock} label="Uptime" value={server.uptime} />
              <InfoItem icon={MapPin} label="Seed" value={`${server.seed}`} />
            </div>

            <div className="mt-4 pt-4 border-t border-border">
              <div className="flex items-center justify-between">
                <div className="text-xs text-text-muted">Player capacity</div>
                <div className="text-xs text-text-secondary">{Math.round((server.players / server.maxPlayers) * 100)}%</div>
              </div>
              <div className="mt-1.5 h-1.5 rounded-full bg-bg-secondary overflow-hidden">
                <div
                  className="h-full rounded-full bg-accent-blue transition-all"
                  style={{ width: `${(server.players / server.maxPlayers) * 100}%` }}
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function InfoItem({ icon: Icon, label, value }: { icon: React.ComponentType<{ className?: string }>; label: string; value: string }) {
  return (
    <div className="flex items-center gap-2">
      <Icon className="w-3.5 h-3.5 text-text-muted" />
      <div>
        <div className="text-[10px] text-text-muted">{label}</div>
        <div className="text-sm text-text-primary">{value}</div>
      </div>
    </div>
  );
}
