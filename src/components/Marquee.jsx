import { siteConfig } from '../data/siteConfig';

export function Marquee() {
  const items = siteConfig.marqueeItems;
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee__track">
        {[0, 1].map((dup) => (
          <div key={dup} className="marquee__group">
            {items.map((text) => (
              <span key={`${dup}-${text}`} className="marquee__item">
                {text}
                <span className="marquee__dot" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
