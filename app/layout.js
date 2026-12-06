import './globals.css';
import { Orbitron, Chakra_Petch, Space_Grotesk, Inter } from 'next/font/google';
import { ToastProvider } from '@/components/Toast';

const orbitron = Orbitron({ subsets: ['latin'], weight: ['600', '700', '800', '900'], variable: '--font-orbitron', display: 'swap' });
const chakra = Chakra_Petch({ subsets: ['latin'], weight: ['500', '600', '700'], variable: '--font-chakra', display: 'swap' });
const space = Space_Grotesk({ subsets: ['latin'], weight: ['400', '500', '600', '700'], variable: '--font-space', display: 'swap' });
const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });

export const metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  title: 'Girls in Tech: InnovateHER 2027 | Trajectory Training & Consultancy',
  description:
    'Pakistan’s First-Ever Girls in Tech Challenge & Festival. Her Ideas. Her Innovation. Her Future. 30 January 2027 — Female students only.',
  keywords: [
    'InnovateHER 2027',
    'Girls in Tech Pakistan',
    'STEM challenge',
    'robotics competition',
    'Trajectory Training & Consultancy',
  ],
  openGraph: {
    title: 'Girls in Tech: InnovateHER 2027',
    description: 'First-Ever Girls in Tech Challenge & Festival — Her Ideas. Her Innovation. Her Future.',
    type: 'website',
  },
};

export const viewport = {
  themeColor: '#0B0E14',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${orbitron.variable} ${chakra.variable} ${space.variable} ${inter.variable}`}>
      <body>
        <ToastProvider>{children}</ToastProvider>
      </body>
    </html>
  );
}
