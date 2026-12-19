import { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase";
export default function Dashboard() {
  const [s, setS] = useState(null);
  useEffect(() => { (async () => {
    const [a, d, u] = await Promise.all(["appointments", "doctors", "users"].map(c => getDocs(collection(db, c))));
    const ap = a.docs.map(x => x.data()), today = new Date().toISOString().split("T")[0];
    setS({ total: ap.length, today: ap.filter(x => x.date === today).length, pending: ap.filter(x => x.status === "pending").length,
      doctors: d.size, patients: u.docs.filter(x => x.data().role !== "admin").length });
  })(); }, []);
  if (!s) return <p>Loading...</p>;
  const c = [["Total Appointments", s.total], ["Aaj ki Appointments", s.today], ["Pending", s.pending], ["Doctors", s.doctors], ["Patients", s.patients]];
  return (<><h2>Dashboard</h2><div className="grid3">{c.map(([t, n]) => <div className="card stat" key={t}><p className="muted">{t}</p><h1>{n}</h1></div>)}</div></>);
}
