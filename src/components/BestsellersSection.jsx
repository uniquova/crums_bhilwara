import { useState } from 'react';
import { BESTSELLERS, MENU_FILTERS, waLink } from '../data/siteData';
import { CheckCircleIcon, SparkleIcon, ThinArrowRightIcon } from './Icons';

export function BestsellersSection() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [filterTick, setFilterTick] = useState(0);

  const handleFilterClick = (filterId) => {
    setActiveFilter(filterId);
    setFilterTick((t) => t + 1);
  };

  return (
    <section id="menu">
      <div className="wrap">
        <div className="sec-head" data-reveal="">
          <span className="eyebrow">
            <SparkleIcon />
            Bestselling Cakes · 500 g
          </span>
          <h2>
            Made to Make You <em className="accent">Smile.</em>
          </h2>
          <p className="sec-sub">
            The cakes our guests keep coming back for — handcrafted in small batches, every single
            day. Tap any cake to enquire on WhatsApp.
          </p>
        </div>

        <div
          className="menu-filter"
          data-reveal=""
          role="group"
          aria-label="Filter bestsellers by flavour"
        >
          {MENU_FILTERS.map((filter) => {
            const isOn = activeFilter === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                className={`mfilter${isOn ? ' is-on' : ''}`}
                data-filter={filter.id}
                aria-pressed={isOn}
                onClick={() => handleFilterClick(filter.id)}
              >
                {filter.label}
              </button>
            );
          })}
        </div>

        <div className="prod-grid">
          {BESTSELLERS.map((prod) => {
            const show = activeFilter === 'all' || prod.category === activeFilter;
            const hasFiltered = filterTick > 0;
            const classes = [
              'prod-card',
              hasFiltered ? 'in-view' : '',
              !show ? 'hide-prod' : '',
              hasFiltered && show ? 'pop-in' : '',
            ]
              .filter(Boolean)
              .join(' ');

            return (
              <article
                key={hasFiltered && show ? `${prod.id}-${filterTick}` : prod.id}
                className={classes}
                data-cat={prod.category}
                data-reveal=""
                style={{ '--d': prod.delay }}
              >
                <div className="ph" role="img" aria-label={prod.alt}>
                  <div className="im" style={{ backgroundImage: `url(${prod.image})` }} />
                </div>
                <div className="prod-body">
                  <h3>{prod.name}</h3>
                  <span className="prod-meta">{prod.weight}</span>
                  <p>{prod.description}</p>
                  <a
                    className="prod-link"
                    href={waLink(prod.waMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Ask on WhatsApp <ThinArrowRightIcon />
                  </a>
                </div>
              </article>
            );
          })}
        </div>

        <p className="menu-note" data-reveal="">
          <CheckCircleIcon />
          Prices &amp; full menu are shared on WhatsApp — fresh stock and today&rsquo;s
          availability, just one message away.
        </p>
      </div>
    </section>
  );
}
