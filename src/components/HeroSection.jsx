import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { BotanicalCorner, BotanicalDivider } from './decorations/BotanicalOrnament';
import { GoldDustCanvas } from './decorations/GoldDustCanvas';
import { useReducedMotion } from '../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

function SplitLetters({ text }) {
  return (
    <>
      {Array.from(text).map((char, idx) => (
        <span key={`${char}-${idx}`} className="hero-char">
          {char === ' ' ? '\u00A0' : char}
        </span>
      ))}
    </>
  );
}

export function HeroSection({ weddingData, isRevealed }) {
  const sectionRef = useRef(null);
  const bgRef = useRef(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (!isRevealed) return undefined;

    const ctx = gsap.context(() => {
      if (!reducedMotion) {
        const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

        tl.fromTo(
          bgRef.current,
          { scale: 1.09, opacity: 0.72 },
          { scale: 1, opacity: 1, duration: 1.9, ease: 'power2.out' },
          0
        )
          .from('.hero-eyebrow', { opacity: 0, y: 18, duration: 0.9 }, 0.2)
          .from(
            '.hero-char',
            {
              opacity: 0,
              y: 34,
              filter: 'blur(6px)',
              duration: 0.95,
              stagger: 0.048,
              ease: 'power3.out',
            },
            0.35
          )
          .from('.hero-amp-line', { opacity: 0, scale: 0.85, duration: 0.8 }, 0.7)
          .from('.hero-date-block > *', { opacity: 0, y: 18, stagger: 0.12, duration: 0.85 }, 1.0)
          .from('.hero-actions', { opacity: 0, y: 18, duration: 0.85 }, 1.25)
          .from('.hero-scroll-indicator', { opacity: 0, y: 12, duration: 0.8 }, 1.45);

        // Subtle cinematic parallax on scroll
        gsap.to(bgRef.current, {
          yPercent: 14,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [isRevealed, reducedMotion]);

  return (
    <section id="hero" ref={sectionRef} className="hero-section">
      <div ref={bgRef} className="hero-bg-wrap" aria-hidden="true">
        <img
          src={weddingData.hero.image}
          alt={weddingData.hero.imageAlt}
          className="hero-bg-img"
        />
      </div>

      <div className="hero-vignette" aria-hidden="true" />
      <div className="hero-light-leak" aria-hidden="true" />
      <GoldDustCanvas density={0.85} />

      <div className="hero-frame" aria-hidden="true" />
      <BotanicalCorner className="hero-corner hero-corner-tl" />
      <BotanicalCorner className="hero-corner hero-corner-tr" />
      <BotanicalCorner className="hero-corner hero-corner-bl" />
      <BotanicalCorner className="hero-corner hero-corner-br" />

      <div className="hero-content">
        <p className="hero-eyebrow">{weddingData.hero.eyebrow}</p>

        <h1 className="hero-names" aria-label={`${weddingData.couple.groomFirstName} and ${weddingData.couple.brideFirstName}`}>
          <span className="hero-name-line">
            <SplitLetters text={weddingData.couple.groomFirstName} />
          </span>
          <span className="hero-amp-line" aria-hidden="true">&amp;</span>
          <span className="hero-name-line">
            <SplitLetters text={weddingData.couple.brideFirstName} />
          </span>
        </h1>

        <div className="hero-date-block">
          <BotanicalDivider />
          <p className="hero-date">{weddingData.wedding.displayDate}</p>
          <p className="hero-location">
            {weddingData.venue.name} · {weddingData.wedding.locationSummary}
          </p>
        </div>

        <div className="hero-actions">
          <a href="#rsvp" className="luxury-btn luxury-btn-solid">
            Confirm Attendance
          </a>
          <a href="#events" className="luxury-btn">
            Wedding Details
          </a>
        </div>
      </div>

      <a href="#countdown" className="hero-scroll-indicator" aria-label="Scroll to countdown">
        <span className="hero-scroll-text">Scroll</span>
        <span className="hero-scroll-line" aria-hidden="true" />
      </a>
    </section>
  );
}
