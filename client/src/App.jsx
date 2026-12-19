import { Routes, Route, Outlet } from "react-router-dom";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";
import Home from "./pages/Home"; import Doctors from "./pages/Doctors"; import Book from "./pages/Book";
import MyAppointments from "./pages/MyAppointments"; import Login from "./pages/Login";
import Dashboard from "./admin/Dashboard"; import AdminAppointments from "./admin/Appointments"; import AdminDoctors from "./admin/Doctors";
import AdminLayout from "./admin/AdminLayout";
const Site = () => <><Navbar /><Outlet /></>;
export default function App() {
  return (
    <Routes>
      <Route element={<Site />}>
        <Route path="/" element={<Home />} />
        <Route path="/doctors" element={<Doctors />} />
        <Route path="/login" element={<Login />} />
        <Route path="/book/:id" element={<ProtectedRoute><Book /></ProtectedRoute>} />
        <Route path="/my-appointments" element={<ProtectedRoute><MyAppointments /></ProtectedRoute>} />
      </Route>
      <Route path="/admin" element={<ProtectedRoute admin><AdminLayout /></ProtectedRoute>}>
        <Route index element={<Dashboard />} />
        <Route path="appointments" element={<AdminAppointments />} />
        <Route path="doctors" element={<AdminDoctors />} />
      </Route>
    </Routes>
  );
}
