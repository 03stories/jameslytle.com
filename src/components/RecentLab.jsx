import { Link } from 'react-router-dom';
import entries from '../content/labs.json';
import { labDescription } from '../content/labDescription';
import MaterialIcon from './MaterialIcon';

const statements = {
  snark: 'I brought Arc-style spaces and pinned tabs to Chrome.',
  'model-cost': 'I made a calculator for comparing AI model costs on everyday tasks.',
  'advent-wallpaper': 'I made a nativity wallpaper that changes with local daylight and weather.'
};

// The content build supplies published entries in descending date order.
const pinned = entries.find((entry) => entry.featured);
const recent = entries.filter((entry) => entry !== pinned).slice(0, 2);
const listed = pinned ? [pinned, ...recent] : recent;

export default function RecentLab() {
  if (!listed.length) return null;

  return (
    <section className="home-projects home-lab" aria-labelledby="home-lab-heading">
      <header className="home-lab-header">
        <div>
          <h3 id="home-lab-heading">From the Lab</h3>
          <p>{labDescription}</p>
        </div>
        <Link to="/lab" className="home-lab-all">Explore the Lab <MaterialIcon name="chevron_right" /></Link>
      </header>
      <ul className="home-project-list" role="list">
        {listed.map((entry) => (
          <li key={entry.slug}>
            <Link className="home-project-link" to={`/lab/${entry.slug}`}>
              {entry.cover && <img className="home-project-thumb" src={entry.cover} alt="" loading="lazy" decoding="async" />}
              <span className="home-project-title">{entry.title}</span>
              <span className="home-project-statement">{statements[entry.slug] ?? entry.summary}</span>
              <MaterialIcon name="chevron_right" />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
