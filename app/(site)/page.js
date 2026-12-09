import Hero from '@/components/landing/Hero';
import About from '@/components/landing/About';
import CompetitionsGrid from '@/components/landing/CompetitionsGrid';
import Workshops from '@/components/landing/Workshops';
import ZoomNotice from '@/components/landing/ZoomNotice';
import Awards from '@/components/landing/Awards';
import CTABanner from '@/components/landing/CTABanner';
import { getSettings } from '@/lib/settings';
import { EVENT } from '@/lib/constants';

export const dynamic = 'force-dynamic';

export default async function LandingPage() {
  let venue = EVENT.venue;
  try {
    const settings = await getSettings();
    venue = settings?.venue || venue;
  } catch {
    // DB not reachable yet — fall back to default text.
  }

  return (
    <>
      <Hero venue={venue} />
      <About />
      <CompetitionsGrid />
      <Workshops />
      <section className="shell pt-4 pb-2">
        <ZoomNotice />
      </section>
      <Awards />
      <CTABanner />
    </>
  );
}
