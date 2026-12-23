import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { feastEventData } from '../data/feastEventData';

interface MusicPlayerContextValue {
  isPlaying: boolean;
  isMuted: boolean;
  sfxEnabled: boolean;
  startFromInteraction: (withSound?: boolean) => Promise<void>;
  togglePlay: () => Promise<void>;
}

const MusicPlayerContext = createContext<MusicPlayerContextValue | null>(null);
const MUTED_PREF_KEY = 'dreamz_gala_muted_pref';

export const MusicPlayerProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fadeRafRef = useRef<number | null>(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState<boolean>(() => {
    try {
      return window.localStorage.getItem(MUTED_PREF_KEY) === 'true';
    } catch {
      return false;
    }
  });
  const sfxEnabled = feastEventData.music.enableSfx;

  const cancelFade = useCallback(() => {
    if (fadeRafRef.current !== null) {
      cancelAnimationFrame(fadeRafRef.current);
      fadeRafRef.current = null;
    }
  }, []);

  const persistMutePref = useCallback((muted: boolean) => {
    try {
      window.localStorage.setItem(MUTED_PREF_KEY, muted ? 'true' : 'false');
    } catch {
      // Ignore storage errors
    }
  }, []);

  const fadeToVolume = useCallback(
    (targetVol: number, durationMs = 1400) => {
      const audio = audioRef.current;
      if (!audio) return;
      cancelFade();
      const fromVol = audio.volume;
      const start = performance.now();
      const step = (now: number) => {
        const progress = Math.min(1, (now - start) / durationMs);
        audio.volume = Math.max(0, Math.min(1, fromVol + (targetVol - fromVol) * progress));
        if (progress < 1) {
          fadeRafRef.current = requestAnimationFrame(step);
        } else {
          fadeRafRef.current = null;
        }
      };
      fadeRafRef.current = requestAnimationFrame(step);
    },
    [cancelFade]
  );

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.loop = true;
    audio.muted = isMuted;
    audio.volume = feastEventData.music.defaultVolume;

    const handleEnded = () => setIsPlaying(false);
    const handlePause = () => setIsPlaying(false);
    const handlePlay = () => setIsPlaying(true);
    const handleError = () => setIsPlaying(false);

    audio.addEventListener('ended', handleEnded);
    audio.addEventListener('pause', handlePause);
    audio.addEventListener('play', handlePlay);
    audio.addEventListener('error', handleError);

    return () => {
      cancelFade();
      audio.pause();
      audio.removeEventListener('ended', handleEnded);
      audio.removeEventListener('pause', handlePause);
      audio.removeEventListener('play', handlePlay);
      audio.removeEventListener('error', handleError);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const startFromInteraction = useCallback(
    async (withSound = true) => {
      const audio = audioRef.current;
      if (!audio) return;
      if (!withSound) {
        cancelFade();
        audio.muted = true;
        setIsMuted(true);
        persistMutePref(true);
        return;
      }
      try {
        audio.muted = false;
        setIsMuted(false);
        persistMutePref(false);
        audio.volume = 0.06;
        await audio.play();
        setIsPlaying(true);
        fadeToVolume(feastEventData.music.defaultVolume, 1500);
      } catch {
        setIsPlaying(false);
      }
    },
    [cancelFade, fadeToVolume, persistMutePref]
  );

  const togglePlay = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (isPlaying && !isMuted) {
      cancelFade();
      audio.pause();
      audio.muted = true;
      setIsMuted(true);
      setIsPlaying(false);
      persistMutePref(true);
      return;
    }
    try {
      audio.muted = false;
      setIsMuted(false);
      persistMutePref(false);
      audio.volume = feastEventData.music.defaultVolume;
      await audio.play();
      setIsPlaying(true);
    } catch {
      setIsPlaying(false);
    }
  }, [cancelFade, isMuted, isPlaying, persistMutePref]);

  return (
    <MusicPlayerContext.Provider
      value={{ isPlaying, isMuted, sfxEnabled, startFromInteraction, togglePlay }}
    >
      <audio
        ref={audioRef}
        src={feastEventData.music.audioSrc}
        loop
        preload="auto"
        playsInline
        aria-hidden="true"
        className="hidden"
      />
      {children}
    </MusicPlayerContext.Provider>
  );
};

export function useMusicPlayer(): MusicPlayerContextValue {
  const ctx = useContext(MusicPlayerContext);
  if (!ctx) throw new Error('useMusicPlayer must be used within MusicPlayerProvider');
  return ctx;
}
