import { ArrowUpRight } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';

export function Hero() {
  return (
    <section id="home" className="hero" aria-label="Welcome to The 202 Cafe & Kitchen">
      <img
        src="/images/cafe-202-exterior-hero.jpg"
        alt="The 202 Cafe & Kitchen, Bake House, and Eden wood-fired pizza framed by leafy green trees"
        className="hero__bg"
        width={1360}
        height={765}
        {...{ fetchpriority: 'high' }}
      />
      <div className="hero__scrim" aria-hidden="true" />

      <div className="container hero__inner">
        <div className="kicker kicker--center hero__kicker">
          The 202 · Bake House · Eden
        </div>

        <h1 className="hero__title">
          A Little Taste of <em>Happiness.</em>
        </h1>

        <p className="hero__sub">{siteConfig.supportingText}</p>

        <div className="hero__actions">
          <a href="#menu" className="btn btn--brass">
            Explore Our Menu
            <ArrowUpRight size={14} strokeWidth={1.6} aria-hidden="true" />
          </a>
          <a href="#story" className="btn btn--outline-light">
            Discover The Cafe
          </a>
        </div>

        <a href="#story" className="hero__scroll" aria-label="Scroll to Our Story">
          <span>Scroll</span>
          <span className="hero__scroll-line" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
