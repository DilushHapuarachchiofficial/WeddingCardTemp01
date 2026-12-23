import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * HTML5 Audio API controller.
 * - Strictly complies with browser autoplay restrictions (starts only on user gesture).
 * - Honestly tracks playback status so the UI NEVER claims music is playing when
 *   a file is missing, blocked, or fails to decode.
 * - Persists playback across section scrolling.
 */
export function useAudioExperience(audioConfig) {
  const bgRef = useRef(null);
  const sfxCacheRef = useRef({});
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolumeState] = useState(audioConfig.defaultVolume ?? 0.5);
  // 'idle' | 'loading' | 'playing' | 'paused' | 'blocked' | 'unavailable'
  const [status, setStatus] = useState(() =>
    audioConfig?.backgroundMusic ? 'idle' : 'unavailable'
  );
  const [errorMessage, setErrorMessage] = useState(() =>
    audioConfig?.backgroundMusic ? '' : 'No background music asset configured.'
  );

  // Initialize background HTML5 Audio element once
  useEffect(() => {
    if (!audioConfig?.backgroundMusic) {
      return undefined;
    }

    const audio = new Audio();
    audio.src = audioConfig.backgroundMusic;
    audio.loop = true;
    audio.preload = 'metadata';
    audio.volume = audioConfig.defaultVolume ?? 0.5;
    bgRef.current = audio;

    const handlePlaying = () => {
      setIsPlaying(true);
      setStatus('playing');
      setErrorMessage('');
    };

    const handlePause = () => {
      setIsPlaying(false);
      setStatus((prev) => (prev === 'unavailable' || prev === 'blocked' ? prev : 'paused'));
    };

    const handleError = () => {
      setIsPlaying(false);
      setStatus('unavailable');
      setErrorMessage('Audio file could not be loaded. Check public/audio paths.');
    };

    audio.addEventListener('playing', handlePlaying);
    audio.addEventListener('pause', handlePause);
    audio.addEventListener('error', handleError);

    return () => {
      audio.pause();
      audio.removeEventListener('playing', handlePlaying);
      audio.removeEventListener('pause', handlePause);
      audio.removeEventListener('error', handleError);
      audio.src = '';
      bgRef.current = null;
    };
  }, [audioConfig.backgroundMusic, audioConfig.defaultVolume]);

  // Sync volume & mute directly to audio element
  useEffect(() => {
    if (bgRef.current) {
      bgRef.current.volume = isMuted ? 0 : volume;
      bgRef.current.muted = isMuted;
    }
  }, [volume, isMuted]);

  const playSfx = useCallback(
    (key, sfxVolume = 0.65) => {
      if (isMuted) return;
      const src = audioConfig?.[key];
      if (!src) return;

      try {
        let clip = sfxCacheRef.current[key];
        if (!clip) {
          clip = new Audio(src);
          clip.preload = 'auto';
          sfxCacheRef.current[key] = clip;
        }
        clip.currentTime = 0;
        clip.volume = Math.max(0, Math.min(1, sfxVolume * (volume > 0 ? 0.5 + volume * 0.5 : 0.7)));
        clip.play().catch(() => {
          // Silently ignore blocked or missing optional SFX; never falsely report success.
        });
      } catch {
        // Ignore unexpected browser audio errors for optional SFX.
      }
    },
    [audioConfig, isMuted, volume]
  );

  const startMusic = useCallback(async () => {
    const audio = bgRef.current;
    if (!audio) {
      setStatus('unavailable');
      setErrorMessage('Background audio is unavailable.');
      return false;
    }

    setStatus('loading');
    try {
      audio.muted = isMuted;
      audio.volume = isMuted ? 0 : volume;
      await audio.play();
      setIsPlaying(true);
      setStatus('playing');
      setErrorMessage('');
      return true;
    } catch (err) {
      setIsPlaying(false);
      if (err?.name === 'NotAllowedError') {
        setStatus('blocked');
        setErrorMessage('Tap Play Music to enable sound in your browser.');
      } else {
        setStatus('unavailable');
        setErrorMessage('Music file unavailable or unsupported by this browser.');
      }
      return false;
    }
  }, [isMuted, volume]);

  const pauseMusic = useCallback(() => {
    if (bgRef.current) {
      bgRef.current.pause();
    }
    setIsPlaying(false);
    setStatus('paused');
  }, []);

  const togglePlay = useCallback(async () => {
    if (isPlaying) {
      pauseMusic();
    } else {
      await startMusic();
    }
  }, [isPlaying, pauseMusic, startMusic]);

  const toggleMute = useCallback(() => {
    setIsMuted((prev) => !prev);
  }, []);

  const setVolume = useCallback((nextVal) => {
    const clamped = Math.max(0, Math.min(1, Number(nextVal)));
    setVolumeState(clamped);
    if (clamped > 0) {
      setIsMuted(false);
    }
  }, []);

  return {
    isPlaying,
    isMuted,
    volume,
    status,
    errorMessage,
    startMusic,
    pauseMusic,
    togglePlay,
    toggleMute,
    setVolume,
    playSfx,
  };
}
