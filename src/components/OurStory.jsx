import { ArrowUpRight } from 'lucide-react';
import { Reveal } from './Reveal';

export function OurStory() {
  return (
    <section id="story" className="band band--ivory">
      <div className="container story__grid">
        <Reveal className="story__copy">
          <div className="kicker">Our Story</div>
          <h2 className="heading">
            More Than Just a <em>Cafe.</em>
          </h2>
          <p className="story__quote">
            “Great mornings begin at unhurried tables—with warm coffee, honest
            food, and conversations that stretch past noon.”
          </p>
          <p className="lead">
            Tucked beneath leafy trees, The 202 Cafe &amp; Kitchen brings
            together three distinct moods under one roof: serene sage-green
            interiors for quiet coffee hours, fresh pairings from our Bake
            House, and string-lit courtyard evenings beside the wood-fired oven
            at Eden.
          </p>

          <div className="story__stats">
            <div>
              <div className="story__stat-num">03</div>
              <div className="story__stat-label">Dining Worlds</div>
            </div>
            <div>
              <div className="story__stat-num">11</div>
              <div className="story__stat-label">Breakfast Plates</div>
            </div>
            <div>
              <div className="story__stat-num">All Day</div>
              <div className="story__stat-label">Slow Kitchen</div>
            </div>
          </div>

          <div>
            <a href="#worlds" className="link-underline">
              Explore Our Three Worlds
              <ArrowUpRight size={13} strokeWidth={1.6} aria-hidden="true" />
            </a>
          </div>
        </Reveal>

        <Reveal delay={1} className="story__media">
          <div className="story__frame">
            <img
              src="/images/cafe-202-mural-lounge.jpg"
              alt="Warm courtyard lounge at The 202 Cafe & Kitchen featuring a hand-painted horse and tree mural, Edison pendant lights, and wicker seating"
              width={1360}
              height={1020}
              loading="lazy"
            />
          </div>
          <p className="story__caption">The Mural Courtyard · The 202</p>
        </Reveal>
      </div>
    </section>
  );
}
