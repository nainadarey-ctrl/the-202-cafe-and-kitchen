import { useState } from 'react';
import { FileText } from 'lucide-react';
import { menuCategories, menuFootnotes, menuLegend } from '../data/menuData';
import { BadgeMark, DietaryMark, LegendIcon } from './MenuIcons';
import { MenuModal } from './MenuModal';
import { Reveal } from './Reveal';

export function MenuSection() {
  const [activeId, setActiveId] = useState(menuCategories[0].id);
  const [modalOpen, setModalOpen] = useState(false);

  const activeCategory =
    menuCategories.find((c) => c.id === activeId) ?? menuCategories[0];

  return (
    <section id="menu" className="band band--ivory">
      <div className="container">
        <Reveal className="menu__header">
          <div className="kicker kicker--center">The Menu</div>
          <h2 className="heading">
            Plates from Our <em>Kitchen.</em>
          </h2>
          <p className="lead" style={{ marginInline: 'auto', marginTop: '0.85rem' }}>
            Every item and price below is transcribed directly from our printed
            All-Day Breakfast menu. Additional sections will be published as
            verified sheets are supplied.
          </p>
        </Reveal>

        <div className="menu__tabs" role="tablist" aria-label="Menu categories">
          {menuCategories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              role="tab"
              id={`tab-${cat.id}`}
              aria-selected={cat.id === activeId}
              aria-controls={`panel-${cat.id}`}
              className={`menu__tab ${cat.id === activeId ? 'is-active' : ''}`}
              onClick={() => setActiveId(cat.id)}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <Reveal delay={1}>
          <div
            className="menu-ledger"
            role="tabpanel"
            id={`panel-${activeCategory.id}`}
            aria-labelledby={`tab-${activeCategory.id}`}
          >
            <div className="menu-ledger__inner">
              <div className="menu-ledger__head">
                <span className="kicker kicker--center">
                  Chapter {activeCategory.number}
                </span>
                <h3 className="menu-ledger__title">{activeCategory.label}</h3>
                <p className="menu-ledger__sub">{activeCategory.subtitle}</p>
              </div>

              {activeCategory.items.length > 0 ? (
                <>
                  <div className="menu-ledger__grid">
                    {activeCategory.items.map((item) => (
                      <article key={item.id} className="menu-row">
                        <div className="menu-row__line">
                          <div className="menu-row__name-wrap">
                            <h4 className="menu-row__name">{item.name}</h4>
                            <DietaryMark type={item.dietary} />
                            {item.badges.map((badge) => (
                              <BadgeMark key={badge} type={badge} />
                            ))}
                          </div>
                          <span className="menu-row__price">₹{item.price}</span>
                        </div>

                        {item.choice && (
                          <p className="menu-row__choice">{item.choice}</p>
                        )}
                        {item.description && (
                          <p className="menu-row__desc">{item.description}</p>
                        )}
                        {item.addOns && (
                          <div className="menu-row__addons">
                            {item.addOns.map((addon) => (
                              <span key={addon}>{addon}</span>
                            ))}
                          </div>
                        )}
                      </article>
                    ))}
                  </div>

                  <div className="menu-ledger__foot">
                    <div className="menu-ledger__legend">
                      {menuLegend.map((entry) => (
                        <span key={entry.key} className="menu-ledger__legend-item">
                          <LegendIcon legendKey={entry.key} />
                          <span>{entry.label}</span>
                        </span>
                      ))}
                    </div>

                    <div className="menu-ledger__notes">
                      {menuFootnotes.join(' · ')}
                    </div>

                    <div className="menu-ledger__actions">
                      <button
                        type="button"
                        className="btn btn--dark"
                        onClick={() => setModalOpen(true)}
                      >
                        <FileText size={14} strokeWidth={1.6} aria-hidden="true" />
                        View Original Printed Sheet
                      </button>
                    </div>
                  </div>
                </>
              ) : (
                <div className="menu-pending">
                  <span className="menu-pending__tag">Coming Soon</span>
                  <h4 className="menu-pending__title">
                    {activeCategory.label} Sheet Pending
                  </h4>
                  <p className="menu-pending__desc">
                    {activeCategory.placeholderNote} Only verified dishes and
                    prices from our printed cafe menu are published here.
                  </p>
                  <button
                    type="button"
                    className="btn btn--outline-dark"
                    onClick={() => setActiveId('all-day-breakfast')}
                  >
                    Browse All-Day Breakfast
                  </button>
                </div>
              )}
            </div>
          </div>
        </Reveal>
      </div>

      <MenuModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </section>
  );
}
