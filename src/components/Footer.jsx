import { Instagram, MapPin, Phone } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';

export function Footer() {
  const { contact } = siteConfig;

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__brand-giant">
          <img
            src="/images/the-202-logo.png"
            alt={siteConfig.brandName}
            className="footer__logo-img"
          />
          <span>BAKE HOUSE · EDEN · JAIPUR</span>
        </div>

        <div className="footer__grid">
          <div>
            <h2 className="footer__heading">Navigate</h2>
            <ul className="footer__list">
              {siteConfig.navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="footer__link">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="footer__heading">Visit &amp; Hours</h2>
            <ul className="footer__list">
              <li>{contact.fullAddress}</li>
              <li>Daily: {contact.hours}</li>
              <li>
                <a href={contact.phoneHref} className="footer__link">
                  {contact.phone}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="footer__heading">Connect</h2>
            <p style={{ fontSize: '0.88rem', color: 'var(--cream-mid)' }}>
              {siteConfig.intro}
            </p>
            <div className="footer__socials">
              {contact.instagramUrl ? (
                <a
                  href={contact.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="footer__social"
                  aria-label="Instagram"
                >
                  <Instagram size={16} strokeWidth={1.5} />
                </a>
              ) : (
                <span className="footer__social" aria-label="Instagram pending">
                  <Instagram size={16} strokeWidth={1.5} />
                </span>
              )}
              <a
                href={contact.googleMapsUrl}
                target="_blank"
                rel="noreferrer"
                className="footer__social"
                aria-label="Google Maps Directions"
              >
                <MapPin size={16} strokeWidth={1.5} />
              </a>
              <a
                href={contact.phoneHref}
                className="footer__social"
                aria-label="Call The 202 Cafe & Kitchen"
              >
                <Phone size={16} strokeWidth={1.5} />
              </a>
            </div>
          </div>
        </div>

        <div className="footer__bottom">
          <p>
            © {siteConfig.copyrightYear} {siteConfig.brandName}. All rights reserved.
          </p>
          <p>Good food, beautiful spaces &amp; slow moments.</p>
        </div>
      </div>
    </footer>
  );
}
