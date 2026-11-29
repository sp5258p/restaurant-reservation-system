import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useRestaurant } from "../context/RestaurantContext";

const today = new Date().toISOString().slice(0, 10);

export default function NewReservation() {
  const { tables, dispatch } = useRestaurant();
  const navigate = useNavigate();
  const availableTables = tables.filter((table) => table.status === "Available");
  const [form, setForm] = useState({ name: "", phone: "", email: "", date: today, time: "19:00", guests: "2", tableId: "" });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  function update(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
    setError("");
  }

  function submit(event) {
    event.preventDefault();
    if (!form.name.trim() || !form.phone.trim() || !form.date || !form.time || !form.tableId) {
      setError("Please complete all required fields and choose an available table.");
      return;
    }
    if (!/^[0-9+\-\s()]{7,15}$/.test(form.phone.trim())) {
      setError("Enter a valid phone number (7–15 digits, spaces or + allowed).");
      return;
    }
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setError("Please enter a valid email address.");
      return;
    }
    const selectedTable = tables.find((table) => table.id === Number(form.tableId));
    if (!selectedTable || selectedTable.status !== "Available") {
      setError("That table is no longer available. Please choose another table.");
      return;
    }
    if (Number(form.guests) < 1 || Number(form.guests) > selectedTable.capacity) {
      setError(`This table seats up to ${selectedTable.capacity} guests. Choose a suitable table.`);
      return;
    }
    const reservation = {
      id: Date.now(),
      ...form,
      guests: Number(form.guests),
      tableId: selectedTable.id,
      tableName: selectedTable.name,
      status: "Confirmed",
      createdAt: new Date().toISOString()
    };
    dispatch({ type: "ADD_RESERVATION", payload: reservation });
    setSuccess("Reservation created successfully!");
    setTimeout(() => navigate("/reservations"), 700);
  }

  return (
    <div className="form-page">
      <section className="form-intro"><p className="eyebrow">BOOK A TABLE</p><h2>Create a reservation</h2><p className="muted">Enter the guest details and select a table that matches the party size.</p></section>
      <form className="content-card reservation-form" onSubmit={submit}>
        {error && <div className="alert alert-error" role="alert">{error}</div>}
        {success && <div className="alert alert-success" role="status">{success}</div>}
        <h3>Guest information</h3>
        <div className="form-grid">
          <label>Customer name *<input name="name" value={form.name} onChange={update} placeholder="e.g. Alex Morgan" /></label>
          <label>Phone number *<input name="phone" value={form.phone} onChange={update} placeholder="+91 98765 43210" /></label>
          <label className="full-width">Email address (optional)<input type="email" name="email" value={form.email} onChange={update} placeholder="guest@example.com" /></label>
        </div>
        <div className="form-divider" />
        <h3>Reservation details</h3>
        <div className="form-grid">
          <label>Date *<input type="date" min={today} name="date" value={form.date} onChange={update} /></label>
          <label>Time *<input type="time" name="time" value={form.time} onChange={update} /></label>
          <label>Party size *<input type="number" min="1" max="20" name="guests" value={form.guests} onChange={update} /></label>
          <label>Choose table *<select name="tableId" value={form.tableId} onChange={update}><option value="">Select an available table</option>{availableTables.map((table) => <option key={table.id} value={table.id}>{table.name} · up to {table.capacity} guests</option>)}</select></label>
        </div>
        {availableTables.length === 0 && <p className="muted">There are currently no available tables.</p>}
        <div className="form-actions"><button type="button" className="button button-light" onClick={() => navigate("/reservations")}>Cancel</button><button className="button button-primary" type="submit" disabled={availableTables.length === 0}>Confirm reservation</button></div>
      </form>
    </div>
  );
    }
