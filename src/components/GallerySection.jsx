import { GALLERY_TILES } from '../data/siteData';
import { SparkleIcon } from './Icons';

export function GallerySection() {
  return (
    <section className="bg-blush" id="gallery">
      <div className="wrap">
        <div className="sec-head" data-reveal="">
          <span className="eyebrow">
            <SparkleIcon />
            The Café Experience
          </span>
          <h2>
            Come for the Cravings.
            <br />
            Stay for the <em className="accent">Vibes.</em>
          </h2>
          <p className="sec-sub">
            Pink walls, hanging greens, cosy wooden corners — the real Berry N&rsquo; Crumbs,
            waiting for you.
          </p>
        </div>

        <div className="gal-grid" data-reveal="zoom">
          {GALLERY_TILES.map((tile) => (
            <div key={tile.caption} className={tile.className}>
              <div className="ph" role="img" aria-label={tile.alt}>
                <div className="im" style={{ backgroundImage: `url(${tile.image})` }} />
              </div>
              <span className="tile-cap">{tile.caption}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
