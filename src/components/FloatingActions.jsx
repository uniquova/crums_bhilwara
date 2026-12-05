import { SITE_INFO } from '../data/siteData';
import { ChevronUpIcon, WhatsAppIcon } from './Icons';

export function FloatingActions({ showToTop }) {
  const scrollToTop = () => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
  };

  return (
    <>
      <a
        className="fab fab-wa"
        href={SITE_INFO.chatWaUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Berry N' Crumbs on WhatsApp"
      >
        <WhatsAppIcon />
      </a>
      <button
        type="button"
        className={`fab to-top${showToTop ? ' show' : ''}`}
        id="toTop"
        aria-label="Back to top"
        onClick={scrollToTop}
      >
        <ChevronUpIcon />
      </button>
    </>
  );
}
