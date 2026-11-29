import { Link } from "react-router-dom";
import StatCard from "../components/StatCard";
import StatusBadge from "../components/StatusBadge";
import { useRestaurant } from "../context/RestaurantContext";

export default function Dashboard() {
  const { reservations, tables } = useRestaurant();
  const today = new Date().toISOString().slice(0, 10);
  const todayReservations = reservations.filter((item) => item.date === today);
  const reservedTables = tables.filter((table) => table.status === "Reserved").length;
  const guestsToday = todayReservations.reduce((sum, item) => sum + Number(item.guests), 0);

  return (
    <>
      <section className="welcome-row">
        <div><p className="eyebrow">YOUR RESTAURANT AT A GLANCE</p><h2>Welcome back.</h2><p className="muted">Here is what is happening at your restaurant today.</p></div>
        <Link className="button button-primary" to="/new-reservation">＋ New reservation</Link>
      </section>
      <section className="stats-grid">
        <StatCard label="Today's reservations" value={todayReservations.length} detail="Bookings scheduled today" icon="▤" />
        <StatCard label="Guests expected" value={guestsToday} detail="Total guests for today" icon="♙" />
        <StatCard label="Available tables" value={tables.length - reservedTables} detail={`${tables.length} tables in total`} icon="▦" />
        <StatCard label="Reserved tables" value={reservedTables} detail="Currently assigned" icon="◷" />
      </section>
      <section className="content-card">
        <div className="section-heading"><div><p className="eyebrow">LATEST ACTIVITY</p><h3>Recent reservations</h3></div><Link className="text-link" to="/reservations">View all →</Link></div>
        {reservations.length === 0 ? (
          <div className="empty-state"><div className="empty-icon">▤</div><h3>No reservations yet</h3><p>Create your first booking to see it listed here.</p><Link to="/new-reservation" className="button button-dark">Create reservation</Link></div>
        ) : (
          <div className="table-scroll"><table><thead><tr><th>Guest</th><th>Date & time</th><th>Guests</th><th>Table</th><th>Status</th></tr></thead><tbody>
            {reservations.slice(0, 5).map((item) => <tr key={item.id}><td><strong>{item.name}</strong><small className="cell-sub">{item.phone}</small></td><td>{item.date}<small className="cell-sub">{item.time}</small></td><td>{item.guests}</td><td>{item.tableName}</td><td><StatusBadge status={item.status} /></td></tr>)}
          </tbody></table></div>
        )}
      </section>
    </>
  );
}
