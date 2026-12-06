'use client';

import { useEffect, useState } from 'react';
import { CircleCheck, CircleDollarSign, ClipboardList, HandHeart, RefreshCw, Timer } from 'lucide-react';
import { StatCard, BarChart, StatusBadge } from './ui';
import { formatPKR } from '@/lib/utils';
import { useToast } from '@/components/Toast';

export default function Overview() {
  const toast = useToast();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  async function load() {
    setLoading(true);
    try {
      const res = await fetch('/api/stats');
      const d = await res.json();
      if (!res.ok) throw new Error(d.error || 'Failed');
      setData(d);
    } catch (err) {
      toast.error('Could not load dashboard stats.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (loading) return <div className="card p-10 text-center text-sm text-slate-400">Loading dashboard…</div>;
  if (!data) return <div className="card p-10 text-center text-sm text-slate-400">No stats available.</div>;

  const { kpis, byCompetition, byCategory } = data;
  const catColors = { junior: 'bg-gold-grad', senior: 'bg-cyber-grad' };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <p className="text-sm text-slate-400">Live snapshot of registrations and payments.</p>
        <button onClick={load} className="btn-ghost btn-xs">
          <RefreshCw className="h-4 w-4" strokeWidth={1.75} /> Refresh
        </button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        <StatCard label="Total Registrations" value={kpis.total} icon={ClipboardList} accent="cyber" />
        <StatCard label="Verified Payments" value={kpis.verified} icon={CircleCheck} accent="emerald" />
        <StatCard label="Pending Approvals" value={kpis.pending} icon={Timer} accent="gold" />
        <StatCard label="Total Revenue" value={formatPKR(kpis.revenue)} icon={CircleDollarSign} accent="gold" />
        <StatCard label="Volunteers" value={kpis.volunteers} icon={HandHeart} accent="cyber" />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="card p-6 lg:col-span-2">
          <h3 className="mb-5 font-ui text-sm font-bold uppercase tracking-wide text-white">Registrations by Competition</h3>
          <BarChart data={byCompetition} color="bg-cyber-grad" />
        </div>
        <div className="card p-6">
          <h3 className="mb-5 font-ui text-sm font-bold uppercase tracking-wide text-white">By Category</h3>
          {byCategory.length === 0 ? (
            <p className="py-8 text-center text-sm text-slate-500">No data yet.</p>
          ) : (
            <div className="space-y-4">
              {byCategory.map((c) => (
                <div key={c.name} className="flex items-center justify-between">
                  <span className="capitalize text-slate-300">{c.name} Innovators</span>
                  <span className={`chip border-white/15 tabular-nums text-white`}>
                    <span className={`mr-1.5 inline-block h-2 w-2 rounded-full ${c.name === 'junior' ? 'bg-gold-light' : 'bg-cyber'}`} />
                    {c.count}
                  </span>
                </div>
              ))}
            </div>
          )}

          <div className="mt-6 border-t border-edge pt-5">
            <h4 className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-500">Payment Breakdown</h4>
            <div className="space-y-2 text-sm">
              {[
                { k: 'Verified', v: kpis.verified, s: 'verified' },
                { k: 'Pending', v: kpis.pending, s: 'pending' },
                { k: 'Rejected', v: kpis.rejected, s: 'rejected' },
              ].map((r) => (
                <div key={r.k} className="flex items-center justify-between">
                  <span className="text-slate-400">{r.k}</span>
                  <span className="flex items-center gap-3">
                    <StatusBadge status={r.s} />
                    <span className="w-6 text-right font-semibold tabular-nums text-slate-200">{r.v}</span>
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
