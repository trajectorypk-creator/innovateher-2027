'use client';

import { useRouter } from 'next/navigation';
import { ClipboardList, HandHeart, LayoutDashboard, Settings } from 'lucide-react';
import Logo from '@/components/Logo';
import { useToast } from '@/components/Toast';

const TABS = [
  { id: 'overview', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'registrations', label: 'Registrations', icon: ClipboardList },
  { id: 'volunteers', label: 'Volunteers', icon: HandHeart },
  { id: 'settings', label: 'Event & Settings', icon: Settings },
];

export default function AdminShell({ session, tab, setTab, children }) {
  const router = useRouter();
  const toast = useToast();

  async function logout() {
    try {
      await fetch('/api/admin/logout', { method: 'POST' });
      toast.success('Signed out.');
      router.push('/admin/login');
      router.refresh();
    } catch {
      toast.error('Sign out failed.');
    }
  }

  return (
    <div className="min-h-screen lg:flex">
      {/* Sidebar */}
      <aside className="border-b border-edge bg-panel/60 lg:min-h-screen lg:w-64 lg:flex-none lg:border-b-0 lg:border-r">
        <div className="flex items-center justify-between px-5 py-4 lg:block">
          <Logo />
          <span className="hidden lg:mt-3 lg:block text-[11px] font-semibold uppercase tracking-widest text-gold-light">Admin Panel</span>
        </div>
        <nav className="flex gap-1 overflow-x-auto px-3 pb-3 lg:flex-col lg:px-3 lg:pb-0">
          {TABS.map((t) => {
            const Icon = t.icon;
            return (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                className={`flex flex-none items-center gap-2.5 rounded-lg px-4 py-2.5 text-sm font-medium font-ui transition lg:w-full ${
                  tab === t.id ? 'bg-gold-grad text-obsidian shadow-gold' : 'text-slate-300 hover:bg-white/5 hover:text-white'
                }`}
              >
                <Icon className="h-4 w-4" strokeWidth={1.75} />
                {t.label}
              </button>
            );
          })}
        </nav>
      </aside>

      {/* Main */}
      <div className="flex-1 lg:min-w-0">
        <header className="glass sticky top-0 z-40 flex items-center justify-between gap-4 px-5 py-3.5">
          <div>
            <h1 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              {TABS.find((t) => t.id === tab)?.label}
            </h1>
            <p className="text-[11px] text-slate-500">InnovateHER 2027 · Admin Console</p>
          </div>
          <div className="flex items-center gap-3">
            <span className="hidden text-sm text-slate-300 sm:inline">{session?.name || session?.email}</span>
            <button onClick={logout} className="btn-ghost btn-xs">Sign out</button>
          </div>
        </header>
        <div className="p-5 lg:p-8">{children}</div>
      </div>
    </div>
  );
}
