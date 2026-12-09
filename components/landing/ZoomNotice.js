import { CalendarClock, Info, Video } from 'lucide-react';
import { EVENT } from '@/lib/constants';

export default function ZoomNotice() {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-cyan-400/25 bg-gradient-to-br from-navy via-navy-deep to-navy-ink p-6 sm:p-8">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />
      <div
        className="pointer-events-none absolute inset-0"
        style={{ background: 'radial-gradient(ellipse 60% 90% at 88% 6%, rgba(14,165,233,0.18) 0%, rgba(14,165,233,0) 70%)' }}
      />
      <Video
        className="pointer-events-none absolute -bottom-6 -right-4 h-40 w-40 text-cyan-400/[0.06]"
        strokeWidth={1.25}
      />

      <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-6">
        <span className="flex h-14 w-14 flex-none items-center justify-center rounded-2xl border border-cyan-400/30 bg-cyan-400/10 text-cyan-300">
          <Video className="h-6 w-6" strokeWidth={1.75} />
        </span>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-3">
            <span className="chip border-amber-400/40 bg-amber-400/10 text-amber-300">
              <CalendarClock className="mr-1.5 h-3.5 w-3.5" strokeWidth={1.75} /> 10 Days Before Event
            </span>
            <span className="font-ui text-xs font-semibold uppercase tracking-[0.2em] text-cyan-300/80">
              Zoom Orientation Session
            </span>
          </div>

          <h2 className="mt-3 font-display text-xl font-bold uppercase tracking-wide text-white sm:text-2xl">
            Online Guidance Before You Compete
          </h2>

          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-300">
            10 days prior to the event (before <strong className="font-semibold text-white">{EVENT.date}</strong>) — a{' '}
            <strong className="font-semibold text-white">Zoom meeting</strong> will be held after registration. Full
            guidance, learning and complete event details will be shared with all registered participants.
          </p>
        </div>
      </div>

      <div className="relative mt-5 flex items-start gap-2 border-t border-white/10 pt-4 text-xs text-slate-400">
        <Info className="mt-0.5 h-4 w-4 flex-none text-cyan-300" strokeWidth={1.75} />
        <p>Register early to receive the Zoom link and preparation material well ahead of the session.</p>
      </div>
    </div>
  );
}
