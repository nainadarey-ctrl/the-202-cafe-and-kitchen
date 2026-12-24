import { ArrowUpRight, Clock, Instagram, MapPin, Phone } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { Reveal } from './Reveal';

export function VisitUs() {
  const { contact } = siteConfig;

  return (
    <section id="visit" className="band band--ivory">
      <div className="container visit__grid">
        <Reveal>
          <div className="kicker">Visit Us</div>
          <h2 className="heading">
            Find Your <em>Table.</em>
          </h2>
          <p className="lead" style={{ marginTop: '0.9rem' }}>
            Find us on Sirsi Road in Vaishali Nagar, Jaipur — drop in for
            all-day breakfast, coffee beneath the trees, or evening
            conversations in the courtyard.
          </p>

          <div className="visit__cards">
            <div className="visit-item">
              <span className="visit-item__label">
                <MapPin size={13} strokeWidth={1.7} aria-hidden="true" />
                Address
              </span>
              <span className="visit-item__val">{contact.address}</span>
              <span className="visit-item__note">{contact.addressNote}</span>
            </div>

            <div className="visit-item">
              <span className="visit-item__label">
                <Clock size={13} strokeWidth={1.7} aria-hidden="true" />
                Hours
              </span>
              <span className="visit-item__val">{contact.hours}</span>
              <span className="visit-item__note">{contact.hoursNote}</span>
            </div>

            <div className="visit-item">
              <span className="visit-item__label">
                <Phone size={13} strokeWidth={1.7} aria-hidden="true" />
                Phone
              </span>
              {contact.phoneHref ? (
                <a href={contact.phoneHref} className="visit-item__val">
                  {contact.phone}
                </a>
              ) : (
                <span className="visit-item__val">{contact.phone}</span>
              )}
              <span className="visit-item__note">Call for enquiries &amp; table availability</span>
            </div>

            <div className="visit-item">
              <span className="visit-item__label">
                <Instagram size={13} strokeWidth={1.7} aria-hidden="true" />
                Instagram
              </span>
              {contact.instagramUrl ? (
                <a
                  href={contact.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="visit-item__val"
                >
                  {contact.instagramHandle}
                </a>
              ) : (
                <span className="visit-item__val">{contact.instagramHandle}</span>
              )}
              <span className="visit-item__note">{contact.instagramNote}</span>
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
