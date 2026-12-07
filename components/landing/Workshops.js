import { BookOpen, Mic, RadioTower } from 'lucide-react';
import { WORKSHOPS } from '@/lib/constants';

const WORKSHOP_ICONS = [BookOpen, Mic, RadioTower];

export default function Workshops() {
  return (
    <section id="workshops" className="relative py-20">
      <div className="shell">
        <div className="text-center">
          <span className="section-eyebrow">Interactive Learning Sessions</span>
          <h2 className="section-title">Explore. Learn. Get Inspired.</h2>
          <p className="mx-auto mt-4 max-w-2xl text-slate-400">
            Beyond the competition floor — hands-on sessions, real-world demos and stories from women shaping technology.
          </p>
        </div>

        <div className="mt-8 flex flex-col space-y-4">
          {WORKSHOPS.map((w, i) => {
            const Icon = WORKSHOP_ICONS[i];
            const num = String(i + 1).padStart(2, '0');
            const points = (w.desc.match(/[^.]+\./g) || []).map((s) => s.trim()).filter(Boolean);
            const asList = points.length > 1;

            return (
              <div
                key={w.title}
                className="flex flex-col gap-5 rounded-xl border border-white/10 bg-[#0D131F] p-6 transition-colors hover:border-cyan-400/35 md:flex-row md:items-center md:justify-between"
              >
                <div className="flex items-center gap-4 md:w-80 md:flex-none">
                  <span className="flex h-12 w-12 flex-none items-center justify-center rounded-xl border border-cyan-400/25 bg-cyan-400/10 text-cyan-300">
                    {Icon && <Icon className="h-5 w-5" strokeWidth={1.75} />}
                  </span>
                  <div>
                    <span className="font-display text-xs font-bold tracking-[0.25em] text-cyan-400/70">{num}</span>
                    <h3 className="mt-0.5 font-display text-base font-bold uppercase leading-tight tracking-wide text-white">
                      {w.title}
                    </h3>
                  </div>
                </div>

                <div className="hidden h-12 w-px flex-none bg-white/10 md:block" />

                <div className="flex-1">
                  {asList ? (
                    <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                      {points.map((p) => (
                        <li key={p} className="flex gap-2.5 text-sm leading-relaxed text-slate-400">
                          <span className="mt-1.5 h-1.5 w-1.5 flex-none rounded-full bg-cyan-400/60" />
                          <span>{p}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-sm leading-relaxed text-slate-400">{w.desc}</p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
