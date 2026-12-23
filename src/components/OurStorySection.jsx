import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { BotanicalDivider } from './decorations/BotanicalOrnament';
import { useReducedMotion } from '../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

export function OurStorySection({ weddingData }) {
  const sectionRef = useRef(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) return undefined;
    const ctx = gsap.context(() => {
      gsap.from('.story-header-reveal', {
        opacity: 0,
        y: 26,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          once: true,
        },
      });

      gsap.utils.toArray('.timeline-item').forEach((item) => {
        gsap.from(item, {
          opacity: 0,
          y: 44,
          duration: 1.0,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: item,
            start: 'top 82%',
            once: true,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section id="story" ref={sectionRef} className="editorial-section">
      <div className="container">
        <div className="section-header story-header-reveal">
          <span className="eyebrow">A Love Unfolding</span>
          <h2 className="section-heading">Our Story</h2>
          <p className="section-script">Chapter by chapter</p>
          <BotanicalDivider />
        </div>

        <div className="timeline-wrapper">
          <div className="timeline-axis" aria-hidden="true" />

          {weddingData.story.map((entry, idx) => {
            const hasImage = Boolean(entry.image);
            const isReversed = idx % 2 === 1;

            return (
              <article
                key={entry.id}
                className={`timeline-item ${!hasImage ? 'announcement-only' : isReversed ? 'reverse' : ''}`}
              >
                <span className="timeline-node" aria-hidden="true" />

                {hasImage && (
                  <div className="timeline-media">
                    <div className="timeline-img-box">
                      <img
                        src={entry.image}
                        alt={entry.imageAlt}
                        className="timeline-img"
                        loading="lazy"
                      />
                    </div>
                  </div>
                )}

                <div className="timeline-text">
                  <p className="timeline-date">{entry.date}</p>
                  <h3 className="timeline-title">{entry.title}</h3>
                  <p className="timeline-copy">{entry.description}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
