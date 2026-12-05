import { images } from '../data/images';
import { ArrowRightIcon, HeartIcon, PinIcon, SparkleIcon } from './Icons';

export function StorySection() {
  return (
    <section className="bg-white" id="story">
      <div className="wrap story-grid">
        <div className="collage" data-reveal="left">
          <div
            className="collage-main ph"
            role="img"
            aria-label="Inside Berry N' Crumbs café — the dessert counter under warm lights, with festive balloons"
          >
            <div className="im" style={{ backgroundImage: `url(${images.storyInterior})` }} />
          </div>
          <div
            className="collage-small ph"
            role="img"
            aria-label="A cosy blush-pink corner of the café with an arched green wall, neon sign and flower display"
          >
            <div className="im" style={{ backgroundImage: `url(${images.cafe3})` }} />
          </div>
          <span className="collage-badge">est. with love, in Bhilwara</span>
        </div>

        <div className="story-copy" data-reveal="right">
          <span className="eyebrow">
            <SparkleIcon />
            Our Story
          </span>
          <h2>
            More Than Just a <em className="accent">Bakery.</em>
          </h2>
          <p>
            Tucked into the warm corners of Gandhi Nagar, Berry N&rsquo; Crumbs is where Bhilwara
            comes to slow down — a blush-pink little café filled with the smell of fresh sponge,
            melting chocolate and celebrations waiting to happen.
          </p>
          <p>
            Every cake is layered by hand, every dessert is dressed with care, and every box that
            leaves our counter carries the same promise — a little magic in every crumb. Come as
            you are, bring your people, and let us make your day a little sweeter.
          </p>
          <ul className="story-list">
            <li>
              <span className="ic">
                <HeartIcon />
              </span>
              <span>
                <b>Made by hand, made with heart</b>
                <small>Small-batch bakes, real ingredients and careful finishing touches.</small>
              </span>
            </li>
            <li>
              <span className="ic">
                <SparkleIcon />
              </span>
              <span>
                <b>A café that feels like a hug</b>
                <small>
                  Blush-pink walls, warm wooden furniture and greenery everywhere you look.
                </small>
              </span>
            </li>
            <li>
              <span className="ic">
                <PinIcon />
              </span>
              <span>
                <b>Proudly Bhilwara</b>
                <small>
                  Serving the Gandhi Nagar neighbourhood and every celebration in town.
                </small>
              </span>
            </li>
          </ul>
          <a className="btn btn-primary" href="#gallery">
            Explore the Café
            <ArrowRightIcon />
          </a>
        </div>
      </div>
    </section>
  );
}
