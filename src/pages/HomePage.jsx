import { Link } from 'react-router-dom';
import RecentLab from '../components/RecentLab';
import SelectedWork from '../components/SelectedWork';

export default function HomePage() {
  return (
    <section className="home-page" aria-labelledby="home-heading">
      <header className="home-summary">
        <h2 id="home-heading">
          Design engineer &amp; product design leader
          <span>making complex things useful.</span>
        </h2>
        <div className="home-summary-copy">
          <p>I work across strategy, interface design, code, and AI to take an idea from the first question to something people can use.</p>
          <p className="home-summary-role">Design Engineer &amp; Product Lead at Juice Analytics</p>
          <div className="home-summary-links">
            <a href="mailto:jameslytle@hey.com">Start a conversation</a>
            <Link to="/resume">Resume</Link>
          </div>
        </div>
      </header>
      <SelectedWork />
      <RecentLab />
    </section>
  );
}
