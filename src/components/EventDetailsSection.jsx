import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CalendarPlus, Clock, MapPin, Sparkles, Wine } from 'lucide-react';
import { BotanicalDivider } from './decorations/BotanicalOrnament';
import { useReducedMotion } from '../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

const ICON_MAP = {
  sparkles: Sparkles,
  wine: Wine,
};

function downloadCalendarInvite(weddingData) {
  const { venue, couple, wedding } = weddingData;
  const icsLines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Luxury Wedding Invitation//EN',
    'CALSCALE:GREGORIAN',
    'BEGIN:VEVENT',
    `DTSTART:${venue.calendar.startUtc}`,
    `DTEND:${venue.calendar.endUtc}`,
    `SUMMARY:${venue.calendar.title}`,
    `DESCRIPTION:${venue.calendar.details} (${couple.hashtag})`,
    `LOCATION:${venue.fullAddress}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([icsLines], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${couple.groomFirstName.toLowerCase()}-${couple.brideFirstName.toLowerCase()}-${wedding.displayDate.replace(/\s+/g, '-')}.ics`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function EventDetailsSection({ weddingData }) {
  const sectionRef = useRef(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) return undefined;
    const ctx = gsap.context(() => {
      gsap.from('.event-reveal', {
        opacity: 0,
        y: 34,
        duration: 0.95,
        stagger: 0.14,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section id="events" ref={sectionRef} className="editorial-section alt-surface">
      <div className="container">
        <div className="section-header event-reveal">
          <span className="eyebrow">The Celebration</span>
          <h2 className="section-heading">Wedding Details</h2>
          <p className="editorial-lead">
            {weddingData.wedding.displayDayOfWeek}, {weddingData.wedding.displayDate} ·{' '}
            {weddingData.venue.dressCode}
          </p>
          <BotanicalDivider />
        </div>

        {/* Opulent Venue Visual Banner */}
        <div className="venue-hero-banner event-reveal">
          <img
            src={weddingData.venue.image}
            alt={weddingData.venue.imageAlt}
            className="venue-hero-img"
            loading="lazy"
          />
          <div className="venue-hero-caption">
            <span className="eyebrow" style={{ marginBottom: '0.4rem' }}>
              Venue
            </span>
            <h3 className="venue-name-large">{weddingData.venue.name}</h3>
            <p className="venue-address-sub">
              {weddingData.venue.addressLine1} · {weddingData.venue.addressLine2}
            </p>
          </div>
        </div>

        {/* Ceremony & Reception Details */}
        <div className="events-grid">
          {weddingData.events.map((event) => {
            const Icon = ICON_MAP[event.icon] || Sparkles;
            return (
              <div key={event.id} className="event-panel event-reveal">
                <div className="event-icon-ring" aria-hidden="true">
                  <Icon size={22} strokeWidth={1.35} />
                </div>
                <h3 className="event-title">{event.title}</h3>
                <p className="event-time">
                  <Clock
                    size={12}
                    style={{ display: 'inline', marginRight: 6, verticalAlign: -1 }}
                  />
                  {event.time}
                </p>
                <p className="event-description">{event.description}</p>
                <p className="event-meta-line">{event.note}</p>
              </div>
            );
          })}
        </div>

        <div className="venue-actions event-reveal">
          <a
            href={weddingData.venue.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="luxury-btn luxury-btn-solid"
          >
            <MapPin size={14} />
            Open in Google Maps
          </a>
          <button
            type="button"
            className="luxury-btn"
            onClick={() => downloadCalendarInvite(weddingData)}
          >
            <CalendarPlus size={14} />
            Add to Calendar
          </button>
        </div>
      </div>
    </section>
  );
}
