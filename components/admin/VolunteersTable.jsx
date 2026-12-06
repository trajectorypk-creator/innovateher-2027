'use client';

import { useCallback, useEffect, useState } from 'react';
import { Download } from 'lucide-react';
import { Modal, StatusBadge } from './ui';
import { useToast } from '@/components/Toast';
import { isoDate } from '@/lib/utils';

export default function VolunteersTable() {
  const toast = useToast();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState('');
  const [selected, setSelected] = useState(null);
  const [filters, setFilters] = useState({ q: '', status: '', role: '' });

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      Object.entries(filters).forEach(([k, v]) => v && params.set(k, v));
      const res = await fetch(`/api/volunteers?${params.toString()}`);
      const d = await res.json();
      if (!res.ok) throw new Error();
      setItems(d.items || []);
    } catch {
      toast.error('Could not load volunteers.');
    } finally {
      setLoading(false);
    }
  }, [filters, toast]);

  useEffect(() => {
    const t = setTimeout(load, 250);
    return () => clearTimeout(t);
  }, [load]);

  async function updateStatus(id, status) {
    setBusyId(id);
    try {
      const res = await fetch(`/api/volunteers/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
      });
      if (!res.ok) throw new Error();
      setItems((arr) => arr.map((v) => (v._id === id ? { ...v, status } : v)));
      if (selected?._id === id) setSelected((s) => ({ ...s, status }));
      toast.success(`Marked as ${status}.`);
    } catch {
      toast.error('Update failed.');
    } finally {
      setBusyId('');
    }
  }

  async function remove(id) {
    setBusyId(id);
    try {
      const res = await fetch(`/api/volunteers/${id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error();
      setItems((arr) => arr.filter((v) => v._id !== id));
      if (selected?._id === id) setSelected(null);
      toast.success('Deleted.');
    } catch {
      toast.error('Delete failed.');
    } finally {
      setBusyId('');
    }
  }

  const set = (k, v) => setFilters((f) => ({ ...f, [k]: v }));

  return (
    <div className="space-y-5">
      <div className="card p-4">
        <div className="grid gap-3 lg:grid-cols-12">
          <input className="input lg:col-span-6" placeholder="Search by ID, name, email or institution…" value={filters.q} onChange={(e) => set('q', e.target.value)} />
          <select className="input lg:col-span-3" value={filters.role} onChange={(e) => set('role', e.target.value)}>
            <option value="">All Roles</option>
            <option value="volunteer">Volunteer</option>
            <option value="ambassador">Ambassador</option>
          </select>
          <select className="input lg:col-span-2" value={filters.status} onChange={(e) => set('status', e.target.value)}>
            <option value="">All Statuses</option>
            <option value="pending">Pending</option>
            <option value="approved">Approved</option>
            <option value="rejected">Rejected</option>
          </select>
          <a href="/api/volunteers/export" className="btn-gold lg:col-span-1 whitespace-nowrap px-3"><Download className="h-4 w-4" strokeWidth={1.75} /> CSV</a>
        </div>
      </div>

      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="tbl min-w-[820px]">
            <thead>
              <tr>
                <th>Vol ID</th>
                <th>Name</th>
                <th>Role</th>
                <th>Contact</th>
                <th>Institution / City</th>
                <th>Status</th>
                <th className="text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan={7} className="py-10 text-center text-slate-400">Loading…</td></tr>
              ) : items.length === 0 ? (
                <tr><td colSpan={7} className="py-10 text-center text-slate-400">No applications found.</td></tr>
              ) : (
                items.map((v) => (
                  <tr key={v._id}>
                    <td className="font-mono text-xs font-semibold text-gold-light">{v.volId}</td>
                    <td className="font-medium text-slate-100">{v.fullName}</td>
                    <td className="capitalize text-slate-300">{v.role}</td>
                    <td>
                      <p className="text-xs text-slate-300">{v.email}</p>
                      <p className="text-xs text-slate-500">{v.phone}</p>
                    </td>
                    <td>
                      <p className="text-xs text-slate-300">{v.institution || '—'}</p>
                      <p className="text-xs text-slate-500">{v.city || '—'}</p>
                    </td>
                    <td><StatusBadge status={v.status} /></td>
                    <td>
                      <div className="flex justify-end gap-1.5">
                        <button onClick={() => setSelected(v)} className="btn-ghost btn-xs">View</button>
                        {v.status !== 'approved' && (
                          <button onClick={() => updateStatus(v._id, 'approved')} disabled={busyId === v._id} className="btn-cyber btn-xs">Approve</button>
                        )}
                        {v.status !== 'rejected' && (
                          <button onClick={() => updateStatus(v._id, 'rejected')} disabled={busyId === v._id} className="btn-ghost btn-xs">Reject</button>
                        )}
                        <button onClick={() => remove(v._id)} disabled={busyId === v._id} className="btn-danger btn-xs">Delete</button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
        <div className="border-t border-edge px-4 py-3 text-xs text-slate-500">
          {items.length} application{items.length === 1 ? '' : 's'} shown
        </div>
      </div>

      <Modal open={!!selected} onClose={() => setSelected(null)} title={`Volunteer · ${selected?.volId || ''}`}>
        {selected && (
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <StatusBadge status={selected.status} />
              <span className="chip border-white/15 bg-white/5 capitalize text-slate-300">{selected.role}</span>
              <span className="text-xs text-slate-500">{isoDate(selected.createdAt)}</span>
            </div>
            <dl className="space-y-2 text-sm">
              {[
                ['Full Name', selected.fullName],
                ['Email', selected.email],
                ['Phone', selected.phone],
                ['CNIC', selected.cnic || '—'],
                ['Institution', selected.institution || '—'],
                ['Education Level', selected.educationLevel || '—'],
                ['City', selected.city || '—'],
              ].map(([k, val]) => (
                <div key={k} className="flex justify-between gap-4 border-b border-edge/60 pb-2">
                  <dt className="text-slate-500">{k}</dt>
                  <dd className="text-right text-slate-200">{val}</dd>
                </div>
              ))}
            </dl>
            {selected.motivation && (
              <div>
                <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-slate-500">Motivation</p>
                <p className="rounded-lg border border-edge bg-obsidian/50 p-3 text-sm text-slate-300">{selected.motivation}</p>
              </div>
            )}
            <div className="flex justify-end gap-3 pt-2">
              {selected.status !== 'approved' && (
                <button onClick={() => updateStatus(selected._id, 'approved')} className="btn-cyber">Approve</button>
              )}
              {selected.status !== 'rejected' && (
                <button onClick={() => updateStatus(selected._id, 'rejected')} className="btn-ghost">Reject</button>
              )}
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
