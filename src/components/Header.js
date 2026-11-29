import { useLocation } from "react-router-dom";

const pageNames = {
  "/": "Overview",
  "/reservations": "Reservations",
  "/new-reservation": "New reservation",
  "/tables": "Table layout",
  "/reports": "Reports"
};

export default function Header() {
  const location = useLocation();
  return (
    <header className="topbar">
      <div>
        <p className="eyebrow">THE BISTRO / MANAGEMENT</p>
        <h1>{pageNames[location.pathname] || "Dashboard"}</h1>
      </div>
      <div className="profile">
        <span className="online-dot" />
        <span>Administrator</span>
        <div className="avatar">A</div>
      </div>
    </header>
  );
}
