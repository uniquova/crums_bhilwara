import { images } from '../data/images';
import { SITE_INFO } from '../data/siteData';
import { SparkleIcon, StarIcon } from './Icons';

function StarRow() {
  return (
    <>
      <StarIcon />
      <StarIcon />
      <StarIcon />
      <StarIcon />
      <StarIcon />
    </>
  );
}

export function ReviewsSection() {
  return (
    <section className="bg-white" id="reviews">
      <div className="wrap">
        <div className="sec-head" data-reveal="">
          <span className="eyebrow">
            <SparkleIcon />
            Customer Love
          </span>
          <h2>
            Sweet Words From Our <em className="accent">Customers.</em>
          </h2>
          <p className="sec-sub">
            Real ratings from real guests — straight from the platforms, no sugar-coating.
          </p>
        </div>

        <div className="rev-grid">
          <div className="rev-card rev-photo" data-reveal="">
            <div
              className="ph"
              role="img"
              aria-label="A happy guest holding two plates of chocolate desserts inside Berry N' Crumbs café"
            >
              <div className="im" style={{ backgroundImage: `url(${images.guest})` }} />
            </div>
            <p className="rev-cap">Real guests, real smiles — every plate a little celebration.</p>
          </div>

          <div className="rev-card" data-reveal="" style={{ '--d': '.12s' }}>
            <div className="rev-top">
              <span
                className="zmark"
                style={{ width: 30, height: 30, borderRadius: 9, fontSize: '1.05rem' }}
                aria-hidden="true"
              >
                z
              </span>
              <b className="serif">Zomato</b>
            </div>
            <div className="score">
              {SITE_INFO.zomatoScore}
              <small>/5</small>
            </div>
            <div className="stars" role="img" aria-label="Rated 4.3 out of 5">
              <div className="row off" aria-hidden="true">
                <StarRow />
              </div>
              <div className="row on" style={{ width: 93 }} aria-hidden="true">
                <StarRow />
              </div>
            </div>
            <p className="rev-src">As rated on Zomato</p>
            <a
              className="btn btn-outline btn-sm"
              style={{ marginTop: '1.2rem' }}
              href={SITE_INFO.zomatoUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              View Zomato Listing
            </a>
          </div>
        </div>

        <p className="rev-note" data-reveal="">
          Ratings as displayed on Zomato — we review every piece of feedback and keep baking
          better.
        </p>

        <div className="invite" data-reveal="">
          <div>
            <h3>Visited us? We&rsquo;d love your sweet words.</h3>
            <p>A two-line review helps other dessert lovers find our little pink café.</p>
          </div>
          <div className="btns">
            <a
              className="btn btn-primary btn-sm"
              href={SITE_INFO.googleReviewUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Review on Google
            </a>
            <a
              className="btn btn-outline btn-sm"
              href={SITE_INFO.zomatoUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Review on Zomato
            </a>
          </div>
        </div>
      </div>

      <svg className="wave" viewBox="0 0 1440 110" preserveAspectRatio="none" aria-hidden="true">
        <path
          fill="#F5DDE0"
          d="M0,50 C260,90 520,6 780,40 C1040,74 1240,28 1440,56 L1440,110 L0,110 Z"
        />
      </svg>
    </section>
  );
}
