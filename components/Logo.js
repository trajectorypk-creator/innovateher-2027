'use client';

import { useState } from 'react';

export default function Logo({ compact = false, light = true }) {
  const [failed, setFailed] = useState(false);

  return (
    <span className="flex items-center gap-3">
      {failed ? (
        <span className="flex h-10 w-10 flex-none items-center justify-center rounded-xl bg-gold-grad font-display text-base font-black leading-none text-obsidian shadow-gold">
          T
        </span>
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src="/logo.png"
          alt=""
          width={40}
          height={40}
          onError={() => setFailed(true)}
          className="h-10 w-10 flex-none rounded-xl object-contain"
        />
      )}
      {!compact && (
        <span className="leading-tight">
          <span className={`block font-display text-sm font-extrabold uppercase tracking-wider ${light ? 'text-white' : 'text-obsidian'}`}>
            Trajectory
          </span>
          <span className={`block text-[10px] font-semibold uppercase tracking-[0.18em] ${light ? 'text-slate-400' : 'text-slate-600'}`}>
            Training &amp; Consultancy
          </span>
        </span>
      )}
    </span>
  );
}
