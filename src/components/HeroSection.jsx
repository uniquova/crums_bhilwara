import { images } from '../data/images';
import { SITE_INFO } from '../data/siteData';
import { ArrowRightIcon, HomeIcon, InstagramIcon, LeafIcon, SparkleIcon } from './Icons';

export function HeroSection({ heroOffset }) {
  return (
    <section className="hero" id="home">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <span className="hero-badge entrance" style={{ '--d': '.05s' }}>
            <SparkleIcon />
            Your Happy Place in Bhilwara
          </span>
          <h1 className="entrance" style={{ '--d': '.15s' }}>
            A Little <em className="accent">Magic</em>
            <br />
            in Every Crumb.
          </h1>
          <p className="desc entrance" style={{ '--d': '.28s' }}>
            From irresistible cakes to delightful desserts, discover little moments of happiness
            baked with love.
          </p>
          <div className="hero-ctas entrance" style={{ '--d': '.4s' }}>
            <a className="btn btn-primary" href="#menu">
              Explore Our Menu
              <ArrowRightIcon />
            </a>
            <a className="btn btn-outline" href="#visit">
              Visit Our Café
              <HomeIcon />
            </a>
          </div>
          <div className="hero-ratings entrance" style={{ '--d': '.52s' }}>
            <a
              className="chip"
              href={SITE_INFO.zomatoUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Zomato rating 4.3 out of 5 — view listing"
            >
              <span className="zmark" aria-hidden="true">
                z
              </span>
              Zomato <b>{SITE_INFO.zomatoScore}/5</b>
            </a>
            <a
              className="chip"
              href={SITE_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Follow Berry N' Crumbs on Instagram"
            >
              <span className="igmark" aria-hidden="true">
                <InstagramIcon />
              </span>
              <b>Instagram</b>
            </a>
          </div>
        </div>

        <div className="hero-media entrance-zoom" style={{ '--d': '.25s' }}>
          <div
            className="hero-photo ph"
            role="img"
            aria-label="Signature chocolate cake with chocolate fan sails, rosette frosting and a chocolate collage wrap — baked fresh at Berry N' Crumbs"
          >
            <div
              className="im parallax"
              style={{
                backgroundImage: `url(${images.heroMain})`,
                transform: `translateY(${heroOffset}px)`,
              }}
            />
          </div>
          <div className="open-badge">
            <span className="dot" aria-hidden="true" />
            <span className="ob-txt">
              <small>Open Daily</small>
              <b>{SITE_INFO.hoursShort}</b>
            </span>
          </div>
          <figure className="polaroid parallax" style={{ '--py': '-.05' }}>
            <div
              className="ph"
              role="img"
              aria-label="Chocolate 'mum to be' celebration cake with strawberries and chocolate bars"
            >
              <div
                className="im"
                style={{ backgroundImage: `url(${images.heroPolaroid})` }}
              />
            </div>
            <figcaption>{SITE_INFO.brandName}</figcaption>
          </figure>
          <SparkleIcon className="hero-spark s1" />
          <SparkleIcon className="hero-spark s2" />
          <SparkleIcon className="hero-spark s3" />
          <LeafIcon className="leaf l1" />
        </div>
      </div>

      <svg className="wave" viewBox="0 0 1440 110" preserveAspectRatio="none" aria-hidden="true">
        <path
          fill="#F5DDE0"
          d="M0,58 C220,96 460,8 720,38 C980,68 1220,20 1440,54 L1440,110 L0,110 Z"
        />
      </svg>
    </section>
  );
}
