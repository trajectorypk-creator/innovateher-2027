import Link from 'next/link';
import { Calendar, MapPin, Phone, Users } from 'lucide-react';
import { EVENT } from '@/lib/constants';

const exploreLinks = [
  { href: '/#home', label: 'Home' },
  { href: '/#about', label: 'About' },
  { href: '/#competitions', label: 'Competition Modules' },
  { href: '/#workshops', label: 'Interactive Learning Sessions' },
  { href: '/#awards', label: 'Awards' },
];

const registerLinks = [
  { href: '/register', label: 'Competition Registration' },
  { href: '/register?tab=volunteer', label: 'Volunteer / Ambassador' },
  { href: '/register', label: 'Registration Fees' },
];

const socials = [
  { label: 'Facebook', href: '#', d: 'M13.5 9H16V6h-2.5C11.6 6 10 7.6 10 9.5V11H8v3h2v7h3v-7h2.2l.3-3H13v-1.2c0-.5.2-.8.5-.8Z' },
  { label: 'Instagram', href: '#', d: 'M12 8.5A3.5 3.5 0 1 0 15.5 12 3.5 3.5 0 0 0 12 8.5Zm0 5.5A2 2 0 1 1 14 12a2 2 0 0 1-2 2Zm4.5-5.9a.9.9 0 1 1-.9-.9.9.9 0 0 1 .9.9ZM12 5c-1.9 0-2.2 0-3 .1a4.3 4.3 0 0 0-1.5.3 3 3 0 0 0-1.7 1.7 4.3 4.3 0 0 0-.3 1.5C5.4 9.4 5.4 9.8 5.4 12s0 2.6.1 3.4a4.3 4.3 0 0 0 .3 1.5 3 3 0 0 0 1.7 1.7 4.3 4.3 0 0 0 1.5.3c.8.1 1.1.1 3 .1s2.2 0 3-.1a4.3 4.3 0 0 0 1.5-.3 3 3 0 0 0 1.7-1.7 4.3 4.3 0 0 0 .3-1.5c.1-.8.1-1.1.1-3.4s0-2.6-.1-3.4a4.3 4.3 0 0 0-.3-1.5 3 3 0 0 0-1.7-1.7 4.3 4.3 0 0 0-1.5-.3C14.2 5 13.9 5 12 5Zm0 1.4c1.8 0 2 0 2.7.1a2.9 2.9 0 0 1 1 .2 1.6 1.6 0 0 1 .9.9 2.9 2.9 0 0 1 .2 1c.1.7.1.9.1 2.4s0 1.7-.1 2.4a2.9 2.9 0 0 1-.2 1 1.6 1.6 0 0 1-.9.9 2.9 2.9 0 0 1-1 .2c-.7.1-.9.1-2.7.1s-2 0-2.7-.1a2.9 2.9 0 0 1-1-.2 1.6 1.6 0 0 1-.9-.9 2.9 2.9 0 0 1-.2-1C6.8 13.7 6.8 13.5 6.8 12s0-1.7.1-2.4a2.9 2.9 0 0 1 .2-1 1.6 1.6 0 0 1 .9-.9 2.9 2.9 0 0 1 1-.2C10 6.4 10.2 6.4 12 6.4Z' },
  { label: 'LinkedIn', href: '#', d: 'M6.9 8.5V18H4V8.5h2.9ZM5.5 4.3a1.7 1.7 0 1 1-1.7 1.7 1.7 1.7 0 0 1 1.7-1.7ZM9.4 8.5h2.8v1.3a3 3 0 0 1 2.7-1.5c2.9 0 3.4 1.9 3.4 4.4V18h-2.9v-4.6c0-1.1 0-2.5-1.5-2.5s-1.8 1.2-1.8 2.4V18H9.4Z' },
  { label: 'YouTube', href: '#', d: 'M21 8.1a2.6 2.6 0 0 0-1.8-1.8C17.7 5.8 12 5.8 12 5.8s-5.7 0-7.2.5A2.6 2.6 0 0 0 3 8.1 27 27 0 0 0 2.6 12 27 27 0 0 0 3 15.9a2.6 2.6 0 0 0 1.8 1.8c1.5.5 7.2.5 7.2.5s5.7 0 7.2-.5a2.6 2.6 0 0 0 1.8-1.8A27 27 0 0 0 21.4 12 27 27 0 0 0 21 8.1Zm-11 6.7V9.2l5 2.8Z' },
];

export default function Footer() {
  return (
    <footer className="relative mt-24 overflow-hidden bg-footer-grad">
      <div className="pointer-events-none absolute inset-x-0 -top-6 h-12 bg-obsidian" style={{ borderBottomLeftRadius: '50% 100%', borderBottomRightRadius: '50% 100%' }} />
      <div className="shell relative z-10 grid gap-10 py-16 md:grid-cols-2 lg:grid-cols-4">
        <div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/logo.jpg"
            alt="Trajectory Training & Consultancy"
            className="h-20 w-auto object-contain mix-blend-screen brightness-[2.1] contrast-125 saturate-150"
          />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-400">
            {EVENT.organizerDesc}. Empowering the next generation of women innovators across Pakistan.
          </p>
          <div className="mt-5 flex gap-2">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                aria-label={s.label}
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-slate-300 transition hover:border-gold/60 hover:bg-gold/10 hover:text-gold-light"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
                  <path d={s.d} />
                </svg>
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-ui text-sm font-bold uppercase tracking-wider text-white">Explore</h4>
          <ul className="mt-4 space-y-2.5 text-sm">
            {exploreLinks.map((l) => (
              <li key={l.label}>
                <Link href={l.href} className="text-slate-400 transition hover:text-gold-light">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-ui text-sm font-bold uppercase tracking-wider text-white">Register</h4>
          <ul className="mt-4 space-y-2.5 text-sm">
            {registerLinks.map((l) => (
              <li key={l.label}>
                <Link href={l.href} className="text-slate-400 transition hover:text-gold-light">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-ui text-sm font-bold uppercase tracking-wider text-white">Get in Touch</h4>
          <ul className="mt-4 space-y-3 text-sm text-slate-400">
            <li className="flex items-center gap-2">
              <Phone className="h-4 w-4 flex-none text-gold-light" strokeWidth={1.75} />
              <a href={`tel:${EVENT.contactPrimary}`} className="hover:text-gold-light">
                {EVENT.contact}
              </a>
            </li>
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 flex-none text-gold-light" strokeWidth={1.75} />
              <span>Venue: {EVENT.venue}</span>
            </li>
            <li className="flex items-center gap-2">
              <Calendar className="h-4 w-4 flex-none text-gold-light" strokeWidth={1.75} />
              <span>{EVENT.date} · {EVENT.time}</span>
            </li>
            <li className="flex items-center gap-2">
              <Users className="h-4 w-4 flex-none text-gold-light" strokeWidth={1.75} />
              <span>{EVENT.participants}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-[-2vw] overflow-hidden">
        <p className="watermark whitespace-nowrap text-center text-[18vw] leading-none">INNOVATEHER</p>
      </div>

      <div className="relative z-10 border-t border-white/10">
        <div className="shell flex flex-col items-center justify-between gap-2 py-5 text-xs text-slate-500 sm:flex-row">
          <p>© {new Date().getFullYear()} {EVENT.organizer}. All rights reserved.</p>
          <p>{EVENT.title} — {EVENT.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
