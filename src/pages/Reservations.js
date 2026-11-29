import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import StatusBadge from "../components/StatusBadge";
import { useRestaurant } from "../context/RestaurantContext";

export default function Reservations() {
  const { reservations, dispatch } = useRestaurant();
  const [search, setSearch] = useState("");
  const [dateFilter, setDateFilter] = useState("");
  const filtered = useMemo(() => reservations.filter((item) =>
    `${item.name} ${item.phone}`.toLowerCase().includes(search.toLowerCase()) &&
    (!dateFilter || item.date === dateFilter)
  ), [reservations, search, dateFilter]);

  function remove(id) {
    if (window.confirm("Delete this reservation? The assigned table will become available.")) {
      dispatch({ type: "DELETE_RESERVATION", payload: id });
    }
  }

  return (
    <>
      <section className="welcome-row"><div><p className="eyebrow">BOOKING MANAGEMENT</p><h2>Reservations</h2><p className="muted">Search, review and manage guest bookings.</p></div><Link className="button button-primary" to="/new-reservation">＋ New reservation</Link></section>
      <section className="content-card">
        <div className="filter-row"><input aria-label="Search reservations" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search guest name or phone..." /><input aria-label="Filter by date" type="date" value={dateFilter} onChange={(e) => setDateFilter(e.target.value)} /><button className="button button-light" onClick={() => { setSearch(""); setDateFilter(""); }}>Clear</button></div>
        {filtered.length === 0 ? <div className="empty-state"><div className="empty-icon">⌕</div><h3>No matching reservations</h3><p>Try another search or create a new booking.</p></div> :
          <div className="table-scroll"><table><thead><tr><th>Guest</th><th>Date & time</th><th>Guests</th><th>Table</th><th>Status</th><th>Action</th></tr></thead><tbody>
            {filtered.map((item) => <tr key={item.id}><td><strong>{item.name}</strong><small className="cell-sub">{item.phone}{item.email ? ` · ${item.email}` : ""}</small></td><td>{item.date}<small className="cell-sub">{item.time}</small></td><td>{item.guests}</td><td>{item.tableName}</td><td><StatusBadge status={item.status} /></td><td><button className="icon-button danger-text" onClick={() => remove(item.id)} aria-label={`Delete reservation for ${item.name}`}>Delete</button></td></tr>)}
          </tbody></table></div>}
        <p className="table-footnote">Showing {filtered.length} of {reservations.length} reservations.</p>
      </section>
    </>
  );
          }
