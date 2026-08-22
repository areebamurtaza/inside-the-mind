import { Navbar } from '@/components/navigation/Navbar';
import { ScrollProgress } from '@/components/navigation/ScrollProgress';
import { ConnectionOrb } from '@/components/beyond/orb/ConnectionOrb';
import { SectionSelf } from '@/components/beyond/sections/SectionSelf';
import { SectionPerception } from '@/components/beyond/sections/SectionPerception';
import { SectionConnection } from '@/components/beyond/sections/SectionConnection';
import { SectionWorld } from '@/components/beyond/sections/SectionWorld';
import { SectionPossibility } from '@/components/beyond/sections/SectionPossibility';
import { SectionInfinity } from '@/components/beyond/sections/SectionInfinity';

export const metadata = {
  title: 'Beyond the Mind — What Happens When We Connect',
  description: 'A cinematic continuation of Inside the Mind. An outward journey through perception, connection, and infinity.',
};

export default function BeyondPage() {
  return (
    <main className="relative bg-void min-h-screen">
      <Navbar />
      <ScrollProgress />
      <ConnectionOrb />

      {/* Architectural guidelines — same safe-area lines as Inside the Mind */}
      <div className="fixed inset-y-0 w-full max-w-6xl mx-auto left-0 right-0 pointer-events-none z-0 px-10 sm:px-14 md:px-20 lg:px-24">
        <div className="w-full h-full border-x border-white/0" />
      </div>

      {/* Universal Safe-Area Container */}
      <div className="w-full max-w-6xl mx-auto px-10 sm:px-14 md:px-20 lg:px-24 relative z-20">
        {/* 01 / SELF */}
        <SectionSelf />

        {/* 02 / PERCEPTION */}
        <SectionPerception />

        {/* 03 / CONNECTION */}
        <SectionConnection />

        {/* 04 / WORLD */}
        <SectionWorld />

        {/* 05 / POSSIBILITY */}
        <SectionPossibility />

        {/* 06 / INFINITY */}
        <SectionInfinity />
      </div>
    </main>
  );
}
