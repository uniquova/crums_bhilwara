import { SparkleIcon } from './Icons';

const ANNOUNCEMENT_TEXT = 'Freshly Baked Happiness, Every Single Day!';

function AnnouncementGroup({ hidden = false }) {
  return (
    <div aria-hidden={hidden || undefined}>
      {[0, 1, 2].map((idx) => (
        <span key={idx}>
          {ANNOUNCEMENT_TEXT}
          <SparkleIcon />
        </span>
      ))}
    </div>
  );
}

export function AnnouncementBar() {
  return (
    <div className="annc" role="note">
      <div className="annc-track">
        <AnnouncementGroup />
        <AnnouncementGroup hidden />
      </div>
    </div>
  );
}
