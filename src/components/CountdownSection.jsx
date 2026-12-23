import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { BotanicalDivider } from './decorations/BotanicalOrnament';
import { useReducedMotion } from '../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

function computeTimeLeft(targetTimestamp) {
  const diff = targetTimestamp - Date.now();
  if (diff <= 0) {
    return { expired: true, days: 0, hours: 0, minutes: 0, seconds: 0 };
  }
  return {
    expired: false,
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

function AnimatedDigit({ value, label }) {
  const formatted = String(value).padStart(2, '0');

  return (
    <div className="countdown-cell">
      <div className="countdown-value-wrap">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={formatted}
            className="countdown-value"
            initial={{ y: 18, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -18, opacity: 0 }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
          >
            {formatted}
          </motion.span>
        </AnimatePresence>
      </div>
      <p className="countdown-label">{label}</p>
    </div>
  );
}

export function CountdownSection({ weddingData }) {
  const sectionRef = useRef(null);
  const reducedMotion = useReducedMotion();

  const targetTimestamp = useMemo(
    () => new Date(weddingData.wedding.isoDate).getTime(),
    [weddingData.wedding.isoDate]
  );

  const [timeLeft, setTimeLeft] = useState(() => computeTimeLeft(targetTimestamp));

  useEffect(() => {
    const tick = () => setTimeLeft(computeTimeLeft(targetTimestamp));
    tick();
    const timer = window.setInterval(tick, 1000);
    return () => window.clearInterval(timer);
  }, [targetTimestamp]);

  useEffect(() => {
    if (reducedMotion) return undefined;
    const ctx = gsap.context(() => {
      gsap.from('.countdown-reveal', {
        opacity: 0,
        y: 30,
        duration: 0.9,
        stagger: 0.12,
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
    <section
      id="countdown"
      ref={sectionRef}
      className="editorial-section alt-surface countdown-section"
    >
      <div className="container">
        <div className="section-header countdown-reveal">
          <span className="eyebrow">Save The Date</span>
          <h2 className="section-heading">Counting Every Moment</h2>
          <BotanicalDivider />
        </div>

        <p className="countdown-quote countdown-reveal">{weddingData.wedding.quote}</p>

        {Number.isNaN(targetTimestamp) ? (
          <div className="countdown-expired countdown-reveal">
            <p className="section-script">Date To Be Announced</p>
            <p className="editorial-lead" style={{ margin: '0.75rem auto 0' }}>
              Please check back soon for the exact celebration date.
            </p>
          </div>
        ) : timeLeft.expired ? (
          <div className="countdown-expired countdown-reveal">
            <p className="section-script">Today We Begin Forever</p>
            <p className="editorial-lead" style={{ margin: '0.75rem auto 0' }}>
              Thank you for celebrating {weddingData.couple.groomFirstName} &amp;{' '}
              {weddingData.couple.brideFirstName} on {weddingData.wedding.displayDate}.
            </p>
          </div>
        ) : (
          <div className="countdown-grid countdown-reveal" role="timer" aria-live="off">
            <AnimatedDigit value={timeLeft.days} label="Days" />
            <AnimatedDigit value={timeLeft.hours} label="Hours" />
            <AnimatedDigit value={timeLeft.minutes} label="Minutes" />
            <AnimatedDigit value={timeLeft.seconds} label="Seconds" />
          </div>
        )}
      </div>
    </section>
  );
}
