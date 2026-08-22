import { Navbar } from '@/components/navigation/Navbar';
import { ScrollProgress } from '@/components/navigation/ScrollProgress';
import { MindOrb } from '@/components/orb/MindOrb';
import { Hero } from '@/components/hero/Hero';
import { Thought } from '@/components/sections/Thought';
import { Memory } from '@/components/sections/Memory';
import { Emotion } from '@/components/sections/Emotion';
import { Imagination } from '@/components/sections/Imagination';
import { Dream } from '@/components/sections/Dream';
import { Chaos } from '@/components/sections/Chaos';
import { Silence } from '@/components/sections/Silence';
import { Self } from '@/components/sections/Self';
import { TheQuestion } from '@/components/sections/TheQuestion';
import { EndExperience } from '@/components/sections/EndExperience';

export default function Page() {
  return (
    <main className="relative bg-void min-h-screen">
      <Navbar />
      <ScrollProgress />
      <MindOrb />
      
      {/* Architectural Guidelines (Universal Padding Lines from sketch) */}
      <div className="fixed inset-y-0 w-full max-w-6xl mx-auto left-0 right-0 pointer-events-none z-0 px-10 sm:px-14 md:px-20 lg:px-24">
        <div className="w-full h-full border-x border-white/0" />
      </div>

      {/* Universal Safe-Area Container */}
      <div className="w-full max-w-6xl mx-auto px-10 sm:px-14 md:px-20 lg:px-24 relative z-20">
        {/* 00 / ENTRY */}
        <Hero />

        {/* 01 / THOUGHT */}
        <Thought />

        {/* 02 / MEMORY */}
        <Memory />

        {/* 03 / EMOTION */}
        <Emotion />

        {/* 04 / IMAGINATION */}
        <Imagination />

        {/* 05 / DREAM */}
        <Dream />

        {/* 06 / CHAOS */}
        <Chaos />

        {/* 07 / SILENCE */}
        <Silence />

        {/* 08 / SELF */}
        <Self />

        {/* 09 / THE QUESTION */}
        <TheQuestion />

        {/* 10 / END */}
        <EndExperience />
      </div>
    </main>
  );
}