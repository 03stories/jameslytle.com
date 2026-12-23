import { NavLink } from 'react-router-dom';
import LabAtmosphere from './LabAtmosphere';

export default function LabNavLink() {
  return (
    <NavLink to="/lab" className="lab-atmosphere-trigger">
      <span className="lab-nav-label">
        Lab
        <LabAtmosphere />
      </span>
    </NavLink>
  );
}
