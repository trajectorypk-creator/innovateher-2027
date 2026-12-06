'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { Bot, Brain, Check, CircuitBoard, Globe, Lightbulb, Palette, X } from 'lucide-react';
import { COMPETITIONS, COMPETITION_CATEGORIES } from '@/lib/constants';
import { formatPKR } from '@/lib/utils';

const COMPETITION_ICONS = {
  robotics: Bot,
  circuit: CircuitBoard,
  quiz: Brain,
  poster: Palette,
  innovation: Lightbulb,
  sdgs: Globe,
};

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
    () => (active === 'All' ? COMPETITIONS : COMPETITIONS.filter((c) => c.category === active)),
    [active]
  );

  const feeOf = (id) => fees[id]?.fee ?? COMPETITIONS.find((c) => c.id === id)?.fee ?? 0;
  const SelectedIcon = selected ? COMPETITION_ICONS[selected.id] : null;
  const teamOf = (c) => {
    const live = fees[c.id];
    const min = live?.minTeam ?? c.minTeam;
    const max = live?.maxTeam ?? c.maxTeam;
    return min === max ? `${min} member${min > 1 ? 's' : ''}` : `${min}–${max} members`;
  };

  return (
    <section id="competitions" className="shell py-20">
      <div className="text-center">
        <span className="section-eyebrow">Competitions &amp; Challenges</span>
        <h2 className="section-title">Choose Your Challenge</h2>
        <p className="mx-auto mt-4 max-w-2xl text-slate-400">
          Six cyber-charged challenges across hardware, AI, strategy and sustainability. Open to female students only.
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

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((c) => {
          const Icon = COMPETITION_ICONS[c.id];
          const num = String(COMPETITIONS.findIndex((x) => x.id === c.id) + 1).padStart(2, '0');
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
                      {c.category}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-bold uppercase leading-tight tracking-wide text-white">{c.name}</h3>
                    <p className="mt-1 text-[11px] uppercase tracking-widest text-cyan-300/80">{c.tagline}</p>
                  </div>
                </div>
              </div>

              {/* Info body */}
              <div className="flex flex-1 flex-col justify-between bg-[#0D131F] p-5">
                <p className="line-clamp-2 text-sm leading-relaxed text-slate-400">{c.desc}</p>

                <div className="my-4 grid grid-cols-2 gap-3 border-y border-white/5 py-3 text-sm">
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-slate-500">Entry Fee</p>
                    <p className="font-semibold tabular-nums text-amber-400">
                      {formatPKR(feeOf(c.id))}
                      <span className="text-xs text-slate-500"> /person</span>
                    </p>
                  </div>
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-slate-500">Team Size</p>
                    <p className="font-semibold tabular-nums text-slate-200">{teamOf(c)}</p>
                  </div>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => setSelected(c)}
                    className="inline-flex flex-1 items-center justify-center rounded-lg border border-white/10 px-4 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:border-white/25"
                  >
                    View Details
                  </button>
                  <Link
                    href={`/register?competition=${c.id}`}
                    className="inline-flex flex-1 items-center justify-center rounded-lg border border-amber-500/40 bg-amber-500/10 px-4 py-2.5 text-sm font-semibold text-amber-400 transition-all hover:bg-amber-500 hover:text-slate-950"
                  >
                    Register
                  </Link>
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
                  <span className="chip mt-1 border-cyan-400/40 bg-cyan-400/10 text-cyan-300">{selected.category}</span>
                </div>
              </div>
              <button onClick={() => setSelected(null)} className="text-slate-400 transition-colors hover:text-white" aria-label="Close">
                <X className="h-5 w-5" strokeWidth={1.75} />
              </button>
            </div>

            <p className="mt-5 text-sm leading-relaxed text-slate-300">{selected.desc}</p>

            <ul className="mt-4 space-y-2.5">
              {selected.details.map((d) => (
                <li key={d} className="flex gap-2.5 text-sm text-slate-400">
                  <Check className="mt-0.5 h-4 w-4 flex-none text-gold-light" strokeWidth={1.75} />
                  <span>{d}</span>
                </li>
              ))}
            </ul>

            <div className="mt-5 grid grid-cols-2 gap-3 rounded-xl border border-white/10 bg-obsidian/60 p-4 text-sm">
              <div>
                <p className="text-[11px] uppercase tracking-wider text-slate-500">Entry Fee</p>
                <p className="font-semibold tabular-nums text-amber-400">{formatPKR(feeOf(selected.id))} <span className="text-xs text-slate-500">/person</span></p>
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-wider text-slate-500">Team Size</p>
                <p className="font-semibold tabular-nums text-slate-200">{teamOf(selected)}</p>
              </div>
            </div>

            <div className="mt-6 flex gap-3">
              <button onClick={() => setSelected(null)} className="btn-ghost flex-1">Close</button>
              <Link href={`/register?competition=${selected.id}`} className="btn-gold flex-1">
                Register for this Challenge
              </Link>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
