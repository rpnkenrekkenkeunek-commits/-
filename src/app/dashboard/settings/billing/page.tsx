"use client";

import { CreditCard, Check, ArrowUpRight } from "lucide-react";
import Link from "next/link";

export default function BillingSettingsPage() {
  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold">Billing</h1>
          <p className="text-sm text-text-secondary mt-1">Manage your subscription and payment methods</p>
        </div>
      </div>

      <div className="max-w-3xl space-y-6">
        {/* Current Plan */}
        <div className="rounded-xl border border-accent-blue bg-accent-blue/5 backdrop-blur-xl p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <div className="text-xs text-accent-blue font-medium uppercase tracking-wider mb-1">Current Plan</div>
              <h3 className="text-2xl font-bold">Plus</h3>
              <p className="text-sm text-text-secondary mt-1">500k players · 5 servers · All features</p>
            </div>
            <div className="text-right">
              <div className="text-3xl font-bold">$40</div>
              <div className="text-sm text-text-muted">/month</div>
            </div>
          </div>
          <div className="flex items-center justify-between pt-4 border-t border-accent-blue/20">
            <div className="text-sm text-text-secondary">
              Next billing date: <span className="text-text-primary font-medium">April 15, 2024</span>
            </div>
            <Link href="/pricing" className="flex items-center gap-1.5 text-sm text-accent-blue hover:text-accent-blue-hover font-medium transition-colors">
              Change plan <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Usage */}
        <div className="rounded-xl border border-border bg-bg-card backdrop-blur-xl p-6">
          <h3 className="text-sm font-semibold mb-4">Usage</h3>
          <div className="space-y-4">
            <UsageBar label="Players in database" current={234567} max={500000} />
            <UsageBar label="Connected servers" current={3} max={5} />
          </div>
        </div>

        {/* Payment Method */}
        <div className="rounded-xl border border-border bg-bg-card backdrop-blur-xl p-6">
          <h3 className="text-sm font-semibold mb-4 flex items-center gap-2">
            <CreditCard className="w-4 h-4 text-accent-blue" /> Payment Method
          </h3>
          <div className="flex items-center justify-between p-4 rounded-lg bg-bg-primary/50 border border-border">
            <div className="flex items-center gap-3">
              <div className="w-10 h-7 rounded bg-bg-secondary flex items-center justify-center text-xs font-bold text-text-secondary">
                VISA
              </div>
              <div>
                <div className="text-sm text-text-primary">•••• •••• •••• 4242</div>
                <div className="text-xs text-text-muted">Expires 12/2026</div>
              </div>
            </div>
            <button className="text-sm text-accent-blue hover:text-accent-blue-hover font-medium transition-colors">
              Update
            </button>
          </div>
        </div>

        {/* Billing History */}
        <div className="rounded-xl border border-border bg-bg-card backdrop-blur-xl p-6">
          <h3 className="text-sm font-semibold mb-4">Billing History</h3>
          <div className="space-y-2">
            {[
              { date: "Mar 15, 2024", amount: "$40.00", status: "Paid" },
              { date: "Feb 15, 2024", amount: "$40.00", status: "Paid" },
              { date: "Jan 15, 2024", amount: "$40.00", status: "Paid" },
            ].map((invoice, idx) => (
              <div key={idx} className="flex items-center justify-between p-3 rounded-lg hover:bg-white/[0.02] transition-colors">
                <div className="flex items-center gap-3">
                  <Check className="w-4 h-4 text-success" />
                  <div>
                    <div className="text-sm text-text-primary">{invoice.date}</div>
                    <div className="text-xs text-text-muted">{invoice.status}</div>
                  </div>
                </div>
                <div className="text-sm font-medium text-text-primary">{invoice.amount}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function UsageBar({ label, current, max }: { label: string; current: number; max: number }) {
  const percentage = Math.round((current / max) * 100);
  return (
    <div>
      <div className="flex items-center justify-between mb-1.5">
        <span className="text-sm text-text-secondary">{label}</span>
        <span className="text-sm text-text-primary font-medium">
          {current.toLocaleString()} / {max.toLocaleString()}
        </span>
      </div>
      <div className="h-2 rounded-full bg-bg-secondary overflow-hidden">
        <div
          className={`h-full rounded-full transition-all ${percentage > 80 ? "bg-danger" : percentage > 60 ? "bg-warning" : "bg-accent-blue"}`}
          style={{ width: `${percentage}%` }}
        />
      </div>
      <div className="text-xs text-text-muted mt-1">{percentage}% used</div>
    </div>
  );
}
