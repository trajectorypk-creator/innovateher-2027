import Link from 'next/link';
import { Calendar, Clock, MapPin, Users } from 'lucide-react';
import { EVENT } from '@/lib/constants';

const RAIL_TRACKS = ['ROBOTICS: ROBO RACE', 'CIRCUIT DESIGN', 'TECH QUIZ', 'AI CREATIVE POSTER', 'ROBO RACE', 'AI POSTER'];
const RAIL_THEME = ['INNOVATEHER 2027', 'IMAGINE', 'INNOVATE', 'INSPIRE', 'GIRLS IN TECH', '28 JAN 2027'];

function RailContent({ items, bulletClass, flip = false }) {
  return (
    <span
      className="flex-none whitespace-nowrap font-display text-xs font-semibold uppercase tracking-[0.25em] text-white/20"
      style={{ writingMode: 'vertical-rl', transform: flip ? 'rotate(180deg)' : undefined }}
    >
      {[...items, ...items].map((t, i) => (
        <span key={`${t}-${i}`}>
          {t}
          <span className={bulletClass}>  •  </span>
        </span>
      ))}
    </span>
  );
}

export default function Hero({ venue = EVENT.venue }) {
  const info = [
    { Icon: Calendar, label: 'Date', value: EVENT.date },
    { Icon: Clock, label: 'Time', value: EVENT.time },
    { Icon: MapPin, label: 'Venue', value: venue },
    { Icon: Users, label: 'Eligibility', value: EVENT.participants },
  ];

  return (
    <section id="home" className="relative overflow-hidden">
      <div
        className="relative"
        style={{ background: 'linear-gradient(180deg, #040B1A 0%, #071E3D 48%, #0B0E14 100%)' }}
      >
        {/* 1. Multi-layer ambient spotlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 select-none"
          style={{
            background:
              'radial-gradient(ellipse 62% 50% at 50% 32%, rgba(14,165,233,0.20) 0%, rgba(29,78,216,0.18) 36%, rgba(29,78,216,0) 72%)',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 select-none"
          style={{
            background:
              'radial-gradient(ellipse 48% 34% at 50% 84%, rgba(245,158,11,0.06) 0%, rgba(245,158,11,0) 72%)',
          }}
        />

        {/* 2. Subtle tech grid with radial fade */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 select-none"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
            WebkitMaskImage: 'radial-gradient(ellipse at center, black 35%, transparent 80%)',
            maskImage: 'radial-gradient(ellipse at center, black 35%, transparent 80%)',
          }}
        />

        {/* 3. Faint watermark typography */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-[42%] -translate-x-1/2 -translate-y-1/2 select-none whitespace-nowrap font-display text-[21vw] font-black uppercase leading-none tracking-[0.12em] text-white opacity-[0.03]"
        >
          INNOVATEHER
        </span>

        {/* Vertical scrolling competition rails */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-0 hidden w-12 select-none overflow-hidden border-r border-white/5 lg:flex"
          style={{
            WebkitMaskImage: 'linear-gradient(to bottom, transparent, black 18%, black 82%, transparent)',
            maskImage: 'linear-gradient(to bottom, transparent, black 18%, black 82%, transparent)',
          }}
        >
          <div className="flex flex-col items-center animate-marquee-up">
            <RailContent items={RAIL_TRACKS} bulletClass="text-amber-400/50" flip />
            <RailContent items={RAIL_TRACKS} bulletClass="text-amber-400/50" flip />
          </div>
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-0 hidden w-12 select-none overflow-hidden border-l border-white/5 lg:flex"
          style={{
            WebkitMaskImage: 'linear-gradient(to bottom, transparent, black 18%, black 82%, transparent)',
            maskImage: 'linear-gradient(to bottom, transparent, black 18%, black 82%, transparent)',
          }}
        >
          <div className="flex flex-col items-center animate-marquee-down">
            <RailContent items={RAIL_THEME} bulletClass="text-cyan-400/50" />
            <RailContent items={RAIL_THEME} bulletClass="text-cyan-400/50" />
          </div>
        </div>

        <div className="shell relative z-10 flex flex-col items-center py-20 text-center sm:py-28">
          <span className="pill animate-fadeUp border-gold/40 bg-gold/10 text-amber-200">
            <span className="h-1.5 w-1.5 rounded-full bg-gold-light" />
            {EVENT.subtitle}
          </span>

          <p className="mt-6 font-ui text-xs font-semibold uppercase tracking-[0.4em] text-slate-300 animate-fadeUp animate-delay-1">
            Organized by {EVENT.organizer}
          </p>

          <h1 className="mt-4 max-w-4xl font-display text-4xl font-black uppercase leading-[1.05] tracking-tight text-white animate-fadeUp animate-delay-1 sm:text-6xl lg:text-7xl">
            Girls in Tech:
            <span className="mt-2 block bg-gradient-to-r from-gold-light via-amber-300 to-gold bg-clip-text text-transparent">
              InnovateHER 2027
            </span>
          </h1>

          <p className="mt-6 max-w-2xl font-tech text-lg font-semibold text-slate-200 animate-fadeUp animate-delay-2 sm:text-xl">
            “{EVENT.tagline}”
          </p>

          <dl className="mt-9 grid w-full max-w-4xl grid-cols-1 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur animate-fadeUp animate-delay-3 sm:grid-cols-2 lg:grid-cols-4">
            {info.map(({ Icon, label, value }, i) => (
              <div
                key={label}
                className={`flex min-w-0 items-center gap-3 border-white/10 px-4 py-3.5 text-left ${i > 0 ? 'border-t' : ''} ${
                  i === 1 ? 'sm:border-t-0' : ''
                } ${i % 2 === 1 ? 'sm:border-l' : ''} ${i >= 2 ? 'lg:border-t-0' : ''} ${i > 0 ? 'lg:border-l' : ''}`}
              >
                <span className="flex h-9 w-9 flex-none items-center justify-center rounded-lg border border-white/10 bg-white/5 text-indigo-300">
                  <Icon className="h-4 w-4" strokeWidth={1.75} />
                </span>
                <span className="min-w-0">
                  <dt className="text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-400">{label}</dt>
                  <dd className="break-words text-xs font-semibold tabular-nums text-slate-100 sm:text-sm">{value}</dd>
                </span>
              </div>
            ))}
          </dl>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row animate-fadeUp animate-delay-3">
            <Link href="/register" className="btn-gold px-7 py-3.5 text-base">
              Register Now
            </Link>
            <Link href="/#competitions" className="btn-ghost px-7 py-3.5 text-base">
              Explore Challenges
            </Link>
          </div>

          <p className="mt-6 text-xs text-slate-400">
            {EVENT.duration} · {EVENT.organizerDesc}
          </p>
        </div>

        {/* 5. Crisp bottom horizon glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-6 h-28 select-none"
          style={{ background: 'radial-gradient(ellipse 68% 100% at 50% 100%, rgba(14,165,233,0.14) 0%, rgba(14,165,233,0) 70%)' }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-6 h-px select-none"
          style={{ background: 'linear-gradient(90deg, rgba(14,165,233,0) 0%, rgba(14,165,233,0.55) 50%, rgba(14,165,233,0) 100%)' }}
        />

        <div className="relative z-10 h-6 bg-obsidian" style={{ borderTopLeftRadius: '50% 100%', borderTopRightRadius: '50% 100%' }} />
      </div>
    </section>
  );
}
