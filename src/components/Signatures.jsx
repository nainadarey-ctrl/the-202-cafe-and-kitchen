import { ArrowUpRight, ChefHat, Star } from 'lucide-react';
import { menuCategories } from '../data/menuData';
import { Reveal } from './Reveal';

export function Signatures() {
  const breakfast = menuCategories[0].items;
  const featured = breakfast.filter(
    (item) => item.badges.includes('bestseller') || item.badges.includes('chef')
  );

  return (
    <section id="signatures" className="band band--linen">
      <div className="container">
        <Reveal className="sig__header">
          <div>
            <div className="kicker">Cafe Highlights</div>
            <h2 className="heading">
              House <em>Signatures.</em>
            </h2>
          </div>

          <a href="#menu" className="link-underline">
            See Full Breakfast Menu
            <ArrowUpRight size={13} strokeWidth={1.6} aria-hidden="true" />
          </a>
        </Reveal>

        <div className="sig__grid">
          {featured.map((item, idx) => {
            const isBestseller = item.badges.includes('bestseller');
            return (
              <Reveal
                key={item.id}
                delay={idx % 3 === 1 ? 1 : idx % 3 === 2 ? 2 : 0}
                as="article"
                className="sig-card"
              >
                <div className="sig-card__top">
                  <span
                    className={`sig-card__badge ${
                      isBestseller ? '' : 'sig-card__badge--chef'
                    }`}
                  >
                    {isBestseller ? (
                      <Star size={11} strokeWidth={1.8} fill="currentColor" aria-hidden="true" />
                    ) : (
                      <ChefHat size={12} strokeWidth={1.8} aria-hidden="true" />
                    )}
                    {isBestseller ? 'Bestseller' : "Chef's Pick"}
                  </span>
                  <span className="sig-card__price">₹{item.price}</span>
                </div>

                <h3 className="sig-card__name">{item.name}</h3>
                <p className="sig-card__desc">{item.description}</p>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
