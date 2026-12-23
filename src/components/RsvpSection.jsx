import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Check, Info, Send, Sparkles } from 'lucide-react';
import { BotanicalDivider } from './decorations/BotanicalOrnament';
import { submitRsvp } from '../services/rsvpService';
import { useReducedMotion } from '../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

const INITIAL_FORM = {
  name: '',
  phone: '',
  attendance: 'attending',
  guests: '2',
  message: '',
};

export function RsvpSection({ weddingData }) {
  const sectionRef = useRef(null);
  const reducedMotion = useReducedMotion();

  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submission, setSubmission] = useState(null);

  useEffect(() => {
    if (reducedMotion) return undefined;
    const ctx = gsap.context(() => {
      gsap.from('.rsvp-reveal', {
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

  const validate = () => {
    const next = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      next.name = 'Please enter your full name.';
    }
    const digits = form.phone.replace(/\D/g, '');
    if (!form.phone.trim() || digits.length < 7) {
      next.phone = 'Please enter a valid phone number.';
    }
    if (form.attendance === 'attending') {
      const count = Number(form.guests);
      if (!Number.isInteger(count) || count < 1 || count > weddingData.rsvp.maxGuests) {
        next.guests = `Please choose between 1 and ${weddingData.rsvp.maxGuests} guests.`;
      }
    }
    return next;
  };

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setSubmitting(true);
    try {
      const result = await submitRsvp({
        name: form.name.trim(),
        phone: form.phone.trim(),
        attendance: form.attendance,
        guests: form.attendance === 'attending' ? Number(form.guests) : 0,
        message: form.message.trim(),
      });
      setSubmission(result);
    } catch {
      setErrors({ submit: 'Could not complete the preview submission. Please try again.' });
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    setSubmission(null);
    setForm(INITIAL_FORM);
    setErrors({});
  };

  return (
    <section id="rsvp" ref={sectionRef} className="editorial-section alt-surface">
      <div className="container container-narrow">
        <div className="section-header rsvp-reveal">
          <span className="eyebrow">Kindly Respond</span>
          <h2 className="section-heading">RSVP</h2>
          <p className="editorial-lead">
            Please grace us with your response before {weddingData.wedding.rsvpDeadline}.
          </p>
          <BotanicalDivider />
        </div>

        <div className="rsvp-card rsvp-reveal">
          {weddingData.rsvp.demoMode && (
            <div className="rsvp-demo-banner" role="note">
              <Info size={16} color="var(--color-gold-light)" style={{ flexShrink: 0, marginTop: 2 }} />
              <span>{weddingData.rsvp.demoNotice}</span>
            </div>
          )}

          <AnimatePresence mode="wait">
            {submission ? (
              <motion.div
                key="rsvp-confirmation"
                className="rsvp-success"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="event-icon-ring" aria-hidden="true">
                  <Sparkles size={22} strokeWidth={1.35} />
                </div>
                <span className="eyebrow">Preview Confirmation · Not Stored</span>
                <h3 className="section-script" style={{ fontSize: '2.5rem' }}>
                  Thank you, {submission.payload.name}
                </h3>

                <div className="rsvp-success-summary">
                  <p>
                    <strong>Status:</strong>{' '}
                    {submission.payload.attendance === 'attending'
                      ? `Joyfully Attending (${submission.payload.guests} ${
                          submission.payload.guests === 1 ? 'guest' : 'guests'
                        })`
                      : 'Regretfully Declining'}
                  </p>
                  <p>
                    <strong>Phone:</strong> {submission.payload.phone}
                  </p>
                  {submission.payload.message && (
                    <p style={{ fontStyle: 'italic' }}>“{submission.payload.message}”</p>
                  )}
                  <p style={{ fontSize: '0.82rem', color: 'var(--color-gold)' }}>
                    Demo Reference: {submission.referenceId}
                  </p>
                </div>

                <p className="audio-status-note" style={{ maxWidth: 460 }}>
                  This is a frontend-only demonstration preview. No data was transmitted to or saved in a database.
                </p>

                <button type="button" className="luxury-btn" onClick={handleReset}>
                  Edit Response
                </button>
              </motion.div>
            ) : (
              <motion.form
                key="rsvp-form"
                className="rsvp-form"
                onSubmit={handleSubmit}
                noValidate
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <div className="form-grid-two">
                  <div className="form-group">
                    <label htmlFor="rsvp-name" className="form-label">
                      Guest Full Name *
                    </label>
                    <input
                      id="rsvp-name"
                      type="text"
                      className="form-input"
                      placeholder="e.g. Nadeesha Silva"
                      value={form.name}
                      onChange={(e) => handleChange('name', e.target.value)}
                      autoComplete="name"
                    />
                    {errors.name && <span className="form-error">{errors.name}</span>}
                  </div>

                  <div className="form-group">
                    <label htmlFor="rsvp-phone" className="form-label">
                      Phone Number *
                    </label>
                    <input
                      id="rsvp-phone"
                      type="tel"
                      className="form-input"
                      placeholder="+94 77 123 4567"
                      value={form.phone}
                      onChange={(e) => handleChange('phone', e.target.value)}
                      autoComplete="tel"
                    />
                    {errors.phone && <span className="form-error">{errors.phone}</span>}
                  </div>
                </div>

                <div className="form-group">
                  <span className="form-label">Attendance Confirmation *</span>
                  <div className="attendance-toggle" role="radiogroup" aria-label="Attendance confirmation">
                    <button
                      type="button"
                      role="radio"
                      aria-checked={form.attendance === 'attending'}
                      className={`attendance-option ${form.attendance === 'attending' ? 'active' : ''}`}
                      onClick={() => handleChange('attendance', 'attending')}
                    >
                      {form.attendance === 'attending' && <Check size={14} />}
                      Joyfully Accepts
                    </button>
                    <button
                      type="button"
                      role="radio"
                      aria-checked={form.attendance === 'declining'}
                      className={`attendance-option ${form.attendance === 'declining' ? 'active' : ''}`}
                      onClick={() => handleChange('attendance', 'declining')}
                    >
                      {form.attendance === 'declining' && <Check size={14} />}
                      Regretfully Declines
                    </button>
                  </div>
                </div>

                {form.attendance === 'attending' && (
                  <div className="form-group">
                    <label htmlFor="rsvp-guests" className="form-label">
                      Number of Guests
                    </label>
                    <select
                      id="rsvp-guests"
                      className="form-select"
                      value={form.guests}
                      onChange={(e) => handleChange('guests', e.target.value)}
                    >
                      {Array.from({ length: weddingData.rsvp.maxGuests }, (_, i) => i + 1).map(
                        (num) => (
                          <option key={num} value={num}>
                            {num} {num === 1 ? 'Guest' : 'Guests'}
                          </option>
                        )
                      )}
                    </select>
                    {errors.guests && <span className="form-error">{errors.guests}</span>}
                  </div>
                )}

                <div className="form-group">
                  <label htmlFor="rsvp-message" className="form-label">
                    Blessings or Message (Optional)
                  </label>
                  <textarea
                    id="rsvp-message"
                    className="form-textarea"
                    placeholder="Share a warm note or dietary preference for the couple..."
                    value={form.message}
                    onChange={(e) => handleChange('message', e.target.value)}
                  />
                </div>

                {errors.submit && <span className="form-error">{errors.submit}</span>}

                <div style={{ display: 'flex', justifyContent: 'center', marginTop: '0.5rem' }}>
                  <button
                    type="submit"
                    className="luxury-btn luxury-btn-solid"
                    disabled={submitting}
                  >
                    <Send size={13} />
                    {submitting ? 'Preparing Confirmation...' : 'Send RSVP Preview'}
                  </button>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
