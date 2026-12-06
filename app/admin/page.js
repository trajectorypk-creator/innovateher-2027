'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import AdminShell from '@/components/admin/AdminShell';
import Overview from '@/components/admin/Overview';
import RegistrationsTable from '@/components/admin/RegistrationsTable';
import VolunteersTable from '@/components/admin/VolunteersTable';
import SettingsPanel from '@/components/admin/SettingsPanel';

export default function AdminDashboardPage() {
  const router = useRouter();
  const [session, setSession] = useState(null);
  const [ready, setReady] = useState(false);
  const [tab, setTab] = useState('overview');
  const [competitions, setCompetitions] = useState([]);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch('/api/admin/me');
        if (!res.ok) {
          router.replace('/admin/login');
          return;
        }
        const d = await res.json();
        if (cancelled) return;
        setSession(d.admin);
        const sres = await fetch('/api/settings');
        const s = await sres.json();
        if (!cancelled && Array.isArray(s.competitions)) setCompetitions(s.competitions);
      } catch {
        router.replace('/admin/login');
      } finally {
        if (!cancelled) setReady(true);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [router]);

  if (!ready) {
    return <div className="flex min-h-screen items-center justify-center text-sm text-slate-400">Verifying session…</div>;
  }
  if (!session) return null;

  return (
    <AdminShell session={session} tab={tab} setTab={setTab}>
      {tab === 'overview' && <Overview />}
      {tab === 'registrations' && <RegistrationsTable competitions={competitions} />}
      {tab === 'volunteers' && <VolunteersTable />}
      {tab === 'settings' && <SettingsPanel />}
    </AdminShell>
  );
}
