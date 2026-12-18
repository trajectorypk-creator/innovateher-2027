'use client';

import { useEffect, useState } from 'react';
import { useToast } from '@/components/Toast';
import { TextInput, Field } from '@/components/ui/Field';
import { formatPKR } from '@/lib/utils';

export default function SettingsPanel() {
  const toast = useToast();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [settings, setSettings] = useState(null);

  useEffect(() => {
    fetch('/api/settings')
      .then((r) => r.json())
      .then((d) => setSettings({ venue: d.venue || '', registrationOpen: !!d.registrationOpen, bankDetails: { ...d.bankDetails }, competitions: d.competitions || [] }))
      .catch(() => toast.error('Could not load settings.'))
      .finally(() => setLoading(false));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const setBank = (k, v) => setSettings((s) => ({ ...s, bankDetails: { ...s.bankDetails, [k]: v } }));
  const setComp = (i, k, v) =>
    setSettings((s) => ({ ...s, competitions: s.competitions.map((c, idx) => (idx === i ? { ...c, [k]: v } : c)) }));

  async function save() {
    setSaving(true);
    try {
      const res = await fetch('/api/settings', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          venue: settings.venue,
          registrationOpen: settings.registrationOpen,
          bankDetails: settings.bankDetails,
          competitions: settings.competitions.map((c) => ({
            id: c.id,
            name: c.name,
            fee: Number(c.fee) || 0,
            minTeam: Number(c.minTeam) || 1,
            maxTeam: Number(c.maxTeam) || 1,
          })),
        }),
      });
      const d = await res.json();
      if (!res.ok) throw new Error(d.error);
      toast.success('Settings saved.');
    } catch {
      toast.error('Could not save settings.');
    } finally {
      setSaving(false);
    }
  }

  if (loading) return <div className="card p-10 text-center text-sm text-slate-400">Loading settings…</div>;
  if (!settings) return <div className="card p-10 text-center text-sm text-slate-400">Settings unavailable.</div>;

  return (
    <div className="space-y-6">
      <div className="card p-6">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h3 className="font-ui text-sm font-bold uppercase tracking-wide text-white">Event &amp; Registration</h3>
            <p className="mt-1 text-xs text-slate-500">Live-edit event details without touching code.</p>
          </div>
          <button
            onClick={() => setSettings((s) => ({ ...s, registrationOpen: !s.registrationOpen }))}
            className={`relative h-7 w-14 flex-none rounded-full border transition ${settings.registrationOpen ? 'border-emerald-500/50 bg-emerald-500/20' : 'border-edge bg-obsidian'}`}
            aria-label="Toggle registration"
          >
            <span className={`absolute top-0.5 h-5 w-5 rounded-full transition-all ${settings.registrationOpen ? 'left-8 bg-emerald-400' : 'left-0.5 bg-slate-500'}`} />
          </button>
        </div>
        <p className={`mt-2 text-sm font-semibold ${settings.registrationOpen ? 'text-emerald-300' : 'text-rose-300'}`}>
          Registration is {settings.registrationOpen ? 'OPEN' : 'CLOSED'}
        </p>

        <div className="mt-5 grid gap-5 sm:grid-cols-2">
          <TextInput label="Venue" value={settings.venue} onChange={(e) => setSettings((s) => ({ ...s, venue: e.target.value }))} placeholder="UIT UNIVERSITY (Usman Institute of Technology University)" className="sm:col-span-2" />
        </div>
      </div>

      <div className="card p-6">
        <h3 className="font-ui text-sm font-bold uppercase tracking-wide text-white">Bank &amp; Payment Accounts</h3>
        <p className="mt-1 text-xs text-slate-500">Shown to participants during registration.</p>
        <div className="mt-5 grid gap-5 sm:grid-cols-2">
          <TextInput label="Bank Name" value={settings.bankDetails.bankName || ''} onChange={(e) => setBank('bankName', e.target.value)} />
          <TextInput label="Account Name" value={settings.bankDetails.accountTitle || ''} onChange={(e) => setBank('accountTitle', e.target.value)} />
          <TextInput label="Account Number" value={settings.bankDetails.accountNumber || ''} onChange={(e) => setBank('accountNumber', e.target.value)} />
          <TextInput label="IBAN" value={settings.bankDetails.iban || ''} onChange={(e) => setBank('iban', e.target.value)} />
          <TextInput label="Easypaisa Account Name" value={settings.bankDetails.easypaisaName || ''} onChange={(e) => setBank('easypaisaName', e.target.value)} />
          <TextInput label="Easypaisa Account Number" value={settings.bankDetails.easypaisa || ''} onChange={(e) => setBank('easypaisa', e.target.value)} />
        </div>
      </div>

      <div className="card p-6">
        <h3 className="font-ui text-sm font-bold uppercase tracking-wide text-white">Competition Fees &amp; Team Sizes</h3>
        <p className="mt-1 text-xs text-slate-500">Fee is the module’s headline rate — a flat per-team fee for team modules, or per participant for solo modules.</p>
        <div className="mt-5 space-y-3">
          {settings.competitions.map((c, i) => (
            <div key={c.id} className="grid items-end gap-3 rounded-xl border border-edge bg-obsidian/40 p-4 sm:grid-cols-12">
              <div className="sm:col-span-5">
                <p className="text-[11px] uppercase tracking-wider text-slate-500">Competition</p>
                <p className="text-sm font-semibold text-slate-100">{c.name}</p>
              </div>
              <Field label="Fee (PKR)" className="sm:col-span-3">
                <input type="number" min="0" className="input" value={c.fee} onChange={(e) => setComp(i, 'fee', e.target.value)} />
              </Field>
              <Field label="Min Team" className="sm:col-span-2">
                <input type="number" min="1" className="input" value={c.minTeam} onChange={(e) => setComp(i, 'minTeam', e.target.value)} />
              </Field>
              <Field label="Max Team" className="sm:col-span-2">
                <input type="number" min="1" className="input" value={c.maxTeam} onChange={(e) => setComp(i, 'maxTeam', e.target.value)} />
              </Field>
            </div>
          ))}
        </div>
        <p className="mt-3 text-xs text-slate-500">
          Robo Race &amp; Circuit Design charge a flat {formatPKR(1500)} per team or {formatPKR(650)} per individual.
        </p>
      </div>

      <div className="sticky bottom-4 flex justify-end">
        <button onClick={save} disabled={saving} className="btn-gold px-8 shadow-gold">
          {saving ? 'Saving…' : 'Save Changes'}
        </button>
      </div>
    </div>
  );
}
