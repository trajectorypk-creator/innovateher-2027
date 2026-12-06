'use client';

import { createContext, useCallback, useContext, useState } from 'react';
import { CircleCheck, CircleExclamationPoint, CircleX, Info, X } from 'lucide-react';

const ToastCtx = createContext(null);

let seq = 0;

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const remove = useCallback((id) => {
    setToasts((t) => t.filter((x) => x.id !== id));
  }, []);

  const push = useCallback(
    (message, type = 'info', duration = 4000) => {
      const id = ++seq;
      setToasts((t) => [...t, { id, message, type }]);
      if (duration > 0) setTimeout(() => remove(id), duration);
      return id;
    },
    [remove]
  );

  const toast = {
    info: (m, d) => push(m, 'info', d),
    success: (m, d) => push(m, 'success', d),
    error: (m, d) => push(m, 'error', d),
    warning: (m, d) => push(m, 'warning', d),
  };

  const styles = {
    success: 'border-emerald-500/40 bg-emerald-500/10 text-emerald-200',
    error: 'border-rose-500/40 bg-rose-500/10 text-rose-200',
    warning: 'border-gold/40 bg-gold/10 text-amber-200',
    info: 'border-cyber/40 bg-cyber/10 text-indigo-200',
  };
  const icons = { success: CircleCheck, error: CircleX, warning: CircleExclamationPoint, info: Info };

  return (
    <ToastCtx.Provider value={toast}>
      {children}
      <div className="pointer-events-none fixed inset-x-0 top-4 z-[100] flex flex-col items-center gap-2 px-4 no-print">
        {toasts.map((t) => {
          const Icon = icons[t.type] || Info;
          return (
            <div
              key={t.id}
              className={`pointer-events-auto flex w-full max-w-sm items-start gap-3 rounded-xl border px-4 py-3 shadow-lg backdrop-blur animate-fadeUp ${styles[t.type]}`}
            >
              <Icon className="mt-0.5 h-5 w-5 flex-none" strokeWidth={1.75} />
              <p className="flex-1 text-sm leading-snug">{t.message}</p>
              <button onClick={() => remove(t.id)} className="text-current/70 transition-colors hover:text-current" aria-label="Dismiss">
                <X className="h-4 w-4" strokeWidth={1.75} />
              </button>
            </div>
          );
        })}
      </div>
    </ToastCtx.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastCtx);
  if (!ctx) throw new Error('useToast must be used inside ToastProvider');
  return ctx;
}
