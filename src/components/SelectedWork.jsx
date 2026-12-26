import { Link } from 'react-router-dom';
import MaterialIcon from './MaterialIcon';
import visibility from '../content/projectVisibility.json';
import allProjects from '../content/projects.json';
import { projectPresentation } from '../content/projectPresentation';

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
          const { title = project.title, image = project.cover } = projectPresentation[project.slug] ?? {};

          return (
            <li key={project.slug}>
              <Link className="home-project-link" to={`/projects/${project.slug}`}>
                {image && <img className="home-project-thumb" src={image} alt="" loading="lazy" decoding="async" />}
                <span className="home-project-title">{title}</span>
                <span className="home-project-statement">{project.headline}</span>
                <MaterialIcon name="chevron_right" />
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
