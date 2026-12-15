import { Link } from 'react-router-dom';
import { labDescription } from '../content/labDescription.js';
import entries from '../content/labs.json';
import { formatMonthLabel } from '../utils/formatDate';
import LabAtmosphere from './LabAtmosphere';
import MaterialIcon from './MaterialIcon';

// The content build supplies published entries in descending date order.
const pinned = entries.find(entry => entry.featured);
const recent = entries.filter(entry => entry !== pinned).slice(0, 2);

function LabPreview({ entry, pinned = false }) {
  return (
    <Link className="home-lab-entry" to={`/other-things/${entry.slug}`}>
      {entry.cover && (
        <img className="home-lab-cover" src={entry.cover} alt="" loading="lazy" decoding="async" />
      )}
      <div className="home-lab-copy">
        {(pinned || entry.date) && (
          <p className="home-lab-meta">
            {pinned && 'Pinned'}
            {pinned && entry.date && ' · '}
            {entry.date && <time dateTime={entry.date}>{formatMonthLabel(entry.date)}</time>}
          </p>
        )}
        <h3>{entry.title}<MaterialIcon name="chevron_right" /></h3>
        {pinned && <p>{entry.summary}</p>}
      </div>
    </Link>
  );
}

export default function RecentLab() {
  if (!entries.length) return null;

  return (
    <section className="home-lab" aria-labelledby="home-lab-heading">
      <header className="home-lab-header">
        <h2 id="home-lab-heading">From the Lab</h2>
        <p className="home-lab-tagline">{labDescription}</p>
        <Link className="portfolio-text-link lab-atmosphere-trigger" to="/other-things">
          Explore the Lab
          <span className="lab-nav-label">
            <MaterialIcon name="chevron_right" />
            <LabAtmosphere />
          </span>
        </Link>
      </header>
      <ul className="home-lab-list">
        {pinned && <li className="home-lab-pinned"><LabPreview entry={pinned} pinned /></li>}
        {recent.map(entry => <li key={entry.slug}><LabPreview entry={entry} /></li>)}
      </ul>
    </section>
  );
}
