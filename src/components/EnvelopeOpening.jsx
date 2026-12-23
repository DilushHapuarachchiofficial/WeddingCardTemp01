import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Volume2 } from 'lucide-react';
import { BotanicalCorner } from './decorations/BotanicalOrnament';
import { GoldDustCanvas } from './decorations/GoldDustCanvas';
import { useReducedMotion } from '../hooks/useReducedMotion';

/**
 * Centerpiece 3D Wedding Envelope Opening Experience.
 * Uses CSS 3D preserve-3d transforms choreographed with a GSAP timeline:
 * 1. Idle floating motion + glowing halo + gold dust.
 * 2. On tap/click: plays wax seal crack & paper rustle SFX, starts romantic music.
 * 3. Wax seal shimmers, lifts, and dissolves.
 * 4. Top flap opens -180deg in 3D perspective.
 * 5. Ivory gold-framed invitation card glides smoothly upward out of the pocket.
 * 6. Seamless cinematic cross-fade into the Hero section.
 */
export function EnvelopeOpening({ weddingData, audio, onRevealComplete }) {
  const overlayRef = useRef(null);
  const floatRef = useRef(null);
  const sealRef = useRef(null);
  const shimmerRef = useRef(null);
  const flapRef = useRef(null);
  const cardRef = useRef(null);
  const headerRef = useRef(null);
  const footerRef = useRef(null);
  const idleTweenRef = useRef(null);

  const [isOpening, setIsOpening] = useState(false);
  const reducedMotion = useReducedMotion();

  // Gentle idle floating & atmospheric entrance
  useEffect(() => {
    const ctx = gsap.context(() => {
      if (!reducedMotion) {
        gsap.from([headerRef.current, floatRef.current, footerRef.current], {
          opacity: 0,
          y: 22,
          duration: 1.15,
          stagger: 0.16,
          ease: 'power3.out',
        });

        idleTweenRef.current = gsap.to(floatRef.current, {
          y: -11,
          rotationZ: 0.35,
          duration: 3.1,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      }
    }, overlayRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const handleOpenEnvelope = () => {
    if (isOpening) return;
    setIsOpening(true);

    // Trigger sounds & music immediately inside user interaction gesture
    audio.playSfx('sfxSealBreak', 0.72);
    audio.startMusic();

    if (idleTweenRef.current) {
      idleTweenRef.current.kill();
    }

    // Accessible instant transition if user prefers reduced motion
    if (reducedMotion) {
      gsap.to(overlayRef.current, {
        opacity: 0,
        duration: 0.45,
        onComplete: onRevealComplete,
      });
      return;
    }

    const tl = gsap.timeline({
      onComplete: onRevealComplete,
    });

    tl
      // Settle envelope level before breaking seal
      .to(floatRef.current, { y: 0, rotationZ: 0, duration: 0.3, ease: 'power2.out' })
      // Fade hint copy softly
      .to([headerRef.current, footerRef.current], {
        opacity: 0,
        y: -10,
        duration: 0.42,
        ease: 'power2.in',
      }, 0.05)
      // Metallic shimmer sweep across champagne wax seal
      .fromTo(
        shimmerRef.current,
        { opacity: 0, xPercent: -90 },
        { opacity: 0.9, xPercent: 90, duration: 0.48, ease: 'power2.inOut' },
        0.04
      )
      // Lift & break wax seal
      .to(sealRef.current, {
        scale: 1.18,
        y: -8,
        duration: 0.24,
        ease: 'power2.out',
      }, 0.14)
      .to(sealRef.current, {
        scale: 0.65,
        opacity: 0,
        y: -26,
        rotation: 12,
        duration: 0.42,
        ease: 'power2.in',
      }, 0.36)
      // Trigger handmade paper rustle right as flap lifts
      .call(() => audio.playSfx('sfxEnvelopeOpen', 0.62), null, 0.56)
      // 3D rotate top flap open
      .to(flapRef.current, {
        rotateX: -178,
        duration: 1.05,
        ease: 'power3.inOut',
      }, 0.56)
      // Drop flap behind sliding card halfway through flip so card emerges cleanly
      .set(flapRef.current, { zIndex: 1 }, 1.12)
      // Slide ivory invitation card gracefully upward out of envelope
      .to(cardRef.current, {
        yPercent: -68,
        scale: 1.04,
        boxShadow: '0 26px 60px rgba(0, 0, 0, 0.55)',
        duration: 1.05,
        ease: 'power3.out',
      }, 1.05)
      // Subtle crystalline transition chime
      .call(() => audio.playSfx('sfxTransition', 0.45), null, 1.48)
      // Hold briefly so visitor admires the revealed invitation card
      .to(cardRef.current, {
        yPercent: -74,
        scale: 1.08,
        duration: 0.65,
        ease: 'sine.inOut',
      })
      // Cinematic dissolve directly into hero section
      .to(overlayRef.current, {
        opacity: 0,
        scale: 1.04,
        duration: 0.95,
        ease: 'power2.inOut',
      }, '-=0.1');
  };

  return (
    <div
      ref={overlayRef}
      className="envelope-overlay"
      role="dialog"
      aria-modal="true"
      aria-label="Wedding invitation envelope"
    >
      <div className="envelope-halo" aria-hidden="true" />
      <GoldDustCanvas density={1.15} />

      {/* Four delicate champagne gold botanical corners */}
      <BotanicalCorner className="envelope-corner envelope-corner-tl" />
      <BotanicalCorner className="envelope-corner envelope-corner-tr" />
      <BotanicalCorner className="envelope-corner envelope-corner-bl" />
      <BotanicalCorner className="envelope-corner envelope-corner-br" />

      <div ref={headerRef} className="envelope-header-text">
        <p className="envelope-kicker">{weddingData.opening.kicker}</p>
        <p className="envelope-monogram-sub">{weddingData.opening.subtitle}</p>
      </div>

      {/* 3D Interactive Envelope */}
      <div
        className="envelope-stage"
        role="button"
        tabIndex={0}
        aria-label="Open wedding invitation envelope"
        onClick={handleOpenEnvelope}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handleOpenEnvelope();
          }
        }}
      >
        <div className="envelope-shadow" aria-hidden="true" />
        <div ref={floatRef} className="envelope-wrapper">
          {/* Back wall & inner gold damask lining */}
          <div className="envelope-back">
            <div className="envelope-liner" />
          </div>

          {/* Sliding Ivory Invitation Card */}
          <div ref={cardRef} className="envelope-card" aria-hidden="true">
            <div className="envelope-card-border" />
            <span className="envelope-card-label">Wedding Invitation</span>
            <p className="envelope-card-names">
              {weddingData.couple.groomFirstName}
              <span className="envelope-card-amp">&amp;</span>
              {weddingData.couple.brideFirstName}
            </p>
            <p className="envelope-card-date">{weddingData.wedding.displayDate}</p>
          </div>

          {/* Front Pocket (left, right, bottom folds) */}
          <div className="envelope-pocket" aria-hidden="true">
            <div className="envelope-flap-left" />
            <div className="envelope-flap-right" />
            <div className="envelope-flap-bottom" />
          </div>

          {/* Gold hairline seam along pocket edges */}
          <svg
            className="envelope-pocket-seam"
            viewBox="0 0 100 68"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <polyline
              points="0,68 50,31 100,68"
              fill="none"
              stroke="rgba(212, 180, 117, 0.32)"
              strokeWidth="0.35"
            />
            <line
              x1="0"
              y1="0"
              x2="49"
              y2="34"
              stroke="rgba(212, 180, 117, 0.14)"
              strokeWidth="0.25"
            />
            <line
              x1="100"
              y1="0"
              x2="51"
              y2="34"
              stroke="rgba(212, 180, 117, 0.14)"
              strokeWidth="0.25"
            />
          </svg>

          {/* 3D Rotating Top Flap */}
          <div ref={flapRef} className="envelope-top-flap" aria-hidden="true">
            <div className="flap-face flap-front">
              <svg
                className="flap-front-trim"
                viewBox="0 0 100 58"
                preserveAspectRatio="none"
              >
                <polyline
                  points="1,0 50,55 99,0"
                  fill="none"
                  stroke="rgba(212, 180, 117, 0.42)"
                  strokeWidth="0.4"
                />
                <polyline
                  points="4,0 50,51 96,0"
                  fill="none"
                  stroke="rgba(212, 180, 117, 0.16)"
                  strokeWidth="0.22"
                />
              </svg>
            </div>
            <div className="flap-face flap-back" />
          </div>

          {/* Champagne Gold Wax Seal */}
          <button
            ref={sealRef}
            type="button"
            className="wax-seal-btn"
            onClick={(e) => {
              e.stopPropagation();
              handleOpenEnvelope();
            }}
            aria-label="Break wax seal to open invitation"
          >
            {!isOpening && !reducedMotion && <span className="wax-seal-pulse" aria-hidden="true" />}
            <span className="wax-seal-outer">
              <span className="wax-seal-ring">
                <span className="wax-seal-monogram">{weddingData.couple.monogram}</span>
              </span>
              <span ref={shimmerRef} className="seal-shimmer" aria-hidden="true" />
            </span>
          </button>
        </div>
      </div>

      <div ref={footerRef} className="envelope-footer">
        <button type="button" className="tap-to-open-btn" onClick={handleOpenEnvelope}>
          {isOpening ? 'Opening Invitation...' : weddingData.opening.tapLabel}
        </button>
        <p className="sound-note">
          <Volume2 size={12} color="var(--color-gold)" />
          <span>{weddingData.opening.soundHint}</span>
        </p>
      </div>
    </div>
  );
}
