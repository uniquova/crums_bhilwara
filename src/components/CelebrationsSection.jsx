import { CELEBRATION_PHOTOS, SITE_INFO } from '../data/siteData';
import { ArrowRightIcon, ClockIcon, HeartIcon, SparkleIcon } from './Icons';

export function CelebrationsSection() {
  return (
    <section className="celeb" id="celebrations">
      <div className="wrap celeb-grid">
        <div className="celeb-copy" data-reveal="left">
          <span className="eyebrow">
            <SparkleIcon />
            Celebrations &amp; Gifting
          </span>
          <h2>
            Make Every Celebration <em className="accent">Sweeter.</em>
          </h2>
          <p>
            Birthdays, anniversaries, little wins and big milestones — our celebration cakes and
            hampers are made to order and dressed to impress. Tell us your occasion, and we&rsquo;ll
            help you pick the perfect centrepiece.
          </p>
          <ul className="celeb-points">
            <li>
              <HeartIcon />
              Hand-made to order
            </li>
            <li>
              <SparkleIcon />
              Custom designs &amp; hampers
            </li>
            <li>
              <ClockIcon />
              Ready for your big day
            </li>
          </ul>
          <div className="celeb-ctas">
            <a
              className="btn btn-primary"
              href={SITE_INFO.celebrationWaUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Plan Your Celebration
              <ArrowRightIcon />
            </a>
            <a className="btn btn-outline" href="#menu">
              Browse Cakes
            </a>
          </div>
        </div>

        <div className="celeb-photos" data-reveal="right">
          {CELEBRATION_PHOTOS.map((photo) => (
            <div key={photo.alt} className="ph" role="img" aria-label={photo.alt}>
              <div className="im" style={{ backgroundImage: `url(${photo.image})` }} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
