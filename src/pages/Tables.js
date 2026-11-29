import { useRestaurant } from "../context/RestaurantContext";

export default function Tables() {
  const { tables, reservations } = useRestaurant();
  return (
    <>
      <section className="welcome-row"><div><p className="eyebrow">FLOOR MANAGEMENT</p><h2>Table layout</h2><p className="muted">Check seating capacity and current table availability.</p></div><div className="legend"><span><i className="legend-dot available" /> Available</span><span><i className="legend-dot reserved" /> Reserved</span></div></section>
      <section className="table-layout-grid">
        {tables.map((table, index) => {
          const booking = reservations.find((item) => item.tableId === table.id);
          return <article className={`floor-table ${table.status.toLowerCase()}`} key={table.id}>
            <div className="table-number">{String(index + 1).padStart(2, "0")}</div>
            <div className="table-shape"><span>▦</span></div>
            <h3>{table.name}</h3><p>{table.capacity} seats</p>
            <span className={`status-badge ${table.status.toLowerCase()}`}>{table.status}</span>
            {booking && <small className="table-guest">{booking.name} · {booking.time}</small>}
          </article>;
        })}
      </section>
      <p className="muted small-note">A table is marked reserved when a booking is created. Deleting its reservation makes it available again.</p>
    </>
  );
          }
