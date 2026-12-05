import { images } from '../data/images';
import { SITE_INFO } from '../data/siteData';
import { ClockIcon, InstagramIcon, PhoneIcon, PinIcon, SparkleIcon, WhatsAppIcon } from './Icons';

export function VisitSection() {
  return (
    <section id="visit">
      <div className="wrap">
        <div className="sec-head" data-reveal="">
          <span className="eyebrow">
            <SparkleIcon />
            Your Next Sweet Stop
          </span>
          <h2>
            Find Us in <em className="accent">Gandhi Nagar.</em>
          </h2>
        </div>

        <div className="store-banner" data-reveal="zoom">
          <div
            className="ph"
            role="img"
            aria-label="Berry N' Crumbs storefront with purple signboard and a red-and-white balloon arch"
          >
            <div className="im" style={{ backgroundImage: `url(${images.storefront})` }} />
          </div>
        </div>

        <div className="visit-grid">
          <div className="info-card" data-reveal="left">
            <h3>Berry N&rsquo; Crumbs</h3>
            <ul className="info-list">
              <li>
                <span className="ic">
                  <PinIcon />
                </span>
                <span>
                  <b>Address</b>
                  {SITE_INFO.address}
                </span>
              </li>
              <li>
                <span className="ic">
                  <PhoneIcon />
                </span>
                <span>
                  <b>Call Us</b>
                  <a href={SITE_INFO.phoneHref}>{SITE_INFO.phoneDisplay}</a>
                </span>
              </li>
              <li>
                <span className="ic">
                  <ClockIcon />
                </span>
                <span>
                  <b>Open Hours</b>
                  {SITE_INFO.hoursLabel}
                </span>
              </li>
              <li>
                <span className="ic">
                  <InstagramIcon />
                </span>
                <span>
                  <b>Follow Along</b>
                  <a
                    href={SITE_INFO.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {SITE_INFO.instagramHandle}
                  </a>
                </span>
              </li>
            </ul>

            <div className="visit-ctas">
              <a
                className="btn btn-primary"
                href={SITE_INFO.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <PinIcon />
                Get Directions
              </a>
              <a
                className="btn btn-sage"
                href={SITE_INFO.chatWaUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <WhatsAppIcon />
                WhatsApp
              </a>
              <a className="btn btn-outline" href={SITE_INFO.phoneHref}>
                <PhoneIcon />
                Call Now
              </a>
            </div>
            <p className="hours-note">Hours may vary on public holidays — a quick call helps.</p>
          </div>

          <div className="map-card" data-reveal="right">
            <iframe
              src={SITE_INFO.mapEmbedUrl}
              title="Berry N' Crumbs on Google Maps — Gandhi Nagar, Bhilwara"
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>

      <svg className="wave" viewBox="0 0 1440 110" preserveAspectRatio="none" aria-hidden="true">
        <path
          fill="#741F35"
          d="M0,54 C240,90 480,12 740,44 C1000,76 1240,26 1440,50 L1440,110 L0,110 Z"
        />
      </svg>
    </section>
  );
}
