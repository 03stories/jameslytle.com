import { Link } from 'react-router-dom';
import MaterialIcon from './MaterialIcon';
import visibility from '../content/projectVisibility.json';
import allProjects from '../content/projects.json';

const projectCopy = {
  forward: {
    title: 'Forward',
    statement: 'I built a product that turns usage data into customer recaps.'
  },
  juicebox: {
    statement: 'I led design for a tool that lets customers build interactive reports.'
  },
  'forward-narrative-skill': {
    title: 'Forward Narrative Skill',
    statement: 'I built a Claude Skill so teammates could create their own sales demos.'
  },
  'finestra-art-app': {
    statement: 'I co-founded and designed a mobile marketplace for local art.'
  }
};

export default function SelectedWork() {
  const projects = visibility
    .filter((item) => item.home)
    .map((item) => allProjects.find((project) => project.slug === item.slug))
    .filter(Boolean);

  return (
    <section className="home-projects" aria-labelledby="selected-work-heading">
      <h3 id="selected-work-heading">Selected work</h3>
      <ul className="home-project-list" role="list">
        {projects.map((project) => {
          const { title = project.title, statement = project.headline } = projectCopy[project.slug] ?? {};

          return (
            <li key={project.slug}>
              <Link className="home-project-link" to={`/projects/${project.slug}`}>
                <span className="home-project-title">{title}</span>
                <span className="home-project-statement">{statement}</span>
                <MaterialIcon name="chevron_right" />
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
