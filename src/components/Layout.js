import Header from "./Header";
import Sidebar from "./Sidebar";

export default function Layout({ children }) {
  return (
    <div className="app-shell">
      <Sidebar />
      <div className="main-shell">
        <Header />
        <main className="page-content">{children}</main>
        <footer className="footer">© {new Date().getFullYear()} The Bistro · Restaurant Management System</footer>
      </div>
    </div>
  );
}
