'use client';

import { useCallback, useEffect, useState } from 'react';
import { Download, X } from 'lucide-react';
import { Modal, StatusBadge } from './ui';
import { useToast } from '@/components/Toast';
import { formatPKR, isoDate } from '@/lib/utils';
import { CATEGORIES } from '@/lib/constants';

export default function RegistrationsTable({ competitions = [] }) {
  const toast = useToast();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState('');
  const [selected, setSelected] = useState(null);
  const [lightbox, setLightbox] = useState('');
  const [filters, setFilters] = useState({ q: '', competition: '', category: '', status: '' });
  const [confirmDelete, setConfirmDelete] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      Object.entries(filters).forEach(([k, v]) => v && params.set(k, v));
      const res = await fetch(`/api/registrations?${params.toString()}`);
      const d = await res.json();
      if (!res.ok) throw new Error(d.error || 'Failed');
      setItems(d.items || []);
    } catch {
      toast.error('Could not load registrations.');
    } finally {
      setLoading(false);
    }
  }, [filters, toast]);

  useEffect(() => {
    const t = setTimeout(load, 250);
    return () => clearTimeout(t);
  }, [load]);

  async function updateStatus(id, paymentStatus) {
    setBusyId(id);
    try {
      const res = await fetch(`/api/registrations/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ paymentStatus }),
      });
      if (!res.ok) throw new Error();
      setItems((arr) => arr.map((r) => (r._id === id ? { ...r, paymentStatus } : r)));
      if (selected?._id === id) setSelected((s) => ({ ...s, paymentStatus }));
      toast.success(`Marked as ${paymentStatus}.`);
    } catch {
      toast.error('Update failed.');
    } finally {
      setBusyId('');
    }
  }

  async function remove(id) {
    setBusyId(id);
    try {
      const res = await fetch(`/api/registrations/${id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error();
      setItems((arr) => arr.filter((r) => r._id !== id));
      setConfirmDelete(null);
      if (selected?._id === id) setSelected(null);
      toast.success('Registration deleted.');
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
          <input
            className="input lg:col-span-4"
            placeholder="Search by Reg ID, name, email or institution…"
            value={filters.q}
            onChange={(e) => set('q', e.target.value)}
          />
          <select className="input lg:col-span-3" value={filters.competition} onChange={(e) => set('competition', e.target.value)}>
            <option value="">All Competitions</option>
            {competitions.map((c) => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>
          <select className="input lg:col-span-2" value={filters.category} onChange={(e) => set('category', e.target.value)}>
            <option value="">All Categories</option>
            {CATEGORIES.map((c) => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>
          <select className="input lg:col-span-2" value={filters.status} onChange={(e) => set('status', e.target.value)}>
            <option value="">All Statuses</option>
            <option value="pending">Pending</option>
            <option value="verified">Verified</option>
            <option value="rejected">Rejected</option>
          </select>
          <a href="/api/registrations/export" className="btn-gold lg:col-span-1 whitespace-nowrap px-3">
            <Download className="h-4 w-4" strokeWidth={1.75} /> CSV
          </a>
        </div>
      </div>

      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="tbl min-w-[900px]">
            <thead>
              <tr>
                <th>Reg ID</th>
                <th>Lead Participant</th>
                <th>Competition</th>
                <th>Category</th>
                <th>Team</th>
                <th>Fee</th>
                <th>Status</th>
                <th className="text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan={8} className="py-10 text-center text-slate-400">Loading…</td></tr>
              ) : items.length === 0 ? (
                <tr><td colSpan={8} className="py-10 text-center text-slate-400">No registrations found.</td></tr>
              ) : (
                items.map((r) => (
                  <tr key={r._id}>
                    <td className="font-mono text-xs font-semibold text-gold-light">{r.regId}</td>
                    <td>
                      <p className="font-medium text-slate-100">{r.lead?.fullName}</p>
                      <p className="text-xs text-slate-500">{r.lead?.email}</p>
                      <p className="text-xs text-slate-500">{r.lead?.phone}</p>
                    </td>
                    <td className="text-slate-300">{r.competitionName}</td>
                    <td className="capitalize text-slate-300">{r.category}</td>
                    <td className="text-slate-300">{r.teamType === 'team' ? `Team · ${r.teamSize}` : 'Individual'}</td>
                    <td className="tabular-nums text-slate-300">{formatPKR(r.totalFee)}</td>
                    <td><StatusBadge status={r.paymentStatus} /></td>
                    <td>
                      <div className="flex justify-end gap-1.5">
                        <button onClick={() => setSelected(r)} className="btn-ghost btn-xs">View</button>
                        {r.paymentStatus !== 'verified' && (
                          <button onClick={() => updateStatus(r._id, 'verified')} disabled={busyId === r._id} className="btn-cyber btn-xs">Verify</button>
                        )}
                        {r.paymentStatus !== 'rejected' && (
                          <button onClick={() => updateStatus(r._id, 'rejected')} disabled={busyId === r._id} className="btn-ghost btn-xs">Reject</button>
                        )}
                        <button onClick={() => setConfirmDelete(r)} disabled={busyId === r._id} className="btn-danger btn-xs">Delete</button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
        <div className="border-t border-edge px-4 py-3 text-xs text-slate-500">
          {items.length} record{items.length === 1 ? '' : 's'} shown
        </div>
      </div>

      {/* Details modal */}
      <Modal open={!!selected} onClose={() => setSelected(null)} title={`Registration · ${selected?.regId || ''}`} size="lg"
        footer={selected ? (
          <>
            {selected.paymentStatus !== 'verified' && (
              <button onClick={() => updateStatus(selected._id, 'verified')} className="btn-cyber">Verify Payment</button>
            )}
            {selected.paymentStatus !== 'rejected' && (
              <button onClick={() => updateStatus(selected._id, 'rejected')} className="btn-ghost">Reject</button>
            )}
            <button onClick={() => setSelected(null)} className="btn-ghost">Close</button>
          </>
        ) : null}
      >
        {selected && (
          <div className="space-y-5">
            <div className="flex flex-wrap items-center gap-3">
              <StatusBadge status={selected.paymentStatus} />
              <span className="chip border-cyber/40 bg-cyber/10 text-indigo-200">{selected.competitionName}</span>
              <span className="chip border-white/15 bg-white/5 text-slate-300 capitalize">{selected.category} Innovators</span>
              <span className="text-xs text-slate-500">Submitted {isoDate(selected.createdAt)}</span>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="card p-4">
                <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-500">Lead Participant</p>
                <dl className="space-y-2 text-sm">
                  {[
                    ['Name', selected.lead?.fullName],
                    ['Phone', selected.lead?.phone],
                    ['Email', selected.lead?.email],
                    ['CNIC / B-Form', selected.lead?.cnic],
                    ['Institution', selected.lead?.institution],
                    ['Education Level', selected.lead?.educationLevel],
                  ].map(([k, v]) => (
                    <div key={k} className="flex justify-between gap-4">
                      <dt className="text-slate-500">{k}</dt>
                      <dd className="text-right text-slate-200">{v || '—'}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="card p-4">
                <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-500">Payment</p>
                <dl className="space-y-2 text-sm">
                  {[
                    ['Transaction ID', selected.payment?.transactionId],
                    ['Referral Code', selected.payment?.referralCode || '—'],
                    ['Fee / Participant', formatPKR(selected.feePerParticipant)],
                    ['Total Fee', formatPKR(selected.totalFee)],
                  ].map(([k, v]) => (
                    <div key={k} className="flex justify-between gap-4">
                      <dt className="text-slate-500">{k}</dt>
                      <dd className="text-right text-slate-200">{v}</dd>
                    </div>
                  ))}
                </dl>
                {selected.payment?.screenshot ? (
                  <button onClick={() => setLightbox(selected.payment.screenshot)} className="mt-3 block w-full">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={selected.payment.screenshot} alt="Payment screenshot" className="max-h-40 w-full rounded-lg border border-edge object-cover" />
                    <span className="mt-1 block text-xs text-indigo-300">Click to enlarge</span>
                  </button>
                ) : (
                  <p className="mt-3 text-xs text-rose-300">No screenshot uploaded.</p>
                )}
              </div>
            </div>

            <div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
                Team Members {selected.members?.length ? `(${selected.members.length})` : '— Individual Registration'}
              </p>
              {selected.members?.length ? (
                <div className="space-y-3">
                  {selected.members.map((m, i) => (
                    <div key={i} className="card p-4 text-sm">
                      <p className="font-medium text-slate-100">Member {i + 1}: {m.name}</p>
                      <div className="mt-2 grid gap-1 text-xs text-slate-400 sm:grid-cols-2">
                        <span>Email: {m.email || '—'}</span>
                        <span>Phone: {m.phone || '—'}</span>
                        <span>Institution: {m.institution || '—'}</span>
                        <span>Education: {m.educationLevel || '—'} {m.degreeClass ? `· ${m.degreeClass}` : ''}</span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-slate-500">This is an individual registration.</p>
              )}
            </div>
          </div>
        )}
      </Modal>

      {/* Delete confirmation */}
      <Modal
        open={!!confirmDelete}
        onClose={() => setConfirmDelete(null)}
        title="Delete registration"
        footer={
          <>
            <button onClick={() => setConfirmDelete(null)} className="btn-ghost">Cancel</button>
            <button onClick={() => remove(confirmDelete._id)} disabled={busyId === confirmDelete?._id} className="btn-danger">Delete permanently</button>
          </>
        }
      >
        <p className="text-sm text-slate-300">
          Delete registration <span className="font-mono font-semibold text-gold-light">{confirmDelete?.regId}</span> for{' '}
          <strong>{confirmDelete?.lead?.fullName}</strong>? This cannot be undone.
        </p>
      </Modal>

      {/* Lightbox */}
      {lightbox && (
        <div className="fixed inset-0 z-[99] flex items-center justify-center bg-black/90 p-4" onClick={() => setLightbox('')}>
          <button className="absolute right-5 top-5 text-white/70 transition-colors hover:text-white" aria-label="Close">
            <X className="h-6 w-6" strokeWidth={1.75} />
          </button>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={lightbox} alt="Payment screenshot" className="max-h-[90vh] max-w-full rounded-xl border border-edge object-contain" onClick={(e) => e.stopPropagation()} />
        </div>
      )}
    </div>
  );
}
