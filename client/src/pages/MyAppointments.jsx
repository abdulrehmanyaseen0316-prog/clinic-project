import { useEffect, useState } from "react";
import { collection, query, where, onSnapshot, updateDoc, doc } from "firebase/firestore";
import { db } from "../firebase";
import { useAuth } from "../context/AuthContext";
export default function MyAppointments() {
  const { user } = useAuth(), [list, setList] = useState([]);
  useEffect(() => onSnapshot(query(collection(db, "appointments"), where("patientId", "==", user.uid)),
    s => setList(s.docs.map(d => ({ id: d.id, ...d.data() })).sort((a, b) => b.date.localeCompare(a.date)))), [user]);
  return (<div className="container section"><h2>My Appointments</h2>
    {!list.length && <p className="muted">You do not have any appointments yet.</p>}
    {list.map(a => (<div className="card row" key={a.id}>
      <div><h3>Dr. {a.doctorName}</h3><p className="muted">{a.specialty}</p><p>📅 {a.date} &nbsp; ⏰ {a.time}</p></div>
      <div className="right"><span className={`badge ${a.status}`}>{a.status}</span>
        {["pending", "approved"].includes(a.status) &&
          <button className="btn btn-outline" onClick={() => window.confirm("Are you sure you want to cancel this appointment?") && updateDoc(doc(db, "appointments", a.id), { status: "cancelled" })}>Cancel</button>}
      </div></div>))}
  </div>);
}
