import Link from 'next/link';
import WingMotif from '../WingMotif';
import { EVENT } from '@/lib/constants';

export default function CTABanner() {
  return (
    <section className="shell pb-4 pt-10">
      <div className="relative overflow-hidden rounded-3xl bg-hero-grad p-10 text-center sm:p-16">
        <WingMotif className="pointer-events-none absolute -left-8 top-1/2 hidden h-56 -translate-y-1/2 opacity-60 sm:block" />
        <WingMotif flip className="pointer-events-none absolute -right-8 top-1/2 hidden h-56 -translate-y-1/2 opacity-60 sm:block" />

        <div className="relative z-10">
          <p className="font-ui text-xs font-semibold uppercase tracking-[0.35em] text-slate-300">
            {EVENT.date} · {EVENT.time}
          </p>
          <h2 className="mt-4 font-display text-3xl font-black uppercase tracking-tight text-white sm:text-5xl">
            See You at InnovateHER 2027
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-slate-300">
            Seats are limited and registration closes soon. Secure your place and be part of Pakistan’s first-ever girls
            in tech festival.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href="/register" className="btn-gold px-8 py-3.5 text-base">
              Register Now
            </Link>
            <Link href="/register?tab=volunteer" className="btn-ghost px-8 py-3.5 text-base">
              Become a Volunteer
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
