import { useEffect, useState } from "react";
import { collection, onSnapshot, updateDoc, doc } from "firebase/firestore";
import { db } from "../firebase";
export default function Appointments() {
  const [list, setList] = useState([]), [filter, setFilter] = useState("all"), [q, setQ] = useState("");
  useEffect(() => onSnapshot(collection(db, "appointments"),
    s => setList(s.docs.map(d => ({ id: d.id, ...d.data() })).sort((a, b) => (b.date + b.time).localeCompare(a.date + a.time)))), []);
  const set = (id, status) => updateDoc(doc(db, "appointments", id), { status });
  const rows = list.filter(a => (filter === "all" || a.status === filter) && (a.patientName + a.doctorName).toLowerCase().includes(q.toLowerCase()));
  return (<><h2>Appointments</h2>
    <div className="row"><input className="input" placeholder="Search patients or doctors..." value={q} onChange={e => setQ(e.target.value)} />
      <select className="input" value={filter} onChange={e => setFilter(e.target.value)}>
        {["all", "pending", "approved", "completed", "rejected", "cancelled"].map(s => <option key={s}>{s}</option>)}</select></div>
    <div className="card scroll"><table><thead><tr><th>Patient</th><th>Phone</th><th>Doctor</th><th>Date</th><th>Time</th><th>Status</th><th>Action</th></tr></thead>
      <tbody>{rows.map(a => (<tr key={a.id}><td>{a.patientName}</td><td>{a.patientPhone}</td><td>{a.doctorName}</td><td>{a.date}</td><td>{a.time}</td>
        <td><span className={`badge ${a.status}`}>{a.status}</span></td>
        <td className="actions">
          {a.status === "pending" && <><button className="btn sm" onClick={() => set(a.id, "approved")}>Approve</button>
            <button className="btn btn-outline sm" onClick={() => set(a.id, "rejected")}>Reject</button></>}
          {a.status === "approved" && <button className="btn sm" onClick={() => set(a.id, "completed")}>Complete</button>}
        </td></tr>))}</tbody></table>
      {!rows.length && <p className="muted center">No appointments found.</p>}</div></>);
}
