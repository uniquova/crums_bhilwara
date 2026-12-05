import { INSTAGRAM_TILES, SITE_INFO } from '../data/siteData';
import { InstagramIcon, SparkleIcon } from './Icons';

export function InstagramSection() {
  return (
    <section
      className="bg-blush"
      id="instagram"
      style={{ paddingTop: 'clamp(1.5rem,3vw,2.5rem)' }}
    >
      <div className="wrap">
        <div className="sec-head" data-reveal="">
          <span className="eyebrow">
            <SparkleIcon />
            {SITE_INFO.instagramHandle}
          </span>
          <h2>
            A Little Sweetness on Your <em className="accent">Feed.</em>
          </h2>
          <p className="sec-sub">
            Fresh bakes, café moments and behind-the-counter magic — follow along on Instagram.
          </p>
        </div>

        <div className="ig-grid" data-reveal="zoom">
          {INSTAGRAM_TILES.map((tile, index) => (
            <a
              key={index}
              className="ig-tile"
              href={SITE_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="View Berry N' Crumbs on Instagram"
            >
              <div className="ph" aria-hidden="true">
                <div className="im" style={{ backgroundImage: `url(${tile.image})` }} />
              </div>
              <span className="ov">
                <InstagramIcon />
              </span>
            </a>
          ))}
        </div>

        <div className="ig-cta" data-reveal="">
          <span className="handle">{SITE_INFO.instagramHandle}</span>
          <br />
          <a
            className="btn btn-primary"
            href={SITE_INFO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <InstagramIcon />
            Follow on Instagram
          </a>
        </div>
      </div>

      <svg className="wave" viewBox="0 0 1440 110" preserveAspectRatio="none" aria-hidden="true">
        <path
          fill="#FFF8F1"
          d="M0,56 C240,92 500,10 760,42 C1020,74 1240,24 1440,52 L1440,110 L0,110 Z"
        />
      </svg>
    </section>
  );
}
