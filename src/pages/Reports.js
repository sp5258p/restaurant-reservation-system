import { useRestaurant } from "../context/RestaurantContext";

export default function Reports() {
  const { reservations, tables, dispatch } = useRestaurant();
  const guestTotal = reservations.reduce((sum, item) => sum + Number(item.guests), 0);
  const confirmed = reservations.filter((item) => item.status === "Confirmed").length;
  return (
    <>
      <section className="welcome-row"><div><p className="eyebrow">PERFORMANCE SUMMARY</p><h2>Reports</h2><p className="muted">A simple summary of the data saved in this browser.</p></div></section>
      <section className="stats-grid">
        <article className="stat-card"><div className="stat-top">Total reservations</div><strong className="stat-value">{reservations.length}</strong><span className="stat-detail">All saved bookings</span></article>
        <article className="stat-card"><div className="stat-top">Total guests</div><strong className="stat-value">{guestTotal}</strong><span className="stat-detail">Guests across all bookings</span></article>
        <article className="stat-card"><div className="stat-top">Confirmed</div><strong className="stat-value">{confirmed}</strong><span className="stat-detail">Confirmed reservations</span></article>
        <article className="stat-card"><div className="stat-top">Table occupancy</div><strong className="stat-value">{tables.length ? Math.round((tables.filter(t => t.status === "Reserved").length / tables.length) * 100) : 0}%</strong><span className="stat-detail">Currently reserved tables</span></article>
      </section>
      <section className="content-card report-warning"><div><h3>Demo data controls</h3><p className="muted">This project stores information in this browser only. Resetting removes all reservations from this browser.</p></div><button className="button button-danger" onClick={() => { if (window.confirm("Reset all reservation data in this browser?")) dispatch({ type: "RESET_DEMO" }); }}>Reset all data</button></section>
    </>
  );
}
