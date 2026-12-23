import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUp } from 'lucide-react';
import { BotanicalCorner, BotanicalDivider } from './decorations/BotanicalOrnament';
import { GoldDustCanvas } from './decorations/GoldDustCanvas';
import { useReducedMotion } from '../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

export function ClosingSection({ weddingData }) {
  const sectionRef = useRef(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) return undefined;
    const ctx = gsap.context(() => {
      gsap.from('.closing-reveal', {
        opacity: 0,
        y: 30,
        duration: 1.05,
        stagger: 0.16,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <footer ref={sectionRef} className="closing-section">
      <GoldDustCanvas density={0.9} />
      <BotanicalCorner className="envelope-corner envelope-corner-bl" />
      <BotanicalCorner className="envelope-corner envelope-corner-br" />

      <div className="container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <div className="closing-monogram closing-reveal" aria-hidden="true">
          <span>{weddingData.couple.groomFirstName[0]}</span>
          <span className="closing-monogram-amp">&amp;</span>
          <span>{weddingData.couple.brideFirstName[0]}</span>
        </div>

        <BotanicalDivider className="closing-reveal" />

        <h2 className="closing-heading closing-reveal">{weddingData.closing.heading}</h2>
        <p className="closing-sub closing-reveal">{weddingData.closing.subtext}</p>

        <p className="closing-date-tag closing-reveal">
          {weddingData.wedding.displayDate} · {weddingData.couple.hashtag}
        </p>

        <a href="#hero" className="back-to-top-btn closing-reveal" aria-label="Back to top">
          <ArrowUp size={13} />
          Return to Top
        </a>

        <p className="closing-footer closing-reveal">{weddingData.closing.footerNote}</p>
      </div>
    </footer>
  );
}
