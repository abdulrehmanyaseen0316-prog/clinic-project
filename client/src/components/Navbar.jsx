import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
export default function Navbar() {
  const { user, isAdmin, logout } = useAuth(); const nav = useNavigate();
  return (
    <header className="nav"><div className="container nav-in">
      <Link to="/" className="logo">✚ MediCare</Link>
      <nav>
        <NavLink to="/">Home</NavLink><NavLink to="/doctors">Doctors</NavLink>
        {user && <NavLink to="/my-appointments">My Appointments</NavLink>}
        {isAdmin && <NavLink to="/admin">Admin</NavLink>}
        {user ? <button className="btn btn-outline" onClick={async () => { await logout(); nav("/"); }}>Logout</button>
              : <Link className="btn" to="/login">Login</Link>}
      </nav>
    </div></header>
  );
}
