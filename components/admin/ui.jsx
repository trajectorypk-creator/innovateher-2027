'use client';

import { useEffect } from 'react';
import { X } from 'lucide-react';

export function Modal({ open, onClose, title, children, footer, size = 'md' }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === 'Escape' && onClose?.();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;
  const width = size === 'lg' ? 'max-w-3xl' : size === 'xl' ? 'max-w-5xl' : 'max-w-lg';

  return (
    <div className="fixed inset-0 z-[95] flex items-start justify-center overflow-y-auto bg-black/75 p-4 backdrop-blur-sm" onClick={onClose}>
      <div className={`my-6 w-full ${width} animate-fadeUp rounded-2xl border border-white/10 bg-panel`} onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
          <h3 className="font-ui text-sm font-bold uppercase tracking-wide text-white">{title}</h3>
          <button onClick={onClose} className="text-slate-400 transition-colors hover:text-white" aria-label="Close">
            <X className="h-5 w-5" strokeWidth={1.75} />
          </button>
        </div>
        <div className="max-h-[72vh] overflow-y-auto p-5">{children}</div>
        {footer && <div className="flex justify-end gap-3 border-t border-white/10 px-5 py-4">{footer}</div>}
      </div>
    </div>
  );
}

export function StatusBadge({ status }) {
  const map = {
    pending: 'border-amber-500/40 bg-amber-500/10 text-amber-300',
    verified: 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300',
    approved: 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300',
    rejected: 'border-rose-500/40 bg-rose-500/10 text-rose-300',
  };
  return <span className={`chip ${map[status] || map.pending}`}>{status}</span>;
}

export function StatCard({ label, value, icon: Icon, accent = 'cyber' }) {
  const accents = {
    cyber: 'border-cyber/40 text-indigo-300',
    gold: 'border-gold/40 text-gold-light',
    emerald: 'border-emerald-500/40 text-emerald-300',
    rose: 'border-rose-500/40 text-rose-300',
  };
  return (
    <div className="card p-5">
      <div className="flex items-start justify-between">
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">{label}</p>
        <span className={`flex h-9 w-9 items-center justify-center rounded-lg border bg-white/[0.03] ${accents[accent]}`}>
          {Icon ? <Icon className="h-4 w-4" strokeWidth={1.75} /> : null}
        </span>
      </div>
      <p className="mt-3 font-display text-2xl font-black tabular-nums text-white">{value}</p>
    </div>
  );
}

export function BarChart({ data = [], color = 'bg-cyber-grad', emptyText = 'No data yet.' }) {
  if (!data.length) return <p className="py-8 text-center text-sm text-slate-500">{emptyText}</p>;
  const max = Math.max(...data.map((d) => d.count), 1);
  return (
    <div className="space-y-3">
      {data.map((d) => (
        <div key={d.name}>
          <div className="mb-1 flex items-center justify-between text-xs">
            <span className="truncate text-slate-300">{d.name || '—'}</span>
            <span className="font-semibold tabular-nums text-slate-400">{d.count}</span>
          </div>
          <div className="h-2.5 w-full overflow-hidden rounded-full bg-obsidian">
            <div className={`h-full rounded-full ${color}`} style={{ width: `${(d.count / max) * 100}%` }} />
          </div>
        </div>
      ))}
    </div>
  );
}
