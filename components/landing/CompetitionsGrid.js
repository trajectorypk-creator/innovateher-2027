'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { Bot, Brain, Check, CircuitBoard, Palette, X } from 'lucide-react';
import { COMPETITIONS, COMPETITION_CATEGORIES, EARLY_BIRD_NOTE } from '@/lib/constants';
import { formatPKR } from '@/lib/utils';

const COMPETITION_ICONS = {
  'robo-race': Bot,
  circuit: CircuitBoard,
  'geo-quiz': Brain,
  poster: Palette,
};

const isIncluded = (c) => c.feeMode === 'included' || c.selectable === false;
const feeSuffix = (c) => (c.feeMode === 'per-team' ? '/team' : '/person');
const individualFeeOf = (c) => c.individualFee ?? c.fee ?? 0;

export default function CompetitionsGrid() {
  const [active, setActive] = useState('All');
  const [selected, setSelected] = useState(null);
  const [fees, setFees] = useState({});

  useEffect(() => {
    fetch('/api/settings')
      .then((r) => r.json())
      .then((d) => {
        if (Array.isArray(d?.competitions)) {
          const map = {};
          d.competitions.forEach((c) => (map[c.id] = c));
          setFees(map);
        }
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setSelected(null);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const list = useMemo(
    () => (active === 'All' ? COMPETITIONS : COMPETITIONS.filter((c) => c.name === active)),
    [active]
  );

  const feeOf = (id) => fees[id]?.fee ?? COMPETITIONS.find((c) => c.id === id)?.fee ?? 0;
  const SelectedIcon = selected ? COMPETITION_ICONS[selected.id] : null;
  const teamOf = (c) => {
    const live = fees[c.id];
    const min = live?.minTeam ?? c.minTeam;
    const max = live?.maxTeam ?? c.maxTeam;
    if (c.feeMode === 'team-or-individual') return `Team ${min}–${max} · or Individual`;
    return min === max ? `${min} member${min > 1 ? 's' : ''}` : `${min}–${max} members`;
  };

  return (
    <section id="competitions" className="shell py-20">
      <div className="text-center">
        <span className="section-eyebrow">Competition Modules</span>
        <h2 className="section-title">Choose Your Challenge</h2>
        <p className="mx-auto mt-4 max-w-2xl text-slate-400">
          Four challenge modules across Robotics, Electronics, STEM Quiz and AI creativity. Open to Female students only.
        </p>
      </div>

      <div className="mt-9 flex flex-wrap justify-center gap-2.5">
        {COMPETITION_CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setActive(cat)}
            className={`chip transition ${
              active === cat
                ? 'border-gold/50 bg-gold-grad text-obsidian'
                : 'border-edge bg-white/5 text-slate-300 hover:border-cyan-400/50 hover:text-white'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <p className="mx-auto mt-5 max-w-2xl rounded-lg border border-cyan-400/25 bg-cyan-400/5 px-4 py-2.5 text-center text-xs text-cyan-200/90">
        <strong className="font-semibold text-cyan-300">Tech Quiz-Jeopardy</strong> — Quiz Challenge is mandatory for all
        teams participating, with no Registration charges.
      </p>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((c) => {
          const Icon = COMPETITION_ICONS[c.id];
          const num = String(COMPETITIONS.findIndex((x) => x.id === c.id) + 1).padStart(2, '0');
          const included = isIncluded(c);
          const early = feeOf(c.id);
          return (
            <article
              key={c.id}
              className="flex flex-col justify-between overflow-hidden rounded-xl border border-white/10 transition-colors duration-200 hover:border-cyan-400/40"
            >
              {/* Teknofest-style poster banner */}
              <div className="relative h-36 overflow-hidden bg-gradient-to-br from-[#061A3A] via-[#092347] to-[#0B1220]">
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
                  style={{ background: 'radial-gradient(ellipse 70% 85% at 72% 120%, rgba(14,165,233,0.18) 0%, rgba(14,165,233,0) 70%)' }}
                />
                {Icon && (
                  <Icon
                    className="pointer-events-none absolute -bottom-4 -right-4 h-28 w-28 text-cyan-400/[0.07]"
                    strokeWidth={1.5}
                  />
                )}

                <div className="relative flex h-full flex-col justify-between p-4">
                  <div className="flex items-center justify-between">
                    <span className="font-display text-xs font-bold tracking-[0.2em] text-cyan-400/70">{num}</span>
                    <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-[11px] font-medium text-slate-200">
                      {c.chip}
                    </span>
                  </div>
                  <div>
                    {c.badge && (
                      <span className="mb-2 flex w-fit rounded-full border border-amber-400/40 bg-amber-400/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-amber-300">
                        {c.badge}
                      </span>
                    )}
                    <h3 className="font-display text-lg font-bold uppercase leading-tight tracking-wide text-white">{c.name}</h3>
                    <p className="mt-1 text-[11px] uppercase tracking-widest text-cyan-300/80">{c.tagline}</p>
                  </div>
                </div>
              </div>

              {/* Info body */}
              <div className="flex flex-1 flex-col justify-between bg-[#0D131F] p-5">
                <div>
                  <p className="line-clamp-3 text-sm leading-relaxed text-slate-400">{c.desc}</p>
                  {c.importantNote && (
                    <p className="mt-3 rounded-md border border-amber-500/25 bg-amber-500/5 px-2.5 py-1.5 text-[11px] leading-relaxed text-amber-200/90">
                      {c.importantNote}
                    </p>
                  )}
                </div>

                <div className="my-4 grid grid-cols-2 gap-3 border-y border-white/5 py-3 text-sm">
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-slate-500">Entry Fee</p>
                    {included ? (
                      <p className="font-semibold text-cyan-300">No Registration Fee</p>
                    ) : c.feeMode === 'team-or-individual' ? (
                      <div className="space-y-0.5">
                        <p className="flex items-baseline gap-1.5">
                          {c.normalFee > early && (
                            <span className="text-xs text-slate-500 line-through">{formatPKR(c.normalFee)}</span>
                          )}
                          <span className="font-semibold tabular-nums text-amber-400">{formatPKR(early)}</span>
                          <span className="text-xs text-slate-500">/team</span>
                        </p>
                        <p className="flex items-baseline gap-1.5">
                          <span className="font-semibold tabular-nums text-amber-400">{formatPKR(individualFeeOf(c))}</span>
                          <span className="text-xs text-slate-500">/person</span>
                        </p>
                      </div>
                    ) : (
                      <p className="flex items-baseline gap-1.5">
                        {c.normalFee > early && (
                          <span className="text-xs text-slate-500 line-through">{formatPKR(c.normalFee)}</span>
                        )}
                        <span className="font-semibold tabular-nums text-amber-400">{formatPKR(early)}</span>
                        <span className="text-xs text-slate-500">{feeSuffix(c)}</span>
                      </p>
                    )}
                  </div>
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-slate-500">Team Size</p>
                    <p className="font-semibold tabular-nums text-slate-200">{included ? 'All participants' : teamOf(c)}</p>
                  </div>
                </div>

                {!included && c.normalFee > early && (
                  <p className="mb-3 text-[11px] font-medium text-amber-300/90">{EARLY_BIRD_NOTE}</p>
                )}

                <div className="flex gap-2">
                  <button
                    onClick={() => setSelected(c)}
                    className="inline-flex flex-1 items-center justify-center rounded-lg border border-white/10 px-4 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:border-white/25"
                  >
                    View Details
                  </button>
                  {included ? (
                    <span className="inline-flex flex-1 items-center justify-center rounded-lg border border-cyan-400/30 bg-cyan-400/10 px-4 py-2.5 text-sm font-semibold text-cyan-300">
                      No Registration Fee
                    </span>
                  ) : (
                    <Link
                      href={`/register?competition=${c.id}`}
                      className="inline-flex flex-1 items-center justify-center rounded-lg border border-amber-500/40 bg-amber-500/10 px-4 py-2.5 text-sm font-semibold text-amber-400 transition-all hover:bg-amber-500 hover:text-slate-950"
                    >
                      Register
                    </Link>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {selected && (
        <div
          className="fixed inset-0 z-[90] flex items-end justify-center bg-black/70 p-0 backdrop-blur-sm sm:items-center sm:p-4"
          onClick={() => setSelected(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-t-3xl border border-white/10 bg-panel p-6 animate-fadeUp sm:rounded-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-cyan-400/25 bg-cyan-400/10 text-cyan-300">
                  {SelectedIcon && <SelectedIcon className="h-5 w-5" strokeWidth={1.75} />}
                </span>
                <div>
                  <h3 className="font-display text-lg font-bold uppercase tracking-wide text-white">{selected.name}</h3>
                  <span className="chip mt-1 border-cyan-400/40 bg-cyan-400/10 text-cyan-300">{selected.tagline}</span>
                </div>
              </div>
              <button onClick={() => setSelected(null)} className="text-slate-400 transition-colors hover:text-white" aria-label="Close">
                <X className="h-5 w-5" strokeWidth={1.75} />
              </button>
            </div>

            <p className="mt-5 text-sm leading-relaxed text-slate-300">{selected.desc}</p>

            {selected.details?.length > 0 && (
              <ul className="mt-4 space-y-2.5">
                {selected.details.map((d) => (
                  <li key={d} className="flex gap-2.5 text-sm text-slate-400">
                    <Check className="mt-0.5 h-4 w-4 flex-none text-gold-light" strokeWidth={1.75} />
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            )}

            {selected.importantNote && (
              <div className="mt-4 rounded-xl border border-amber-500/30 bg-amber-500/5 p-3.5 text-xs leading-relaxed text-amber-200/90">
                <p className="mb-1 font-semibold uppercase tracking-wider text-amber-300">Important</p>
                {selected.importantNote}
              </div>
            )}

            <div className="mt-5 grid grid-cols-2 gap-3 rounded-xl border border-white/10 bg-obsidian/60 p-4 text-sm">
              <div>
                <p className="text-[11px] uppercase tracking-wider text-slate-500">Early Bird Fee</p>
                {isIncluded(selected) ? (
                  <p className="font-semibold text-cyan-300">No Registration Fee</p>
                ) : selected.feeMode === 'team-or-individual' ? (
                  <div className="space-y-0.5">
                    <p className="flex items-baseline gap-1.5">
                      {selected.normalFee > feeOf(selected.id) && (
                        <span className="text-xs text-slate-500 line-through">{formatPKR(selected.normalFee)}</span>
                      )}
                      <span className="font-semibold tabular-nums text-amber-400">{formatPKR(feeOf(selected.id))}</span>
                      <span className="text-xs text-slate-500">/team</span>
                    </p>
                    <p className="flex items-baseline gap-1.5">
                      <span className="font-semibold tabular-nums text-amber-400">{formatPKR(individualFeeOf(selected))}</span>
                      <span className="text-xs text-slate-500">/person</span>
                    </p>
                  </div>
                ) : (
                  <p className="flex items-baseline gap-1.5">
                    {selected.normalFee > feeOf(selected.id) && (
                      <span className="text-xs text-slate-500 line-through">{formatPKR(selected.normalFee)}</span>
                    )}
                    <span className="font-semibold tabular-nums text-amber-400">{formatPKR(feeOf(selected.id))}</span>
                    <span className="text-xs text-slate-500">{feeSuffix(selected)}</span>
                  </p>
                )}
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-wider text-slate-500">Team Size</p>
                <p className="font-semibold tabular-nums text-slate-200">
                  {isIncluded(selected) ? 'All participants' : teamOf(selected)}
                </p>
              </div>
            </div>

            {!isIncluded(selected) && selected.normalFee > feeOf(selected.id) && (
              <p className="mt-3 text-center text-[11px] font-medium text-amber-300/90">{EARLY_BIRD_NOTE}</p>
            )}

            <div className="mt-6 flex gap-3">
              <button onClick={() => setSelected(null)} className="btn-ghost flex-1">Close</button>
              {isIncluded(selected) ? (
                <span className="inline-flex flex-1 items-center justify-center rounded-lg border border-cyan-400/30 bg-cyan-400/10 px-4 py-2.5 text-sm font-semibold text-cyan-300">
                  Included with every registration
                </span>
              ) : (
                <Link href={`/register?competition=${selected.id}`} className="btn-gold flex-1">
                  Register for this Challenge
                </Link>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
