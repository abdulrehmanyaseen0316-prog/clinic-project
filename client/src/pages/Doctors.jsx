import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase";
export default function Doctors() {
  const [docs, setDocs] = useState([]), [q, setQ] = useState("");
  useEffect(() => { getDocs(collection(db, "doctors")).then(s => setDocs(s.docs.map(d => ({ id: d.id, ...d.data() })))); }, []);
  const list = docs.filter(d => (d.name + d.specialty).toLowerCase().includes(q.toLowerCase()));
  return (<div className="container section">
    <h2>Our Doctors</h2>
    <input className="input" placeholder="Search doctors or specialties..." value={q} onChange={e => setQ(e.target.value)} />
    <div className="grid3">{list.map(d => (
      <div className="card" key={d.id}>
        <div className="avatar">{d.name?.[0]}</div>
        <h3>{d.name}</h3><p className="muted">{d.specialty}</p>
        <p>Fee: <b>Rs. {d.fee}</b></p>
        <Link className="btn" to={`/book/${d.id}`}>Book Now</Link>
      </div>))}
    </div>
    {!list.length && <p className="muted">No doctors found.</p>}
  </div>);
}
