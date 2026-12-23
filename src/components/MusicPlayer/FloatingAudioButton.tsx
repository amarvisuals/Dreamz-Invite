import React, { useEffect, useState } from 'react';
import { useMusicPlayer } from '../../hooks/useMusicPlayer';
import { feastEventData } from '../../data/feastEventData';

export const FloatingAudioButton: React.FC = () => {
  const { isPlaying, isMuted, togglePlay } = useMusicPlayer();
  const active = isPlaying && !isMuted;
  const [showHint, setShowHint] = useState(true);

  useEffect(() => {
    const id = window.setTimeout(() => setShowHint(false), 3800);
    return () => window.clearTimeout(id);
  }, []);

  const bars = [
    { heightPct: 50, cls: 'audio-bar-1' },
    { heightPct: 100, cls: 'audio-bar-2' },
    { heightPct: 70, cls: 'audio-bar-3' },
    { heightPct: 90, cls: 'audio-bar-4' },
  ];

  return (
    <div className="fixed bottom-5 right-5 z-40 flex items-center gap-2.5">
      {showHint && (
        <span className="hidden sm:inline-block rounded-full bg-[#4A0918]/95 border border-[#E5B34B]/45 text-[#FFF6EA] px-3.5 py-1.5 font-sans text-xs font-medium tracking-wide shadow-lg">
          {active ? feastEventData.music.trackTitle : 'Play Party Music'}
        </span>
      )}

      <button
        type="button"
        data-testid="party-music-toggle"
        onClick={togglePlay}
        aria-label={active ? 'Pause party music' : 'Play party music'}
        aria-pressed={active}
        title={active ? 'Pause party music' : 'Play party music'}
        className={`relative h-[52px] w-[52px] rounded-full bg-[#7A1027] text-[#F5D06F] border-[1.5px] border-[#E5B34B]/75 shadow-[0_6px_22px_rgba(0,0,0,0.45)] flex items-center justify-center hover:bg-[#5E0B1D] active:scale-95 transition cursor-pointer ${
          active ? 'ring-4 ring-[#E5B34B]/30' : ''
        }`}
      >
        {active ? (
          <span className="flex h-[40%] items-center gap-[3px]" aria-hidden="true">
            {bars.map((b, i) => (
              <span
                key={i}
                style={{ height: `${b.heightPct}%` }}
                className={`w-[3px] rounded-[2px] bg-[#F5D06F] ${b.cls}`}
              />
            ))}
          </span>
        ) : (
          <svg width="42%" height="42%" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path
              d="M9 18V5l12-2v13"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="6" cy="18" r="3" />
            <circle cx="18" cy="16" r="3" />
          </svg>
        )}
      </button>
    </div>
  );
};
