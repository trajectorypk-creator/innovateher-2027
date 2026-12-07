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

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {WORKSHOPS.map((w, i) => {
            const Icon = WORKSHOP_ICONS[i];
            return (
              <div key={w.title} className="card card-hover p-7">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-gold/25 bg-gold/10 text-gold-light">
                  {Icon && <Icon className="h-5 w-5" strokeWidth={1.75} />}
                </span>
                <h3 className="mt-5 font-display text-lg font-bold uppercase tracking-wide text-white">{w.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-400">{w.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
