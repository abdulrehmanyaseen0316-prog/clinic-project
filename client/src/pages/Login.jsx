import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
export default function Login() {
  const { login, signup } = useAuth(), nav = useNavigate();
  const [mode, setMode] = useState("login"), [f, setF] = useState({ name: "", phone: "", email: "", password: "" }), [err, setErr] = useState("");
  const set = k => e => setF({ ...f, [k]: e.target.value });
  const submit = async e => {
    e.preventDefault(); setErr("");
    try { mode === "login" ? await login(f.email, f.password) : await signup(f.name, f.phone, f.email, f.password); nav("/"); }
    catch (x) { setErr(x.message.replace("Firebase: ", "")); }
  };
  return (<div className="container section narrow"><form className="card" onSubmit={submit}>
    <h2>{mode === "login" ? "Login" : "Create Account"}</h2>
    {mode === "signup" && <><input className="input" placeholder="Full name" required value={f.name} onChange={set("name")} />
      <input className="input" placeholder="Phone" required value={f.phone} onChange={set("phone")} /></>}
    <input className="input" type="email" placeholder="Email" required value={f.email} onChange={set("email")} />
    <input className="input" type="password" placeholder="Password (min 6)" minLength="6" required value={f.password} onChange={set("password")} />
    {err && <p className="error">{err}</p>}
    <button className="btn btn-lg">{mode === "login" ? "Log in" : "Sign up"}</button>
    <p className="muted center link" onClick={() => setMode(mode === "login" ? "signup" : "login")}>
      {mode === "login" ? "Create a new account" : "Already have an account? Log in"}</p>
  </form></div>);
}
