'use client';

import { Download, Printer } from 'lucide-react';
import { EVENT, CATEGORIES } from '@/lib/constants';
import { formatPKR, isoDate } from '@/lib/utils';
import { downloadText } from '@/lib/image';

export default function RegistrationSlip({ registration, onClose }) {
  if (!registration) return null;
  const catName = CATEGORIES.find((c) => c.id === registration.category)?.name || registration.category;

  const lines = [
    `${EVENT.title}`,
    `${EVENT.subtitle}`,
    '',
    `Registration ID : ${registration.regId}`,
    `Competition     : ${registration.competitionName}`,
    `Category        : ${catName}`,
    `Team Type       : ${registration.teamType === 'team' ? 'Team' : 'Individual'}`,
    `Team Size       : ${registration.teamSize}`,
    `Lead Name       : ${registration.lead?.fullName || ''}`,
    `Phone           : ${registration.lead?.phone || ''}`,
    `Email           : ${registration.lead?.email || ''}`,
    `Institution     : ${registration.lead?.institution || ''}`,
    `Total Fee       : ${formatPKR(registration.totalFee)}`,
    `Submitted       : ${isoDate(registration.createdAt)}`,
    '',
    `Payment Status  : PENDING VERIFICATION`,
    '',
    `Event Date      : ${EVENT.date} · ${EVENT.time}`,
    `Venue           : ${EVENT.venue}`,
    `Contact         : ${EVENT.contact}`,
  ].join('\n');

  return (
    <div className="fixed inset-0 z-[95] flex items-center justify-center overflow-y-auto bg-black/75 p-4 backdrop-blur-sm" onClick={onClose}>
      <div className="my-8 w-full max-w-lg animate-fadeUp" onClick={(e) => e.stopPropagation()}>
        <div className="overflow-hidden rounded-2xl border border-edge bg-panel print-slip">
          <div className="bg-hero-grad px-6 py-5 text-center">
            <p className="font-ui text-[11px] font-semibold uppercase tracking-[0.3em] text-slate-300">{EVENT.organizer}</p>
            <h3 className="mt-1 font-display text-xl font-black uppercase tracking-wide text-white">Registration Slip</h3>
            <p className="text-xs text-slate-400">{EVENT.title}</p>
          </div>

          <div className="p-6">
            <div className="rounded-xl border border-gold/40 bg-gold/5 p-4 text-center">
              <p className="text-[11px] uppercase tracking-widest text-slate-400">Registration ID</p>
              <p className="font-display text-2xl font-black tracking-wider text-gold-light">{registration.regId}</p>
            </div>

            <dl className="mt-5 space-y-2.5 text-sm">
              {[
                { k: 'Competition', v: registration.competitionName },
                { k: 'Category', v: catName },
                { k: 'Team Type', v: registration.teamType === 'team' ? `Team (${registration.teamSize})` : 'Individual' },
                { k: 'Lead Name', v: registration.lead?.fullName },
                { k: 'Phone', v: registration.lead?.phone },
                { k: 'Email', v: registration.lead?.email },
                { k: 'Institution', v: registration.lead?.institution },
                { k: 'Total Fee', v: formatPKR(registration.totalFee) },
                { k: 'Submitted', v: isoDate(registration.createdAt) },
              ].map((r) => (
                <div key={r.k} className="flex justify-between gap-4 border-b border-edge/60 pb-2">
                  <dt className="text-slate-500">{r.k}</dt>
                  <dd className="text-right font-medium text-slate-200">{r.v || '—'}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-4 flex items-center justify-between rounded-lg border border-amber-500/30 bg-amber-500/5 px-4 py-2.5 text-xs text-amber-200">
              <span>Payment Status</span>
              <span className="font-bold uppercase tracking-wide">Pending Verification</span>
            </div>

            <p className="mt-4 text-center text-[11px] text-slate-500">
              {EVENT.date} · {EVENT.time} · Venue: {EVENT.venue} · Contact: {EVENT.contact}
            </p>
          </div>
        </div>

        <div className="no-print mt-4 flex flex-col gap-3 sm:flex-row">
          <button onClick={() => window.print()} className="btn-gold flex-1">
            <Printer className="h-4 w-4" strokeWidth={1.75} /> Print Slip
          </button>
          <button onClick={() => downloadText(`${registration.regId}.txt`, lines)} className="btn-ghost flex-1">
            <Download className="h-4 w-4" strokeWidth={1.75} /> Download Slip
          </button>
          <button onClick={onClose} className="btn-ghost flex-1">Close</button>
        </div>
      </div>
    </div>
  );
}
