import { Link } from 'react-router-dom';
import RecentLab from '../components/RecentLab';
import SelectedWork from '../components/SelectedWork';

export default function HomePage() {
  return (
    <section className="home-page" aria-labelledby="home-heading">
      <header className="home-summary">
        <h2 id="home-heading">Design Engineer &amp; Product Lead</h2>
        <p>
          Juice Analytics <span aria-hidden="true">·</span>{' '}
          <a href="mailto:jameslytle@hey.com">Email me</a>{' '}
          <span aria-hidden="true">·</span>{' '}
          <Link to="/resume">Resume</Link>
        </p>
      </header>
      <SelectedWork />
      <RecentLab />
    </section>
  );
}
