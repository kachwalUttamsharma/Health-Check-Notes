import { NavLink } from "react-router-dom";

const links = [
  ["BMI Calculator", "/calculators/bmi", "01"],
  ["BMR Calculator", "/calculators/bmr", "02"],
  ["TDEE Calculator", "/calculators/tdee", "03"],
  ["Protein Needs", "/calculators/protein", "04"],
  ["Calorie Deficit", "/calculators/calories", "05"],
  ["Running Calculator", "/calculators/running", "06"],
];

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <p className="sidebar-label">CALCULATORS</p>
      {links.map(([label, path, number]) => (
        <NavLink key={path} to={path} className={({ isActive }) => `side-link${isActive ? " active" : ""}`}>
          <span className="side-number">{number}</span>{label}
        </NavLink>
      ))}
      <div className="sidebar-tip">
        <strong>Small steps add up.</strong>
        <p>Use these estimates as a starting point, then adjust based on your progress and professional guidance.</p>
      </div>
    </aside>
  );
}
