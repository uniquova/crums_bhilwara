import { CATEGORIES, waLink } from '../data/siteData';
import { SparkleIcon, ThinArrowRightIcon } from './Icons';

export function CategoriesSection() {
  return (
    <section
      className="bg-blush"
      id="cravings"
      style={{ paddingTop: 'clamp(2rem,4vw,3rem)' }}
    >
      <div className="wrap">
        <div className="sec-head" data-reveal="">
          <span className="eyebrow">
            <SparkleIcon />
            Signature Categories
          </span>
          <h2>
            Something <em className="accent">Sweet</em> for Every Craving
          </h2>
          <p className="sec-sub">
            Six little worlds of joy, straight from our oven to your table.
          </p>
        </div>

        <div className="cat-grid">
          {CATEGORIES.map((cat) => (
            <a
              key={cat.title}
              className="cat-card"
              data-reveal=""
              style={{ '--d': cat.delay }}
              href={waLink(cat.waMessage)}
              target="_blank"
              rel="noopener noreferrer"
            >
              <div className="ph" role="img" aria-label={cat.alt}>
                <div className="im" style={{ backgroundImage: `url(${cat.image})` }} />
              </div>
              <h3>{cat.title}</h3>
              <span>
                Explore <ThinArrowRightIcon />
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
