import { Info } from 'lucide-react';
import { EVENT, CATEGORIES, EARLY_BIRD_NOTE } from '@/lib/constants';
import { formatPKR } from '@/lib/utils';

export default function SummarySidebar({
  competition,
  category,
  teamType,
  teamSize,
  maxTeam,
  feePerParticipant,
  feeMode = 'per-person',
  totalFee,
  normalTotalFee,
  bankDetails,
}) {
  const catName = CATEGORIES.find((c) => c.id === category)?.name;
  const isTeamPrice = teamType === 'team' || feeMode === 'per-team';
  const showDiscount = Number(normalTotalFee) > Number(totalFee);
  const teamSizeLabel = teamType === 'team' ? `Up to ${maxTeam || teamSize} members` : '1 participant';
  const rows = [
    { label: 'Event Date', value: EVENT.date },
    { label: 'Time', value: EVENT.time },
    { label: 'Venue', value: EVENT.venue },
    { label: 'Competition', value: competition?.name || '—' },
    { label: 'Category', value: catName || '—' },
    { label: 'Team Type', value: teamType === 'team' ? 'Team' : 'Individual' },
    { label: 'Team Size', value: teamSizeLabel },
    { label: isTeamPrice ? 'Team Fee (Early Bird)' : 'Fee / Participant', value: formatPKR(feePerParticipant) },
  ];

  return (
    <aside className="lg:sticky lg:top-24">
      <div className="card overflow-hidden">
        <div className="bg-cyber-grad px-6 py-4">
          <p className="font-display text-sm font-bold uppercase tracking-wider text-white">Registration Summary</p>
        </div>
        <div className="p-6">
          <dl className="space-y-3 text-sm">
            {rows.map((r) => (
              <div key={r.label} className="flex items-start justify-between gap-4">
                <dt className="text-slate-500">{r.label}</dt>
                <dd className="text-right font-medium tabular-nums text-slate-200">{r.value}</dd>
              </div>
            ))}
          </dl>

          <div className="my-5 divider-glow" />

          <div className="flex items-baseline justify-between">
            <span className="font-ui text-sm font-semibold uppercase tracking-wide text-slate-300">Total Fee</span>
            <div className="flex items-baseline gap-2">
              {showDiscount && (
                <span className="text-sm text-slate-500 line-through">{formatPKR(normalTotalFee)}</span>
              )}
              <span className="font-display text-2xl font-black tabular-nums text-gold-light">{formatPKR(totalFee)}</span>
            </div>
          </div>
          {showDiscount && (
            <span className="mt-3 inline-flex rounded-full border border-amber-400/40 bg-amber-400/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-amber-300">
              {EARLY_BIRD_NOTE}
            </span>
          )}

          <div className="mt-4 rounded-lg border border-cyan-400/25 bg-cyan-400/5 p-3 text-xs text-cyan-200/90">
            <p className="font-semibold text-cyan-300">Mandatory Add-on</p>
            <p className="mt-1">Tech Quiz-Jeopardy (Included — no Registration charges)</p>
          </div>

          {bankDetails?.accountNumber && (
            <div className="mt-4 rounded-lg border border-edge bg-obsidian/60 p-3 text-xs text-slate-400">
              <p className="font-semibold text-slate-300">Pay to</p>
              <p className="mt-1">
                {bankDetails.accountTitle} — <span className="font-mono text-slate-200">{bankDetails.accountNumber}</span> ({bankDetails.bankName})
              </p>
              {bankDetails.easypaisa && (
                <p className="mt-1">
                  {bankDetails.easypaisaName} — <span className="font-mono text-slate-200">{bankDetails.easypaisa}</span> (Easypaisa)
                </p>
              )}
            </div>
          )}

          <div className="mt-5 flex items-start gap-2 rounded-lg border border-gold/25 bg-gold/5 p-3 text-xs text-amber-200/90">
            <Info className="mt-0.5 h-4 w-4 flex-none" strokeWidth={1.75} />
            <p>Payment is manually verified by our team. Your registration slip is issued immediately; verification usually completes within 24–48 hours.</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
