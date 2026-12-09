import RegisterClient from '@/components/register/RegisterClient';
import ZoomNotice from '@/components/landing/ZoomNotice';
import { EVENT } from '@/lib/constants';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Register | Girls in Tech: InnovateHER 2027',
  description: 'Register for InnovateHER 2027 competitions or apply as a volunteer / campus ambassador.',
};

export default function RegisterPage({ searchParams }) {
  const preselect = searchParams?.competition || '';
  const initialTab = searchParams?.tab === 'volunteer' ? 'volunteer' : 'competition';

  return (
    <div className="shell py-14">
      <div className="text-center">
        <span className="section-eyebrow">Registration</span>
        <h1 className="section-title">Join InnovateHER 2027</h1>
        <p className="mx-auto mt-4 max-w-2xl text-slate-400">
          {EVENT.subtitle}. Complete the form below to secure your place — open to female students only. Need help? Call{' '}
          <a href={`tel:${EVENT.contactPrimary}`} className="font-semibold text-gold-light">{EVENT.contact}</a>.
        </p>
      </div>

      <div className="mt-10">
        <ZoomNotice />
      </div>

      <RegisterClient preselect={preselect} initialTab={initialTab} />
    </div>
  );
}
