import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { galleryItems, spacesTriptych } from '../data/galleryData';
import { Lightbox } from './Lightbox';
import { Reveal } from './Reveal';

export function Spaces() {
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const openPhoto = (id) => {
    const idx = galleryItems.findIndex((item) => item.id === id);
    setLightboxIndex(idx >= 0 ? idx : 0);
  };

  const handleClose = () => setLightboxIndex(null);
  const handlePrev = () =>
    setLightboxIndex((curr) =>
      curr === null ? null : (curr - 1 + galleryItems.length) % galleryItems.length
    );
  const handleNext = () =>
    setLightboxIndex((curr) =>
      curr === null ? null : (curr + 1) % galleryItems.length
    );

  return (
    <section id="spaces" className="band band--dark">
      <div className="container">
        <Reveal className="spaces__head">
          <div>
            <div className="kicker">The Spaces</div>
            <h2 className="heading heading--light">
              Your Favourite Place to <em>Unwind.</em>
            </h2>
          </div>

          <button
            type="button"
            className="btn btn--outline-light"
            onClick={() => setLightboxIndex(0)}
          >
            View All Photos ({galleryItems.length})
            <ArrowUpRight size={14} strokeWidth={1.6} aria-hidden="true" />
          </button>
        </Reveal>

        <div className="spaces__grid">
          {spacesTriptych.map((space, idx) => (
            <Reveal key={space.id} delay={idx}>
              <button
                type="button"
                className="space-card"
                onClick={() =>
                  openPhoto(
                    space.id === 'sage-room'
                      ? 'interior-mint'
                      : space.id === 'garden-walk'
                        ? 'garden-walkway'
                        : 'patio-rattan'
                  )
                }
                aria-label={`View ${space.title} in full gallery`}
              >
                <div className="space-card__frame">
                  <img
                    src={space.src}
                    alt={space.alt}
                    className="space-card__img"
                    loading="lazy"
                    style={{ objectPosition: space.objectPosition }}
                  />
                </div>
                <div className="space-card__meta">
                  <span className="space-card__title">{space.title}</span>
                  <span className="space-card__num">{space.num}</span>
                </div>
                <p className="space-card__sub">{space.subtitle}</p>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      <Lightbox
        items={galleryItems}
        activeIndex={lightboxIndex}
        onClose={handleClose}
        onPrev={handlePrev}
        onNext={handleNext}
      />
    </section>
  );
}
