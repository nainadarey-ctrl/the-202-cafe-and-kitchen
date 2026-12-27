import { useState } from 'react';
import {
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  Clock,
  Instagram,
  MapPin,
  MessageCircle,
  Phone,
  Users,
} from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { Reveal } from './Reveal';

const timeSlots = [
  '9:00 AM',
  '9:30 AM',
  '10:00 AM',
  '10:30 AM',
  '11:00 AM',
  '11:30 AM',
  '12:00 PM',
  '12:30 PM',
  '1:00 PM',
  '1:30 PM',
  '2:00 PM',
  '2:30 PM',
  '3:00 PM',
  '3:30 PM',
  '4:00 PM',
  '4:30 PM',
  '5:00 PM',
  '5:30 PM',
  '6:00 PM',
  '6:30 PM',
  '7:00 PM',
  '7:30 PM',
  '8:00 PM',
  '8:30 PM',
  '9:00 PM',
  '9:30 PM',
  '10:00 PM',
];

const guestOptions = [
  '1 Guest',
  '2 Guests',
  '3 Guests',
  '4 Guests',
  '5 Guests',
  '6 Guests',
  '7 Guests',
  '8+ Guests',
];

const seatingOptions = [
  'No Preference',
  'Indoor — The Sage Room',
  'Outdoor — Garden Path',
  'The Verandah Patio',
];

function getTodayISO() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function VisitUs() {
  const { contact } = siteConfig;
  const today = getTodayISO();

  const [form, setForm] = useState({
    name: '',
    phone: '',
    date: today,
    time: '7:30 PM',
    guests: '2 Guests',
    seating: 'No Preference',
    note: '',
  });
  const [submitted, setSubmitted] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const buildWhatsAppUrl = (data) => {
    const lines = [
      'Hello The 202 Cafe & Kitchen,',
      'I would like to enquire about booking a table:',
      `• Name: ${data.name}`,
      `• Phone: ${data.phone}`,
      `• Date: ${data.date}`,
      `• Time: ${data.time}`,
      `• Guests: ${data.guests}`,
      `• Seating: ${data.seating}`,
    ];
    if (data.note.trim()) {
      lines.push(`• Note: ${data.note.trim()}`);
    }
    return `https://wa.me/919928120202?text=${encodeURIComponent(lines.join('\n'))}`;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const waUrl = buildWhatsAppUrl(form);
    setSubmitted({ ...form, waUrl });
  };

  const handleReset = () => {
    setSubmitted(null);
    setForm({
      name: '',
      phone: '',
      date: today,
      time: '7:30 PM',
      guests: '2 Guests',
      seating: 'No Preference',
      note: '',
    });
  };

  return (
    <section id="visit" className="band band--ivory">
      <div className="container visit__grid">
        <Reveal>
          <div className="kicker">Reservations &amp; Visit</div>
          <h2 className="heading">
            Find Your <em>Table.</em>
          </h2>
          <p className="lead" style={{ marginTop: '0.8rem' }}>
            Reserve a table or send an enquiry directly to our Vaishali Nagar
            team — we will confirm availability over WhatsApp or phone.
          </p>

          {submitted ? (
            <div className="booking-confirm" role="status" aria-live="polite">
              <div className="booking-confirm__head">
                <CheckCircle2 size={20} strokeWidth={1.7} aria-hidden="true" />
                <span>Enquiry Ready to Send</span>
              </div>
              <p className="booking-confirm__text">
                Thank you, <strong>{submitted.name}</strong>. Your request for{' '}
                <strong>{submitted.guests}</strong> on{' '}
                <strong>{submitted.date}</strong> at{' '}
                <strong>{submitted.time}</strong> ({submitted.seating}) is ready.
                Tap below to send it directly to The 202 on WhatsApp or call us.
              </p>
              <div className="booking-confirm__actions">
                <a
                  href={submitted.waUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn--dark"
                >
                  <MessageCircle size={14} strokeWidth={1.7} aria-hidden="true" />
                  Send on WhatsApp
                  <ArrowUpRight size={14} strokeWidth={1.6} aria-hidden="true" />
                </a>
                <a href={contact.phoneHref} className="btn btn--outline-dark">
                  <Phone size={13} strokeWidth={1.7} aria-hidden="true" />
                  Call {contact.phone}
                </a>
              </div>
              <button
                type="button"
                className="booking-confirm__reset"
                onClick={handleReset}
              >
                Modify or make another enquiry
              </button>
            </div>
          ) : (
            <form className="booking-form" onSubmit={handleSubmit}>
              <div className="booking-form__row">
                <label className="booking-field">
                  <span className="booking-field__label">Full Name *</span>
                  <input
                    type="text"
                    name="name"
                    required
                    placeholder="Your name"
                    value={form.name}
                    onChange={handleChange}
                    className="booking-field__input"
                  />
                </label>

                <label className="booking-field">
                  <span className="booking-field__label">Phone Number *</span>
                  <input
                    type="tel"
                    name="phone"
                    required
                    placeholder="e.g. 98765 43210"
                    value={form.phone}
                    onChange={handleChange}
                    className="booking-field__input"
                  />
                </label>
              </div>

              <div className="booking-form__row booking-form__row--3">
                <label className="booking-field">
                  <span className="booking-field__label">
                    <Calendar size={12} strokeWidth={1.7} aria-hidden="true" />
                    Date *
                  </span>
                  <input
                    type="date"
                    name="date"
                    required
                    min={today}
                    value={form.date}
                    onChange={handleChange}
                    className="booking-field__input"
                  />
                </label>

                <label className="booking-field">
                  <span className="booking-field__label">
                    <Clock size={12} strokeWidth={1.7} aria-hidden="true" />
                    Time *
                  </span>
                  <select
                    name="time"
                    value={form.time}
                    onChange={handleChange}
                    className="booking-field__input"
                  >
                    {timeSlots.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="booking-field">
                  <span className="booking-field__label">
                    <Users size={12} strokeWidth={1.7} aria-hidden="true" />
                    Guests
                  </span>
                  <select
                    name="guests"
                    value={form.guests}
                    onChange={handleChange}
                    className="booking-field__input"
                  >
                    {guestOptions.map((g) => (
                      <option key={g} value={g}>
                        {g}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <div className="booking-form__row">
                <label className="booking-field">
                  <span className="booking-field__label">Seating Preference</span>
                  <select
                    name="seating"
                    value={form.seating}
                    onChange={handleChange}
                    className="booking-field__input"
                  >
                    {seatingOptions.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="booking-field">
                  <span className="booking-field__label">Note / Occasion</span>
                  <input
                    type="text"
                    name="note"
                    placeholder="Birthday, quiet table, etc. (optional)"
                    value={form.note}
                    onChange={handleChange}
                    className="booking-field__input"
                  />
                </label>
              </div>

              <div className="booking-form__actions">
                <button type="submit" className="btn btn--dark">
                  Request Table Booking
                  <ArrowUpRight size={14} strokeWidth={1.6} aria-hidden="true" />
                </button>
                <a href={contact.phoneHref} className="btn btn--outline-dark">
                  <Phone size={13} strokeWidth={1.7} aria-hidden="true" />
                  {contact.phone}
                </a>
              </div>
            </form>
          )}

          <div className="visit__meta-strip">
            <div className="visit-mini">
              <span className="visit-item__label">
                <Clock size={12} strokeWidth={1.7} aria-hidden="true" />
                Hours
              </span>
              <span className="visit-mini__val">{contact.hours} · Daily</span>
            </div>

            <div className="visit-mini">
              <span className="visit-item__label">
                <Instagram size={12} strokeWidth={1.7} aria-hidden="true" />
                Instagram
              </span>
              <a
                href={contact.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="visit-mini__val visit-mini__link"
              >
                {contact.instagramHandle}
              </a>
            </div>
          </div>
        </Reveal>

        <Reveal delay={1} className="map-card">
          <span className="map-card__pin" aria-hidden="true">
            <MapPin size={22} strokeWidth={1.6} />
          </span>
          <h3 className="map-card__title">The 202 Cafe &amp; Kitchen</h3>
          <p className="map-card__sub">
            202, Sirsi Rd, Officers Campus, Vaishali Nagar, Jaipur, Rajasthan
            302012
          </p>

          <a
            href={contact.googleMapsUrl}
            target="_blank"
            rel="noreferrer"
            className="btn btn--dark"
          >
            Get Directions
            <ArrowUpRight size={14} strokeWidth={1.6} aria-hidden="true" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
