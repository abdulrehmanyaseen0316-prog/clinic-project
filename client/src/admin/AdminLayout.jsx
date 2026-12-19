import { NavLink, Outlet, Link } from "react-router-dom";
export default function AdminLayout() {
  return (<div className="admin">
    <aside><div className="logo">✚ Admin</div>
      <NavLink end to="/admin">📊 Dashboard</NavLink><NavLink to="/admin/appointments">📅 Appointments</NavLink>
      <NavLink to="/admin/doctors">🩺 Doctors</NavLink><Link to="/">← Website</Link></aside>
    <main><Outlet /></main></div>);
}
