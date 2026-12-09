'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { CalendarClock, Sparkles, Video, Volume2, VolumeX, X } from 'lucide-react';
import { EVENT } from '@/lib/constants';

const DISMISS_KEY = 'iher_welcome_dismissed_v1';

const VOICE_SCRIPT =
  "Welcome to Girls in Tech, InnovateHER 2027 — Pakistan's first ever girls in tech challenge and festival, taking place on the twenty-eighth of January 2027. Ten days before the event, a Zoom orientation and guidance session will be held for all registered participants, where full guidance, learning and complete event details will be shared. Register now to secure your place. Her ideas, her innovation, her future.";

export default function WelcomeAlert() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);
  const [supported, setSupported] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const alertRef = useRef(null);
  const autoPlayedRef = useRef(false);

  const onTargetPage = pathname === '/' || pathname === '/register';

  // Feature-detect the Web Speech API on the client only.
  useEffect(() => {
    setSupported(
      typeof window !== 'undefined' &&
        'speechSynthesis' in window &&
        typeof window.SpeechSynthesisUtterance === 'function'
    );
  }, []);

  // Show once per browsing session on the home / register pages, unless dismissed.
  useEffect(() => {
    if (!onTargetPage) return;
    let dismissed = false;
    try {
      dismissed = sessionStorage.getItem(DISMISS_KEY) === '1';
    } catch {
      /* storage unavailable — carry on */
    }
    if (dismissed) return;
    const t = setTimeout(() => setVisible(true), 700);
    return () => clearTimeout(t);
  }, [onTargetPage]);

  const stop = useCallback(() => {
    try {
      window.speechSynthesis?.cancel();
    } catch {
      /* ignore */
    }
    setSpeaking(false);
  }, []);

  const speak = useCallback(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    try {
      window.speechSynthesis.cancel();
      const utterance = new window.SpeechSynthesisUtterance(VOICE_SCRIPT);
      utterance.lang = 'en-US';
      utterance.rate = 1;
      utterance.pitch = 1;
      utterance.onend = () => setSpeaking(false);
      utterance.onerror = () => setSpeaking(false);
      window.speechSynthesis.speak(utterance);
      setSpeaking(true);
    } catch {
      setSpeaking(false);
    }
  }, []);

  // Gentle auto-trigger on the first user click anywhere on the page (avoids
  // browser autoplay blocking) if the alert is still open and we haven't spoken yet.
  useEffect(() => {
    if (!visible || !supported) return;
    const onFirstClick = (event) => {
      if (autoPlayedRef.current) return;
      if (alertRef.current?.contains(event.target)) return;
      autoPlayedRef.current = true;
      try {
        if (!window.speechSynthesis.speaking && !window.speechSynthesis.pending) speak();
      } catch {
        /* ignore */
      }
    };
    document.addEventListener('click', onFirstClick, { once: true });
    return () => document.removeEventListener('click', onFirstClick);
  }, [visible, supported, speak]);

  const dismiss = useCallback(() => {
    stop();
    try {
      sessionStorage.setItem(DISMISS_KEY, '1');
    } catch {
      /* ignore */
    }
    setVisible(false);
  }, [stop]);

  // Stop any speech if the component unmounts.
  useEffect(() => () => stop(), [stop]);

  if (!visible) return null;

  return (
    <div className="pointer-events-none fixed inset-x-3 bottom-3 z-[95] sm:inset-x-4 sm:bottom-5">
      <div
        ref={alertRef}
        className="pointer-events-auto relative mx-auto max-w-2xl animate-fadeUp overflow-hidden rounded-2xl border border-cyan-400/30 bg-panel/95 p-5 shadow-glow backdrop-blur sm:p-6"
        role="alert"
        aria-live="polite"
      >
        <div
          className="pointer-events-none absolute inset-0"
          style={{ background: 'radial-gradient(ellipse 60% 120% at 100% 0%, rgba(14,165,233,0.14) 0%, rgba(14,165,233,0) 70%)' }}
        />

        <button
          type="button"
          onClick={dismiss}
          aria-label="Dismiss welcome alert"
          className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 transition hover:bg-white/5 hover:text-white"
        >
          <X className="h-4 w-4" strokeWidth={1.75} />
        </button>

        <div className="relative flex gap-4 pr-8">
          <span className="hidden h-12 w-12 flex-none items-center justify-center rounded-xl border border-amber-400/30 bg-amber-400/10 text-amber-300 sm:flex">
            <Sparkles className="h-5 w-5" strokeWidth={1.75} />
          </span>

          <div className="min-w-0">
            <p className="font-display text-base font-bold uppercase tracking-wide text-white">
              Welcome to {EVENT.shortName}
            </p>

            <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-slate-300">
              <span className="inline-flex items-center gap-1.5">
                <CalendarClock className="h-3.5 w-3.5 text-gold-light" strokeWidth={1.75} /> {EVENT.date}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Video className="h-3.5 w-3.5 text-cyan-300" strokeWidth={1.75} /> Zoom session 10 days before
              </span>
            </div>

            <p className="mt-2 text-sm leading-relaxed text-slate-400">
              A Zoom orientation &amp; guidance session will be held{' '}
              <strong className="font-semibold text-slate-200">10 days before the event</strong> for all registered
              participants.
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={speaking ? stop : speak}
                disabled={!supported}
                title={supported ? '' : 'Voice message is not supported in this browser'}
                className="btn-cyber btn-xs"
              >
                {speaking ? (
                  <>
                    <VolumeX className="h-4 w-4" strokeWidth={1.75} /> Mute
                  </>
                ) : (
                  <>
                    <Volume2 className="h-4 w-4" strokeWidth={1.75} /> Play Voice Message
                  </>
                )}
              </button>
              <Link href="/register" className="btn-gold btn-xs">
                Register Now
              </Link>
              <button type="button" onClick={dismiss} className="btn-ghost btn-xs">
                Dismiss
              </button>
            </div>

            {!supported && (
              <p className="mt-2 text-[11px] text-slate-500">
                Voice welcome is not supported in this browser — the announcement is shown above.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
