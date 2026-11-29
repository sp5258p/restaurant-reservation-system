import { NavLink } from "react-router-dom";

const links = [
  { to: "/", label: "Overview", icon: "◫" },
  { to: "/reservations", label: "Reservations", icon: "▤" },
  { to: "/tables", label: "Table layout", icon: "▦" },
  { to: "/reports", label: "Reports", icon: "▥" }
];

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="brand-mark">B<span>.</span></div>
      <div className="brand-copy"><strong>The Bistro</strong><small>RESTAURANT</small></div>
      <p className="nav-caption">WORKSPACE</p>
      <nav>
        {links.map((link) => (
          <NavLink key={link.to} to={link.to} end={link.to === "/"} className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
            <span className="nav-icon">{link.icon}</span>{link.label}
          </NavLink>
        ))}
      </nav>
      <div className="sidebar-note">
        <span className="note-icon">✦</span>
        <strong>Good service starts here.</strong>
        <p>Keep every table and reservation organized.</p>
      </div>
    </aside>
  );
}
