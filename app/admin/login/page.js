import Link from 'next/link';
import Logo from '@/components/Logo';
import LoginForm from '@/components/admin/LoginForm';
import { EVENT } from '@/lib/constants';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Admin Login | InnovateHER 2027',
  robots: { index: false, follow: false },
};

export default function AdminLoginPage({ searchParams }) {
  const next = searchParams?.next || '/admin';

  return (
    <div className="flex min-h-screen items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <Link href="/" className="inline-block">
            <Logo />
          </Link>
        </div>

        <div className="card overflow-hidden">
          <div className="bg-cyber-grad px-6 py-5 text-center">
            <h1 className="font-display text-lg font-black uppercase tracking-wider text-white">Admin Login</h1>
            <p className="mt-1 text-xs text-indigo-100/80">InnovateHER 2027 Control Room</p>
          </div>
          <div className="p-6 sm:p-8">
            <LoginForm next={next} />
          </div>
        </div>

        <p className="mt-6 text-center text-xs text-slate-500">
          {EVENT.organizer} · {EVENT.contact}
        </p>
      </div>
    </div>
  );
}
