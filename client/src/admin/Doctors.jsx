import { useEffect, useState } from "react";
import { collection, onSnapshot, addDoc, deleteDoc, doc } from "firebase/firestore";
import { db } from "../firebase";
const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const empty = { name: "", specialty: "", fee: "", startTime: "09:00", endTime: "17:00", slotMinutes: 30, availableDays: DAYS.slice(0, 5) };
const samples = [
  { ...empty, name: "Ayesha Khan", specialty: "Cardiologist", fee: 2500 }, { ...empty, name: "Ali Raza", specialty: "Dermatologist", fee: 2000 },
  { ...empty, name: "Sara Ahmed", specialty: "Pediatrician", fee: 1800 }, { ...empty, name: "Usman Tariq", specialty: "Dentist", fee: 1500 }];
export default function Doctors() {
  const [list, setList] = useState([]), [f, setF] = useState(empty);
  useEffect(() => onSnapshot(collection(db, "doctors"), s => setList(s.docs.map(d => ({ id: d.id, ...d.data() })))), []);
  const set = k => e => setF({ ...f, [k]: e.target.value });
  const toggle = d => setF({ ...f, availableDays: f.availableDays.includes(d) ? f.availableDays.filter(x => x !== d) : [...f.availableDays, d] });
  const add = async e => { e.preventDefault(); await addDoc(collection(db, "doctors"), { ...f, fee: +f.fee, slotMinutes: +f.slotMinutes }); setF(empty); };
  return (<><h2>Doctors</h2>
    <form className="card" onSubmit={add}><h3>Add a Doctor</h3>
      <div className="grid3"><input className="input" placeholder="Doctor name" required value={f.name} onChange={set("name")} />
        <input className="input" placeholder="Specialty" required value={f.specialty} onChange={set("specialty")} />
        <input className="input" type="number" placeholder="Consultation fee" required value={f.fee} onChange={set("fee")} />
        <label>Available from<input className="input" type="time" value={f.startTime} onChange={set("startTime")} /></label>
        <label>Available until<input className="input" type="time" value={f.endTime} onChange={set("endTime")} /></label>
        <input className="input" type="number" min="1" placeholder="Appointment duration (minutes)" value={f.slotMinutes} onChange={set("slotMinutes")} /></div>
      <div className="days">{DAYS.map(d => <label key={d}><input type="checkbox" checked={f.availableDays.includes(d)} onChange={() => toggle(d)} /> {d.slice(0, 3)}</label>)}</div>
      <button className="btn">Add Doctor</button></form>
    {!list.length && <button className="btn btn-outline" onClick={() => samples.forEach(s => addDoc(collection(db, "doctors"), s))}>Add Sample Doctors</button>}
    <div className="card scroll"><table><thead><tr><th>Name</th><th>Specialty</th><th>Fee</th><th>Timing</th><th></th></tr></thead>
      <tbody>{list.map(d => <tr key={d.id}><td>{d.name}</td><td>{d.specialty}</td><td>Rs. {d.fee}</td><td>{d.startTime}-{d.endTime}</td>
        <td><button className="btn btn-outline sm" onClick={() => window.confirm("Are you sure you want to delete this doctor?") && deleteDoc(doc(db, "doctors", d.id))}>Delete</button></td></tr>)}</tbody></table></div></>);
}
