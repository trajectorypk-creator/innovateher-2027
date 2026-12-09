import { Award, BadgeCheck, Medal, Rocket, Sparkles, Trophy } from 'lucide-react';
import { AWARDS } from '@/lib/constants';

const AWARD_ICONS = [Trophy, Medal, Award, Rocket, Sparkles, BadgeCheck];

export default function Awards() {
  return (
    <section id="awards" className="shell overflow-hidden py-20">
      <div className="text-center">
        <span className="section-eyebrow">Awards &amp; Recognition</span>
        <h2 className="section-title">Celebrating Her Achievement</h2>
        <p className="mx-auto mt-4 max-w-2xl text-slate-400">
          Outstanding performers are recognised across every competition track — and every registered student receives a
          participation certificate.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {AWARDS.map((a, i) => {
          const featured = i < 3;
          const Icon = AWARD_ICONS[i] || Award;
          return (
            <div
              key={a.title}
              className={`card card-hover flex h-full min-w-0 flex-col p-6 ${featured ? 'border-gold/30' : ''}`}
            >
              <div className="flex items-center gap-3">
                <span
                  className={`flex h-11 w-11 flex-none items-center justify-center rounded-xl border ${
                    featured ? 'border-gold/30 bg-gold/10 text-gold-light' : 'border-white/10 bg-white/5 text-slate-300'
                  }`}
                >
                  <Icon className="h-5 w-5" strokeWidth={1.75} />
                </span>
                <h3 className={`font-display text-base font-bold uppercase tracking-wide ${featured ? 'text-gold-light' : 'text-white'}`}>
                  {a.title}
                </h3>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-slate-400">{a.desc}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
