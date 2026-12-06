'use client';

import { useState } from 'react';

export default function Logo() {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <span className="flex h-14 w-14 items-center justify-center rounded-xl bg-gold-grad font-display text-base font-black leading-none text-obsidian shadow-gold">
        T
      </span>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/logo.jpg"
      alt="Trajectory Training & Consultancy"
      onError={() => setFailed(true)}
      className="h-14 w-auto object-contain mix-blend-screen brightness-[2.1] contrast-125 saturate-150"
    />
  );
}
