import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import MaterialIcon from './MaterialIcon';
import visibility from '../content/projectVisibility.json';
import allProjects from '../content/projects.json';
import { observeViewportVideo } from '../utils/viewportVideo';

const asset = (path) => `${import.meta.env.BASE_URL}${path}`;

const projects = {
  forward: asset('content/projects/forward/forward-preview.png'),
  juiceboxVideo: asset('content/projects/juicebox/juicebox-sample.mp4'),
  juiceboxPoster: asset('content/projects/juicebox/juicebox-sample-poster.jpg'),
  narrativeWorkflow: asset('content/projects/forward-narrative-skill/workflow-wireframe.svg'),
  finestraApp: asset('content/projects/finestra-art-app/localart-artwork-2.png'),
  finestraArtist: asset('content/projects/finestra-art-app/localart-artwork-createnew1.png')
};

function FigureLabel({ children }) {
  return (
    <figcaption className="portfolio-figure-label">
      {children}
    </figcaption>
  );
}

export default function SelectedWork({ surface = 'home' }) {
  const juiceboxVideoRef = useRef(null);
  useEffect(() => {
    if (juiceboxVideoRef.current) return observeViewportVideo(juiceboxVideoRef.current);
  }, [surface]);
  const included = (slug) => visibility.some((item) => item.slug === slug && item[surface]);
  const additional = visibility.filter((item) => item[surface] && !['forward', 'juicebox', 'forward-narrative-skill', 'finestra-art-app'].includes(item.slug)).map((item) => allProjects.find((project) => project.slug === item.slug)).filter(Boolean);
  return (
      <div className="portfolio-work" aria-labelledby="selected-work-heading">
        <h2 className="portfolio-work-heading" id="selected-work-heading">Selected work</h2>
        {included('forward') && (<article className="portfolio-project portfolio-project-forward">
          <div className="portfolio-project-copy">
            <h3><Link to="/projects/forward">Forward</Link></h3>
            <p className="portfolio-role">Role: Product originator, design and implementation lead</p>
            <p className="portfolio-project-lede">Turns customer data into personalized, mobile-first narratives at scale.</p>
            <p>
              I originated and bootstrapped Forward inside Juice Analytics, shaping its strategy, experience, AI behavior,
              and initial production implementation. I now lead product direction with the broader team as we expand its market.
            </p>
            <div className="portfolio-project-links">
              <Link className="portfolio-text-link" to="/projects/forward">Read the case study <MaterialIcon name="chevron_right" /></Link>
              <a className="portfolio-live-link" href="https://www.insightsrecap.com/">Open Site <MaterialIcon name="open_in_new" /></a>
            </div>
          </div>
          <figure className="portfolio-forward-pair">
            <img className="portfolio-forward-wide" loading="lazy" src={projects.forward} alt="Forward’s customer narrative experience alongside its product introduction" />
          </figure>
        </article>)}

        {included('juicebox') && (<article className="portfolio-project portfolio-project-juicebox">
          <div className="portfolio-project-copy">
            <h3><Link to="/projects/juicebox">Juicebox</Link></h3>
            <p className="portfolio-role">Role: Product design lead</p>
            <p className="portfolio-project-lede">A data platform for exploring and presenting data stories.</p>
            <p>
              I led interaction and interface design across the platform's evolution, turning recurring client needs
              into a configurable component system and, later, a self-service authoring experience.
            </p>
            <Link className="portfolio-text-link" to="/projects/juicebox">
              View project <MaterialIcon name="chevron_right" />
            </Link>
          </div>
          <figure className="portfolio-juicebox-pair">
            <video ref={juiceboxVideoRef} className="portfolio-juicebox-video" controls muted loop playsInline preload="none" width="1920" height="1198" poster={projects.juiceboxPoster} aria-label="Juicebox sample customer-reporting experience" aria-describedby="home-juicebox-video-caption">
              <source src={projects.juiceboxVideo} type="video/mp4" />
              <a href={projects.juiceboxVideo}>Download the Juicebox sample recording</a>.
            </video>
            <figcaption id="home-juicebox-video-caption" className="portfolio-figure-label">An interactive customer survey report · 1 min 5 sec · Silent video.</figcaption>
          </figure>
        </article>)}

        {included('forward-narrative-skill') && (<article className="portfolio-project portfolio-project-skill">
          <div className="portfolio-project-copy">
            <h3><Link to="/projects/forward-narrative-skill">Forward Narrative Skill</Link></h3>
            <p className="portfolio-role">Role: AI product system, design and implementation lead</p>
            <p className="portfolio-project-lede">Turn one person’s narrative expertise into a team capability.</p>
            <p>
              I built and maintain a Claude Skill that helps the team create and share sales narratives rapidly,
              replacing a process that could take days and depend on me alone.
            </p>
            <Link className="portfolio-text-link" to="/projects/forward-narrative-skill">
              View project <MaterialIcon name="chevron_right" />
            </Link>
          </div>
          <figure className="portfolio-skill-visuals">
            <img className="portfolio-skill-workflow" src={projects.narrativeWorkflow} alt="Narrative creation moves from a single-person code and deployment process to team-wide creation and sharing" />
            <FigureLabel>A schematic of the workflow change</FigureLabel>
          </figure>
        </article>)}

        {additional.map((project) => (
          <article className="portfolio-project" key={project.slug}>
            <div className="portfolio-project-copy">
              <h3><Link to={`/projects/${project.slug}`}>{project.title}</Link></h3>
              <p className="portfolio-role">{project.client}</p>
              <p>{project.headline}</p>
              <Link className="portfolio-text-link" to={`/projects/${project.slug}`}>View project <MaterialIcon name="chevron_right" /></Link>
            </div>
            {project.cover && <figure><img loading="lazy" src={project.cover} alt={`${project.title} product interface`} /></figure>}
          </article>
        ))}

        {included('finestra-art-app') && (<section className="portfolio-history" aria-labelledby="history-heading">
          <div className="portfolio-history-copy">
            <p className="portfolio-history-label"><MaterialIcon name="inventory_2" /> From the archive · 2012–2015</p>
            <h2 id="history-heading"><Link to="/projects/finestra-art-app">Finestra Art App</Link></h2>
            <p>
              My brother and I built a marketplace for local artists and buyers. I led product design and the marketing
              site; he led iOS engineering. An honest record of the attempt, what I learned, and what I’d do differently today.
            </p>
            <Link className="portfolio-text-link" to="/projects/finestra-art-app">
              Revisit the Finestra story <MaterialIcon name="chevron_right" />
            </Link>
          </div>
          <figure className="portfolio-history-images">
            <img src={projects.finestraApp} alt="An early Finestra screen for discovering local artwork" />
            <img src={projects.finestraArtist} alt="An early Finestra screen for artists to add artwork" />
            <FigureLabel>Product work, 2012–2015</FigureLabel>
          </figure>
        </section>)}
      </div>

  );
}
