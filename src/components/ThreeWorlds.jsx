import { useState } from 'react';
import { threeWorlds } from '../data/galleryData';
import { Reveal } from './Reveal';

export function ThreeWorlds() {
  const [activeId, setActiveId] = useState(threeWorlds[0].id);
  const current = threeWorlds.find((w) => w.id === activeId) ?? threeWorlds[0];

  return (
    <section id="worlds" className="band band--dark">
      <div className="container worlds__grid">
        <Reveal>
          <div className="kicker">Under One Roof</div>
          <h2 className="heading heading--light">
            Three Distinct <em>Experiences.</em>
          </h2>

          <div className="worlds__tabs" role="tablist" aria-label="Cafe experiences">
            {threeWorlds.map((world) => {
              const isActive = world.id === activeId;
              return (
                <button
                  key={world.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`worlds__tab ${isActive ? 'is-active' : ''}`}
                  onClick={() => setActiveId(world.id)}
                >
                  <div className="worlds__tab-head">
                    <span className="worlds__tab-title-wrap">
                      <span className="worlds__tab-num">{world.number}</span>
                      <span className="worlds__tab-title">{world.title}</span>
                    </span>
                    <span className="worlds__tab-eyebrow">{world.eyebrow}</span>
                  </div>

                  {isActive && (
                    <>
                      <p className="worlds__tab-desc">{world.description}</p>
                      <div className="worlds__chips">
                        {world.highlights.map((chip) => (
                          <span key={chip} className="worlds__chip">
                            {chip}
                          </span>
                        ))}
                      </div>
                    </>
                  )}
                </button>
              );
            })}
          </div>
        </Reveal>

        <Reveal delay={1}>
          <div className="worlds__preview">
            {threeWorlds.map((world) => (
              <img
                key={world.id}
                src={world.image}
                alt={world.alt}
                loading="lazy"
                className={`worlds__img ${world.id === activeId ? 'is-active' : ''}`}
                style={{ objectPosition: world.objectPosition }}
              />
            ))}
            <span className="worlds__preview-tag">
              {current.number} · {current.title}
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
