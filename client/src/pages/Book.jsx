import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { doc, getDoc } from "firebase/firestore";
import { db, auth, API } from "../firebase";
const toMin = t => { const [h, m] = t.split(":").map(Number); return h * 60 + m; };
const fmt = m => `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
export default function Book() {
  const { id } = useParams(), nav = useNavigate();
  const [d, setD] = useState(null), [date, setDate] = useState(""), [booked, setBooked] = useState([]);
  const [time, setTime] = useState(""), [reason, setReason] = useState(""), [err, setErr] = useState(""), [busy, setBusy] = useState(false);
  const today = new Date().toISOString().split("T")[0];
  useEffect(() => { getDoc(doc(db, "doctors", id)).then(s => setD(s.exists() ? s.data() : false)); }, [id]);
  useEffect(() => {
    setTime("");
    if (date) fetch(`${API}/api/slots?doctorId=${id}&date=${date}`).then(r => r.json()).then(setBooked).catch(() => setErr("Could not connect to the server."));
  }, [date, id]);
  if (d === null) return <p className="center">Loading...</p>;
  if (d === false) return <p className="center">Doctor not found.</p>;
  const slots = [];
  for (let m = toMin(d.startTime || "09:00"); m + (d.slotMinutes || 30) <= toMin(d.endTime || "17:00"); m += d.slotMinutes || 30) slots.push(fmt(m));
  const dayName = date ? new Date(date + "T00:00").toLocaleDateString("en-US", { weekday: "long" }) : "";
  const offDay = date && d.availableDays?.length && !d.availableDays.includes(dayName);
  const submit = async () => {
    setBusy(true); setErr("");
    try {
      const token = await auth.currentUser.getIdToken();
      const r = await fetch(`${API}/api/book`, { method: "POST", headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify({ doctorId: id, date, time, reason }) });
      const j = await r.json(); if (!r.ok) throw new Error(j.error);
      nav("/my-appointments");
    } catch (e) { setErr(e.message); } finally { setBusy(false); }
  };
  return (<div className="container section narrow">
    <div className="card">
      <h2>Dr. {d.name}</h2><p className="muted">{d.specialty} • Rs. {d.fee}</p>
      <label>Date</label><input className="input" type="date" min={today} value={date} onChange={e => setDate(e.target.value)} />
      {offDay && <p className="error">Dr. {d.name} is not available on {dayName}. Available days: {d.availableDays.join(", ")}.</p>}
      {date && !offDay && (<><label>Available time slots</label>
        <div className="slots">{slots.map(s => (
          <button key={s} disabled={booked.includes(s)} className={`slot ${time === s ? "active" : ""}`} onClick={() => setTime(s)}>{s}</button>))}
        </div></>)}
      <label>Reason for visit (optional)</label><textarea className="input" rows="3" value={reason} onChange={e => setReason(e.target.value)} />
      {err && <p className="error">{err}</p>}
      <button className="btn btn-lg" disabled={!time || offDay || busy} onClick={submit}>{busy ? "Booking..." : "Confirm Appointment"}</button>
    </div></div>);
}
