import React, { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { RotateCcw } from 'lucide-react';
import { feastEventData } from '../data/feastEventData';
import { MusicPlayerProvider } from '../hooks/useMusicPlayer';
import { ErrorBoundary } from '../components/common/ErrorBoundary';
import { FloatingStageSparkles, PartyMarqueeTicker } from '../components/common/DreamzMotifs';
import { FeastCoverVeil } from '../components/Cover/FeastCoverVeil';
import { FeastHeroSection } from '../components/Hero/FeastHeroSection';
import { MilestoneAndCountdownSection } from '../components/Milestone/MilestoneAndCountdownSection';
import { StageProgramSection } from '../components/StageProgram/StageProgramSection';
import { GrandFeastMenuSection } from '../components/FeastMenu/GrandFeastMenuSection';
import { NiranjanSirGiftSection } from '../components/SpecialGift/NiranjanSirGiftSection';
import { MemoriesGallerySection } from '../components/Memories/MemoriesGallerySection';
import { EntryPassRsvpSection } from '../components/EntryPass/EntryPassRsvpSection';
import { FloatingAudioButton } from '../components/MusicPlayer/FloatingAudioButton';

export const App: React.FC = () => {
  const [introOpen, setIntroOpen] = useState(true);
  const [heroStageReady, setHeroStageReady] = useState(false);

  useEffect(() => {
    document.title = feastEventData.meta.siteTitle;
  }, []);

  useEffect(() => {
    const htmlEl = document.documentElement;
    const bodyEl = document.body;
    if (introOpen) {
      htmlEl.classList.add('intro-locked');
      bodyEl.classList.add('intro-locked');
    } else {
      htmlEl.classList.remove('intro-locked');
      bodyEl.classList.remove('intro-locked');
    }
    return () => {
      htmlEl.classList.remove('intro-locked');
      bodyEl.classList.remove('intro-locked');
    };
  }, [introOpen]);

  const handleReplay = () => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    setHeroStageReady(false);
    setIntroOpen(true);
  };

  return (
    <ErrorBoundary
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-[#0E1129] text-[#FFF6EA] p-6 text-center">
          <div>
            <h1 className="font-display text-3xl">{feastEventData.institute.name}</h1>
            <p className="mt-2 text-sm">Please refresh to view the Grand Feast invitation.</p>
          </div>
        </div>
      }
    >
      <MotionConfig reducedMotion="user">
        <MusicPlayerProvider>
          {introOpen && (
            <FeastCoverVeil
              onReleaseHero={() => setHeroStageReady(true)}
              onComplete={() => setIntroOpen(false)}
            />
          )}

          <div className="relative min-h-screen flex flex-col bg-[#0E1129]">
            {heroStageReady && <FloatingStageSparkles />}
            <main className="relative z-10 flex-1">
              <FeastHeroSection stageReady={heroStageReady} />
              <PartyMarqueeTicker />
              <MilestoneAndCountdownSection />
              <StageProgramSection />
              <GrandFeastMenuSection />
              <NiranjanSirGiftSection />
              <MemoriesGallerySection />
              <EntryPassRsvpSection />
            </main>

            <footer className="relative z-10 bg-[#080A1A] border-t border-[#E5B34B]/25 py-9 px-4 text-center text-[#F3DFC2]">
              <p className="font-sans text-xs font-bold uppercase tracking-[0.22em] text-[#F5D06F]">
                {feastEventData.institute.name} · {feastEventData.institute.milestoneBadge}
              </p>
              <p className="mt-1 font-serif italic text-sm text-[#F3DFC2]/80">
                {feastEventData.institute.tagline} · {feastEventData.cover.dateDisplay}
              </p>
              <button
                type="button"
                onClick={handleReplay}
                className="mt-5 inline-flex items-center gap-2 min-h-[40px] px-5 py-2 rounded-full border border-[#E5B34B]/45 text-xs font-semibold uppercase tracking-[0.16em] text-[#FFF6EA] hover:bg-[#4A0918] transition cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Replay Invitation</span>
              </button>
              <p className="mt-5 font-sans text-[11px] tracking-wide text-[#F3DFC2]/55">
                Created by{' '}
                <a
                  href="https://avstudio.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-[#E5B34B]/35 hover:text-[#F5D06F] transition"
                >
                  AV Studio · avstudio.in
                </a>
              </p>
            </footer>

            {!introOpen && <FloatingAudioButton />}
          </div>
        </MusicPlayerProvider>
      </MotionConfig>
    </ErrorBoundary>
  );
};

export default App;
