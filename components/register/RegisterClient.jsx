'use client';

import { useEffect, useState } from 'react';
import CompetitionForm from './CompetitionForm';
import VolunteerForm from './VolunteerForm';
import RegistrationSlip from './RegistrationSlip';
import { COMPETITIONS, DEFAULT_SETTINGS } from '@/lib/constants';

export default function RegisterClient({ preselect = '', initialTab = 'competition' }) {
  const [tab, setTab] = useState(initialTab === 'volunteer' ? 'volunteer' : 'competition');
  const [settings, setSettings] = useState({
    competitions: COMPETITIONS.map((c) => ({ ...c })),
    bankDetails: DEFAULT_SETTINGS.bankDetails,
    registrationOpen: true,
    loading: true,
  });
  const [slip, setSlip] = useState(null);

  useEffect(() => {
    fetch('/api/settings')
      .then((r) => r.json())
      .then((d) =>
        setSettings((s) => ({
          // Merge live Settings values (fee / team limits) over the canonical
          // constants so feeMode / normalFee / selectable metadata stays authoritative.
          competitions: COMPETITIONS.map((c) => {
            const live = (d.competitions || []).find((x) => x.id === c.id) || {};
            return {
              ...c,
              ...live,
              name: c.name,
              feeMode: c.feeMode,
              normalFee: c.normalFee,
              individualFee: c.individualFee,
              selectable: c.selectable,
            };
          }),
          bankDetails: d.bankDetails || s.bankDetails,
          registrationOpen: typeof d.registrationOpen === 'boolean' ? d.registrationOpen : true,
          loading: false,
        }))
      )
      .catch(() => setSettings((s) => ({ ...s, loading: false })));
  }, []);

  return (
    <>
      <div className="mx-auto mt-8 flex w-full max-w-md rounded-xl border border-edge bg-panel/70 p-1">
        {[
          { id: 'competition', label: 'Competition Registration' },
          { id: 'volunteer', label: 'Volunteer / Ambassador' },
        ].map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`flex-1 rounded-lg px-4 py-2.5 text-sm font-semibold font-ui transition ${
              tab === t.id ? 'bg-gold-grad text-obsidian shadow-gold' : 'text-slate-300 hover:text-white'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="mt-8">
        {tab === 'competition' ? (
          settings.loading ? (
            <div className="card p-10 text-center text-sm text-slate-400">Loading registration options…</div>
          ) : (
            <CompetitionForm
              competitions={settings.competitions}
              bankDetails={settings.bankDetails}
              registrationOpen={settings.registrationOpen}
              preselect={preselect}
              onSuccess={(data) => setSlip(data.registration)}
            />
          )
        ) : (
          <VolunteerForm />
        )}
      </div>

      <RegistrationSlip registration={slip} onClose={() => setSlip(null)} />
    </>
  );
}
