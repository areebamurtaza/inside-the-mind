import type { Metadata } from 'next';
import { Space_Grotesk, Inter } from 'next/font/google';
import { CustomCursor } from '@/components/ui/CustomCursor';
import './globals.css';

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  display: 'swap',
  weight: ['400', '600', '700'],
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
  weight: ['300', '400', '500'],
});

export const metadata: Metadata = {
  title: 'Inside the Mind — An Experiment in Human Consciousness',
  description: 'A cinematic, interactive digital journey through thought, memory, emotion, imagination, and dreams. Built with Next.js, React, and Motion.',
  keywords: ['experimental website', 'motion design', 'consciousness', 'interactive experience', 'creative coding', 'Next.js', 'Motion.dev'],
  authors: [{ name: 'Inside the Mind Team' }],
  openGraph: {
    title: 'Inside the Mind — An Experiment in Human Consciousness',
    description: 'A cinematic, interactive digital journey through thought, memory, emotion, imagination, and dreams.',
    type: 'website',
    url: 'https://inside-the-mind.vercel.app',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Inside the Mind — An Experiment in Human Consciousness',
    description: 'A cinematic, interactive digital journey through thought, memory, emotion, imagination, and dreams.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${inter.variable} dark overflow-x-hidden`}>
      <body className="bg-void text-fg-primary font-sans antialiased min-h-screen relative selection:bg-[#8b5cf6] selection:text-white overflow-x-hidden">
        <div className="noise-overlay" aria-hidden="true" />
        <CustomCursor />
        
        {/* Perimeter Screen Border */}
        <div className="fixed inset-2 sm:inset-3 md:inset-4 rounded-2xl border border-white/[0.06] pointer-events-none z-30 shadow-[inset_0_0_30px_rgba(0,0,0,0.8)]" />

        {/* Global Page Stream */}
        <div className="relative w-full overflow-x-clip">
          {children}
        </div>
      </body>
    </html>
  );
}