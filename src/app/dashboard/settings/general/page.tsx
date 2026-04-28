"use client";

import { Settings, Save } from "lucide-react";

export default function GeneralSettingsPage() {
  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold">General Settings</h1>
          <p className="text-sm text-text-secondary mt-1">Configure your project settings</p>
        </div>
      </div>

      <div className="max-w-2xl space-y-6">
        <div className="rounded-xl border border-border bg-bg-card backdrop-blur-xl p-6">
          <h3 className="text-sm font-semibold mb-4 flex items-center gap-2">
            <Settings className="w-4 h-4 text-accent-blue" /> Project Information
          </h3>
          <div className="space-y-4">
            <div>
              <label className="block text-xs text-text-muted mb-1.5">Project Name</label>
              <input
                type="text"
                defaultValue="My Rust Project"
                className="w-full px-4 py-2.5 bg-bg-primary/50 rounded-lg border border-border text-sm focus:outline-none focus:border-accent-blue/50"
              />
            </div>
            <div>
              <label className="block text-xs text-text-muted mb-1.5">Project URL Slug</label>
              <input
                type="text"
                defaultValue="my-rust-project"
                className="w-full px-4 py-2.5 bg-bg-primary/50 rounded-lg border border-border text-sm focus:outline-none focus:border-accent-blue/50"
              />
            </div>
            <div>
              <label className="block text-xs text-text-muted mb-1.5">Description</label>
              <textarea
                defaultValue="A great Rust server community"
                rows={3}
                className="w-full px-4 py-2.5 bg-bg-primary/50 rounded-lg border border-border text-sm focus:outline-none focus:border-accent-blue/50 resize-none"
              />
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-border bg-bg-card backdrop-blur-xl p-6">
          <h3 className="text-sm font-semibold mb-4">Moderation Settings</h3>
          <div className="space-y-4">
            <ToggleSetting label="Auto-parse F7 reports" description="Automatically import reports from the built-in Rust F7 system" defaultChecked />
            <ToggleSetting label="Auto-kick VPN users" description="Automatically kick players using VPN or proxy connections" />
            <ToggleSetting label="Auto-kick restricted profiles" description="Kick players with private/restricted Steam profiles" />
            <ToggleSetting label="Collect sign drawings" description="Save and display all sign content from servers" defaultChecked />
            <ToggleSetting label="Collect combatlog" description="Track all kills and combat events" defaultChecked />
          </div>
        </div>

        <div className="rounded-xl border border-border bg-bg-card backdrop-blur-xl p-6">
          <h3 className="text-sm font-semibold mb-4">Plugin Settings</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-xs text-text-muted mb-1.5">Report Cooldown (seconds)</label>
              <input
                type="number"
                defaultValue={300}
                className="w-full px-4 py-2.5 bg-bg-primary/50 rounded-lg border border-border text-sm focus:outline-none focus:border-accent-blue/50"
              />
            </div>
            <div>
              <label className="block text-xs text-text-muted mb-1.5">Report Reasons (comma-separated)</label>
              <input
                type="text"
                defaultValue="Cheat, Macros, Abuse"
                className="w-full px-4 py-2.5 bg-bg-primary/50 rounded-lg border border-border text-sm focus:outline-none focus:border-accent-blue/50"
              />
            </div>
            <div>
              <label className="block text-xs text-text-muted mb-1.5">Chat Commands</label>
              <input
                type="text"
                defaultValue="report, reports"
                className="w-full px-4 py-2.5 bg-bg-primary/50 rounded-lg border border-border text-sm focus:outline-none focus:border-accent-blue/50"
              />
            </div>
          </div>
        </div>

        <button className="flex items-center gap-2 px-6 py-3 bg-accent-blue hover:bg-accent-blue-hover text-white rounded-xl text-sm font-medium transition-colors">
          <Save className="w-4 h-4" />
          Save changes
        </button>
      </div>
    </div>
  );
}

function ToggleSetting({ label, description, defaultChecked }: { label: string; description: string; defaultChecked?: boolean }) {
  return (
    <div className="flex items-center justify-between">
      <div>
        <div className="text-sm text-text-primary">{label}</div>
        <div className="text-xs text-text-muted mt-0.5">{description}</div>
      </div>
      <label className="relative inline-flex items-center cursor-pointer">
        <input type="checkbox" defaultChecked={defaultChecked} className="sr-only peer" />
        <div className="w-10 h-5 bg-bg-secondary rounded-full peer peer-checked:bg-accent-blue peer-checked:after:translate-x-5 after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all" />
      </label>
    </div>
  );
}
