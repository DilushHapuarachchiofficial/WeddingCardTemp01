import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Pause, Play, SlidersHorizontal, Volume2, VolumeX, X } from 'lucide-react';

/**
 * Floating luxury audio controller docked bottom-right.
 * Shows honest status (playing / paused / blocked / unavailable) and never
 * claims music is playing when playback fails.
 */
export function AudioController({ audio, musicTitle }) {
  const [expanded, setExpanded] = useState(false);

  const statusLabel = (() => {
    if (audio.status === 'unavailable') return 'Audio Unavailable';
    if (audio.status === 'blocked') return 'Tap to Experience';
    if (audio.status === 'loading') return 'Loading...';
    if (audio.isPlaying && !audio.isMuted) return 'Music On';
    if (audio.isPlaying && audio.isMuted) return 'Muted';
    return 'Tap for Music';
  })();

  return (
    <div className="audio-dock" aria-label="Music and sound controls">
      <AnimatePresence>
        {expanded && (
          <motion.div
            className="audio-popover"
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.96 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div className="audio-meta">
                <span className="audio-meta-label">Soundtrack</span>
                <span className="audio-meta-title">{musicTitle}</span>
              </div>
              <button
                type="button"
                aria-label="Close audio controls"
                onClick={() => setExpanded(false)}
                style={{ color: 'var(--color-beige)', padding: '2px' }}
              >
                <X size={14} />
              </button>
            </div>

            {audio.errorMessage ? (
              <p className={`audio-status-note ${audio.status === 'unavailable' ? 'error' : ''}`}>
                {audio.errorMessage}
              </p>
            ) : (
              <p className="audio-status-note">
                {audio.isPlaying
                  ? audio.isMuted
                    ? 'Playing silently (muted).'
                    : 'Now playing softly in the background.'
                  : 'Paused. Press play to begin ambient music.'}
              </p>
            )}

            <div className="audio-controls-row">
              <button
                type="button"
                className="audio-icon-btn"
                onClick={audio.togglePlay}
                aria-label={audio.isPlaying ? 'Pause music' : 'Play music'}
              >
                {audio.isPlaying ? <Pause size={14} /> : <Play size={14} style={{ marginLeft: 1 }} />}
              </button>

              <button
                type="button"
                className="audio-icon-btn"
                onClick={audio.toggleMute}
                aria-label={audio.isMuted ? 'Unmute audio' : 'Mute audio'}
              >
                {audio.isMuted || audio.volume === 0 ? <VolumeX size={14} /> : <Volume2 size={14} />}
              </button>

              <input
                type="range"
                min="0"
                max="1"
                step="0.02"
                value={audio.isMuted ? 0 : audio.volume}
                onChange={(e) => audio.setVolume(e.target.value)}
                className="audio-slider"
                aria-label="Music volume"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
        <button
          type="button"
          className="audio-pill"
          onClick={() => setExpanded((prev) => !prev)}
          aria-expanded={expanded}
          aria-label="Open sound settings"
          style={{ padding: '0.62rem' }}
        >
          <SlidersHorizontal size={13} color="var(--color-gold-light)" />
        </button>

        <button
          type="button"
          className="audio-pill"
          onClick={audio.togglePlay}
          aria-label={audio.isPlaying ? 'Pause background music' : 'Play background music'}
        >
          <span className={`audio-eq ${audio.isPlaying && !audio.isMuted ? 'playing' : ''}`} aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
          <span className="audio-pill-label">{statusLabel}</span>
          {audio.isPlaying ? (
            <Pause size={12} color="var(--color-gold-light)" />
          ) : (
            <Play size={12} color="var(--color-gold-light)" />
          )}
        </button>
      </div>
    </div>
  );
}
