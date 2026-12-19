import { createContext, useContext, useEffect, useState } from "react";
import { onAuthStateChanged, signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut, updateProfile } from "firebase/auth";
import { doc, setDoc, serverTimestamp } from "firebase/firestore";
import { auth, db } from "../firebase";
const Ctx = createContext();
export const useAuth = () => useContext(Ctx);
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null), [isAdmin, setIsAdmin] = useState(false), [loading, setLoading] = useState(true);
  useEffect(() => onAuthStateChanged(auth, async u => {
    setUser(u);
    setIsAdmin(u ? !!(await u.getIdTokenResult()).claims.admin : false);
    setLoading(false);
  }), []);
  const login = (e, p) => signInWithEmailAndPassword(auth, e, p);
  const signup = async (name, phone, e, p) => {
    const { user } = await createUserWithEmailAndPassword(auth, e, p);
    await updateProfile(user, { displayName: name });
    await setDoc(doc(db, "users", user.uid), { name, phone, email: e, role: "patient", createdAt: serverTimestamp() });
  };
  return <Ctx.Provider value={{ user, isAdmin, loading, login, signup, logout: () => signOut(auth) }}>{children}</Ctx.Provider>;
}
