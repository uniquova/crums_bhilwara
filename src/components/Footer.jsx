import { FOOTER_QUICK_LINKS, SITE_INFO } from '../data/siteData';
import { BrandCupcakeIcon, InstagramIcon, PhoneIcon, PinIcon, WhatsAppIcon } from './Icons';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer" id="contact">
      <div className="wrap">
        <div className="f-grid">
          <div className="f-brand">
            <a className="brand" href="#home">
              <BrandCupcakeIcon />
              <span>
                <b>{SITE_INFO.brandName}</b>
              </span>
            </a>
            <p className="f-tag">{SITE_INFO.tagline}</p>
            <p className="f-desc">
              A cosy pink bakery &amp; café in Gandhi Nagar, Bhilwara — serving fresh cakes,
              desserts and warm memories every single day.
            </p>
            <div className="f-social">
              <a
                href={SITE_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Berry N' Crumbs on Instagram"
              >
                <InstagramIcon />
              </a>
              <a
                href="https://wa.me/919680056726"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Berry N' Crumbs on WhatsApp"
              >
                <WhatsAppIcon />
              </a>
              <a href={SITE_INFO.phoneHref} aria-label="Call Berry N' Crumbs">
                <PhoneIcon />
              </a>
            </div>
            <p className="f-love">Made with Love. Served with Happiness.</p>
          </div>

          <div>
            <h3 className="f-h">Quick Links</h3>
            <ul className="f-links">
              {FOOTER_QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="f-h">Contact</h3>
            <ul className="f-contact">
              <li>
                <PinIcon />
                <span>{SITE_INFO.address}</span>
              </li>
              <li>
                <PhoneIcon />
                <a href={SITE_INFO.phoneHref}>{SITE_INFO.phoneDisplay}</a>
              </li>
              <li>
                <InstagramIcon />
                <a
                  href={SITE_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {SITE_INFO.instagramHandle}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="f-h">Open Hours</h3>
            <p className="f-hours">
              <b>Open Daily</b>
              {SITE_INFO.hoursShort}
            </p>
            <a
              className="btn btn-primary btn-sm"
              style={{ marginTop: '1.3rem' }}
              href={SITE_INFO.orderWaUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Order Now
            </a>
          </div>
        </div>

        <div className="f-bottom">
          <span>
            © <span id="year">{year}</span> Berry N&rsquo; Crumbs · All rights reserved.
          </span>
          <span>Gandhi Nagar, Bhilwara, Rajasthan</span>
        </div>
      </div>
    </footer>
  );
}
