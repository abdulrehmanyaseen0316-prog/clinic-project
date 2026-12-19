import { Link } from "react-router-dom";
export default function Home() {
  const f = [["🩺","Expert Doctors","Verified specialists in every field"],["📅","Easy Booking","Book a slot in under a minute"],["🔒","Secure","Your data is protected"]];
  return (<>
    <section className="hero"><div className="container">
      <h1>Your Health, Our Priority</h1>
      <p>Book an appointment online with a doctor of your choice.</p>
      <Link className="btn btn-lg" to="/doctors">Book Appointment</Link>
    </div></section>
    <section className="container grid3 section">
      {f.map(([i,t,d]) => <div className="card center" key={t}><div className="big">{i}</div><h3>{t}</h3><p className="muted">{d}</p></div>)}
    </section>
  </>);
}
