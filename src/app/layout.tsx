import type { Metadata } from 'next';
import { Google_Sans, Noto_Sans_Math, Noto_Serif } from 'next/font/google';

const googleSans = Google_Sans({
  subsets: ['latin'],
  variable: '--font-google-sans',
  display: 'swap',
});

const notoSansMath = Noto_Sans_Math({
  weight: '400',
  variable: '--font-noto-math',
  display: 'swap',
});

const notoSerif = Noto_Serif({
  subsets: ['latin'],
  style: ['normal', 'italic'],
  variable: '--font-noto-serif',
  display: 'swap',
});

import '../styles/global.css';

export const metadata: Metadata = {
  title:
    'Gate-FP · Accurate Values, Wrong Gradients: Diagnosing and Gating Critic Errors in Short-Horizon Policy Optimization',
  description:
    'Safety-Gated Forward-Probe Subspace Calibration (Gate-FP).',
  authors: [{ name: 'Shane Chen' }],
  robots: 'noindex, nofollow',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${googleSans.variable} ${notoSansMath.variable} ${notoSerif.variable}`}
    >
      <body className="min-h-dvh flex flex-col">{children}</body>
    </html>
  );
}
